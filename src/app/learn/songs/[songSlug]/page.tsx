import Link from "next/link";
import { notFound } from "next/navigation";

import { PracticePlayer } from "@/features/practice/client/PracticePlayer";
import { findPublishedSongBySlug } from "@/features/songs/server/song-repository";

type SongPageProps = { params: Promise<{ songSlug: string }> };

export default async function SongPage({ params }: SongPageProps) {
  const { songSlug } = await params;
  const song = await findPublishedSongBySlug(songSlug);
  if (!song) notFound();

  const firstSection = song.sections[0];
  if (!firstSection) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-10 sm:px-8">
      <Link className="text-sm font-bold text-amber-800 hover:underline" href="/learn">
        ← Lộ trình học
      </Link>
      <header className="my-8 grid gap-6 rounded-3xl bg-amber-100 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="font-bold tracking-wide text-amber-800">BÀI LUYỆN ĐẦU TIÊN</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-stone-900 sm:text-5xl">
            {song.title}
          </h1>
          <p className="mt-3 max-w-xl text-lg text-stone-700">
            Bắt đầu chậm, nghe giai điệu và bấm theo phím được làm sáng.
          </p>
        </div>
        <dl className="rounded-2xl bg-white p-4 text-sm text-stone-700">
          <div>
            <dt className="font-bold">Sáng tác</dt>
            <dd>{song.composer}</dd>
          </div>
          <div className="mt-3">
            <dt className="font-bold">Tốc độ gốc</dt>
            <dd>{song.defaultTempo} BPM</dd>
          </div>
        </dl>
      </header>
      <PracticePlayer
        defaultTempo={song.defaultTempo}
        noteSequence={firstSection.noteSequence}
        practiceTempos={firstSection.practiceTempos}
        sectionId={firstSection.id}
        sectionTitle={firstSection.title}
        songId={song.id}
      />
      <p className="mt-6 text-center text-sm text-stone-500">{song.attributionText}</p>
    </main>
  );
}
