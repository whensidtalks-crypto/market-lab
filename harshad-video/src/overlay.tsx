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

export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    return t >= c[0].s - 0.05 && t < (next ? next[0].s - 0.05 : c[c.length - 1].e + 1.2);
  });
  if (idx < 0) return null;
  const chunk = CHUNKS[idx];
  const startF = Math.round((chunk[0].s - 0.05) * fps);
  const pop = interpolate(f, [startF, startF + 5], [0.85, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 420,
        bottom: 80,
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
              fontSize: 76,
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

/* Is the narrator speaking at time t? Returns mouth openness 0..1 */
const mouthAt = (t: number) => {
  for (const w of WORDS) {
    if (t >= w.s && t <= w.e) {
      const local = t - w.s;
      // syllable-like flapping, varied per word
      const rate = 7 + (w.w.length % 3);
      return 0.25 + 0.75 * Math.abs(Math.sin(local * Math.PI * rate * 0.5 + w.s));
    }
  }
  return 0;
};

/* Sid's 2D avatar (stylised from the reference photo), lip-synced to the voiceover. */
export const Avatar: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = f / fps;
  const open = mouthAt(t);
  const speaking = open > 0;
  const blink = f % 100 < 4 ? 0.1 : 1;
  const bob = speaking ? Math.sin(f / 4) * 2.5 : Math.sin(f / 20) * 1;
  const tilt = speaking ? Math.sin(f / 9) * 2 : 0;
  const enter = interpolate(f, [8, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  const exit = interpolate(f, [durationInFrames - 10, durationInFrames], [1, 0], clamp);
  const skin = "#b9825a";
  const hair = "#15110f";
  const shirt = "#94704d";

  return (
    <div
      style={{
        position: "absolute",
        right: 50,
        bottom: 60,
        width: 330,
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        scale: enter * exit,
      }}
    >
      <div
        style={{
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: `9px solid ${C.mint}`,
          boxShadow: speaking ? `0 0 ${30 + open * 25}px rgba(61,220,151,0.8)` : "0 0 18px rgba(61,220,151,0.4)",
          overflow: "hidden",
          background: "radial-gradient(circle at 50% 35%, #dff7ec 0%, #9fdcc0 100%)",
        }}
      >
        <svg viewBox="0 0 400 400" width={282} height={282}>
          <g transform={`translate(0,${bob}) rotate(${tilt},200,300)`}>
            {/* shirt / shoulders */}
            <path d="M40,400 C45,330 110,300 200,298 C290,300 355,330 360,400 Z" fill={shirt} />
            {Array.from({ length: 22 }).map((_, i) => (
              <line key={i} x1={50 + i * 14} y1={318} x2={46 + i * 14} y2={400} stroke="#7d5b3c" strokeWidth={3} opacity={0.6} />
            ))}
            {/* neck + open collar */}
            <rect x={172} y={250} width={56} height={60} fill={skin} />
            <polygon points="168,300 200,352 232,300 216,296 200,330 184,296" fill={skin} />
            <polygon points="150,300 200,355 172,292" fill="#a8835e" />
            <polygon points="250,300 200,355 228,292" fill="#a8835e" />
            <circle cx={200} cy={372} r={6} fill="#4a3424" />
            {/* ears */}
            <ellipse cx={118} cy={178} rx={16} ry={26} fill={skin} />
            <ellipse cx={282} cy={178} rx={16} ry={26} fill={skin} />
            {/* face */}
            <path d="M122,140 C122,80 160,62 200,62 C240,62 278,80 278,140 L278,205 C278,255 245,282 200,284 C155,282 122,255 122,205 Z" fill={skin} />
            {/* beard */}
            <path d="M123,182 C124,240 152,284 200,288 C248,284 276,240 277,182 C268,214 262,238 244,254 C232,264 216,268 200,268 C184,268 168,264 156,254 C138,238 132,214 123,182 Z" fill={hair} />
            <path d="M186,256 Q200,262 214,256 L212,270 Q200,274 188,270 Z" fill={hair} />
            {/* moustache */}
            <path d="M172,224 C184,214 216,214 228,224 C216,221 184,221 172,224 Z" fill={hair} />
            {/* mouth */}
            {open > 0.05 ? (
              <g>
                <ellipse cx={200} cy={238} rx={20} ry={3 + open * 11} fill="#3a1410" />
                <rect x={186} y={232 - open * 2} width={28} height={5} rx={2.5} fill="#f4efe8" />
              </g>
            ) : (
              <path d="M180,233 Q200,248 220,233" stroke="#5a2418" strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
            {/* nose */}
            <path d="M200,160 C196,180 190,192 198,198 C204,200 210,196 208,192" stroke="#8e5d3a" strokeWidth={4} fill="none" strokeLinecap="round" />
            {/* eyes */}
            <ellipse cx={164} cy={156} rx={10} ry={10 * blink} fill="#1a1210" />
            <ellipse cx={236} cy={156} rx={10} ry={10 * blink} fill="#1a1210" />
            {/* eyebrows */}
            <path d="M140,128 Q164,116 186,126" stroke={hair} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M214,126 Q236,116 260,128" stroke={hair} strokeWidth={9} fill="none" strokeLinecap="round" />
            {/* glasses */}
            <rect x={130} y={130} width={68} height={52} rx={12} fill="rgba(255,255,255,0.08)" stroke="#0b0b0b" strokeWidth={10} />
            <rect x={202} y={130} width={68} height={52} rx={12} fill="rgba(255,255,255,0.08)" stroke="#0b0b0b" strokeWidth={10} />
            <rect x={192} y={146} width={16} height={8} fill="#0b0b0b" />
            <line x1={130} y1={146} x2={118} y2={150} stroke="#0b0b0b" strokeWidth={8} />
            <line x1={270} y1={146} x2={282} y2={150} stroke="#0b0b0b" strokeWidth={8} />
            {/* hair: voluminous swept-back quiff */}
            <path d="M118,150 C108,90 140,40 205,34 C255,30 292,58 290,112 C288,130 284,142 280,150 C276,118 262,96 240,90 C214,84 186,92 160,92 C140,94 128,112 124,150 Z" fill={hair} />
            <path d="M150,70 C175,40 235,36 270,62" stroke="#3a302a" strokeWidth={6} fill="none" opacity={0.7} />
          </g>
        </svg>
      </div>
      <div
        style={{
          marginTop: -22,
          background: C.mint,
          color: "#06281a",
          fontFamily: "Inter",
          fontWeight: 900,
          fontSize: 30,
          padding: "6px 20px",
          borderRadius: 99,
          border: "4px solid #06281a",
        }}
      >
        @mintwithsid
      </div>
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
