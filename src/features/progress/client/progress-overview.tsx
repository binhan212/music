"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { getExistingAnonymousId } from "@/features/identity/client/anonymous-id";
import { getAnonymousProgress } from "@/features/progress/server/progress-overview-actions";

type ProgressData = Awaited<ReturnType<typeof getAnonymousProgress>>;

function statusLabel(status: string): string {
  return status === "COMPLETED"
    ? "Đã hoàn thành"
    : status === "IN_PROGRESS"
      ? "Đang học"
      : "Chưa bắt đầu";
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium" }).format(new Date(value));
}

export function ProgressOverview() {
  const [data, setData] = useState<ProgressData | null>(null);
  const [state, setState] = useState<"loading" | "empty" | "ready" | "error">("loading");

  useEffect(() => {
    void Promise.resolve().then(() => {
      const anonymousId = getExistingAnonymousId();
      if (!anonymousId) {
        setState("empty");
        return;
      }

      return getAnonymousProgress(anonymousId)
        .then((result) => {
          setData(result);
          setState(
            result.summary.lessonsStarted ||
              result.summary.songsCompleted ||
              result.summary.quizAttempts
              ? "ready"
              : "empty",
          );
        })
        .catch(() => setState("error"));
    });
  }, []);

  if (state === "loading")
    return <p className="mt-6 text-stone-600">Đang tải tiến độ trên thiết bị này...</p>;
  if (state === "error")
    return <p className="mt-6 text-red-700">Không thể tải tiến độ. Hãy thử tải lại trang.</p>;
  if (state === "empty" || !data) return <EmptyProgress />;

  return (
    <div className="mt-8 flex flex-col gap-7 text-left">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric label="Bài đã mở" value={data.summary.lessonsStarted} />
        <Metric label="Bài hoàn thành" value={data.summary.lessonsCompleted} />
        <Metric label="Bài hát xong" value={data.summary.songsCompleted} />
        <Metric label="Lần làm quiz" value={data.summary.quizAttempts} />
      </div>
      {data.lessons.length ? (
        <ProgressList
          title="Bài học"
          items={data.lessons.map((item) => ({ ...item, href: `/learn/lessons/${item.slug}` }))}
        />
      ) : null}
      {data.songs.length ? (
        <ProgressList
          title="Luyện bài hát"
          items={data.songs.map((item) => ({
            ...item,
            href: `/learn/songs/${item.slug}`,
            title: item.sectionTitle ? `${item.title} — ${item.sectionTitle}` : item.title,
          }))}
        />
      ) : null}
      {data.quizAttempts.length ? (
        <section>
          <h2 className="text-xl font-black text-stone-900">Quiz gần đây</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {data.quizAttempts.map((item, index) => (
              <li
                className="rounded-xl bg-stone-50 px-4 py-3 text-sm text-stone-700"
                key={`${item.lessonTitle}-${item.submittedAt}-${index}`}
              >
                <strong>{item.lessonTitle}</strong>: {item.score}% · {formatDate(item.submittedAt)}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-amber-50 p-4">
      <p className="text-2xl font-black text-amber-900">{value}</p>
      <p className="mt-1 text-xs font-bold text-amber-800">{label}</p>
    </div>
  );
}
function ProgressList({
  title,
  items,
}: {
  title: string;
  items: Array<{ title: string; status: string; updatedAt: string; href: string }>;
}) {
  return (
    <section>
      <h2 className="text-xl font-black text-stone-900">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-stone-50 px-4 py-3"
            key={item.href}
          >
            <Link
              className="font-bold text-stone-900 hover:text-amber-800 hover:underline"
              href={item.href}
            >
              {item.title}
            </Link>
            <span className="text-xs text-stone-600">
              {statusLabel(item.status)} · {formatDate(item.updatedAt)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
function EmptyProgress() {
  return (
    <>
      <p className="mt-4 leading-7 text-stone-600">
        Tiến độ sẽ xuất hiện ở đây sau khi bạn mở bài học, nộp quiz hoặc đánh dấu hoàn thành bài
        luyện. Dữ liệu gắn với trình duyệt này.
      </p>
      <Link
        className="mt-7 inline-flex rounded-full bg-amber-700 px-5 py-3 font-bold text-white hover:bg-amber-800"
        href="/learn"
      >
        Vào lộ trình
      </Link>
    </>
  );
}
