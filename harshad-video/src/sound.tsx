import { Audio } from "@remotion/media";
import React from "react";
import { interpolate, Sequence, staticFile } from "remotion";
import { FPS } from "./kit";
import { SCENES } from "./scenes";

type Sfx =
  | "whoosh"
  | "impact"
  | "stamp"
  | "cash"
  | "glitch"
  | "pop"
  | "paper"
  | "crowd";
type Cue = { t: number; s: Sfx; v?: number };

// Scene cut transitions (must match the `tr` of each scene in scenes.tsx)
const TR: ("flash" | "whip" | "zoom" | "glitch")[] = [
  "flash",
  "whip",
  "zoom",
  "whip",
  "zoom",
  "whip",
  "zoom",
  "whip",
  "glitch",
  "zoom",
  "whip",
  "zoom",
  "whip",
  "zoom",
  "flash",
  "zoom",
  "glitch",
  "whip",
  "glitch",
  "whip",
  "zoom",
  "glitch",
  "zoom",
  "whip",
  "flash",
  "whip",
  "zoom",
];

const transitionCues: Cue[] = SCENES.slice(1).map(({ start }, i) => {
  const tr = TR[i + 1];
  if (tr === "glitch") return { t: start - 0.05, s: "glitch", v: 0.5 };
  if (tr === "flash") return { t: start - 0.05, s: "impact", v: 0.35 };
  return { t: start - 0.18, s: "whoosh", v: tr === "whip" ? 0.55 : 0.35 };
});

// Word-synced hits (voiceover seconds)
const hitCues: Cue[] = [
  // stamps
  ...[
    0.1, 2.24, 3.25, 4.32, 21.24, 32.04, 32.48, 33.0, 35.84, 51.68, 53.56, 56.4,
    66.24, 67.92, 69.28, 72.64, 87.12, 94.64,
  ].map((t): Cue => ({ t, s: "stamp", v: 0.8 })),
  // big impacts (screen shakes and reveals)
  ...[7.28, 11.2, 13.33, 54.72, 76.4, 90.99].map(
    (t): Cue => ({ t, s: "impact", v: 0.6 }),
  ),
  // money
  ...[25.6, 30.08, 71.6].map((t): Cue => ({ t, s: "cash", v: 0.5 })),
  // paper
  ...[9.6, 20.4, 41.72, 46.92].map((t): Cue => ({ t, s: "paper", v: 1 })),
  // pops
  ...[16.26, 17.44, 18.64, 39.3, 39.6, 39.9, 81.8, 98.0, 99.4].map(
    (t): Cue => ({ t, s: "pop", v: 0.85 }),
  ),
  // crowd beds
  { t: 0.0, s: "crowd", v: 0.7 },
  { t: 43.42, s: "crowd", v: 0.7 },
];

export const CUES = [...transitionCues, ...hitCues];

export const SoundDesign: React.FC<{ music?: boolean }> = ({
  music = true,
}) => (
  <>
    {/* Background score: low under the voice, lifts slightly at the end */}
    {music && (
      <Sequence from={Math.round(1.2 * FPS)} layout="none">
        <Audio
          src={staticFile("music.mp3")}
          volume={(f) =>
            interpolate(
              f,
              [0, 0.8 * FPS, 96.5 * FPS, 97.5 * FPS],
              [0, 0.14, 0.14, 0.45],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
        />
      </Sequence>
    )}
    {CUES.map((c, i) => (
      <Sequence
        key={i}
        from={Math.max(0, Math.round(c.t * FPS))}
        durationInFrames={4 * FPS}
        layout="none"
      >
        <Audio src={staticFile(`sfx/${c.s}.mp3`)} volume={c.v ?? 0.5} />
      </Sequence>
    ))}
  </>
);
