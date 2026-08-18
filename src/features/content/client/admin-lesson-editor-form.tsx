"use client";

import { useState } from "react";

import { CkeditorLessonEditor } from "@/features/content/client/CkeditorClientOnly";
import { updateLessonContent } from "@/features/content/server/lesson-actions";

type AdminLessonEditorFormProps = { lessonId: string; initialContentHtml: string };

export function AdminLessonEditorForm({
  lessonId,
  initialContentHtml,
}: AdminLessonEditorFormProps) {
  const [contentHtml, setContentHtml] = useState(initialContentHtml);
  const [status, setStatus] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSave() {
    setIsSaving(true);
    setStatus(null);
    try {
      const result = await updateLessonContent({ lessonId, contentHtml });
      setContentHtml(result.contentHtml);
      setStatus("Đã làm sạch và lưu nội dung bài học.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Chưa thể lưu nội dung.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-black text-stone-900">Nội dung bài học</h2>
      <p className="mt-2 text-sm leading-6 text-stone-600">
        Chỉ dùng nội dung mà bạn có quyền xuất bản. HTML sẽ được sanitize bằng allow-list trước khi
        lưu.
      </p>
      <div className="mt-5">
        <CkeditorLessonEditor initialData={contentHtml} onChange={setContentHtml} />
      </div>
      <button
        className="mt-5 rounded-full bg-stone-900 px-5 py-2.5 font-bold text-white hover:bg-stone-700 disabled:opacity-60"
        disabled={isSaving}
        onClick={() => void handleSave()}
        type="button"
      >
        {isSaving ? "Đang lưu..." : "Lưu nội dung"}
      </button>
      {status ? (
        <p aria-live="polite" className="mt-3 text-sm font-medium text-stone-700">
          {status}
        </p>
      ) : null}
    </section>
  );
}
