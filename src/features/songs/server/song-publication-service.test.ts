import { SongPublicationStatus } from "@prisma/client";
import { describe, expect, it } from "vitest";

import { assertSongCanBePublished } from "@/features/songs/server/song-publication-service";

const verifiedRights = {
  licenseType: "CC0",
  licenseSourceUrl: "https://example.com/license",
  attributionText: "Public domain",
  licenseVerifiedAt: new Date("2026-08-18"),
  licenseVerifiedBy: "Reviewer",
  rightsScope: "Worldwide",
};

describe("assertSongCanBePublished", () => {
  it("allows non-published requests without verified rights", () => {
    expect(() => assertSongCanBePublished(SongPublicationStatus.REQUESTED, {})).not.toThrow();
  });

  it("rejects published songs with incomplete rights", () => {
    expect(() => assertSongCanBePublished(SongPublicationStatus.PUBLISHED, {})).toThrow(
      "Không thể xuất bản",
    );
  });

  it("allows published songs with verified non-expired rights", () => {
    expect(() =>
      assertSongCanBePublished(SongPublicationStatus.PUBLISHED, verifiedRights),
    ).not.toThrow();
  });
});
