import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import words from "./captions.json";
import { C, clamp } from "./kit";

type W = { w: string; s: number; e: number; end: boolean; comma: boolean; br?: boolean };
const WORDS = words as W[];

/* Group words into short caption chunks (max 4 words, break on punctuation). */
const CHUNKS: W[][] = (() => {
  const out: W[][] = [];
  let cur: W[] = [];
  for (const w of WORDS) {
    cur.push(w);
    if (w.end || w.comma || w.br || cur.length >= 4) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length) out.push(cur);
  return out;
})();

export const Captions: React.FC<{ t0?: number; bottom?: number; size?: number }> = ({ t0 = 0, bottom = 80, size = 76 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = t0 + f / fps;
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    return t >= c[0].s - 0.05 && t < (next ? next[0].s - 0.05 : c[c.length - 1].e + 1.2);
  });
  if (idx < 0) return null;
  const chunk = CHUNKS[idx];
  const startF = Math.round((chunk[0].s - 0.05 - t0) * fps);
  const pop = interpolate(f, [startF, startF + 5], [0.85, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom,
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "4px 34px",
        scale: pop,
      }}
    >
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.08;
        const spoken = t > w.e;
        return (
          <span
            key={i}
            style={{
              fontFamily: "Inter",
              fontWeight: 900,
              fontSize: size,
              color: active ? C.yellow : spoken ? C.white : "rgba(255,255,255,0.75)",
              WebkitTextStroke: "12px #000",
              paintOrder: "stroke fill",
              textShadow: "0 8px 0 rgba(0,0,0,0.55)",
              scale: active ? 1.14 : 1,
              display: "inline-block",
              margin: active ? "0 10px" : 0,
              rotate: active ? "-2deg" : "0deg",
            }}
          >
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

export const ProgressBar: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: `${(f / durationInFrames) * 100}%`, background: C.mint }} />
  );
};
