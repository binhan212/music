import { PrismaClient, SongPublicationStatus } from "@prisma/client";

const prisma = new PrismaClient();

const moduleData = [
  ["Làm quen với bàn phím", "Nhận biết các nốt C đến B trên piano."],
  ["Tư thế và số ngón", "Đặt tay thoải mái và làm quen số ngón cơ bản."],
  ["Nhịp và phách", "Đếm nhịp 4/4 và hiểu độ dài nốt cơ bản."],
  ["Giai điệu một tay", "Đọc và chơi giai điệu trong quãng C4 đến C5."],
  ["Đệm đơn giản", "Kết hợp nốt trầm đơn giản với giai điệu."],
  ["Chơi bài đầu tiên", "Luyện từng đoạn và hoàn thành Chào Piano."],
] as const;

async function main() {
  const course = await prisma.course.upsert({
    where: { slug: "piano-cho-nguoi-moi" },
    update: {},
    create: {
      slug: "piano-cho-nguoi-moi",
      title: "Piano cho người mới: chơi bài đầu tiên",
      description: "Lộ trình 6 bước giúp bạn bắt đầu chơi piano một cách vui vẻ.",
      level: "BEGINNER",
      estimatedMinutes: 120,
      isPublished: true,
    },
  });

  for (const [index, [title, objective]] of moduleData.entries()) {
    const courseModule = await prisma.module.upsert({
      where: { courseId_order: { courseId: course.id, order: index + 1 } },
      update: { title, objective },
      create: { courseId: course.id, order: index + 1, title, objective },
    });

    const lesson = await prisma.lesson.upsert({
      where: {
        slug: `bai-${index + 1}-${index === 0 ? "lam-quen-piano" : `piano-co-ban-${index + 1}`}`,
      },
      update: {},
      create: {
        moduleId: courseModule.id,
        slug: `bai-${index + 1}-${index === 0 ? "lam-quen-piano" : `piano-co-ban-${index + 1}`}`,
        order: 1,
        title,
        estimatedMinutes: 15,
        contentHtml: `<h2>${title}</h2><p>${objective}</p>`,
        completionRule: { type: "lesson-and-quiz", minimumQuizScore: 70 },
        isPublished: true,
      },
    });

    await prisma.quiz.upsert({
      where: { lessonId: lesson.id },
      update: {},
      create: {
        lessonId: lesson.id,
        passScore: 70,
        questions: {
          create: {
            order: 1,
            prompt: `Mục tiêu chính của bài “${title}” là gì?`,
            options: [
              { id: "a", text: objective },
              { id: "b", text: "Học thuộc một bài hát có bản quyền" },
              { id: "c", text: "Chơi thật nhanh ngay lần đầu" },
            ],
            correctOptionId: "a",
            explanation: objective,
          },
        },
      },
    });
  }

  await prisma.song.upsert({
    where: { slug: "chao-piano" },
    update: {},
    create: {
      slug: "chao-piano",
      title: "Chào Piano",
      composer: "Piano Bắt Đầu",
      licenseType: "Project-owned original composition",
      licenseSourceUrl: "https://example.invalid/licenses/chao-piano",
      attributionText: "© Piano Bắt Đầu. Bài luyện gốc cho MVP.",
      licenseVerifiedAt: new Date("2026-08-18T00:00:00.000Z"),
      licenseVerifiedBy: "Product and Engineering",
      rightsScope:
        "Worldwide right to reproduce and use this original composition in the Piano Bắt Đầu learning application.",
      territory: "Worldwide",
      publicationStatus: SongPublicationStatus.PUBLISHED,
      defaultTempo: 80,
      sections: {
        create: {
          order: 1,
          title: "Giai điệu chào mừng",
          practiceTempos: [40, 80],
          noteSequence: {
            version: 1,
            notes: [
              { note: "C4", start: 0, duration: 0.5, hand: "RIGHT" },
              { note: "D4", start: 0.5, duration: 0.5, hand: "RIGHT" },
              { note: "E4", start: 1, duration: 0.5, hand: "RIGHT" },
              { note: "G4", start: 1.5, duration: 0.5, hand: "RIGHT" },
              { note: "C5", start: 2, duration: 1, hand: "RIGHT" },
            ],
          },
        },
      },
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
