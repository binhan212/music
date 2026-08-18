import Link from "next/link";
import { SongPublicationStatus } from "@prisma/client";

import { requireAdmin } from "@/features/admin/server/require-admin";
import { AdminSongForm } from "@/features/songs/client/admin-song-form";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  await requireAdmin();
  const [songs, lessons] = await Promise.all([
    prisma.song.findMany({ orderBy: { updatedAt: "desc" } }),
    prisma.lesson.findMany({
      orderBy: { updatedAt: "desc" },
      include: { module: { include: { course: { select: { title: true } } } } },
    }),
  ]);

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-10 sm:px-8">
      <header className="rounded-3xl bg-stone-900 p-8 text-white">
        <p className="font-bold tracking-wide text-amber-300">ADMIN CMS</p>
        <h1 className="mt-2 text-4xl font-black">Quản lý bài hát và quyền sử dụng</h1>
        <p className="mt-4 max-w-2xl text-stone-300">
          Chỉ bài có thông tin quyền sử dụng đã xác minh mới được phép chuyển sang PUBLISHED.
        </p>
      </header>
      <section className="mt-8">
        <h2 className="text-2xl font-black text-stone-900">Bài học</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {lessons.map((lesson) => (
            <Link
              className="rounded-2xl border border-stone-200 bg-white p-5 font-bold text-stone-900 shadow-sm hover:border-amber-300"
              href={`/admin/lessons/${lesson.id}`}
              key={lesson.id}
            >
              <span className="block text-xs tracking-wide text-amber-700">
                {lesson.module.course.title}
              </span>
              <span className="mt-2 block">{lesson.title}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mt-10 flex flex-col gap-6">
        <h2 className="text-2xl font-black text-stone-900">Bài hát và quyền sử dụng</h2>
        {songs.map((song) => (
          <article
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
            key={song.id}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-black text-stone-900">{song.title}</h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-black ${song.publicationStatus === SongPublicationStatus.PUBLISHED ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}
              >
                {song.publicationStatus}
              </span>
            </div>
            <AdminSongForm
              song={{
                songId: song.id,
                title: song.title,
                composer: song.composer,
                publicationStatus: song.publicationStatus,
                licenseType: song.licenseType,
                licenseSourceUrl: song.licenseSourceUrl,
                attributionText: song.attributionText,
                licenseVerifiedAt: song.licenseVerifiedAt?.toISOString() ?? "",
                licenseVerifiedBy: song.licenseVerifiedBy ?? "",
                rightsScope: song.rightsScope,
                territory: song.territory ?? "",
                licenseExpiresAt: song.licenseExpiresAt?.toISOString() ?? "",
              }}
            />
          </article>
        ))}
      </section>
    </main>
  );
}
