"use client";

import { useEffect, useMemo, useState } from "react";
import { z } from "zod";

import { getOrCreateAnonymousId } from "@/features/identity/client/anonymous-id";
import { PianoKeyboard } from "@/features/piano/client/PianoKeyboard";
import { playNote } from "@/features/piano/client/PianoAudio";
import { saveSongProgress } from "@/features/progress/server/progress-actions";

const noteSequenceSchema = z.object({
  version: z.number().int().positive(),
  notes: z.array(
    z.object({
      note: z.string().regex(/^[A-G]#?[0-8]$/),
      start: z.number().min(0),
      duration: z.number().positive(),
      hand: z.enum(["LEFT", "RIGHT"]).optional(),
    }),
  ),
});

type PracticePlayerProps = {
  songId: string;
  sectionId: string;
  sectionTitle: string;
  noteSequence: unknown;
  practiceTempos: unknown;
  defaultTempo: number;
};

export function PracticePlayer({
  songId,
  sectionId,
  sectionTitle,
  noteSequence,
  practiceTempos,
  defaultTempo,
}: PracticePlayerProps) {
  const parsedSequence = useMemo(() => noteSequenceSchema.safeParse(noteSequence), [noteSequence]);
  const tempos = useMemo(() => {
    const parsed = z.array(z.number().int().positive()).safeParse(practiceTempos);
    return parsed.success && parsed.data.length > 0
      ? parsed.data
      : [Math.round(defaultTempo / 2), defaultTempo];
  }, [defaultTempo, practiceTempos]);
  const [tempo, setTempo] = useState(tempos.at(-1) ?? defaultTempo);
  const [highlightedNotes, setHighlightedNotes] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const notes = parsedSequence.success ? parsedSequence.data.notes : null;

  useEffect(() => () => setHighlightedNotes([]), []);

  if (!notes) {
    return (
      <p className="rounded-xl bg-red-50 p-4 text-red-800">
        Dữ liệu nốt của bài luyện chưa hợp lệ.
      </p>
    );
  }

  async function playSection() {
    if (!notes) {
      setStatus("Dữ liệu nốt của bài luyện chưa hợp lệ.");
      return;
    }

    setStatus(null);
    setIsPlaying(true);
    const secondsPerBeat = 60 / tempo;
    const timers = notes.map((item) =>
      window.setTimeout(
        () => {
          setHighlightedNotes([item.note]);
          void playNote(item.note, item.duration * secondsPerBeat).catch(() => {
            setStatus("Âm thanh chưa sẵn sàng, nhưng phím hướng dẫn vẫn đang hiển thị.");
          });
        },
        item.start * secondsPerBeat * 1000,
      ),
    );
    const lastNote = notes.at(-1);
    window.setTimeout(
      () => {
        timers.forEach(window.clearTimeout);
        setHighlightedNotes([]);
        setIsPlaying(false);
      },
      ((lastNote?.start ?? 0) + (lastNote?.duration ?? 0)) * secondsPerBeat * 1000 + 250,
    );
  }

  async function completeSong() {
    setStatus("Đang lưu hoàn thành...");
    try {
      await saveSongProgress({
        anonymousId: getOrCreateAnonymousId(),
        songId,
        sectionId,
        status: "COMPLETED",
      });
      setStatus("Tuyệt vời! Bạn đã đánh dấu hoàn thành bài luyện.");
    } catch {
      setStatus("Chưa thể lưu hoàn thành. Hãy thử lại.");
    }
  }

  return (
    <section className="rounded-3xl border border-amber-100 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-wide text-amber-700">ĐOẠN LUYỆN</p>
          <h2 className="mt-1 text-2xl font-black text-stone-900">{sectionTitle}</h2>
        </div>
        <div aria-label="Chọn tốc độ luyện" className="flex rounded-full bg-amber-50 p-1">
          {tempos.map((item) => (
            <button
              aria-pressed={tempo === item}
              className={`rounded-full px-3 py-1.5 text-sm font-bold ${tempo === item ? "bg-amber-700 text-white" : "text-amber-800"}`}
              key={item}
              onClick={() => setTempo(item)}
              type="button"
            >
              {item} BPM
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 overflow-x-auto py-2">
        <PianoKeyboard highlightedNotes={highlightedNotes} />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          className="rounded-full bg-amber-700 px-5 py-3 font-bold text-white hover:bg-amber-800 disabled:opacity-60"
          disabled={isPlaying}
          onClick={() => void playSection()}
          type="button"
        >
          {isPlaying ? "Đang phát..." : "Nghe và xem phím"}
        </button>
        <button
          className="rounded-full border border-amber-300 px-5 py-3 font-bold text-amber-800 hover:bg-amber-50"
          onClick={() => void completeSong()}
          type="button"
        >
          Tôi đã chơi được đoạn này
        </button>
      </div>
      {status ? (
        <p aria-live="polite" className="mt-4 text-sm text-stone-700">
          {status}
        </p>
      ) : null}
    </section>
  );
}
