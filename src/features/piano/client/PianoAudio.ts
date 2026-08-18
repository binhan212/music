"use client";

let synth: import("tone").PolySynth | undefined;

async function getSynth() {
  const Tone = await import("tone");
  await Tone.start();

  if (!synth) {
    synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: "triangle" },
      envelope: { attack: 0.01, decay: 0.08, sustain: 0.35, release: 0.8 },
    }).toDestination();
    synth.volume.value = -8;
  }

  return { Tone, synth };
}

export async function attackNote(note: string): Promise<void> {
  const { Tone, synth: pianoSynth } = await getSynth();
  pianoSynth.triggerAttack(note, Tone.now());
}

export async function releaseNote(note: string): Promise<void> {
  if (!synth) {
    return;
  }

  const Tone = await import("tone");
  synth.triggerRelease(note, Tone.now());
}

export async function playNote(note: string, duration = 0.35): Promise<void> {
  const { Tone, synth: pianoSynth } = await getSynth();
  pianoSynth.triggerAttackRelease(note, duration, Tone.now());
}
