/* ~31 s Reel: Warren Buffett (1930-2026) - "99% paisa 50 ke BAAD bana". Tribute + compounding lesson, with Sid's avatar.
   1080x1920. Generous safe margins: content lives in x 90-990, y 290-1100; captions ~1120; Sid's circle bottom-left
   (x 75-365, y 1245-1535) clear of the IG right column (x>950, y>1150) and the bottom caption zone (y>1540). */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, Easing, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ExprName, LipSync, SidAvatar } from "../avatar/SidAvatar";
import { Burst, cl, ease, FPS, Grain } from "../sip/fx";
import words from "./captions.json";
import sync from "./lipsync.json";

const C = {
  ink: "#0f1b3d",
  night: "#070b1f",
  gold: "#ffc21a",
  gold2: "#f59e0b",
  orange: "#ff7a00",
  blue: "#1d6bff",
  red: "#ff2d55",
  green: "#10b26c",
  purple: "#7b4dff",
  cream: "#fff8ee",
  sand: "#f6ead6",
};
const fr = (s: number) => Math.round(s * FPS);
const END = 43.0;
const TOTAL = fr(END);
const back = Easing.bezier(0.34, 1.45, 0.64, 1);
const M = 90; // side margin

/* ---------- timeline (seconds in the voiceover) ---------- */
const T = {
  pct: 1.77, baad: 3.45, s2: 4.28, buffett: 5.58, n96: 7.23, s3: 8.6, b160: 9.29, sabak: 11.3,
  s4: 12.17, a30: 13.52, m1: 14.59, a56: 16.01, phir: 17.69, rocket: 18.36, jaadu: 21.24,
  sc: 22.97, cf30: 23.64, cf60: 25.01, cf12: 26.36,
  s5: 27.61, nahi: 28.26, tha: 28.88, time: 29.66, s6: 30.27, sd: 32.92, dim: 34.03, hai: 35.24,
  s7: 36.26, chhota: 36.92, roko: 37.88, aap: 38.46, cmt: 40.02, s8: 40.75,
};
const CUTS = [T.s2, T.s3, T.s4, T.sc, T.s5, T.s6, T.sd, T.s7, T.s8];
const SOFT = [T.s2, T.s8]; // gentle flash cuts (tribute moments)
const HITS = [0, T.pct, T.baad, T.n96, T.b160, T.sabak, T.a30, T.a56, T.rocket, T.jaadu, T.cf30, T.cf60, T.cf12, T.nahi, T.time, T.s6 + 0.1, T.dim, T.hai, T.s7 + 0.1, T.roko, T.cmt];
const punchAt = (t: number) => HITS.reduce((a, h) => a + (t >= h ? 0.045 * Math.exp(-(t - h) * 9) : 0), 0);

/* ---------- net worth by age, $B (approx: Housel / Forbes / Bloomberg) ---------- */
const NW: [number, number][] = [
  [11, 0.000000115], [26, 0.00014], [30, 0.001], [43, 0.034], [47, 0.067], [52, 0.376], [56, 1.4], [59, 3.8], [63, 8.3], [66, 16.5], [69, 36], [78, 62], [83, 58.5], [88, 84], [92, 118], [94, 145], [96, 160],
];
const nwAt = (age: number) => {
  if (age <= NW[0][0]) return NW[0][1];
  for (let i = 1; i < NW.length; i++) {
    const [a1, v1] = NW[i];
    const [a0, v0] = NW[i - 1];
    if (age <= a1) {
      const k = (age - a0) / (a1 - a0);
      /* log interpolation inside a segment = smooth compounding look */
      return Math.exp(Math.log(v0) + (Math.log(v1) - Math.log(v0)) * k);
    }
  }
  return NW[NW.length - 1][1];
};
const usd = (b: number) => (b < 0.001 ? `$${Math.round(b * 1e9).toLocaleString("en-US")}` : b < 1 ? `$${(b * 1000).toFixed(b < 0.01 ? 1 : 0)}M` : `$${b.toFixed(b < 10 ? 1 : 0)}B`);

/* ---------- Sid's camera rig ---------- */
type Rig = { hx: number; hy: number; s: number; r: number };
const HEAD = { x: 545, y: 795 };
const MODE: Record<string, Rig> = {
  off: { hx: 220, hy: 1410, s: 0.32, r: 1 },
  circle: { hx: 220, hy: 1410, s: 0.32, r: 145 },
  hero: { hx: 540, hy: 1545, s: 0.76, r: 1900 },
};
const RIG: [number, keyof typeof MODE][] = [[0, "off"], [T.s2 + 0.5, "circle"], [T.s7, "hero"], [T.s8, "off"]];
const rigAt = (t: number): Rig & { circ: number; hero: number } => {
  let i = 0;
  while (i + 1 < RIG.length && t >= RIG[i + 1][0]) i++;
  const [t0, m] = RIG[i];
  const prev = i > 0 ? MODE[RIG[i - 1][1]] : MODE[m];
  const cur = MODE[m];
  const k = i === 0 ? 1 : interpolate(t, [t0, t0 + 0.55], [0, 1], { ...cl, easing: back });
  const kr = i === 0 ? 1 : interpolate(t, [t0, t0 + 0.45], [0, 1], { ...cl, easing: ease });
  const L = (a: number, b: number) => a + (b - a) * k;
  const r = Math.exp(Math.log(prev.r) + (Math.log(cur.r) - Math.log(prev.r)) * kr);
  return { hx: L(prev.hx, cur.hx), hy: L(prev.hy, cur.hy), s: L(prev.s, cur.s), r, circ: interpolate(r, [170, 700], [1, 0], cl), hero: m === "hero" ? k : 0 };
};
const EXPR_AT: [number, ExprName][] = [
  [0, "serious"], [T.s3, "raise"], [T.a30, "bright"], [T.phir, "raise"], [T.rocket, "excited"], [T.sc, "raise"], [T.cf12, "concern"], [T.s5, "skeptic"], [T.time, "bright"], [T.sd, "serious"], [T.hai, "bright"], [T.s7, "excited"],
];
const exprAt = (_p: number, t: number) => [...EXPR_AT].reverse().find(([s]) => t >= s)?.[1];

