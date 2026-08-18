import { SongPublicationStatus } from "@prisma/client";
import { z } from "zod";

export const adminSongUpdateSchema = z.object({
  songId: z.string().cuid(),
  publicationStatus: z.nativeEnum(SongPublicationStatus),
  licenseType: z.string().trim(),
  licenseSourceUrl: z.string().trim(),
  attributionText: z.string().trim(),
  licenseVerifiedAt: z.string().trim(),
  licenseVerifiedBy: z.string().trim(),
  rightsScope: z.string().trim(),
  territory: z.string().trim(),
  licenseExpiresAt: z.string().trim(),
});
