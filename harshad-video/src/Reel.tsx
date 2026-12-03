import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile } from "remotion";
import { clamp, FPS, SceneStart } from "./kit";
import { Captions } from "./overlay";
import { CUES } from "./sound";
import { VSCENES } from "./vscenes";

/* Voiceover-time windows kept for the reel. Each starts on a scene cut. */
const SEGMENTS: [number, number][] = [
  [0, 20.4], // 1992 hook, Big Bull, formula
  [26.52, 31.5], // ACC ₹200 → ₹9,000
  [46.92, 55.75], // exposed, money gone, crash
  [62.6, 78.92], // 2026: F&O fever, 9/10 lose
  [88.68, 101.5], // lesson + question + follow
];

const fr = (s: number) => Math.round(s * FPS);

const PLAN = (() => {
  let at = 0;
  return SEGMENTS.map(([a, b]) => {
    const seg = { a, b, from: fr(at), len: fr(b - a) };
    at += b - a;
    return seg;
  });
})();
const REEL_FRAMES = PLAN[PLAN.length - 1].from + PLAN[PLAN.length - 1].len;

/* voice-time -> reel frame (only for times inside a kept segment) */
const toReel = (t: number) => {
  const s = PLAN.find((p) => t >= p.a && t < p.b - 0.05);
  return s ? s.from + fr(t - s.a) : null;
};

export const HarshadReel: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* visuals: native 9:16 scenes laid out per segment */}
    {PLAN.map((seg, si) =>
      VSCENES.filter((v) => v.start >= seg.a && v.start < seg.b).map((v, i, arr) => {
        const end = Math.min(arr[i + 1]?.start ?? seg.b, seg.b);
        const from = seg.from + fr(v.start - seg.a);
        return (
          <Sequence key={`${si}-${i}`} from={from} durationInFrames={fr(end - seg.a) - fr(v.start - seg.a)} name={`V ${v.start}s`}>
            <SceneStart value={v.start}>
              <v.C />
            </SceneStart>
          </Sequence>
        );
      }),
    )}

    {/* captions in the centre-lower third, per segment */}
    {PLAN.map((seg, i) => (
      <Sequence key={`c${i}`} from={seg.from} durationInFrames={seg.len} layout="none">
        <Captions t0={seg.a} bottom={470} size={84} />
      </Sequence>
    ))}

    {/* voiceover: each window trimmed straight from the file */}
    {PLAN.map((seg, i) => (
      <Sequence key={`vo${i}`} from={seg.from} durationInFrames={seg.len} layout="none">
        <Audio src={staticFile("voiceover.mp3")} trimBefore={fr(seg.a)} />
      </Sequence>
    ))}

    {/* SFX remapped onto the reel timeline + a whoosh on every jump */}
    {CUES.map((c, i) => {
      const at = toReel(c.t);
      if (at === null) return null;
      return (
        <Sequence key={`s${i}`} from={Math.max(0, at)} durationInFrames={4 * FPS} layout="none">
          <Audio src={staticFile(`sfx/${c.s}.mp3`)} volume={c.v ?? 0.5} />
        </Sequence>
      );
    })}
    {PLAN.slice(1).map((seg, i) => (
      <Sequence key={`j${i}`} from={seg.from - 5} durationInFrames={FPS} layout="none">
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.55} />
      </Sequence>
    ))}

    {/* continuous music bed */}
    <Audio
      src={staticFile("music.mp3")}
      volume={(f) =>
        interpolate(f, [0, 0.8 * FPS, REEL_FRAMES - 4 * FPS, REEL_FRAMES - 3 * FPS, REEL_FRAMES - 15, REEL_FRAMES], [0, 0.14, 0.14, 0.4, 0.4, 0], clamp)
      }
    />
  </AbsoluteFill>
);

export const ReelComposition = () => (
  <Composition id="HarshadReel" component={HarshadReel} durationInFrames={REEL_FRAMES} fps={FPS} width={1080} height={1920} />
);
