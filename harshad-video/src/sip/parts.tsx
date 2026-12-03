/* Characters, phone, charts, captions, HUD for the SIP story. */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import words from "./captions.json";
import { cl, ease, P } from "./fx";

/* ---------------- characters ---------------- */
export type Mood = "happy" | "worried" | "panic" | "calm" | "proud" | "sad" | "think";
export const Dude: React.FC<{
  who: "rahul" | "aman";
  mood?: Mood;
  old?: boolean;
  size?: number;
  look?: number; // pupils -1..1
  noBlink?: boolean;
  style?: React.CSSProperties;
}> = ({ who, mood = "happy", old = false, size = 420, look = 0, style, noBlink }) => {
  const f = useCurrentFrame();
  const shirt = who === "rahul" ? P.rahul : P.aman;
  const shirtDark = who === "rahul" ? "#1590b8" : "#c76f00";
  const skin = who === "rahul" ? "#f2c18f" : "#d99a66";
  const hair = old ? "#c9c9cf" : "#1b1414";
  const seed = who === "rahul" ? 0 : 37;
  const blink = !noBlink && (f + seed) % 96 < 4 ? 0.1 : 1;
  const breathe = 1 + Math.sin((f + seed) / 18) * 0.012;
  const shiver = mood === "panic" ? Math.sin(f * 2.3) * 3 : 0;
  const eyeR = mood === "panic" ? 15 : 11;
  const px = look * 5 + (mood === "worried" || mood === "panic" ? Math.sin(f / 6) * 3 : 0);
  const brow: Record<Mood, number> = { happy: -6, worried: 16, panic: 22, calm: 0, proud: -10, sad: 14, think: 8 };
  const b = brow[mood];
  const mouth: Record<Mood, string> = {
    happy: "M120 232 Q150 262 180 232",
    proud: "M114 228 Q150 276 186 228 Z",
    calm: "M128 236 Q150 250 172 236",
    worried: "M124 246 Q137 236 150 246 Q163 256 176 244",
    panic: "M136 236 Q150 220 164 236 Q164 266 150 268 Q136 266 136 236 Z",
    sad: "M124 252 Q150 230 176 252",
    think: "M132 242 L170 236",
  };
  return (
    <svg viewBox="0 0 300 420" width={size} height={(size * 420) / 300} style={{ overflow: "visible", translate: `${shiver}px 0`, ...style }}>
      <defs>
        <linearGradient id={`sh${who}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={shirt} />
          <stop offset="1" stopColor={shirtDark} />
        </linearGradient>
        <radialGradient id={`sk${who}`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#fff3e0" stopOpacity="0.5" />
          <stop offset="1" stopColor={skin} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g style={{ transformOrigin: "150px 420px", scale: `1 ${breathe}` }}>
        <path d="M40 430 Q44 312 150 300 Q256 312 260 430 Z" fill={`url(#sh${who})`} />
        <path d="M120 300 L150 340 L180 300" fill="none" stroke="#ffffff88" strokeWidth={6} strokeLinejoin="round" />
        <rect x={128} y={250} width={44} height={56} rx={14} fill={skin} />
        {/* head */}
        <ellipse cx={150} cy={170} rx={80} ry={92} fill={skin} />
        <ellipse cx={150} cy={170} rx={80} ry={92} fill={`url(#sk${who})`} />
        <ellipse cx={70} cy={182} rx={12} ry={20} fill={skin} />
        <ellipse cx={230} cy={182} rx={12} ry={20} fill={skin} />
        {/* hair */}
        {who === "rahul" ? (
          <path d="M70 160 Q62 72 150 66 Q238 66 232 158 Q214 112 182 104 Q160 124 118 112 Q92 116 70 160 Z" fill={hair} />
        ) : (
          <g fill={hair}>
            <path d="M72 162 Q66 80 150 70 Q234 76 230 160 Q206 104 150 106 Q100 104 72 162 Z" />
            {[86, 112, 140, 168, 196, 218].map((x, i) => (
              <circle key={i} cx={x} cy={84 + (i % 2) * 10} r={22} />
            ))}
          </g>
        )}
        {old && who === "aman" && <path d="M86 214 Q96 286 150 290 Q204 286 214 214 Q200 252 150 256 Q100 252 86 214 Z" fill="#b7b7bd" />}
        {old && who === "rahul" && (
          <g fill="none" stroke="#2b2b2b" strokeWidth={5}>
            <rect x={96} y={158} width={46} height={34} rx={10} />
            <rect x={158} y={158} width={46} height={34} rx={10} />
            <path d="M142 172 L158 172" />
          </g>
        )}
        {/* brows */}
        <g stroke={old ? "#9a9aa0" : "#1b1414"} strokeWidth={8} strokeLinecap="round">
          <line x1={104} y1={140 - b * 0.2} x2={138} y2={140 + b * 0.5} />
          <line x1={196} y1={140 - b * 0.2} x2={162} y2={140 + b * 0.5} />
        </g>
        {/* eyes */}
        <g style={{ transformOrigin: "150px 176px", scale: `1 ${blink}` }}>
          <ellipse cx={120} cy={176} rx={eyeR + 4} ry={eyeR + 6} fill="#fff" />
          <ellipse cx={180} cy={176} rx={eyeR + 4} ry={eyeR + 6} fill="#fff" />
          <circle cx={120 + px} cy={178} r={eyeR - 3} fill="#1b1414" />
          <circle cx={180 + px} cy={178} r={eyeR - 3} fill="#1b1414" />
          <circle cx={123 + px} cy={174} r={3} fill="#fff" />
          <circle cx={183 + px} cy={174} r={3} fill="#fff" />
        </g>
        <path d="M146 196 Q150 214 158 206" stroke="#00000033" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={mouth[mood]} stroke="#5a1f1f" strokeWidth={7} fill={mood === "proud" || mood === "panic" ? "#5a1f1f" : "none"} strokeLinecap="round" strokeLinejoin="round" />
        {(mood === "happy" || mood === "proud") && (
          <>
            <ellipse cx={98} cy={214} rx={14} ry={8} fill="#ff6b6b44" />
            <ellipse cx={202} cy={214} rx={14} ry={8} fill="#ff6b6b44" />
          </>
        )}
        {(mood === "panic" || mood === "worried") && (
          <path
            d="M220 120 Q232 140 226 152 Q214 156 212 144 Q212 132 220 120 Z"
            fill="#9be7ff"
            style={{ translate: `0 ${(f % 40) * 1.2}px`, opacity: interpolate(f % 40, [0, 30, 40], [1, 1, 0]) }}
          />
        )}
      </g>
    </svg>
  );
};

/* ---------------- phone ---------------- */
export const Phone: React.FC<{ children: React.ReactNode; w?: number; style?: React.CSSProperties; glow?: string }> = ({ children, w = 380, style, glow = "#000" }) => (
  <div
    style={{
      width: w,
      height: w * 2.05,
      borderRadius: w * 0.14,
      background: "#0d0f16",
      padding: w * 0.04,
      boxShadow: `0 40px 90px rgba(0,0,0,0.6), 0 0 60px ${glow}55, inset 0 0 0 3px #2a2f3d`,
      ...style,
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: w * 0.11, overflow: "hidden", background: "#0f1424", position: "relative", fontFamily: "Inter" }}>
      <div style={{ position: "absolute", top: 12, left: "50%", translate: "-50% 0", width: w * 0.28, height: 26, borderRadius: 20, background: "#000", zIndex: 5 }} />
      {children}
    </div>
  </div>
);

/* ---------------- line / area chart ---------------- */
export const LineChart: React.FC<{
  pts: number[];
  w: number;
  h: number;
  progress: number;
  color: string;
  min?: number;
  max?: number;
  fill?: boolean;
  dash?: [number, number]; // index range drawn dashed/grey
  width?: number;
}> = ({ pts, w, h, progress, color, min, max, fill = true, width = 7 }) => {
  const lo = min ?? Math.min(...pts);
  const hi = max ?? Math.max(...pts);
  const X = (i: number) => (i / (pts.length - 1)) * w;
  const Y = (v: number) => h - ((v - lo) / (hi - lo)) * h;
  const n = (pts.length - 1) * Math.max(0, Math.min(1, progress));
  const k = Math.floor(n);
  const frac = n - k;
  const drawn = pts.slice(0, k + 1).map((v, i) => [X(i), Y(v)]);
  if (k < pts.length - 1) drawn.push([X(k + frac), Y(pts[k] + (pts[k + 1] - pts[k]) * frac)]);
  const d = drawn.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [hx, hy] = drawn[drawn.length - 1];
  const id = `lg${color.replace("#", "")}`;
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.45" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <filter id={`gl${id}`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1={0} x2={w} y1={h * g} y2={h * g} stroke="#ffffff14" strokeWidth={2} strokeDasharray="6 10" />
      ))}
      {fill && drawn.length > 1 && <path d={`${d} L${hx} ${h} L0 ${h} Z`} fill={`url(#${id})`} />}
      <path d={d} fill="none" stroke={color} strokeWidth={width * 2.4} opacity={0.35} filter={`url(#gl${id})`} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={width * 3.2} fill={color} opacity={0.3} />
      <circle cx={hx} cy={hy} r={width * 1.5} fill="#fff" />
    </svg>
  );
};