/* ---------- building blocks ---------- */
const Pop: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties; from?: number; damping?: number }> = ({ at = 0, children, style, from = 0.4, damping = 11 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping, stiffness: 190, mass: 0.7 } });
  return <div style={{ scale: from + (1 - from) * s, opacity: interpolate(s, [0, 0.25], [0, 1], cl), ...style }}>{children}</div>;
};
const Sticker = (c: string, d = 8, ink = C.ink, sw = 3): React.CSSProperties => ({ color: c, textShadow: `0 ${d}px 0 ${ink}`, WebkitTextStroke: `${sw}px ${ink}`, paintOrder: "stroke fill" });
const Head: React.FC<{ lines: [string, string, number?][]; at?: number; top?: number; left?: number; width?: number; ink?: string; center?: boolean }> = ({ lines, at = 0, top = 300, left = M, width = 900, ink = C.ink, center }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left, top, width, fontFamily: "Anton", lineHeight: 1, letterSpacing: 1, textAlign: center ? "center" : "left" }}>
      {lines.map(([txt, col, size = 112], i) => {
        const s = spring({ frame: f - at - i * 3, fps, config: { damping: 12, stiffness: 210, mass: 0.6 } });
        const breathe = 1 + 0.01 * Math.sin((f + i * 9) / 9);
        return (
          <div key={i} style={{ transformOrigin: center ? "center" : "left center", translate: `${(1 - s) * (center ? 0 : -380)}px ${(1 - s) * (center ? 80 : 0)}px`, scale: `${(0.6 + 0.4 * s) * breathe * (1 + (1 - s) * 0.25)} ${(0.6 + 0.4 * s) * breathe}`, opacity: interpolate(s, [0, 0.2], [0, 1], cl), fontSize: size, ...Sticker(col, 8, ink) }}>
            {txt}
          </div>
        );
      })}
    </div>
  );
};
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; at?: number; pad?: number }> = ({ children, style, at = 0, pad = 36 }) => (
  <Pop at={at} from={0.75} damping={14} style={{ position: "absolute", left: M, right: M, ...style }}>
    <div style={{ background: "#fff", borderRadius: 40, border: `5px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}, 0 30px 60px #0f1b3d22`, padding: pad, position: "relative", overflow: "hidden" }}>{children}</div>
  </Pop>
);
const Chip: React.FC<{ color: string; children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ color, children, style, dark }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 26px", borderRadius: 999, background: color, color: dark ? C.ink : "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 34, letterSpacing: 1, border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);
const Stamp: React.FC<{ at: number; text: string; color?: string; rot?: number; size?: number; style?: React.CSSProperties; dark?: boolean }> = ({ at, text, color = C.red, rot = -10, size = 90, style, dark }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...cl, easing: ease });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: 2.1 - 1.1 * k, opacity: k, ...style }}>
      <div style={{ fontFamily: "Anton", fontSize: size, color: dark ? C.ink : "#fff", background: color, padding: "4px 28px", borderRadius: 18, border: `6px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, letterSpacing: 2, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};
const Shake: React.FC<{ at: number; dur?: number; amp?: number; children: React.ReactNode }> = ({ at, dur = 12, amp = 14, children }) => {
  const f = useCurrentFrame();
  const k = f >= at && f < at + dur ? 1 - (f - at) / dur : 0;
  return <AbsoluteFill style={{ translate: `${(random(`sx${f}`) - 0.5) * amp * 2 * k}px ${(random(`sy${f}`) - 0.5) * amp * 2 * k}px`, rotate: `${(random(`sr${f}`) - 0.5) * 1.6 * k}deg` }}>{children}</AbsoluteFill>;
};
const Glitch: React.FC<{ text: string; size: number; color: string; ink?: string; style?: React.CSSProperties }> = ({ text, size, color, ink = C.ink, style }) => {
  const f = useCurrentFrame();
  const j = Math.floor(f / 3);
  const on = random(`gon${j}`) < 0.4;
  const dx = on ? (random(`gdx${j}`) - 0.5) * 20 : 4;
  return (
    <div style={{ position: "relative", fontFamily: "Anton", fontSize: size, lineHeight: 1, whiteSpace: "nowrap", ...style }}>
      <div style={{ position: "absolute", left: dx, top: 0, color: "#22d3ff", opacity: 0.7 }}>{text}</div>
      <div style={{ position: "absolute", left: -dx, top: 0, color: "#ff2d9a", opacity: 0.7 }}>{text}</div>
      <div style={{ position: "relative", ...Sticker(color, 10, ink, 4) }}>{text}</div>
    </div>
  );
};
/* rising gold dust + soft bokeh */
const Dust: React.FC<{ n?: number; seed?: string; color?: string; opacity?: number; bokeh?: boolean }> = ({ n = 26, seed = "d", color = C.gold, opacity = 1, bokeh }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}${k}${i}`);
        const sp = 1.2 + r("s") * 2.6;
        const y = 1950 - ((f * sp + r("y") * 2100) % 2100);
        const x = r("x") * 1080 + Math.sin(f / 30 + i) * 30;
        const big = bokeh && i % 4 === 0;
        const sz = big ? 50 + r("z") * 70 : 4 + r("z") * 9;
        const tw = 0.45 + 0.55 * Math.abs(Math.sin(f / 9 + i * 1.7));
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: sz, height: sz, borderRadius: "50%", background: big ? `radial-gradient(circle, ${color}55, ${color}00 70%)` : color, boxShadow: big ? undefined : `0 0 ${sz * 2}px ${color}`, opacity: big ? 0.6 : tw }} />;
      })}
    </AbsoluteFill>
  );
};
const Sparkles: React.FC<{ n?: number; seed?: string }> = ({ n = 12, seed = "spk" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }).map((_, i) => {
        const x = M + random(`${seed}x${i}`) * (1080 - 2 * M);
        const y = 300 + random(`${seed}y${i}`) * 820;
        const tw = Math.max(0, Math.sin(f / 7 + i * 2.1));
        return (
          <svg key={i} width={40} height={40} viewBox="0 0 40 40" style={{ position: "absolute", left: x, top: y, scale: 0.3 + tw, opacity: tw, rotate: `${f * 2}deg` }}>
            <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" fill={i % 3 ? C.gold : "#fff"} />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- backgrounds ---------- */
const NightBg: React.FC<{ cx?: number; cy?: number }> = ({ cx = 700, cy = 640 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${cx}px ${cy}px, #23306b 0%, #111a44 38%, ${C.night} 80%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 0.35}deg at ${cx}px ${cy}px, #ffc21a1c 0deg 7deg, transparent 7deg 15deg)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${cx}px ${cy}px, #ffc21a40 0%, transparent 32%)` }} />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(#ffffff14 2px, transparent 2px)", backgroundSize: "46px 46px", backgroundPosition: `0 ${(-f * 0.5) % 46}px` }} />
    </AbsoluteFill>
  );
};
const Bg: React.FC<{ tint?: string; burst?: string; cx?: string; cy?: string }> = ({ tint = C.sand, burst, cx = "50%", cy = "42%" }) => {
  const f = useCurrentFrame();
  const blobs = [
    [16, 24, 560, C.gold],
    [84, 38, 620, C.blue],
    [26, 80, 560, C.orange],
    [80, 88, 480, C.purple],
  ] as const;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(168deg, ${C.cream} 0%, ${tint} 100%)`, overflow: "hidden" }}>
      {burst && <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 0.5}deg at ${cx} ${cy}, ${burst}26 0deg 8deg, transparent 8deg 16deg)` }} />}
      {burst && <AbsoluteFill style={{ background: `radial-gradient(circle at ${cx} ${cy}, #ffffffee 0%, #ffffff00 42%)` }} />}
      {blobs.map(([x, y, r, c], i) => (
        <div key={i} style={{ position: "absolute", left: `${x + Math.sin(f / 60 + i) * 4}%`, top: `${y + Math.cos(f / 75 + i * 2) * 3}%`, width: r, height: r, marginLeft: -r / 2, marginTop: -r / 2, borderRadius: "50%", background: c, opacity: 0.12, filter: "blur(70px)" }} />
      ))}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${C.ink}1c 2.5px, transparent 2.5px)`, backgroundSize: "44px 44px", backgroundPosition: `0 ${(f * 0.6) % 44}px`, opacity: 0.6 }} />
    </AbsoluteFill>
  );
};

/* Buffett cut-out with rim light, Ken Burns drift and optional bottom fade */
const Buffett: React.FC<{ src: "dark" | "beige"; h: number; left: number; top: number; glow?: string; fade?: boolean; drift?: number; enter?: number }> = ({ src, h, left, top, glow = C.gold, fade, drift = 0.05, enter = -30 }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const ar = src === "dark" ? 700 / 872 : 1009 / 1189;
  const w = h * ar;
  const s = spring({ frame: f - enter, fps, config: { damping: 15, stiffness: 120 } });
  const kb = 1 + drift * (f / durationInFrames);
  return (
    <div style={{ position: "absolute", left, top, width: w, height: h, transformOrigin: "50% 100%", scale: (0.85 + 0.15 * s) * kb, opacity: Math.min(1, s * 1.6), translate: `${Math.sin(f / 40) * 6}px ${(1 - s) * 80}px` }}>
      <Img
        src={staticFile(`buffett/${src}-cut.png`)}
        style={{
          width: "100%",
          height: "100%",
          filter: `drop-shadow(0 0 2px ${glow}) drop-shadow(0 0 26px ${glow}88)`,
          WebkitMaskImage: fade ? "linear-gradient(to bottom, #000 78%, transparent 100%)" : undefined,
          maskImage: fade ? "linear-gradient(to bottom, #000 78%, transparent 100%)" : undefined,
        }}
      />
    </div>
  );
};

/* ================= shots (local frame 0 = shot start) ================= */

/* S1 HOOK: dark, cinematic, everything on screen from frame 0 */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const pct = fr(T.pct), baad = fr(T.baad);
  const fill = interpolate(f, [pct - 6, baad + 4], [0.08, 1], { ...cl, easing: ease });
  const pulse = 1 + 0.06 * Math.exp(-Math.max(0, f - pct) / 6) * (f >= pct ? 1 : 0);
  const RX0 = M, RW = 850, R = (a: number) => RX0 + (a / 96) * RW;
  return (
    <AbsoluteFill>
      <NightBg cx={790} cy={560} />
      <Dust n={30} seed="hook" bokeh />
      <Buffett src="dark" h={730} left={548} top={390} fade drift={0.07} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, #070b1fcc 0%, #070b1f55 38%, transparent 60%)" }} />
      <Shake at={baad} dur={12} amp={12}>
        <div style={{ position: "absolute", left: M, top: 300, fontFamily: "Inter", fontWeight: 900, fontSize: 40, lineHeight: 1.15, color: "#fff", letterSpacing: 1, width: 470 }}>
          DUNIYA KE SABSE <span style={{ color: C.gold }}>BADE INVESTOR</span> KA
        </div>
        <div style={{ position: "absolute", left: M - 6, top: 400, scale: pulse, transformOrigin: "left center" }}>
          <Glitch text="99%" size={226} color={C.gold} ink="#000" />
        </div>
        <div style={{ position: "absolute", left: M, top: 670, fontFamily: "Anton", fontSize: 104, lineHeight: 1, whiteSpace: "nowrap", ...Sticker("#fff", 8, "#000", 3) }}>
          PAISA <span style={{ color: C.gold }}>50 KE</span>
        </div>
        <div style={{ position: "absolute", left: M, top: 800, fontFamily: "Anton", fontSize: 168, lineHeight: 1, whiteSpace: "nowrap", ...Sticker(f >= baad ? C.red : "#fff", 10, "#000", 4) }}>BAAD!</div>
        {f >= baad && (
          <svg width={300} height={40} style={{ position: "absolute", left: M + 4, top: 985 }}>
            <path d="M5 25 Q150 5 295 22" fill="none" stroke={C.red} strokeWidth={12} strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - interpolate(f, [baad, baad + 8], [0, 1], cl))} />
          </svg>
        )}
      </Shake>
      <Burst at={baad} x={340} y={900} color={C.gold} n={30} spread={460} />
      {/* age ruler: 0 -> 96, the gold part (50-96) is where 99% of the wealth came */}
      <div style={{ position: "absolute", left: 0, top: 1280, width: 1080, height: 120 }}>
        <div style={{ position: "absolute", left: R(0), width: RW, top: 40, height: 34, borderRadius: 17, background: "#ffffff22", border: "3px solid #ffffff55" }} />
        <div style={{ position: "absolute", left: R(50), width: (R(96) - R(50)) * fill, top: 40, height: 34, borderRadius: 17, background: `linear-gradient(90deg, ${C.gold2}, ${C.gold})`, boxShadow: `0 0 30px ${C.gold}aa`, border: "3px solid #000" }} />
        {[0, 11, 30, 50, 96].map((a) => (
          <div key={a} style={{ position: "absolute", left: R(a) - 40, width: 80, top: 82, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 26, color: a === 50 ? C.gold : "#ffffffaa" }}>
            {a}
          </div>
        ))}
        <div style={{ position: "absolute", left: R(50) - 2, top: 22, width: 4, height: 70, background: C.gold }} />
        <div style={{ position: "absolute", left: R(0), top: -8, fontFamily: "Inter", fontWeight: 900, fontSize: 26, color: "#ffffffaa", letterSpacing: 2 }}>UMAR →</div>
        <div style={{ position: "absolute", left: R(73) - 110, width: 220, top: -14, textAlign: "center", fontFamily: "Anton", fontSize: 44, color: C.gold, opacity: fill }}>99% DAULAT</div>
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/* S2 TRIBUTE: framed portrait, black & white blooming into colour */
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n96 = fr(T.n96) - fr(T.s2);
  const col = interpolate(f, [8, 60], [1, 0], { ...cl, easing: ease });
  const s = spring({ frame: f, fps, config: { damping: 16, stiffness: 110 } });
  const glow = 0.5 + 0.5 * Math.sin(f / 10);
  return (
    <AbsoluteFill>
      <Bg tint="#f1dfbf" burst={C.gold} cy="30%" />
      <Dust n={18} seed="trib" color={C.gold2} opacity={0.7} />
      <div style={{ position: "absolute", left: 306, top: 306, width: 468, height: 482, scale: 0.88 + 0.12 * s, rotate: `${(1 - s) * -4}deg`, opacity: Math.min(1, s * 1.5) }}>
        <div style={{ position: "absolute", inset: -26, borderRadius: 34, background: `linear-gradient(135deg, #ffe08a, ${C.gold2} 45%, #b46a00 70%, #ffd25c)`, border: `5px solid ${C.ink}`, boxShadow: `0 14px 0 ${C.ink}, 0 0 ${60 + glow * 40}px ${C.gold}99` }} />
        <div style={{ position: "absolute", inset: -8, borderRadius: 22, border: `4px solid ${C.ink}`, background: "#fff" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: 18, overflow: "hidden" }}>
          <Img src={staticFile("buffett/beige.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", filter: `grayscale(${col}) contrast(${1 + col * 0.1})`, scale: 1.05 + f * 0.0012 }} />
          <AbsoluteFill style={{ background: `linear-gradient(115deg, transparent ${20 + f * 0.9}%, #ffffff55 ${26 + f * 0.9}%, transparent ${32 + f * 0.9}%)` }} />
        </div>
      </div>
      <Pop at={4} from={0.5} style={{ position: "absolute", left: M - 4, top: 310, rotate: "-7deg" }}>
        <div style={{ width: 170, borderRadius: 26, overflow: "hidden", border: `5px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, background: "#fff", textAlign: "center" }}>
          <div style={{ background: C.ink, color: C.gold, fontFamily: "Anton", fontSize: 36, padding: "4px 0", letterSpacing: 4 }}>DEC</div>
          <div style={{ fontFamily: "Anton", fontSize: 110, color: C.ink, lineHeight: 1.08 }}>1</div>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: M, right: M, top: 1030, display: "flex", justifyContent: "center" }}>
        <Pop at={n96} from={0.3} damping={9}>
          <Chip color={C.gold} dark style={{ fontSize: 40, padding: "6px 30px" }}>96 SAAL KI UMAR</Chip>
        </Pop>
      </div>
      <div style={{ position: "absolute", left: M, right: M, top: 850, textAlign: "center" }}>
        <Pop at={fr(T.buffett) - fr(T.s2)} from={0.6}>
          <div style={{ fontFamily: "Anton", fontSize: 112, lineHeight: 1, letterSpacing: 3, ...Sticker(C.ink, 0, C.ink, 0) }}>WARREN BUFFETT</div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, marginTop: 14 }}>
            <div style={{ width: 70, height: 4, background: C.gold2 }} />
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: C.gold2, letterSpacing: 4 }}>1930 – 2026</div>
            <div style={{ width: 70, height: 4, background: C.gold2 }} />
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

/* S3 LEGACY: $160B counter */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const b = fr(T.b160) - fr(T.s3), sab = fr(T.sabak) - fr(T.s3);
  const v = interpolate(f, [b - 6, b + 30], [0, 160], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Bg tint="#ffeccc" burst={C.gold} cy="38%" />
      <Sparkles n={14} seed="s3" />
      <Buffett src="beige" h={560} left={530} top={560} drift={0.04} enter={-4} />
      <Shake at={b + 30} dur={10} amp={10}>
        <Head lines={[["PEECHHE CHHOD GAYE", C.blue, 92]]} top={300} />
        <div style={{ position: "absolute", left: M - 4, top: 410 }}>
          <div style={{ fontFamily: "Anton", fontSize: 250, lineHeight: 1, whiteSpace: "nowrap", ...Sticker(C.gold, 14, C.ink, 5) }}>${Math.round(v)}B</div>
        </div>
        <Pop at={b + 26} from={0.5} style={{ position: "absolute", left: M, top: 690 }}>
          <div style={{ background: "#fff", border: `4px solid ${C.ink}`, borderRadius: 24, boxShadow: `0 8px 0 ${C.ink}`, padding: "14px 22px", fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: C.ink, lineHeight: 1.3, width: 400 }}>
            Bloomberg est. <span style={{ color: C.gold2 }}>~$160B</span>
            <br />
            Forbes: <span style={{ color: C.gold2 }}>$157.5B</span>
          </div>
        </Pop>
      </Shake>
      <Burst at={b + 30} x={330} y={530} color={C.gold} n={34} spread={520} />
      <Stamp at={sab} text="+ EK SABAK" color={C.red} rot={-6} size={84} style={{ left: M + 10, top: 880 }} />
      {f >= sab && (
        <svg width={120} height={110} viewBox="0 0 120 110" style={{ position: "absolute", left: 430, top: 1000, rotate: "-20deg", opacity: interpolate(f, [sab + 4, sab + 10], [0, 1], cl), translate: `0 ${Math.sin(f / 4) * 8}px` }}>
          <path d="M10 10 Q90 10 90 80 M70 60 L90 90 L110 58" fill="none" stroke={C.ink} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/* S4 THE CHART: flat for 56 years ... then the rocket */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const t = T.s4 + f / FPS;
  const age =
    t < T.a56 + 0.3
      ? interpolate(t, [T.s4, T.a56 + 0.3], [11, 56], { ...cl, easing: Easing.bezier(0.3, 0, 0.3, 1) })
      : interpolate(t, [T.rocket - 0.35, T.rocket + 0.9], [56, 96], { ...cl, easing: Easing.bezier(0.55, 0, 0.75, 0.6) });
  const W = 780, H = 400, A0 = 10, A1 = 97, VMAX = 170;
  const X = (a: number) => ((a - A0) / (A1 - A0)) * W;
  const Y = (v: number) => H - (v / VMAX) * H;
  const pts: [number, number][] = [];
  for (let a = 11; a <= age; a += 0.25) pts.push([X(a), Y(nwAt(a))]);
  pts.push([X(age), Y(nwAt(age))]);
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const tip = pts[pts.length - 1];
  const prev = pts[Math.max(0, pts.length - 4)];
  const ang = (Math.atan2(tip[1] - prev[1], tip[0] - prev[0]) * 180) / Math.PI;
  const rocketOn = t >= T.rocket - 0.35;
  const after50: [number, number][] = pts.filter(([x]) => x >= X(50));
  const gold = interpolate(t, [T.rocket + 0.5, T.rocket + 0.9], [0, 1], cl);
  const pin = (at: number) => interpolate(t, [at, at + 0.25], [0, 1], { ...cl, easing: back });
  const dim = rocketOn ? 0.35 : 1;
  const PINS: [number, number, string, string, number][] = [
    [11, T.s4, "11 SAAL", "Pehla share · $114", 300],
    [30, T.a30, "30 SAAL", "$1 MILLION", 190],
    [56, T.a56, "56 SAAL", "$1.4 BILLION", 80],
  ];
  const big = age > 60;
  return (
    <AbsoluteFill>
      <Bg tint="#e6efff" />
      <Shake at={fr(T.rocket - T.s4)} dur={20} amp={10}>
        <Head lines={[["UMAR vs DAULAT", C.ink, 100]]} top={300} />
        <Card at={0} style={{ top: 440 }} pad={30}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 14 }}>
            <div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 26, color: "#0f1b3d88", letterSpacing: 2 }}>BUFFETT KI NET WORTH</div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: C.blue }}>UMAR {Math.floor(age)}</div>
            </div>
            <div style={{ fontFamily: "Anton", fontSize: big ? 88 : 72, color: big ? C.gold2 : C.ink, lineHeight: 1, scale: 1 + punchAt(t) * 2 }}>{usd(nwAt(age))}</div>
          </div>
          <div style={{ position: "relative", height: H + 50, marginLeft: 10 }}>
            <svg width={W} height={H} style={{ overflow: "visible", position: "absolute", left: 0, top: 0 }}>
              <defs>
                <linearGradient id="g50" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={C.gold} stopOpacity={0.85} />
                  <stop offset="1" stopColor={C.gold} stopOpacity={0.15} />
                </linearGradient>
              </defs>
              {[0.25, 0.5, 0.75].map((g) => (
                <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} stroke={C.ink} strokeOpacity={0.08} strokeWidth={3} strokeDasharray="10 12" />
              ))}
              {[0, 80, 160].map((v) => (
                <text key={v} x={W + 8} y={Y(v) + 8} fontFamily="Inter" fontWeight={900} fontSize={22} fill="#0f1b3d77">${v}B</text>
              ))}
              <line x1={0} x2={W} y1={H} y2={H} stroke={C.ink} strokeWidth={4} />
              {/* age-50 line */}
              <line x1={X(50)} x2={X(50)} y1={0} y2={H} stroke={C.red} strokeWidth={4} strokeDasharray="12 10" opacity={rocketOn ? 1 : 0.35} />
              {after50.length > 1 && gold > 0 && <path d={`M${X(50)} ${H} ${after50.map(([x, y]) => `L${x} ${y}`).join(" ")} L${tip[0]} ${H} Z`} fill="url(#g50)" opacity={gold} />}
              <path d={path} fill="none" stroke={big ? C.gold2 : C.blue} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
              {!rocketOn && <circle cx={tip[0]} cy={tip[1]} r={14} fill={C.blue} stroke="#fff" strokeWidth={5} />}
            </svg>
            {/* milestone pins */}
            {PINS.map(([a, at, k, v, hy], i) => {
              const p = pin(at);
              if (p <= 0) return null;
              return (
                <div key={i} style={{ opacity: dim }}>
                  <div style={{ position: "absolute", left: X(a) - 2, top: H - hy + 60, width: 4, height: (hy - 60) * Math.min(1, p), background: C.ink, opacity: 0.5 }} />
                  <div style={{ position: "absolute", left: Math.max(-4, X(a) - 30), top: H - hy - 8, scale: p, transformOrigin: "left bottom", background: "#fff", border: `4px solid ${C.ink}`, borderRadius: 18, boxShadow: `0 6px 0 ${C.ink}`, padding: "6px 14px", whiteSpace: "nowrap" }}>
                    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 20, color: C.blue, letterSpacing: 1 }}>{k}</div>
                    <div style={{ fontFamily: "Anton", fontSize: 36, color: C.ink, lineHeight: 1.05 }}>{v}</div>
                  </div>
                  <div style={{ position: "absolute", left: X(a) - 10, top: H - 10, width: 20, height: 20, borderRadius: 10, background: C.orange, border: `4px solid ${C.ink}` }} />
                </div>
              );
            })}
            {rocketOn && (
              <div style={{ position: "absolute", left: tip[0] - 45, top: tip[1] - 45, width: 90, height: 90, rotate: `${ang + 45}deg` }}>
                <svg viewBox="0 0 100 100" width={90} height={90} style={{ overflow: "visible" }}>
                  <path d={`M18 82 L${6 - random(`fl${f}`) * 14} ${94 + random(`fl2${f}`) * 14} L30 90 Z`} fill={C.orange} />
                  <path d="M20 80 C30 50 55 25 90 10 C75 45 50 70 20 80 Z" fill="#fff" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
                  <circle cx={62} cy={38} r={9} fill={C.blue} stroke={C.ink} strokeWidth={4} />
                  <path d="M30 62 L14 60 L22 48 Z M38 70 L40 86 L52 78 Z" fill={C.red} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
                </svg>
              </div>
            )}
            {[11, 30, 50, 56, 96].map((a) => (
              <div key={a} style={{ position: "absolute", left: X(a) - 30, width: 60, top: H + 12, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 24, color: a === 50 ? C.red : "#0f1b3d99" }}>
                {a}
              </div>
            ))}
            {t >= T.jaadu - 0.2 && (
              <>
                <div style={{ position: "absolute", left: X(84), top: 0, width: X(96) - X(84) + 12, height: H, borderRadius: 12, background: `${C.gold}55`, border: `4px dashed ${C.gold2}`, opacity: interpolate(t, [T.jaadu - 0.2, T.jaadu + 0.1], [0, 0.6 + 0.4 * Math.sin(f / 4)], cl) }} />
                <div style={{ position: "absolute", left: X(84) - 410, top: 34, scale: interpolate(t, [T.jaadu, T.jaadu + 0.25], [0, 1], { ...cl, easing: back }), transformOrigin: "right center", rotate: "-3deg" }}>
                  <Chip color={C.red} style={{ fontSize: 28 }}>AAKHRI 12 SAAL: +~$100B</Chip>
                </div>
              </>
            )}
            {gold > 0 && (
              <div style={{ position: "absolute", left: X(62), top: H - 180, scale: 0.6 + 0.4 * gold, opacity: gold, rotate: "-6deg" }}>
                <Chip color={C.gold} dark style={{ fontSize: 32 }}>99% YAHAN BANA</Chip>
              </div>
            )}
          </div>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 20, color: "#0f1b3d77", marginTop: 4 }}>Approx. net worth by age · Housel / Forbes / Bloomberg</div>
        </Card>
      </Shake>
      {rocketOn && <Burst at={fr(T.rocket + 0.9 - T.s4)} x={M + 40 + X(96)} y={560} color={C.gold} n={30} spread={380} />}
    </AbsoluteFill>
  );
};

/* S5 GENIUS? no. TIME. */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nahi = fr(T.nahi) - fr(T.s5), tha = fr(T.tha) - fr(T.s5), tm = fr(T.time) - fr(T.s5);
  const strike = interpolate(f, [nahi, nahi + 7], [0, 1], { ...cl, easing: ease });
  const ts = spring({ frame: f - tm, fps, config: { damping: 9, stiffness: 170 } });
  const flip = interpolate(f, [tha, tha + 20], [0, 180], { ...cl, easing: ease }) + Math.max(0, f - tha - 20) * 0.6;
  return (
    <AbsoluteFill>
      <Bg tint="#fff1d6" burst={f >= tm ? C.gold : undefined} cy="48%" />
      {f >= tm && <Sparkles n={14} seed="tm" />}
      <Head lines={[["ASLI SECRET?", C.blue, 104]]} top={300} />
      <div style={{ position: "absolute", left: M, top: 440, opacity: interpolate(f, [tha, tha + 12], [1, 0.35], cl), scale: interpolate(f, [tha, tha + 12], [1, 0.8], cl), transformOrigin: "left center" }}>
        <Pop at={0} from={0.5}>
          <div style={{ position: "relative", display: "inline-block", fontFamily: "Anton", fontSize: 190, lineHeight: 1, ...Sticker(C.ink, 0, C.ink, 0), color: "#0f1b3d" }}>
            GENIUS
            <svg width={620} height={200} style={{ position: "absolute", left: -20, top: 0, overflow: "visible" }}>
              <path d="M0 120 L600 70" stroke={C.red} strokeWidth={26} strokeLinecap="round" strokeDasharray={610} strokeDashoffset={610 * (1 - strike)} />
            </svg>
          </div>
        </Pop>
        {f >= nahi && <Stamp at={nahi + 2} text="NAHI!" color={C.red} rot={8} size={70} style={{ left: 540, top: -30 }} />}
      </div>
      {f >= tha - 4 && (
        <div style={{ position: "absolute", left: M, top: 700, display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ scale: f >= tm ? 0.4 + 0.6 * ts : 0.55, opacity: f >= tm ? 1 : interpolate(f, [tha - 4, tha + 4], [0, 0.35], cl), transformOrigin: "left center" }}>
            <div style={{ fontFamily: "Anton", fontSize: 300, lineHeight: 1, ...Sticker(C.gold, 16, C.ink, 6) }}>TIME</div>
          </div>
          <div style={{ rotate: `${flip}deg`, scale: f >= tm ? 1 + 0.12 * Math.exp(-(f - tm) / 5) : 0.8 }}>
            <svg viewBox="0 0 120 180" width={160} height={240}>
              <rect x={10} y={4} width={100} height={18} rx={8} fill={C.ink} />
              <rect x={10} y={158} width={100} height={18} rx={8} fill={C.ink} />
              <path d="M22 22 C22 70 56 72 56 90 C56 108 22 110 22 158 L98 158 C98 110 64 108 64 90 C64 72 98 70 98 22 Z" fill="#fff" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
              <path d={`M${34 + (f % 60) * 0} 40 C40 66 58 74 60 88 C62 74 80 66 86 40 Z`} fill={C.gold} opacity={0.9} />
              <path d="M34 156 C40 130 56 120 60 112 C64 120 80 130 86 156 Z" fill={C.gold} />
              <line x1={60} y1={88} x2={60} y2={150} stroke={C.gold} strokeWidth={4} strokeDasharray="4 6" strokeDashoffset={-f * 2} />
            </svg>
          </div>
        </div>
      )}
      <Burst at={tm} x={380} y={850} color={C.gold} n={34} spread={520} />
    </AbsoluteFill>
  );
};

/* S6 84 YEARS: one dot per year, each brighter and bigger = compounding */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [4, 60], [0, 84], { ...cl, easing: Easing.bezier(0.5, 0, 0.6, 1) });
  const gap = 62;
  return (
    <AbsoluteFill>
      <Bg tint="#fdecc8" />
      <div style={{ position: "absolute", left: M, top: 290, display: "flex", alignItems: "baseline", gap: 24 }}>
        <div style={{ fontFamily: "Anton", fontSize: 190, lineHeight: 1, ...Sticker(C.gold, 12, C.ink, 5) }}>{Math.round(n)}</div>
        <div style={{ fontFamily: "Anton", fontSize: 110, lineHeight: 1, ...Sticker(C.blue, 8) }}>SAAL</div>
      </div>
      <Card at={2} style={{ top: 520 }} pad={30}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: C.ink, letterSpacing: 2, marginBottom: 18 }}>
          COMPOUNDING <span style={{ color: C.green }}>NON-STOP</span> · har dot = 1 saal
        </div>
        <div style={{ position: "relative", height: 7 * gap - 6, width: 12 * gap, margin: "0 auto" }}>
          {Array.from({ length: 84 }).map((_, i) => {
            const on = i < n;
            const p = i / 83;
            const sz = 22 + p * 24;
            const c = Math.floor(i / 7), r = i % 7; // fill column by column = left to right through time
            return (
              <div key={i} style={{ position: "absolute", left: c * gap + (gap - sz) / 2, top: r * gap + (gap - sz) / 2 - 6, width: sz, height: sz, borderRadius: "50%", background: on ? (p > 0.45 ? C.gold : C.blue) : "#0f1b3d14", border: on ? `3px solid ${C.ink}` : "3px solid transparent", boxShadow: on && p > 0.45 ? `0 0 ${10 + p * 24}px ${C.gold}` : undefined, scale: on ? 1 : 0.7 }} />
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: "#0f1b3d99", marginTop: 6 }}>
          <span>1942 · umar 11</span>
          <span style={{ color: C.gold2 }}>2026 · umar 96</span>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

/* S7 CTA */
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const ch = fr(T.chhota) - fr(T.s7), aap = fr(T.aap) - fr(T.s7), cmt = fr(T.cmt) - fr(T.s7);
  const opts: [string, string][] = [["18-25", C.green], ["25-35", C.blue], ["35+", C.orange]];
  return (
    <AbsoluteFill>
      <Bg tint="#e3f0ff" burst={C.gold} cy="30%" />
      <Sparkles n={10} seed="cta" />
      <Head lines={[["AAJ SHURU KARO", C.blue, 118]]} top={300} at={0} />
      <Pop at={ch} from={0.4} style={{ position: "absolute", left: M, top: 440, rotate: "-3deg" }}>
        <Chip color={C.gold} dark style={{ fontSize: 40 }}>CHHOTA HI SAHI · ₹500 SIP bhi chalega</Chip>
      </Pop>
      <Pop at={fr(T.roko) - fr(T.s7)} from={0.4} damping={9} style={{ position: "absolute", left: M + 40, top: 528, rotate: "2deg" }}>
        <Chip color={C.red} style={{ fontSize: 40 }}>BEECH MEIN MAT ROKO!</Chip>
      </Pop>
      {f >= aap - 2 && (
        <Card at={aap} style={{ top: 625 }} pad={26}>
          <div style={{ fontFamily: "Anton", fontSize: 58, lineHeight: 1.06, color: C.ink }}>
            Aap kis <span style={{ color: C.orange }}>UMAR</span> mein shuru kar rahe ho?
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 22 }}>
            {opts.map(([o, c], i) => (
              <Pop key={o} at={aap + 8 + i * 4} from={0.3} damping={9}>
                <div style={{ padding: "8px 30px", borderRadius: 22, background: c, border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, fontFamily: "Anton", fontSize: 54, color: "#fff" }}>{o}</div>
              </Pop>
            ))}
          </div>
        </Card>
      )}
      <Stamp at={cmt} text="COMMENT KARO!" color={C.red} rot={-5} size={74} style={{ left: 270, top: 965 }} />
    </AbsoluteFill>
  );
};

/* SC WHAT IF: start at 30, stop at 60 (Housel) */
const SC: React.FC = () => {
  const f = useCurrentFrame();
  const at = (x: number) => fr(x) - fr(T.sc);
  const c30 = at(T.cf30), c60 = at(T.cf60), c12 = at(T.cf12);
  const RX = (a: number) => M + 20 + ((a - 10) / 87) * 820;
  const seg = interpolate(f, [c30, c60], [30, 60], { ...cl, easing: ease });
  const bar = interpolate(f, [c12, c12 + 14], [0, 1], { ...cl, easing: ease });
  const m12 = interpolate(f, [c12, c12 + 18], [0, 11.9], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Bg tint="#ffe4e6" />
      <Head lines={[["SOCHO...", C.red, 112]]} top={300} />
      <Pop at={2} from={0.6} style={{ position: "absolute", left: 520, top: 312, opacity: interpolate(f, [c12 + 4, c12 + 10], [1, 0], cl) }}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: C.ink, lineHeight: 1.2 }}>
          Same Buffett, same returns.
          <br />
          <span style={{ color: C.red }}>Bas TIME kam.</span>
        </div>
      </Pop>
      {/* mini age line: 30 start -> 60 stop */}
      <div style={{ position: "absolute", left: 0, top: 445, width: 1080, height: 130 }}>
        <div style={{ position: "absolute", left: RX(10), width: RX(97) - RX(10), top: 56, height: 16, borderRadius: 8, background: "#0f1b3d1a" }} />
        {f >= c30 && <div style={{ position: "absolute", left: RX(30), width: RX(seg) - RX(30), top: 50, height: 28, borderRadius: 14, background: C.blue, border: `4px solid ${C.ink}` }} />}
        {f >= c30 && (
          <Pop at={c30} from={0.3} style={{ position: "absolute", left: RX(30) - 70, top: -6 }}>
            <Chip color={C.green} style={{ fontSize: 26, padding: "4px 16px" }}>30: START</Chip>
          </Pop>
        )}
        {f >= c60 && (
          <Pop at={c60} from={0.3} style={{ position: "absolute", left: RX(60) - 50, top: -6 }}>
            <Chip color={C.red} style={{ fontSize: 26, padding: "4px 16px" }}>60: STOP</Chip>
          </Pop>
        )}
        {[11, 30, 60, 96].map((a) => (
          <div key={a} style={{ position: "absolute", left: RX(a) - 30, width: 60, top: 88, textAlign: "center", fontFamily: "Inter", fontWeight: 900, fontSize: 26, color: "#0f1b3d99" }}>{a}</div>
        ))}
      </div>
      <Card at={4} style={{ top: 600 }} pad={30}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: "#0f1b3d99", letterSpacing: 2 }}>ASLI BUFFETT · 11 se 96 tak</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
          <div style={{ flex: 1, height: 64, borderRadius: 18, background: `linear-gradient(90deg, ${C.gold2}, ${C.gold})`, border: `4px solid ${C.ink}`, boxShadow: `0 0 24px ${C.gold}99` }} />
          <div style={{ fontFamily: "Anton", fontSize: 64, color: C.gold2, width: 190, textAlign: "right" }}>$160B</div>
        </div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: "#0f1b3d99", letterSpacing: 2, marginTop: 22 }}>AGAR 30 → 60 HI KIYA HOTA</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
          <div style={{ flex: 1, height: 64, position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, height: 64, width: 14 * bar, borderRadius: 6, background: C.red, border: bar > 0 ? `4px solid ${C.ink}` : undefined }} />
            {bar > 0.5 && <div style={{ position: "absolute", left: 34, top: 8, fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: C.red }}>← bas itna sa!</div>}
          </div>
          <div style={{ fontFamily: "Anton", fontSize: 64, color: C.red, width: 190, textAlign: "right" }}>{f >= c12 ? `$${m12.toFixed(1)}M` : "?"}</div>
        </div>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 20, color: "#0f1b3d77", marginTop: 14 }}>Morgan Housel, The Psychology of Money: start 30, retire 60 = $11.9M</div>
      </Card>
      <Stamp at={c12 + 10} text="99.99% KAM!" color={C.red} rot={-3} size={56} style={{ left: 520, top: 304 }} />
    </AbsoluteFill>
  );
};

/* SD no genius brain? fine. TIME? yes. */
const SD: React.FC = () => {
  const f = useCurrentFrame();
  const dim = fr(T.dim) - fr(T.sd), hai = fr(T.hai) - fr(T.sd);
  const Box: React.FC<{ at: number; children: React.ReactNode; left: number; tint: string }> = ({ at, children, left, tint }) => (
    <Pop at={at} from={0.6} damping={12} style={{ position: "absolute", left, top: 470, width: 430 }}>
      <div style={{ height: 470, background: tint, borderRadius: 40, border: `5px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, position: "relative" }}>{children}</div>
    </Pop>
  );
  const hand = f * 9;
  return (
    <AbsoluteFill>
      <Bg tint="#e7f6ee" />
      <Head lines={[["AAPKE PAAS...", C.blue, 104]]} top={300} />
      <Box at={2} left={M} tint="#fff">
        <svg viewBox="0 0 160 160" width={190} height={190}>
          <path d="M80 18 C48 18 30 42 30 68 C30 90 44 100 50 112 L50 130 L110 130 L110 112 C116 100 130 90 130 68 C130 42 112 18 80 18 Z" fill={C.gold} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
          <rect x={56} y={132} width={48} height={14} rx={6} fill={C.ink} />
          <path d="M64 96 L80 70 L96 96" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
        </svg>
        <div style={{ fontFamily: "Anton", fontSize: 58, color: C.ink, textAlign: "center", lineHeight: 1.05 }}>BUFFETT JAISA<br />DIMAAG?</div>
        {f >= dim && (
          <svg width={430} height={470} style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M60 60 L370 410 M370 60 L60 410" stroke={C.red} strokeWidth={22} strokeLinecap="round" strokeDasharray={480} strokeDashoffset={480 * (1 - interpolate(f, [dim, dim + 8], [0, 1], cl))} opacity={0.85} />
          </svg>
        )}
      </Box>
      <Box at={hai - 6} left={1080 - M - 430} tint="#fffbea">
        <svg viewBox="0 0 160 160" width={190} height={190}>
          <circle cx={80} cy={84} r={62} fill="#fff" stroke={C.ink} strokeWidth={8} />
          <rect x={66} y={6} width={28} height={16} rx={5} fill={C.ink} />
          <line x1={80} y1={84} x2={80 + 40 * Math.sin((hand * Math.PI) / 180)} y2={84 - 40 * Math.cos((hand * Math.PI) / 180)} stroke={C.red} strokeWidth={7} strokeLinecap="round" />
          <line x1={80} y1={84} x2={80} y2={56} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
          <circle cx={80} cy={84} r={8} fill={C.ink} />
        </svg>
        <div style={{ fontFamily: "Anton", fontSize: 96, lineHeight: 1, ...Sticker(C.gold, 8, C.ink, 4) }}>TIME</div>
      </Box>
      <Stamp at={dim + 8} text="NA HO" color={C.ink} rot={-8} size={64} style={{ left: M + 110, top: 930 }} />
      <Stamp at={hai + 2} text="HAI!" color={C.green} rot={8} size={84} style={{ left: 700, top: 920 }} />
      <Burst at={hai + 2} x={770} y={700} color={C.gold} n={28} spread={420} />
    </AbsoluteFill>
  );
};

