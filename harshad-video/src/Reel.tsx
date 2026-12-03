import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SceneTrack } from "./Composition";
import { C, clamp, FPS } from "./kit";
import { Captions } from "./overlay";
import { SoundDesign } from "./sound";
import { Outlined } from "./Thumbnail";

/* Voiceover-time segments kept for the reel. Every segment starts on a scene cut. */
const SEGMENTS: [number, number][] = [
  [0, 20.4], // 1992 hook, Big Bull, formula
  [26.52, 31.5], // ACC ₹200 → ₹9,000
  [46.92, 55.75], // exposed, money gone, crash
  [62.6, 78.92], // 2026: F&O fever, 9/10 lose
  [88.68, 101.5], // the lesson + question + subscribe
];

const PLAN = (() => {
  let at = 0;
  return SEGMENTS.map(([a, b]) => {
    const from = Math.round(at * FPS);
    const len = Math.round((b - a) * FPS);
    at += b - a;
    return { a, from, len };
  });
})();
const REEL_FRAMES = PLAN[PLAN.length - 1].from + PLAN[PLAN.length - 1].len;

const W = 1080;
const VIDEO_TOP = 600;
const VIDEO_SCALE = W / 1920; // 0.5625 → 1080 x 607.5

/* Plays a time-window of the main film (visuals, captions, voice, SFX) */
const Shifted: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>
    {PLAN.map(({ a, from, len }, i) => (
      <Sequence key={i} from={from} durationInFrames={len} layout="none">
        <Sequence from={-Math.round(a * FPS)} layout="none">
          {children}
        </Sequence>
      </Sequence>
    ))}
  </>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const pop = (d: number) =>
    interpolate(f, [d, d + 8], [0.4, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
  const pulse = 1 + Math.sin(f / 9) * 0.015;
  return (
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, height: 430 }}>
      <div
        style={{
          textAlign: "center",
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 92,
          color: C.white,
          WebkitTextStroke: "16px #000",
          paintOrder: "stroke fill",
          scale: pop(0),
          letterSpacing: -1,
        }}
      >
        HISTORY <span style={{ color: C.yellow }}>REPEATS?</span>
      </div>
      <div style={{ position: "relative", height: 260, marginTop: 10, scale: pulse }}>
        <div style={{ position: "absolute", left: 62, top: 0, scale: pop(6) }}>
          <Outlined
            text="1992"
            size={185}
            fill="#ffe14d"
            outlines={[[40, "#000"], [26, "#fff"], [12, "#000"]]}
            style={{ left: 0, top: 0, rotate: "-7deg" }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: W / 2 - 50,
            top: 80,
            fontFamily: "Anton",
            fontSize: 80,
            color: C.white,
            WebkitTextStroke: "12px #000",
            paintOrder: "stroke fill",
            scale: pop(10),
          }}
        >
          vs
        </div>
        <div style={{ position: "absolute", right: 462, top: 0, scale: pop(12) }}>
          <Outlined
            text="2026"
            size={185}
            fill="#ff2d3d"
            outlines={[[40, "#000"], [26, "#fff"], [12, "#000"]]}
            style={{ left: 0, top: 0, rotate: "6deg" }}
          />
        </div>
      </div>
    </div>
  );
};

const ReelProgress: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: VIDEO_TOP + 607 + 18, height: 12, borderRadius: 99, background: "rgba(255,255,255,0.15)" }}>
      <div style={{ height: "100%", width: `${(f / REEL_FRAMES) * 100}%`, borderRadius: 99, background: C.mint }} />
    </div>
  );
};

export const HarshadReel: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#05070f" }}>
      {/* blurred fill background from the same footage */}
      <AbsoluteFill style={{ filter: "blur(40px) brightness(0.45) saturate(1.3)", scale: 1.9 }}>
        <div style={{ position: "absolute", left: (W - 1920) / 2, top: (1920 - 1080) / 2, width: 1920, height: 1080 }}>
          <Shifted>
            <SceneTrack />
          </Shifted>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0.1) 65%, rgba(0,0,0,0.6) 100%)" }} />

      <Hook />

      {/* main 16:9 window */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: VIDEO_TOP,
          width: 1920,
          height: 1080,
          scale: VIDEO_SCALE,
          transformOrigin: "0 0",
          overflow: "hidden",
          boxShadow: "0 0 0 10px #000",
        }}
      >
        <Shifted>
          <SceneTrack />
        </Shifted>
      </div>
      <ReelProgress />

      {/* captions below the window */}
      <div style={{ position: "absolute", left: 0, width: W, top: VIDEO_TOP + 640, height: 290 }}>
        <Shifted>
          <Captions />
        </Shifted>
      </div>

      {/* handle */}
      <div
        style={{
          position: "absolute",
          bottom: 330,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "Inter",
            fontWeight: 900,
            fontSize: 40,
            color: "#06281a",
            background: C.mint,
            padding: "8px 28px",
            borderRadius: 99,
            border: "5px solid #000",
            opacity: interpolate(f, [15, 25], [0, 1], clamp),
          }}
        >
          @mintwithsid
        </span>
      </div>

      {/* audio: voice + SFX follow the cut, music runs continuously */}
      <Shifted>
        <SoundDesign music={false} />
        <Audio src={staticFile("voiceover.mp3")} />
      </Shifted>
      {PLAN.slice(1).map(({ from }, i) => (
        <Sequence key={i} from={Math.max(0, from - 5)} durationInFrames={FPS} layout="none">
          <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.5} />
        </Sequence>
      ))}
      <Audio
        src={staticFile("music.mp3")}
        volume={(fr) =>
          interpolate(fr, [0, 0.8 * FPS, REEL_FRAMES - 4 * FPS, REEL_FRAMES - 3 * FPS, REEL_FRAMES - 15, REEL_FRAMES], [0, 0.14, 0.14, 0.4, 0.4, 0], clamp)
        }
      />
    </AbsoluteFill>
  );
};

export const ReelComposition = () => (
  <Composition id="HarshadReel" component={HarshadReel} durationInFrames={REEL_FRAMES} fps={FPS} width={1080} height={1920} />
);
