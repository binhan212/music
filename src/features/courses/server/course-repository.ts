import { prisma } from "@/lib/prisma";

export function findPublishedCourseBySlug(slug: string) {
  return prisma.course.findFirst({
    where: { slug, isPublished: true },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          lessons: {
            where: { isPublished: true },
            orderBy: { order: "asc" },
            select: { id: true, slug: true, title: true, estimatedMinutes: true },
          },
        },
      },
    },
  });
}

export function findFirstPublishedCourse() {
  return prisma.course.findFirst({
    where: { isPublished: true },
    orderBy: { createdAt: "asc" },
    select: { slug: true },
  });
}