/* ---------------- SIP model (12% p.a., monthly) ---------------- */
export const sipSeries = (pauseFrom = -1, pauseTo = -1) => {
  const r = 0.12 / 12;
  let v = 0;
  const out: number[] = [];
  for (let m = 0; m < 240; m++) {
    if (!(m >= pauseFrom && m < pauseTo)) v += 5000;
    v *= 1 + r;
    if (m % 3 === 2) out.push(v);
  }
  return out; // quarterly, 80 points
};

/* ---------------- captions: pill highlight ---------------- */
type W = { w: string; s: number; e: number; end: boolean; comma: boolean };
const WORDS = words as W[];
const CHUNKS: W[][] = (() => {
  const out: W[][] = [];
  let cur: W[] = [];
  for (const w of WORDS) {
    cur.push(w);
    if (w.end || w.comma || cur.length >= 4) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length) out.push(cur);
  return out;
})();
export const wordAt = (text: string, nth = 1) => {
  let c = 0;
  for (const w of WORDS) if (w.w === text && ++c === nth) return w.s;
  throw new Error(`word ${text} #${nth} not found`);
};

const HL = (w: string) => (/₹|%|\d/.test(w) ? P.gold : /Rahul/.test(w) ? P.rahul : /Aman/.test(w) ? P.aman : /crash|dhadaam|band|rok|dar|laal|girega/i.test(w) ? P.red : P.green);

