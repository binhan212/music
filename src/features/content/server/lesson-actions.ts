"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireAdmin } from "@/features/admin/server/require-admin";
import { sanitizeLessonHtml } from "@/features/content/server/sanitize-lesson-html";
import { prisma } from "@/lib/prisma";

const updateLessonContentSchema = z.object({
  lessonId: z.string().cuid(),
  contentHtml: z.string().min(1).max(100_000),
});

export async function updateLessonContent(input: unknown) {
  await requireAdmin();
  const data = updateLessonContentSchema.parse(input);
  const lesson = await prisma.lesson.update({
    where: { id: data.lessonId },
    data: { contentHtml: sanitizeLessonHtml(data.contentHtml) },
    include: { module: { include: { course: { select: { slug: true } } } } },
  });

  revalidatePath(`/learn/lessons/${lesson.slug}`);
  revalidatePath(`/learn/${lesson.module.course.slug}`);
  return { contentHtml: lesson.contentHtml };
}
