import { SongPublicationStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export function findPublishedSongBySlug(slug: string) {
  return prisma.song.findFirst({
    where: { slug, publicationStatus: SongPublicationStatus.PUBLISHED },
    include: { sections: { orderBy: { order: "asc" } } },
  });
}

export function listPublishedSongs() {
  return prisma.song.findMany({
    where: { publicationStatus: SongPublicationStatus.PUBLISHED },
    orderBy: { title: "asc" },
  });
}
