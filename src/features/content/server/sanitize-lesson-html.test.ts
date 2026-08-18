import { describe, expect, it } from "vitest";

import { sanitizeLessonHtml } from "@/features/content/server/sanitize-lesson-html";

describe("sanitizeLessonHtml", () => {
  it("keeps allowed formatting and removes scripts and event handlers", () => {
    const html = sanitizeLessonHtml(
      '<h2>Chào</h2><p onclick="alert(1)">Nội dung</p><script>alert(1)</script>',
    );

    expect(html).toContain("<h2>Chào</h2>");
    expect(html).toContain("<p>Nội dung</p>");
    expect(html).not.toContain("script");
    expect(html).not.toContain("onclick");
  });

  it("removes unsafe link schemes", () => {
    expect(sanitizeLessonHtml('<a href="javascript:alert(1)">Xấu</a>')).toBe(
      '<a rel="noopener noreferrer">Xấu</a>',
    );
  });
});