/* S8 THANK YOU: dark bookend, gentle */
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 18, stiffness: 90 } });
  return (
    <AbsoluteFill>
      <NightBg cx={540} cy={640} />
      <Dust n={34} seed="end" bokeh />
      <Buffett src="beige" h={590} left={540 - 250} top={300} drift={0.05} enter={-6} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 45%, #070b1fdd 62%, #070b1f 100%)" }} />
      <div style={{ position: "absolute", left: M, right: M, top: 915, textAlign: "center", opacity: s, translate: `0 ${(1 - s) * 40}px` }}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 44, color: "#fff", letterSpacing: 8 }}>THANK YOU,</div>
        <div style={{ fontFamily: "Anton", fontSize: 120, lineHeight: 1.05, letterSpacing: 3, ...Sticker(C.gold, 8, "#000", 3) }}>WARREN BUFFETT</div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, marginTop: 8 }}>
          <div style={{ width: 70, height: 3, background: C.gold }} />
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.gold, letterSpacing: 4 }}>1930 – 2026</div>
          <div style={{ width: 70, height: 3, background: C.gold }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.5) 100%)" }} />
    </AbsoluteFill>
  );
};

const SHOTS: { t: number; C: React.FC }[] = [
  { t: 0, C: S1 },
  { t: T.s2, C: S2 },
  { t: T.s3, C: S3 },
  { t: T.s4, C: S4 },
  { t: T.sc, C: SC },
  { t: T.s5, C: S5 },
  { t: T.s6, C: S6 },
  { t: T.sd, C: SD },
  { t: T.s7, C: S7 },
  { t: T.s8, C: S8 },
];

