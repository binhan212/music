export const PIANO_NOTES = [
  { note: "C4", computerKey: "a", isBlack: false },
  { note: "C#4", computerKey: "w", isBlack: true },
  { note: "D4", computerKey: "s", isBlack: false },
  { note: "D#4", computerKey: "e", isBlack: true },
  { note: "E4", computerKey: "d", isBlack: false },
  { note: "F4", computerKey: "f", isBlack: false },
  { note: "F#4", computerKey: "t", isBlack: true },
  { note: "G4", computerKey: "g", isBlack: false },
  { note: "G#4", computerKey: "y", isBlack: true },
  { note: "A4", computerKey: "h", isBlack: false },
  { note: "A#4", computerKey: "u", isBlack: true },
  { note: "B4", computerKey: "j", isBlack: false },
  { note: "C5", computerKey: "k", isBlack: false },
] as const;

export const COMPUTER_KEY_TO_NOTE = Object.fromEntries(
  PIANO_NOTES.map(({ computerKey, note }) => [computerKey, note]),
) as Record<string, string>;
