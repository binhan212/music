"use client";

import dynamic from "next/dynamic";

const CkeditorLessonEditor = dynamic(() => import("./CkeditorLessonEditor"), {
  ssr: false,
  loading: () => (
    <p className="rounded-xl bg-stone-100 p-4 text-sm text-stone-600">
      Đang tải trình soạn thảo...
    </p>
  ),
});

export { CkeditorLessonEditor };
