"use server";

import { SongPublicationStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireAdmin } from "@/features/admin/server/require-admin";
import { adminSongUpdateSchema } from "@/features/songs/schemas";
import { assertSongCanBePublished } from "@/features/songs/server/song-publication-service";
import { prisma } from "@/lib/prisma";

function parseOptionalDate(value: string): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.valueOf())) throw new Error("Ngày license không hợp lệ.");
  return parsed;
}

export async function updateAdminSong(input: unknown) {
  await requireAdmin();
  const data = adminSongUpdateSchema.parse(input);
  const licenseVerifiedAt = parseOptionalDate(data.licenseVerifiedAt);
  const licenseExpiresAt = parseOptionalDate(data.licenseExpiresAt);

  assertSongCanBePublished(data.publicationStatus, {
    licenseType: data.licenseType,
    licenseSourceUrl: data.licenseSourceUrl,
    attributionText: data.attributionText,
    licenseVerifiedAt,
    licenseVerifiedBy: data.licenseVerifiedBy,
    rightsScope: data.rightsScope,
    territory: data.territory || undefined,
    licenseExpiresAt,
  });

  const song = await prisma.song.update({
    where: { id: data.songId },
    data: {
      publicationStatus: data.publicationStatus,
      licenseType: data.licenseType,
      licenseSourceUrl: data.licenseSourceUrl,
      attributionText: data.attributionText,
      licenseVerifiedAt,
      licenseVerifiedBy: data.licenseVerifiedBy || null,
      rightsScope: data.rightsScope,
      territory: data.territory || null,
      licenseExpiresAt: licenseExpiresAt || null,
    },
  });

  revalidatePath("/admin");
  revalidatePath(`/learn/songs/${song.slug}`);
  return song;
}

export async function createPopularSongRequest(input: unknown) {
  await requireAdmin();
  const data = z
    .object({
      title: z.string().trim().min(1).max(191),
      composer: z.string().trim().min(1).max(191),
    })
    .parse(input);
  return prisma.song.create({
    data: {
      slug: `requested-${crypto.randomUUID()}`,
      title: data.title,
      composer: data.composer,
      licenseType: "Unverified request",
      licenseSourceUrl: "https://example.invalid/license-pending",
      attributionText: "Chưa có quyền sử dụng được xác minh.",
      rightsScope: "No publication rights verified.",
      publicationStatus: SongPublicationStatus.REQUESTED,
      defaultTempo: 80,
    },
  });
}