/* ---------- transitions: a soft gold flash into the tribute, skewed gold/navy wipes elsewhere ---------- */
const WIPE = 14;
const Transitions: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CUTS.map((c, i) => {
        const lf = f - (fr(c) - WIPE / 2);
        if (lf < 0 || lf > WIPE) return null;
        if (SOFT.includes(c)) {
          const o = interpolate(lf, [0, WIPE / 2, WIPE], [0, 1, 0], cl);
          return (
            <AbsoluteFill key={i} style={{ pointerEvents: "none", background: `radial-gradient(circle at 50% 35%, #fff 0%, #fff6d8 45%, ${C.gold} 100%)`, opacity: o }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: "Anton", fontSize: 120, color: C.ink, opacity: o, letterSpacing: 4 }}>@mintwithsid</div>
            </AbsoluteFill>
          );
        }
        const p = Easing.bezier(0.6, 0, 0.4, 1)(lf / WIPE);
        const dir = i % 2 ? -1 : 1;
        const x = dir > 0 ? -2700 + 4200 * p : 1500 - 4200 * p;
        const cols = [C.gold, C.ink, C.cream];
        return (
          <AbsoluteFill key={i} style={{ pointerEvents: "none" }}>
            <div style={{ position: "absolute", top: -50, height: 2020, left: x - 90 * dir, width: 2380, transform: "skewX(-15deg)", background: cols[0], borderLeft: `10px solid ${C.ink}`, borderRight: `10px solid ${C.ink}` }} />
            <div style={{ position: "absolute", top: -50, height: 2020, left: x, width: 2200, transform: "skewX(-15deg)", background: cols[1] }} />
            <div style={{ position: "absolute", top: -50, height: 2020, left: x + 160 * dir, width: 1880, transform: "skewX(-15deg)", background: cols[2], borderLeft: `10px solid ${C.gold}`, borderRight: `10px solid ${C.gold}` }} />
            <div style={{ position: "absolute", top: 860, left: x + 700 * (dir > 0 ? 1 : 0.4), fontFamily: "Anton", fontSize: 150, color: C.gold, WebkitTextStroke: `4px ${C.ink}`, paintOrder: "stroke fill", whiteSpace: "nowrap", transform: "skewX(-15deg)" }}>@mintwithsid</div>
          </AbsoluteFill>
        );
      })}
    </>
  );
};

