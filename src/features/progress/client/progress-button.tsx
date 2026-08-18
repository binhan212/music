"use client";

import { useState } from "react";

import { getOrCreateAnonymousId } from "@/features/identity/client/anonymous-id";
import { saveLessonProgress } from "@/features/progress/server/progress-actions";

type ProgressButtonProps = { lessonId: string };

export function ProgressButton({ lessonId }: ProgressButtonProps) {
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  async function handleSave() {
    setState("saving");
    try {
      await saveLessonProgress({
        anonymousId: getOrCreateAnonymousId(),
        lessonId,
        status: "IN_PROGRESS",
        lastStep: 1,
      });
      setState("saved");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        className="rounded-full border border-amber-300 bg-white px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={state === "saving"}
        onClick={() => void handleSave()}
        type="button"
      >
        {state === "saving" ? "Đang lưu..." : "Lưu để học tiếp"}
      </button>
      <p aria-live="polite" className="text-sm text-stone-600">
        {state === "saved" ? "Đã lưu trên thiết bị này." : null}
        {state === "error" ? "Chưa lưu được. Hãy thử lại." : null}
      </p>
    </div>
  );
}