export const SipCaptions: React.FC<{ bottom?: number; size?: number }> = ({ bottom = 64, size = 62 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    return t >= c[0].s - 0.05 && t < (next ? next[0].s - 0.05 : c[c.length - 1].e + 1.2);
  });
  if (idx < 0) return null;
  const chunk = CHUNKS[idx];
  const sf = (chunk[0].s - 0.05) * fps;
  const k = interpolate(f, [sf, sf + 6], [0, 1], { ...cl, easing: ease });
  return (
    <div style={{ position: "absolute", left: 80, right: 80, bottom, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 10px", translate: `0 ${(1 - k) * 30}px`, opacity: k }}>
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        const col = HL(w.w);
        return (
          <span
            key={i}
            style={{
              fontFamily: "Inter",
              fontWeight: 900,
              fontSize: size,
              padding: "2px 18px 6px",
              borderRadius: 18,
              color: active ? P.ink : P.white,
              background: active ? col : "transparent",
              boxShadow: active ? `0 0 30px ${col}88` : "none",
              textShadow: active ? "none" : "0 4px 18px rgba(0,0,0,0.9), 0 0 4px #000",
              WebkitTextStroke: active ? "0" : "2px rgba(0,0,0,0.6)",
              scale: active ? 1.08 : 1,
              rotate: active ? "-1.5deg" : "0deg",
              display: "inline-block",
            }}
          >
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------------- HUD: year chip + timeline progress ---------------- */
const YEARS: [number, string, string][] = [
  [0, "", P.white],
  [13.7, "2015", P.gold],
  [25.0, "2015 → 2020", P.gold],
  [30.3, "MARCH 2020", P.red],
  [60.1, "2020 → 2021", P.green],
  [74.6, "2022", P.aman],
  [80.9, "2035", P.gold],
  [100.0, "", P.white],
];
export const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = f / fps;
  const i = YEARS.findIndex((y, k) => t >= y[0] && t < (YEARS[k + 1]?.[0] ?? 999));
  const [s, label, col] = YEARS[i];
  const k = interpolate(t, [s, s + 0.35], [0, 1], { ...cl, easing: ease });
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 6, background: "#ffffff12" }}>
        <div style={{ height: "100%", width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${P.rahul}, ${P.gold})`, boxShadow: `0 0 14px ${P.gold}` }} />
      </div>
      {label && (
        <div
          style={{
            position: "absolute",
            top: 44,
            right: 54,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: "Inter",
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: 3,
            color: P.white,
            padding: "10px 24px",
            borderRadius: 999,
            background: "rgba(10,14,30,0.55)",
            border: `2px solid ${col}88`,
            backdropFilter: "blur(10px)",
            opacity: k,
            translate: `${(1 - k) * 40}px 0`,
          }}
        >
          <span style={{ width: 14, height: 14, borderRadius: 7, background: col, boxShadow: `0 0 14px ${col}`, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 10)) }} />
          {label}
        </div>
      )}
      <div style={{ position: "absolute", top: 50, left: 54, fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: "#ffffffaa", letterSpacing: 2 }}>
        <span style={{ color: P.green }}>●</span> @mintwithsid
      </div>
    </>
  );
};