/* ---------- Sid ---------- */
const AvatarRig: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const R = rigAt(t);
  if (R.r < 3) return null;
  const life = 1 + 0.02 * Math.sin(t * 0.9) + punchAt(t) * 1.1;
  const s = R.s * life;
  const W = 1080 * s;
  const left = R.hx - HEAD.x * s, top = R.hy - HEAD.y * s;
  const masked = R.r < 1200;
  const S = { sync: sync as LipSync, outfit: "navy" as const, bg: "none" as const, expr: exprAt, width: W, id: "sid" };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {R.circ > 0 && <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", background: `radial-gradient(circle at 40% 35%, #fff, #ffe3a0)`, opacity: R.circ, boxShadow: `0 8px 0 ${C.ink}` }} />}
      <AbsoluteFill style={{ clipPath: masked ? `circle(${R.r}px at ${R.hx}px ${R.hy}px)` : undefined }}>
        <div style={{ position: "absolute", left, top, filter: R.circ > 0.5 ? undefined : "drop-shadow(0 24px 30px #0f1b3d40)" }}>
          <SidAvatar {...S} />
        </div>
      </AbsoluteFill>
      {R.circ > 0 && (
        <>
          <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", border: `8px solid ${C.ink}`, boxSizing: "border-box", opacity: R.circ }} />
          <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", border: `5px dashed ${C.gold2}`, boxSizing: "border-box", opacity: R.circ, scale: 1.12, rotate: `${f * 1.5}deg` }} />
          <div style={{ position: "absolute", left: R.hx - 46, top: R.hy + R.r - 22, padding: "3px 16px", borderRadius: 999, background: C.gold, border: `4px solid ${C.ink}`, fontFamily: "Inter", fontWeight: 900, fontSize: 22, color: C.ink, letterSpacing: 2, opacity: R.circ }}>SID</div>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- captions ---------- */
type Wd = { w: string; s: number; e: number; end: boolean; comma: boolean };
const WORDS = words as Wd[];
const CHUNKS: Wd[][] = (() => {
  const o: Wd[][] = [];
  let cur: Wd[] = [];
  for (const w of WORDS) {
    cur.push(w);
    if (w.end || w.comma || cur.length >= 3) {
      o.push(cur);
      cur = [];
    }
  }
  if (cur.length) o.push(cur);
  return o;
})();
const HL = (w: string) => (/₹|\$|%|\d/.test(w) ? C.gold2 : /BAAD|TIME|rocket|nahi|ruk|mat|roko|jaadu/i.test(w) ? C.red : /Warren|Buffett|December|compounding|Thank/i.test(w) ? C.blue : /shuru|Comment/i.test(w) ? C.green : C.purple);
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    /* a chunk never lingers into the next phrase/shot: gone 0.35 s after its last word */
    const lastE = c[c.length - 1].e + 0.35;
    return t >= c[0].s - 0.05 && t < (next ? Math.min(next[0].s - 0.05, lastE) : lastE + 0.4);
  });
  if (idx < 0 || t >= T.s8) return null;
  const chunk = CHUNKS[idx];
  const sf = (chunk[0].s - 0.05) * fps;
  const k = spring({ frame: f - sf, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const top = 1145; // fixed caption band (1145-1235): no graphic is placed in it
  return (
    <div style={{ position: "absolute", left: M, right: M, top, display: "flex", justifyContent: "center", gap: 12, scale: 0.7 + 0.3 * k, opacity: Math.min(1, k * 2) }}>
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        const col = HL(w.w);
        return (
          <span key={i} style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 58, padding: "2px 16px 6px", borderRadius: 18, whiteSpace: "nowrap", color: active ? "#fff" : C.ink, background: active ? col : "#ffffffeb", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, scale: active ? 1.1 : 1, rotate: active ? "-2deg" : "0deg", display: "inline-block" }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- brand + tribute chip (every frame) ---------- */
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const t = f / fps;
  const R = rigAt(t);
  const dark = t < T.s2 || t >= T.s8;
  return (
    <>
      <div style={{ position: "absolute", top: 196, left: M, display: "flex", alignItems: "center", gap: 12, padding: "8px 24px 8px 8px", borderRadius: 999, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${dark ? "#000" : C.ink}` }}>
        <div style={{ width: 46, height: 46, borderRadius: 23, background: C.gold, border: `3px solid ${C.ink}`, color: C.ink, fontFamily: "Anton", fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center", rotate: `${Math.sin(f / 10) * 10}deg` }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 31, color: C.ink }}>@mintwithsid</div>
      </div>
      <div style={{ position: "absolute", top: 203, left: 452, display: "flex", alignItems: "center", gap: 10, padding: "9px 20px", borderRadius: 999, background: C.ink, border: `4px solid ${dark ? C.gold : C.ink}`, fontFamily: "Inter", fontWeight: 900, fontSize: 23, color: C.gold, letterSpacing: 2 }}>
        <span style={{ width: 12, height: 12, borderRadius: 6, background: C.gold, opacity: 0.5 + 0.5 * Math.sin(f / 6) }} />
        LEGEND · 1930–2026
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${C.gold2}, ${C.gold})` }} />
      {R.hero < 0.5 && t >= T.s2 + 0.5 && t < T.s8 && (
        <div style={{ position: "absolute", left: 400, top: 1290, fontFamily: "Inter", fontWeight: 800, fontSize: 21, color: "#0f1b3d88", width: 470, lineHeight: 1.35, opacity: R.circ }}>
          Net worth figures approx. (Housel, Forbes, Bloomberg). Educational, not investment advice.
        </div>
      )}
    </>
  );
};

/* ---------- whole-frame camera: slow push per shot + beat punches ---------- */
const Camera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const start = [0, ...CUTS].filter((c) => c <= t).pop() ?? 0;
  const push = 1 + (t - start) * 0.01;
  const p = punchAt(t);
  return <AbsoluteFill style={{ scale: push + p, rotate: `${p * 10 * (Math.floor(t * 3) % 2 ? 1 : -1)}deg` }}>{children}</AbsoluteFill>;
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [0, "sip/braam", 0.55], [0, "sfx/impact", 0.45], [T.pct, "sfx/glitch", 0.4], [T.pct, "sfx/impact", 0.4], [T.baad, "sfx/stamp", 0.55], [T.baad, "sfx/impact", 0.45],
  [T.s2 - 0.1, "sip/shimmer", 0.5], [T.n96 + 0.05, "sfx/pop", 0.35],
  [T.s3 + 0.1, "sip/riser", 0.3], [T.b160 - 0.15, "sip/counter", 0.4], [T.b160 + 1.0, "sfx/cash", 0.45], [T.b160 + 1.0, "sfx/impact", 0.4], [T.sabak, "sfx/stamp", 0.55],
  [T.s4 + 0.05, "sfx/pop", 0.4], [T.a30, "sfx/pop", 0.4], [T.a56, "sfx/pop", 0.45], [T.phir, "sip/riser", 0.45], [T.rocket - 0.3, "sfx/whoosh", 0.6], [T.rocket + 0.9, "sfx/impact", 0.55], [T.rocket + 0.9, "sfx/cash", 0.4],
  [T.nahi, "sfx/stamp", 0.55], [T.tha, "sfx/whoosh", 0.35], [T.time, "sip/braam", 0.5], [T.time, "sfx/impact", 0.5], [T.time, "sip/shimmer", 0.4],
  [T.jaadu, "sip/shimmer", 0.45], [T.jaadu, "sfx/pop", 0.4],
  [T.cf30, "sfx/pop", 0.45], [T.cf60, "sfx/stamp", 0.45], [T.cf12, "sip/counter", 0.35], [T.cf12 + 0.33, "sfx/stamp", 0.55], [T.cf12 + 0.33, "sfx/glitch", 0.3],
  [T.s6 + 0.1, "sip/counter", 0.4], [T.s6 + 0.1, "sip/heartbeat", 0.3],
  [T.dim, "sfx/glitch", 0.35], [T.dim + 0.27, "sfx/stamp", 0.45], [T.hai - 0.2, "sfx/pop", 0.4], [T.hai + 0.07, "sfx/stamp", 0.5], [T.hai + 0.07, "sip/shimmer", 0.35],
  [T.roko, "sfx/stamp", 0.45], [T.s8 - 0.1, "sip/shimmer", 0.5],
  [T.chhota, "sfx/pop", 0.4], [T.aap + 0.25, "sfx/pop", 0.4], [T.aap + 0.4, "sfx/pop", 0.4], [T.aap + 0.55, "sfx/pop", 0.4], [T.cmt, "sfx/stamp", 0.55], [T.cmt, "sip/notif", 0.45], [T.cmt + 0.2, "sfx/crowd", 0.22],
  ...CUTS.filter((c) => !SOFT.includes(c)).map((c): Cue => [c - 0.22, "sfx/whoosh", 0.45]),
  [T.s2 + 0.5, "sfx/pop", 0.35], [T.s7, "sfx/whoosh", 0.3],
];

export const BuffettReel: React.FC = () => (
  <AbsoluteFill style={{ background: C.cream }}>
    <Camera>
      {SHOTS.map((s, i) => {
        const next = SHOTS[i + 1]?.t ?? END;
        return (
          <Sequence key={i} from={fr(s.t)} durationInFrames={fr(next) - fr(s.t)} name={`S${i + 1}`}>
            <s.C />
          </Sequence>
        );
      })}
    </Camera>
    <AvatarRig />
    <Captions />
    <Transitions />
    <Hud />
    <Grain opacity={0.06} />
    <Audio src={staticFile("buffett/voiceover.mp3")} />
    <Audio src={staticFile("sip/score.mp3")} volume={(f) => interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.12, 0.12, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(4)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const BuffettComposition = () => <Composition id="BuffettReel" component={BuffettReel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />;
