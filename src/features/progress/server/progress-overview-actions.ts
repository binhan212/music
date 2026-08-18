"use server";

import { ProgressStatus } from "@prisma/client";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

const anonymousIdSchema = z.string().uuid();

export async function getAnonymousProgress(input: unknown) {
  const anonymousId = anonymousIdSchema.parse(input);
  const [lessonProgress, songProgress, quizAttempts] = await Promise.all([
    prisma.userProgress.findMany({
      where: { anonymousId },
      orderBy: { updatedAt: "desc" },
      include: { lesson: { select: { slug: true, title: true, estimatedMinutes: true } } },
    }),
    prisma.songProgress.findMany({
      where: { anonymousId },
      orderBy: { updatedAt: "desc" },
      include: {
        song: { select: { slug: true, title: true } },
        section: { select: { title: true } },
      },
    }),
    prisma.quizAttempt.findMany({
      where: { anonymousId },
      orderBy: { submittedAt: "desc" },
      take: 5,
      include: { quiz: { include: { lesson: { select: { title: true } } } } },
    }),
  ]);

  return {
    summary: {
      lessonsStarted: lessonProgress.length,
      lessonsCompleted: lessonProgress.filter((item) => item.status === ProgressStatus.COMPLETED)
        .length,
      songsCompleted: songProgress.filter((item) => item.status === ProgressStatus.COMPLETED)
        .length,
      quizAttempts: quizAttempts.length,
    },
    lessons: lessonProgress.map((item) => ({
      title: item.lesson.title,
      slug: item.lesson.slug,
      status: item.status,
      updatedAt: item.updatedAt.toISOString(),
    })),
    songs: songProgress.map((item) => ({
      title: item.song.title,
      slug: item.song.slug,
      sectionTitle: item.section?.title ?? null,
      status: item.status,
      updatedAt: item.updatedAt.toISOString(),
    })),
    quizAttempts: quizAttempts.map((item) => ({
      lessonTitle: item.quiz.lesson.title,
      score: item.score,
      submittedAt: item.submittedAt.toISOString(),
    })),
  };
}
