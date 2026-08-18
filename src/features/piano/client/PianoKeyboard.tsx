"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { attackNote, releaseNote } from "@/features/piano/client/PianoAudio";
import { COMPUTER_KEY_TO_NOTE, PIANO_NOTES } from "@/features/piano/client/note-mapping";

type PianoKeyboardProps = {
  highlightedNotes?: string[];
  onNotePlayed?: (note: string) => void;
};

export function PianoKeyboard({ highlightedNotes = [], onNotePlayed }: PianoKeyboardProps) {
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());
  const [audioError, setAudioError] = useState<string | null>(null);
  const heldComputerKeys = useRef(new Set<string>());

  const activateNote = useCallback(
    async (note: string) => {
      setAudioError(null);
      setActiveNotes((current) => new Set(current).add(note));
      onNotePlayed?.(note);
      try {
        await attackNote(note);
      } catch {
        setAudioError("Âm thanh chưa thể khởi tạo. Bạn vẫn có thể xem phím đang được bấm.");
      }
    },
    [onNotePlayed],
  );

  const deactivateNote = useCallback(async (note: string) => {
    setActiveNotes((current) => {
      const next = new Set(current);
      next.delete(note);
      return next;
    });
    await releaseNote(note);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const keyboardKey = event.key.toLowerCase();
      const note = COMPUTER_KEY_TO_NOTE[keyboardKey];
      if (!note || heldComputerKeys.current.has(keyboardKey)) return;

      event.preventDefault();
      heldComputerKeys.current.add(keyboardKey);
      void activateNote(note);
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      const keyboardKey = event.key.toLowerCase();
      const note = COMPUTER_KEY_TO_NOTE[keyboardKey];
      if (!note) return;

      heldComputerKeys.current.delete(keyboardKey);
      void deactivateNote(note);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [activateNote, deactivateNote]);

  return (
    <div>
      <div
        aria-label="Piano ảo. Dùng các phím A W S E D F T G Y H U J K trên bàn phím máy tính."
        className="relative mx-auto flex h-44 w-full max-w-3xl rounded-b-xl bg-stone-900 p-2 shadow-xl select-none"
        role="group"
      >
        {PIANO_NOTES.filter((key) => !key.isBlack).map((key) => {
          const active = activeNotes.has(key.note);
          const highlighted = highlightedNotes.includes(key.note);
          return (
            <button
              aria-label={`Nốt ${key.note}, phím máy tính ${key.computerKey.toUpperCase()}`}
              className={`relative flex flex-1 touch-none flex-col justify-end rounded-b-lg border border-stone-300 px-1 pb-3 text-center text-xs font-bold transition ${
                active
                  ? "bg-amber-300"
                  : highlighted
                    ? "bg-amber-100"
                    : "bg-white hover:bg-amber-50"
              } focus:z-20 focus:ring-4 focus:ring-amber-500 focus:outline-none`}
              key={key.note}
              onPointerCancel={() => void deactivateNote(key.note)}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                void activateNote(key.note);
              }}
              onPointerUp={() => void deactivateNote(key.note)}
              type="button"
            >
              <span>{key.note.replace("4", "").replace("5", "")}</span>
              <kbd className="mt-1 text-[10px] font-medium text-stone-500">
                {key.computerKey.toUpperCase()}
              </kbd>
            </button>
          );
        })}
        {PIANO_NOTES.filter((key) => key.isBlack).map((key) => {
          const whiteIndex = PIANO_NOTES.filter((candidate) => !candidate.isBlack).findIndex(
            (candidate) => candidate.note > key.note,
          );
          const active = activeNotes.has(key.note);
          const highlighted = highlightedNotes.includes(key.note);
          return (
            <button
              aria-label={`Nốt ${key.note}, phím máy tính ${key.computerKey.toUpperCase()}`}
              className={`absolute top-2 z-10 h-24 w-[8%] max-w-14 touch-none rounded-b-lg px-1 pb-2 text-[10px] font-bold text-white shadow-md transition ${
                active
                  ? "bg-amber-500"
                  : highlighted
                    ? "bg-amber-700"
                    : "bg-stone-900 hover:bg-stone-700"
              } focus:ring-4 focus:ring-amber-400 focus:outline-none`}
              key={key.note}
              onPointerCancel={() => void deactivateNote(key.note)}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                void activateNote(key.note);
              }}
              onPointerUp={() => void deactivateNote(key.note)}
              style={{ left: `${(whiteIndex - 0.25) * (100 / 8)}%` }}
              type="button"
            >
              <kbd>{key.computerKey.toUpperCase()}</kbd>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 text-center text-sm text-stone-600">
        Chạm/click phím hoặc dùng: A W S E D F T G Y H U J K
      </p>
      {audioError ? <p className="mt-2 text-center text-sm text-red-700">{audioError}</p> : null}
    </div>
  );
}
