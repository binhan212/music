import { SongPublicationStatus } from "@prisma/client";
import { z } from "zod";

export const songRightsSchema = z.object({
  licenseType: z.string().min(1),
  licenseSourceUrl: z.url(),
  attributionText: z.string().min(1),
  licenseVerifiedAt: z.coerce.date(),
  licenseVerifiedBy: z.string().min(1),
  rightsScope: z.string().min(1),
  territory: z.string().min(1).optional(),
  licenseExpiresAt: z.coerce.date().optional(),
});

export function assertSongCanBePublished(
  publicationStatus: SongPublicationStatus,
  rights: unknown,
): void {
  if (publicationStatus !== SongPublicationStatus.PUBLISHED) {
    return;
  }

  const parsedRights = songRightsSchema.safeParse(rights);
  if (!parsedRights.success) {
    throw new Error("Không thể xuất bản bài hát khi chưa có đủ thông tin quyền sử dụng.");
  }

  if (parsedRights.data.licenseExpiresAt && parsedRights.data.licenseExpiresAt < new Date()) {
    throw new Error("Không thể xuất bản bài hát có giấy phép đã hết hạn.");
  }
}
