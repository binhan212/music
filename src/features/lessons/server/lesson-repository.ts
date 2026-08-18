import { prisma } from "@/lib/prisma";
import { sanitizeLessonHtml } from "@/features/content/server/sanitize-lesson-html";

export async function findPublishedLessonBySlug(slug: string) {
  const lesson = await prisma.lesson.findFirst({
    where: { slug, isPublished: true, module: { course: { isPublished: true } } },
    include: {
      module: { include: { course: { select: { slug: true, title: true } } } },
      quiz: { include: { questions: { orderBy: { order: "asc" } } } },
    },
  });

  return lesson ? { ...lesson, contentHtml: sanitizeLessonHtml(lesson.contentHtml) } : null;
}
