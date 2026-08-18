"use server";

import { ProgressStatus } from "@prisma/client";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

const anonymousIdSchema = z.string().uuid();

const lessonProgressSchema = z.object({
  anonymousId: anonymousIdSchema,
  lessonId: z.string().cuid(),
  status: z.nativeEnum(ProgressStatus),
  lastStep: z.number().int().min(0).max(100),
});

const songProgressSchema = z.object({
  anonymousId: anonymousIdSchema,
  songId: z.string().cuid(),
  sectionId: z.string().cuid().optional(),
  status: z.nativeEnum(ProgressStatus),
});

export async function saveLessonProgress(input: unknown) {
  const data = lessonProgressSchema.parse(input);
  const lesson = await prisma.lesson.findFirst({ where: { id: data.lessonId, isPublished: true } });

  if (!lesson) {
    throw new Error("Không tìm thấy bài học có thể lưu tiến độ.");
  }

  return prisma.userProgress.upsert({
    where: { anonymousId_lessonId: { anonymousId: data.anonymousId, lessonId: data.lessonId } },
    create: {
      anonymousId: data.anonymousId,
      lessonId: data.lessonId,
      status: data.status,
      lastStep: data.lastStep,
      completedAt: data.status === ProgressStatus.COMPLETED ? new Date() : null,
    },
    update: {
      status: data.status,
      lastStep: data.lastStep,
      completedAt: data.status === ProgressStatus.COMPLETED ? new Date() : undefined,
    },
  });
}

export async function saveSongProgress(input: unknown) {
  const data = songProgressSchema.parse(input);
  const song = await prisma.song.findFirst({
    where: { id: data.songId, publicationStatus: "PUBLISHED" },
  });

  if (!song) {
    throw new Error("Không tìm thấy bài hát có thể lưu tiến độ.");
  }

  return prisma.songProgress.upsert({
    where: { anonymousId_songId: { anonymousId: data.anonymousId, songId: data.songId } },
    create: {
      anonymousId: data.anonymousId,
      songId: data.songId,
      sectionId: data.sectionId,
      status: data.status,
      completedAt: data.status === ProgressStatus.COMPLETED ? new Date() : null,
    },
    update: {
      sectionId: data.sectionId,
      status: data.status,
      completedAt: data.status === ProgressStatus.COMPLETED ? new Date() : undefined,
    },
  });
}
