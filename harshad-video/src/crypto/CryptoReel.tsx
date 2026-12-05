/* 30 s Reel (v2): Bitcoin & Ethereum crash (3-5 Dec 2026), told as Rohan's story, with Sid's avatar.
   1080x1920, light pastel look, bright orange/blue type. Respects the Instagram Reels UI:
   top ~190 px (header), right column x>950 from y~1150 (like/comment/share), bottom ~380 px (caption).
   Sid is one "camera rig" that glides between modes: hero close-up, pop-up (bottom-right), circle (top-right), crash zoom. */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ExprName, LipSync, SidAvatar } from "../avatar/SidAvatar";
import { cl, ease, easeIn, FPS } from "../sip/fx";
import words from "./captions.json";
import sync from "./lipsync.json";

export const C = {
  ink: "#13204a",
  orange: "#ff7a00",
  blue: "#1d6bff",
  red: "#ff2d55",
  green: "#10b26c",
  purple: "#7b4dff",
  yellow: "#ffc21a",
  cream: "#fff8ee",
  sky: "#e7f2ff",
};
const fr = (s: number) => Math.round(s * FPS);
const END = 30;
const TOTAL = fr(END);
const back = Easing.bezier(0.34, 1.45, 0.64, 1);

/* ---------- real prices (Twelve Data, daily closes, 7 Oct - 5 Dec 2026) ---------- */
const BTC = [83321.81, 81754.45, 82635.55, 82988.36, 83773.12, 81850, 83169, 81682.01, 82245.93, 81615.64, 81491.04, 82116, 81938.4, 83028.15, 84093.42, 81416.09, 81189.43, 80888.16, 80154.09, 80150.56, 80909.77, 81343.5, 77991.89, 77368.77, 77582.02, 78354, 76816, 77453.86, 80504.01, 76088.01, 75844, 75867.59, 74851.44, 75368.41, 73796.06, 74015.19, 71460, 68314, 64150, 65351.05, 64882.87, 64947.35, 63068.22, 61986.73, 58951.51, 60215.77, 61271.08, 61270.93, 59832, 60458.01, 60577.18, 59923.1, 59373.34, 60013.02, 59612.76, 59696.32, 58934.83, 52853.16, 45500, 41382.28];
const ETH = [2574.14, 2474.8, 2487.7, 2506.52, 2536.94, 2447.17, 2497.95, 2421.6, 2442.08, 2423.54, 2402.82, 2410.31, 2408.01, 2449.2, 2473.76, 2389.14, 2387.6, 2358.82, 2329.87, 2324.55, 2350.36, 2359.68, 2253.13, 2245.54, 2255.66, 2275.31, 2253.29, 2274.77, 2424.61, 2238.01, 2238.67, 2240.24, 2127.46, 2135.24, 2053.21, 2056.36, 2019.74, 1929.88, 1769.2, 1835.35, 1820.67, 1824.88, 1777.19, 1757.32, 1623.09, 1685.63, 1724.33, 1710.65, 1680.11, 1692.65, 1689.85, 1662.48, 1647.4, 1656.21, 1665.49, 1663.52, 1647.16, 1614.46, 1414.43, 1274.95];

/* ---------- timeline (seconds in the voiceover) ---------- */
const T = { gayab: 2.08, rohan: 2.62, drop: 4.69, s2: 5.66, dhadaam: 7.59, s3: 7.98, two: 11.35, s4: 12.55, s5: 14.18, saaf: 17.17, s6: 17.69, zero: 20.09, s7: 20.75, s8: 24.88, cta: 27.2 };
const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8];
/* beat hits: whole-frame punch-in */
const HITS = [0, T.gayab, T.drop, T.dhadaam, T.two, T.s4 + 1.2, T.saaf, T.zero, T.s7 + 0.1, T.s8 + 0.1, T.cta];

/* ---------- Sid's camera rig ---------- */
type Rig = { hx: number; hy: number; s: number; r: number }; // head-centre on screen, scale, circle radius (big = no mask)
const HEAD = { x: 545, y: 795 }; // head centre on the avatar's 1080x1920 canvas
const MODE: Record<string, Rig> = {
  hero: { hx: 540, hy: 1490, s: 0.95, r: 1900 },
  pop: { hx: 765, hy: 1465, s: 0.62, r: 1900 },
  circle: { hx: 880, hy: 338, s: 0.34, r: 150 },
  crash: { hx: 540, hy: 1060, s: 1.5, r: 1900 },
};
const RIG: [number, keyof typeof MODE][] = [
  [0, "hero"], [T.rohan - 0.1, "pop"], [T.s3, "circle"], [T.s5, "pop"], [T.s6, "circle"], [T.zero - 0.05, "crash"], [T.s7, "pop"], [T.s8, "hero"],
];
const rigAt = (t: number): Rig & { circ: number; crash: number; hero: number } => {
  let i = 0;
  while (i + 1 < RIG.length && t >= RIG[i + 1][0]) i++;
  const [t0, m] = RIG[i];
  const prev = i > 0 ? MODE[RIG[i - 1][1]] : MODE[m];
  const cur = MODE[m];
  const dur = m === "crash" ? 0.22 : 0.5;
  const k = i === 0 ? 1 : interpolate(t, [t0, t0 + dur], [0, 1], { ...cl, easing: m === "circle" ? ease : back });
  const kr = i === 0 ? 1 : interpolate(t, [t0, t0 + dur * 0.8], [0, 1], { ...cl, easing: ease });
  const L = (a: number, b: number, kk = k) => a + (b - a) * kk;
  const lg = (a: number, b: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * kr); // radius: log-lerp = iris feel
  const r = lg(prev.r, cur.r);
  return {
    hx: L(prev.hx, cur.hx), hy: L(prev.hy, cur.hy), s: L(prev.s, cur.s), r,
    circ: interpolate(r, [160, 700], [1, 0], cl),
    crash: m === "crash" ? k : RIG[i - 1]?.[1] === "crash" ? 1 - k : 0,
    hero: (m === "hero" ? k : 0) + (RIG[i - 1]?.[1] === "hero" ? 1 - k : 0),
  };
};
const EXPR_AT: [number, ExprName][] = [
  [0, "raise"], [T.gayab, "concern"], [T.rohan, "raise"], [T.drop - 0.1, "concern"], [T.s2, "serious"], [T.s3, "raise"], [T.two - 0.2, "concern"], [T.s5, "serious"], [T.s6, "skeptic"], [T.zero - 0.1, "raise"], [T.s7, "bright"], [T.s8, "excited"],
];
const exprAt = (_p: number, t: number) => [...EXPR_AT].reverse().find(([s]) => t >= s)?.[1];
const punchAt = (t: number) => HITS.reduce((a, h) => a + (t >= h ? 0.055 * Math.exp(-(t - h) * 9) : 0), 0);

/* ---------- building blocks ---------- */
const Pop: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties; from?: number; damping?: number }> = ({ at = 0, children, style, from = 0.4, damping = 11 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping, stiffness: 190, mass: 0.7 } });
  return <div style={{ scale: from + (1 - from) * s, opacity: interpolate(s, [0, 0.25], [0, 1], cl), ...style }}>{children}</div>;
};
const Sticker = (c: string, d = 8): React.CSSProperties => ({ color: c, textShadow: `0 ${d}px 0 ${C.ink}`, WebkitTextStroke: `3px ${C.ink}`, paintOrder: "stroke fill" });
/* headline: each line slams in from the side with a squash, then breathes */
const Head: React.FC<{ lines: [string, string, number?][]; at?: number; top?: number; width?: number }> = ({ lines, at = 0, top = 300, width = 660 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 60, top, width, fontFamily: "Anton", lineHeight: 0.98, letterSpacing: 1 }}>
      {lines.map(([txt, col, size = 118], i) => {
        const s = spring({ frame: f - at - i * 3, fps, config: { damping: 12, stiffness: 210, mass: 0.6 } });
        const breathe = 1 + 0.012 * Math.sin((f + i * 9) / 9);
        return (
          <div key={i} style={{ transformOrigin: "left center", translate: `${(1 - s) * -420}px 0`, scale: `${(0.6 + 0.4 * s) * breathe * (1 + (1 - s) * 0.25)} ${(0.6 + 0.4 * s) * breathe}`, opacity: interpolate(s, [0, 0.2], [0, 1], cl), fontSize: size, ...Sticker(col) }}>
            {txt}
          </div>
        );
      })}
    </div>
  );
};
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; at?: number }> = ({ children, style, at = 0 }) => (
  <Pop at={at} from={0.7} damping={13} style={{ position: "absolute", left: 60, right: 60, ...style }}>
    <div style={{ background: "#fff", borderRadius: 44, border: `5px solid ${C.ink}`, boxShadow: `0 14px 0 ${C.ink}, 0 30px 60px #13204a22`, padding: 40, position: "relative", overflow: "hidden" }}>{children}</div>
  </Pop>
);
const Chip: React.FC<{ color: string; children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ color, children, style, dark }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 26px", borderRadius: 999, background: color, color: dark ? C.ink : "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 34, letterSpacing: 1, border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);
const Stamp: React.FC<{ at: number; text: string; color?: string; rot?: number; size?: number; style?: React.CSSProperties }> = ({ at, text, color = C.red, rot = -12, size = 96, style }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...cl, easing: ease });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: 2.2 - 1.2 * k, opacity: k, ...style }}>
      <div style={{ fontFamily: "Anton", fontSize: size, color: "#fff", background: color, padding: "4px 30px", borderRadius: 18, border: `6px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, letterSpacing: 2, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};
const Shake: React.FC<{ at: number; dur?: number; amp?: number; children: React.ReactNode }> = ({ at, dur = 12, amp = 16, children }) => {
  const f = useCurrentFrame();
  const k = f >= at && f < at + dur ? 1 - (f - at) / dur : 0;
  return <AbsoluteFill style={{ translate: `${(random(`sx${f}`) - 0.5) * amp * 2 * k}px ${(random(`sy${f}`) - 0.5) * amp * 2 * k}px`, rotate: `${(random(`sr${f}`) - 0.5) * 2 * k}deg` }}>{children}</AbsoluteFill>;
};
/* RGB-split glitch text */
const Glitch: React.FC<{ text: string; size: number; color: string; style?: React.CSSProperties }> = ({ text, size, color, style }) => {
  const f = useCurrentFrame();
  const j = Math.floor(f / 3);
  const on = random(`gon${j}`) < 0.45;
  const dx = on ? (random(`gdx${j}`) - 0.5) * 22 : 5;
  return (
    <div style={{ position: "relative", fontFamily: "Anton", fontSize: size, lineHeight: 0.98, ...style }}>
      <div style={{ position: "absolute", left: dx, top: 0, color: "#22d3ff", opacity: 0.85 }}>{text}</div>
      <div style={{ position: "absolute", left: -dx, top: 0, color: "#ff2d9a", opacity: 0.85 }}>{text}</div>
      <div style={{ position: "relative", ...Sticker(color, 10) }}>{text}</div>
    </div>
  );
};
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const BtcCoin: React.FC<{ size: number; crack?: number; spin?: number }> = ({ size, crack = 0, spin = 1 }) => (
  <svg viewBox="0 0 200 200" width={size} height={size} style={{ overflow: "visible", scale: `${spin} 1` }}>
    <circle cx={100} cy={106} r={92} fill={C.ink} />
    <circle cx={100} cy={98} r={92} fill={C.orange} stroke={C.ink} strokeWidth={6} />
    <circle cx={100} cy={98} r={72} fill="none" stroke="#ffffff66" strokeWidth={5} />
    <text x={100} y={136} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={110} fill="#fff" stroke={C.ink} strokeWidth={4} paintOrder="stroke">₿</text>
    <ellipse cx={62} cy={46} rx={24} ry={10} fill="#fff" opacity={0.55} transform="rotate(-35 62 46)" />
    {crack > 0 && <path d="M100 6 L88 52 L112 76 L84 118 L106 146 L92 190" fill="none" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - crack)} />}
  </svg>
);
const EthCoin: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 200 200" width={size} height={size}>
    <circle cx={100} cy={106} r={92} fill={C.ink} />
    <circle cx={100} cy={98} r={92} fill={C.purple} stroke={C.ink} strokeWidth={6} />
    <path d="M100 30 L144 102 L100 128 L56 102 Z" fill="#fff" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M56 112 L100 138 L144 112 L100 172 Z" fill="#dcd2ff" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
  </svg>
);
/* drifting particles: coins, sparkles, confetti */
const Particles: React.FC<{ kind: "coins" | "spark" | "confetti" | "candles"; n?: number; seed?: string; opacity?: number }> = ({ kind, n = 16, seed = "p", opacity = 1 }) => {
  const f = useCurrentFrame();
  const cols = [C.orange, C.blue, C.yellow, C.red, C.green, C.purple];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}${k}${i}`);
        const x = r("x") * 1080;
        const sp = kind === "spark" ? -3 - r("s") * 4 : 6 + r("s") * 9;
        const y = ((((f * sp + r("y") * 2300) % 2300) + 2300) % 2300) - 200;
        const rot = f * (r("r") - 0.5) * 8;
        if (kind === "coins") return <div key={i} style={{ position: "absolute", left: x, top: y, rotate: `${rot}deg`, opacity: 0.5 }}><BtcCoin size={46 + r("z") * 50} spin={Math.cos(f / 8 + i)} /></div>;
        if (kind === "candles") return <div key={i} style={{ position: "absolute", left: x, top: y, width: 30, height: 70 + r("h") * 130, borderRadius: 8, background: C.red, border: `4px solid ${C.ink}`, opacity: 0.22 }} />;
        if (kind === "spark") {
          const tw = 0.5 + 0.5 * Math.sin(f / 4 + i);
          return (
            <svg key={i} width={40} height={40} viewBox="0 0 40 40" style={{ position: "absolute", left: x, top: y, scale: 0.6 + tw, opacity: 0.8 }}>
              <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" fill={i % 2 ? C.yellow : C.green} />
            </svg>
          );
        }
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 18, height: 30, borderRadius: 4, background: cols[i % cols.length], rotate: `${rot * 3}deg`, scale: `${Math.cos(f / 5 + i)} 1` }} />;
      })}
    </AbsoluteFill>
  );
};

/* ---------- light, airy backgrounds ---------- */
const Bg: React.FC<{ tint?: string; burst?: string }> = ({ tint = C.sky, burst }) => {
  const f = useCurrentFrame();
  const blobs = [
    [18, 22, 520, C.orange],
    [82, 40, 600, C.blue],
    [30, 78, 560, C.yellow],
    [78, 88, 480, C.purple],
  ] as const;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(170deg, ${C.cream} 0%, ${tint} 100%)`, overflow: "hidden" }}>
      {burst && <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 0.6}deg at 50% 42%, ${burst}2e 0deg 9deg, transparent 9deg 18deg)` }} />}
      {burst && <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #ffffffee 0%, #ffffff00 45%)" }} />}
      {blobs.map(([x, y, r, c], i) => (
        <div key={i} style={{ position: "absolute", left: `${x + Math.sin(f / 60 + i) * 4}%`, top: `${y + Math.cos(f / 75 + i * 2) * 3}%`, width: r, height: r, marginLeft: -r / 2, marginTop: -r / 2, borderRadius: "50%", background: c, opacity: 0.13, filter: "blur(70px)" }} />
      ))}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${C.ink}1f 2.5px, transparent 2.5px)`, backgroundSize: "44px 44px", backgroundPosition: `0 ${(f * 0.6) % 44}px`, opacity: 0.6 }} />
    </AbsoluteFill>
  );
};

const Chart: React.FC<{ data: number[]; w: number; h: number; draw: number; color: string; redFrom: number; lo: number; hi: number; id: string }> = ({ data, w, h, draw, color, redFrom, lo, hi, id }) => {
  const n = data.length;
  const X = (i: number) => (i / (n - 1)) * w;
  const Y = (v: number) => h - ((v - lo) / (hi - lo)) * h;
  const upto = Math.max(1, Math.floor(draw * (n - 1)));
  const pts = data.slice(0, upto + 1).map((v, i) => [X(i), Y(v)] as const);
  const path = (p: readonly (readonly [number, number])[]) => p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const a = pts.slice(0, Math.min(pts.length, redFrom + 1));
  const b = pts.length > redFrom ? pts.slice(redFrom) : [];
  const last = pts[pts.length - 1];
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.28} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1={0} x2={w} y1={h * g} y2={h * g} stroke={C.ink} strokeOpacity={0.08} strokeWidth={3} strokeDasharray="10 12" />
      ))}
      <path d={`${path(pts)} L${last[0]} ${h} L0 ${h} Z`} fill={`url(#${id}fill)`} />
      <path d={path(a)} fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
      {b.length > 1 && <path d={path(b)} fill="none" stroke={C.red} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />}
      <circle cx={last[0]} cy={last[1]} r={16} fill={pts.length > redFrom ? C.red : color} stroke="#fff" strokeWidth={6} />
    </svg>
  );
};


/* ---------- shots (local frame 0 = shot start) ---------- */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r = fr(T.rohan), d = fr(T.drop);
  const v = interpolate(f, [d, d + 18], [100000, 100000 * (41382.28 / 85549.94)], { ...cl, easing: ease });
  const down = f >= d;
  /* hero coin: big at the start, shrinks into the card when Rohan's story begins */
  const toCard = spring({ frame: f - r, fps, config: { damping: 14, stiffness: 120 } });
  const coinSize = 240 - 80 * toCard;
  const bob = Math.sin(f / 7) * 10 * (1 - toCard);
  return (
    <AbsoluteFill>
      <Bg tint="#ffe9e0" burst={C.orange} />
      <Particles kind="coins" n={10} seed="hook" />
      <Shake at={fr(T.gayab)} dur={10} amp={14}>
        <Head lines={[["2 MAHINE.", C.blue, 128], ["AADHA PAISA", C.orange, 140]]} at={-14} top={292} width={980} />
        <div style={{ position: "absolute", left: 52, top: 556, rotate: "-3deg", scale: 1 + 0.02 * Math.sin(f / 6) }}>
          <Glitch text="GAYAB!" size={260} color={C.red} />
        </div>
      </Shake>
      {/* the big cracked coin with a falling arrow */}
      <div style={{ position: "absolute", left: interpolate(toCard, [0, 1], [770, 112]), top: interpolate(toCard, [0, 1], [262, 862]) + bob, rotate: `${-14 + 14 * toCard + Math.sin(f / 11) * 4 * (1 - toCard)}deg`, zIndex: 3 }}>
        <BtcCoin size={coinSize} crack={1} />
        <svg viewBox="0 0 100 160" width={110 * (1 - toCard)} height={176 * (1 - toCard)} style={{ position: "absolute", left: -70, bottom: -90, rotate: "20deg", opacity: 1 - toCard }}>
          <path d="M35 0 H65 V100 H95 L50 158 L5 100 H35 Z" fill={C.red} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
        </svg>
      </div>
      {f < r + 6 && <Stamp at={-20} text="-52%" rot={10} size={84} style={{ left: 800, top: 640, opacity: 1 - toCard, zIndex: 4 }} />}
      {/* live ticker under the headline (hook only) */}
      {f < r + 4 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 862, display: "flex", justifyContent: "center", opacity: 1 - toCard, scale: 1 + 0.03 * Math.sin(f / 4) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 28px", borderRadius: 999, background: "#fff", border: `5px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: C.ink }}>
            <span style={{ width: 18, height: 18, borderRadius: 9, background: Math.floor(f / 8) % 2 ? C.red : "#ffb3c0" }} />
            BTC $41,382
            <span style={{ color: "#fff", background: C.red, borderRadius: 14, padding: "2px 14px", border: `3px solid ${C.ink}` }}>▼ 13%</span>
            <span style={{ color: C.purple }}>ETH $1,275</span>
          </div>
        </div>
      )}
      {/* Rohan's ticket */}
      <Shake at={d} dur={14} amp={18}>
        {f >= r - 2 && (
          <Card at={r} style={{ top: 820 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 34, paddingLeft: 190 }}>
              <div>
                <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: down ? C.red : C.blue, letterSpacing: 2 }}>{down ? "ROHAN · AAJ (5 DEC)" : "ROHAN KA BITCOIN · OCT"}</div>
                <div style={{ fontFamily: "Anton", fontSize: 120, lineHeight: 1.05, color: down ? C.red : C.ink }}>{inr(v)}</div>
              </div>
            </div>
          </Card>
        )}
        {f >= d && <Stamp at={d + 8} text="-52%" rot={-10} size={84} style={{ left: 720, top: 770 }} />}
      </Shake>
    </AbsoluteFill>
  );
};

const S2: React.FC = () => {
  const f = useCurrentFrame();
  const dh = fr(T.dhadaam) - fr(T.s2);
  const notes: [string, string, number][] = [
    ["BTC  -13% in 24h", C.red, 6],
    ["ETH  -10% in 24h", C.purple, 14],
    ["Liquidation alert!", C.orange, 22],
  ];
  return (
    <AbsoluteFill>
      <Bg tint="#dde7ff" />
      {/* night sky hint: moon + stars */}
      <svg width={1080} height={700} style={{ position: "absolute", left: 0, top: 220, opacity: 0.9 }}>
        <circle cx={900} cy={140} r={70} fill={C.yellow} stroke={C.ink} strokeWidth={6} />
        <circle cx={930} cy={120} r={62} fill="#dde7ff" />
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={random(`stx${i}`) * 1000 + 40} cy={random(`sty${i}`) * 500 + 40} r={3 + 3 * (0.5 + 0.5 * Math.sin(f / 5 + i))} fill={C.blue} opacity={0.5} />
        ))}
      </svg>
      <Head lines={[["3 DECEMBER", C.blue, 140], ["KI RAAT...", C.purple, 140]]} top={300} width={960} />
      <Pop at={2} from={0.5} style={{ position: "absolute", left: 60, top: 640, rotate: "-6deg" }}>
        <div style={{ width: 280, borderRadius: 36, overflow: "hidden", border: `5px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}`, background: "#fff", textAlign: "center" }}>
          <div style={{ background: C.red, color: "#fff", fontFamily: "Anton", fontSize: 50, padding: "8px 0", letterSpacing: 4 }}>DEC</div>
          <div style={{ fontFamily: "Anton", fontSize: 180, color: C.ink, lineHeight: 1.1 }}>3</div>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 380, top: 650, width: 640, display: "flex", flexDirection: "column", gap: 20 }}>
        {notes.map(([t, c, at], i) => (
          <Pop key={i} at={at} from={0.5} style={{ translate: `${interpolate(f, [at, at + 10], [90, 0], { ...cl, easing: ease })}px 0` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#fff", borderRadius: 28, border: `4px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, padding: "16px 22px" }}>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: c, border: `3px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center" }}>!</div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: C.ink }}>{t}</div>
            </div>
          </Pop>
        ))}
      </div>
      <Stamp at={dh} text="MARKET DHADAAM!" rot={-7} size={96} style={{ left: 70, top: 470 }} />
    </AbsoluteFill>
  );
};

const S3: React.FC = () => {
  const f = useCurrentFrame();
  const s0 = fr(T.s3);
  const two = fr(T.two) - s0;
  const draw = interpolate(f, [2, two - 4], [0.05, 1], { ...cl, easing: Easing.bezier(0.45, 0, 0.2, 1) });
  const W = 840, H = 330, lo = 38000, hi = 88000, n = BTC.length;
  const X = (i: number) => (i / (n - 1)) * W;
  const Y = (v: number) => H - ((v - lo) / (hi - lo)) * H;
  const idx = Math.min(n - 1, Math.floor(draw * (n - 1)));
  /* live price tag riding the line */
  const price = BTC[idx];
  return (
    <AbsoluteFill>
      <Bg tint="#ffeedd" />
      <Shake at={two} dur={12} amp={14}>
        <Head lines={[["BITCOIN", C.orange], ["GIRA DHADAM", C.blue]]} top={300} />
        <Card at={0} style={{ top: 600 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <BtcCoin size={64} spin={Math.cos(f / 10)} />
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: C.ink }}>BTC / USD</div>
            </div>
            <div style={{ fontFamily: "Anton", fontSize: 54, color: idx >= n - 4 ? C.red : C.ink }}>${Math.round(price).toLocaleString("en-US")}</div>
          </div>
          <div style={{ position: "relative", height: H }}>
            <Chart data={BTC} w={W} h={H} draw={draw} color={C.orange} redFrom={n - 4} lo={lo} hi={hi} id="btc" />
            {idx >= n - 4 && (
              <div style={{ position: "absolute", left: X(n - 4) - 150, top: Y(BTC[n - 4]) - 86 }}>
                <Chip color={C.blue}>$59K</Chip>
              </div>
            )}
            {idx >= n - 2 && (
              <div style={{ position: "absolute", left: X(n - 2) - 210, top: Y(42000) + 10 }}>
                <Chip color={C.red}>$42K</Chip>
              </div>
            )}
          </div>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 22, color: "#13204a88", marginTop: 6 }}>7 OCT → 5 DEC · daily close · Twelve Data</div>
        </Card>
        <Stamp at={two} text="-29% · SIRF 2 DIN" rot={-5} size={64} style={{ left: 90, top: 905 }} />
      </Shake>
    </AbsoluteFill>
  );
};

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [4, 30], [1663.52, 1274.95], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Bg tint="#ece5ff" />
      <Head lines={[["ETHEREUM", C.purple], ["BHI DHADAM", C.blue]]} top={300} />
      <Card at={0} style={{ top: 600 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ rotate: `${Math.sin(f / 8) * 8}deg` }}>
            <EthCoin size={170} />
          </div>
          <div>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.purple, letterSpacing: 2 }}>ETH / USD · LOW</div>
            <div style={{ fontFamily: "Anton", fontSize: 150, lineHeight: 1.05, color: C.red }}>${Math.round(v).toLocaleString("en-US")}</div>
          </div>
        </div>
        <div style={{ marginTop: 18 }}>
          <Chart data={ETH} w={840} h={130} draw={interpolate(f, [2, 30], [0.1, 1], { ...cl, easing: ease })} color={C.purple} redFrom={ETH.length - 4} lo={1150} hi={2700} id="eth" />
        </div>
        <Pop at={26} from={0.5} style={{ marginTop: 22 }}>
          <Chip color={C.yellow} dark style={{ fontSize: 30 }}>
            $1,300 KE NEECHE · 2023 KE BAAD SABSE KAM
          </Chip>
        </Pop>
      </Card>
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [2, 40], [0, 3.9], { ...cl, easing: ease });
  const saaf = fr(T.saaf) - fr(T.s5);
  return (
    <AbsoluteFill>
      <Bg tint="#ffe3e8" burst={C.red} />
      <Particles kind="candles" n={16} seed="cand" />
      <Shake at={saaf} dur={14} amp={18}>
        <Head lines={[["EK DIN MEIN", C.blue, 124]]} top={300} width={960} />
        <Pop at={2} from={0.3} style={{ position: "absolute", left: 0, right: 0, top: 450, textAlign: "center" }}>
          <div style={{ fontFamily: "Anton", fontSize: 270, lineHeight: 1, ...Sticker(C.orange, 14) }}>${v.toFixed(1)}B</div>
          <div style={{ fontFamily: "Anton", fontSize: 96, marginTop: 6, ...Sticker(C.red, 8) }}>LIQUIDATED</div>
        </Pop>
        <Pop at={30} from={0.5} style={{ position: "absolute", left: 60, right: 60, top: 880 }}>
          <div style={{ background: "#fff", borderRadius: 34, border: `5px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, padding: "22px 30px", fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: C.ink, textAlign: "center" }}>
            UDHAAR ke trades = <span style={{ color: C.blue }}>LEVERAGE</span> → <span style={{ color: C.red }}>auto-sell</span>
          </div>
        </Pop>
        <Stamp at={saaf} text="SAAF!" rot={8} size={110} style={{ left: 700, top: 330 }} />
      </Shake>
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const f = useCurrentFrame();
  const z = fr(T.zero) - fr(T.s6);
  const zero = f >= z;
  const v = interpolate(f, [z - 6, z + 4], [200000, 0], { ...cl, easing: easeIn });
  return (
    <AbsoluteFill>
      <Bg tint="#ffe6ea" />
      <Shake at={z} dur={16} amp={22}>
        <Head lines={[["DOST VICKY", C.blue], ["10x UDHAAR", C.orange]]} top={300} />
        <Pop at={2} from={0.6} style={{ position: "absolute", left: 200, top: 590 }}>
          <div style={{ width: 640, height: 470, borderRadius: 60, background: C.ink, padding: 20, boxShadow: "0 30px 60px #13204a33", rotate: `${Math.sin(f / 9) * 1.5}deg` }}>
            <div style={{ height: "100%", borderRadius: 44, background: zero ? "#fff0f2" : "#f3f8ff", position: "relative", overflow: "hidden", padding: 36 }}>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: "#13204a99", letterSpacing: 2 }}>VICKY · FUTURES ACCOUNT</div>
              <div style={{ fontFamily: "Anton", fontSize: 118, color: zero ? C.red : C.green, marginTop: 20 }}>{inr(v)}</div>
              <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: C.ink, marginTop: 6 }}>{zero ? "Position closed by exchange" : "BTC LONG · 10x leverage"}</div>
              {zero && (
                <svg viewBox="0 0 600 430" width={600} height={430} style={{ position: "absolute", left: 0, top: 0 }}>
                  <path d="M380 0 L330 120 L410 180 L300 300 L350 430 M330 120 L230 150 M300 300 L180 330" fill="none" stroke={C.ink} strokeWidth={5} strokeOpacity={0.55} />
                </svg>
              )}
            </div>
          </div>
        </Pop>
        <Stamp at={z + 3} text="LIQUIDATED" rot={-12} size={100} style={{ left: 130, top: 840 }} />
      </Shake>
    </AbsoluteFill>
  );
};

const S7: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 2, fps, config: { damping: 9, stiffness: 160 } });
  return (
    <AbsoluteFill>
      <Bg tint="#ddf7ea" burst={C.green} />
      <Particles kind="spark" n={14} seed="spk" />
      <Head lines={[["PAR ROHAN", C.blue, 124], ["BACH GAYA!", C.green, 136]]} top={300} width={960} />
      <div style={{ position: "absolute", right: 70, top: 300, scale: s, rotate: `${(1 - s) * 40 + Math.sin(f / 8) * 5}deg` }}>
        <svg viewBox="0 0 200 220" width={190} height={209}>
          <path d="M100 8 L188 40 L180 120 Q170 180 100 212 Q30 180 20 120 L12 40 Z" fill={C.green} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
          <path d="M60 112 L90 142 L146 80" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - interpolate(f, [8, 20], [0, 1], cl))} />
        </svg>
      </div>
      <Card at={8} style={{ top: 640 }}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: C.orange, letterSpacing: 3 }}>ROHAN KA RULE</div>
        <div style={{ fontFamily: "Anton", fontSize: 92, lineHeight: 1.08, color: C.ink, marginTop: 10 }}>
          Sirf utna lagao, jitna <span style={{ color: C.red }}>KHO</span> sakte ho.
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
          <Pop at={40} from={0.4}>
            <Chip color={C.blue}>No udhaar</Chip>
          </Pop>
          <Pop at={48} from={0.4}>
            <Chip color={C.green}>No panic</Chip>
          </Pop>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

const S8: React.FC = () => {
  const f = useCurrentFrame();
  const cta = fr(T.cta) - fr(T.s8);
  const a = interpolate(f, [12, 40], [0, 58], { ...cl, easing: ease });
  const b = interpolate(f, [16, 44], [0, 42], { ...cl, easing: ease });
  const Opt: React.FC<{ label: string; color: string; pct: number; at: number }> = ({ label, color, pct, at }) => (
    <Pop at={at} from={0.6}>
      <div style={{ position: "relative", height: 116, borderRadius: 32, border: `5px solid ${C.ink}`, boxShadow: `0 10px 0 ${C.ink}`, background: "#fff", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pct}%`, background: color, opacity: 0.9 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", fontFamily: "Anton", fontSize: 64, color: C.ink }}>
          <span>{label}</span>
          <span style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40 }}>?</span>
        </div>
      </div>
    </Pop>
  );
  return (
    <AbsoluteFill>
      <Bg burst={C.blue} />
      <Particles kind="confetti" n={22} seed="conf" opacity={f > cta ? 1 : 0.5} />
      <Head lines={[["AAP HOTE", C.blue, 140], ["TOH?", C.orange, 140]]} top={300} width={960} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 640, display: "flex", flexDirection: "column", gap: 30 }}>
        <Opt label="A) BUY THE DIP" color={C.orange} pct={a} at={6} />
        <Opt label="B) DOOR RAHO" color="#7fb0ff" pct={b} at={10} />
      </div>
      <Pop at={cta} from={0.4} style={{ position: "absolute", left: 600, top: 330, rotate: "6deg" }}>
        <Chip color={C.red} style={{ fontSize: 40 }}>COMMENT KARO!</Chip>
      </Pop>
    </AbsoluteFill>
  );
};

const SHOTS: { t: number; C: React.FC }[] = [
  { t: 0, C: S1 },
  { t: T.s2, C: S2 },
  { t: T.s3, C: S3 },
  { t: T.s4, C: S4 },
  { t: T.s5, C: S5 },
  { t: T.s6, C: S6 },
  { t: T.s7, C: S7 },
  { t: T.s8, C: S8 },
];

/* ---------- colour-bar wipe that hides each cut ---------- */
const WIPE = 14;
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CUTS.map((c, i) => {
        const lf = f - (fr(c) - WIPE / 2);
        if (lf < 0 || lf > WIPE) return null;
        const p = Easing.bezier(0.6, 0, 0.4, 1)(lf / WIPE);
        const x = -2700 + 4200 * p;
        const cols = i % 2 ? [C.blue, C.yellow, C.orange] : [C.orange, C.yellow, C.blue];
        return (
          <AbsoluteFill key={i} style={{ pointerEvents: "none" }}>
            <div style={{ position: "absolute", top: -50, height: 2020, left: x - 90, width: 2380, transform: "skewX(-15deg)", background: cols[1], borderLeft: `10px solid ${C.ink}` }} />
            <div style={{ position: "absolute", top: -50, height: 2020, left: x, width: 2200, transform: "skewX(-15deg)", background: cols[0], borderLeft: `10px solid ${C.ink}` }} />
            <div style={{ position: "absolute", top: -50, height: 2020, left: x + 160, width: 1880, transform: "skewX(-15deg)", background: cols[2], borderLeft: `10px solid ${C.ink}`, opacity: 0.95 }} />
            <div style={{ position: "absolute", top: 860, left: x + 700, fontFamily: "Anton", fontSize: 150, color: "#fff", WebkitTextStroke: `4px ${C.ink}`, paintOrder: "stroke fill", whiteSpace: "nowrap", transform: "skewX(-15deg)" }}>@mintwithsid</div>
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
  /* life: slow push-in/out + beat punches */
  const life = 1 + 0.025 * Math.sin(t * 0.9) + punchAt(t) * 1.2;
  const s = R.s * life;
  const W = 1080 * s;
  const left = R.hx - HEAD.x * s, top = R.hy - HEAD.y * s;
  const masked = R.r < 1200;
  const shake = R.crash > 0.5 && f % 2 === 0 ? (random(`cz${f}`) - 0.5) * 18 : 0;
  const S = { sync: sync as LipSync, outfit: "navy" as const, bg: "none" as const, expr: exprAt, width: W, id: "sid" };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* crash-zoom flash */}
      {R.crash > 0 && <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 55%, transparent 30%, ${C.red}${Math.round(R.crash * 90).toString(16).padStart(2, "0")} 100%)` }} />}
      {R.crash > 0 && (
        <svg width={1080} height={1920} style={{ position: "absolute", opacity: R.crash * 0.55 }}>
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i / 36) * Math.PI * 2 + random(`zl${i}`);
            const r0 = 420 + random(`zr${i}${Math.floor(f / 2)}`) * 120;
            return <line key={i} x1={540 + Math.cos(a) * r0} y1={1000 + Math.sin(a) * r0} x2={540 + Math.cos(a) * 1400} y2={1000 + Math.sin(a) * 1400} stroke={C.ink} strokeWidth={6 + random(`zw${i}`) * 10} />;
          })}
        </svg>
      )}
      {/* circle backing disc + ring */}
      {R.circ > 0 && <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", background: `radial-gradient(circle at 40% 35%, #fff, #bcd7ff)`, opacity: R.circ, boxShadow: `0 8px 0 ${C.ink}` }} />}
      <AbsoluteFill style={{ clipPath: masked ? `circle(${R.r}px at ${R.hx}px ${R.hy}px)` : undefined, translate: `${shake}px 0` }}>
        <div style={{ position: "absolute", left, top, filter: R.circ > 0.5 ? undefined : "drop-shadow(0 24px 30px #13204a40)" }}>
          <SidAvatar {...S} />
        </div>
      </AbsoluteFill>
      {R.circ > 0 && (
        <>
          <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", border: `8px solid ${C.ink}`, boxSizing: "border-box", opacity: R.circ }} />
          <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", border: `5px dashed ${C.orange}`, boxSizing: "border-box", opacity: R.circ, scale: 1.12, rotate: `${f * 2}deg` }} />
          <div style={{ position: "absolute", left: R.hx - 60, top: R.hy + R.r - 24, padding: "4px 18px", borderRadius: 999, background: C.red, border: `4px solid ${C.ink}`, fontFamily: "Inter", fontWeight: 900, fontSize: 22, color: "#fff", letterSpacing: 2, opacity: R.circ }}>
            <span style={{ opacity: Math.floor(f / 12) % 2 ? 1 : 0.4 }}>●</span> LIVE
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- captions ---------- */
type W = { w: string; s: number; e: number; end: boolean; comma: boolean };
const WORDS = words as W[];
const CHUNKS: W[][] = (() => {
  const o: W[][] = [];
  let cur: W[] = [];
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
const HL = (w: string) => (/₹|\$|%|\d/.test(w) ? C.orange : /gayab|dhadaam|zero|udhaar|neeche|saaf|kho/i.test(w) ? C.red : /Bitcoin|Ethereum|Rohan|Vicky|December/i.test(w) ? C.blue : /bach|dip/i.test(w) ? C.green : C.purple);
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const R = rigAt(t);
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    return t >= c[0].s - 0.05 && t < (next ? next[0].s - 0.05 : c[c.length - 1].e + 0.8);
  });
  if (idx < 0 || R.crash > 0.5) return null;
  const chunk = CHUNKS[idx];
  const sf = (chunk[0].s - 0.05) * fps;
  const k = spring({ frame: f - sf, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const top = interpolate(Math.min(1, R.hero), [0, 1], [1092, 1010]);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, display: "flex", justifyContent: "center", gap: 12, scale: 0.7 + 0.3 * k, opacity: Math.min(1, k * 2) }}>
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        const col = HL(w.w);
        return (
          <span
            key={i}
            style={{
              fontFamily: "Inter",
              fontWeight: 900,
              fontSize: 62,
              padding: "2px 16px 6px",
              borderRadius: 18,
              whiteSpace: "nowrap",
              color: active ? "#fff" : C.ink,
              background: active ? col : "#ffffffe6",
              border: `4px solid ${C.ink}`,
              boxShadow: `0 6px 0 ${C.ink}`,
              scale: active ? 1.1 : 1,
              rotate: active ? "-2deg" : "0deg",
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

/* ---------- brand + news chip (every frame) ---------- */
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const blink = Math.floor(f / 15) % 2 === 0;
  const R = rigAt(f / fps);
  return (
    <>
      <div style={{ position: "absolute", top: 196, left: 60, display: "flex", alignItems: "center", gap: 12, padding: "8px 24px 8px 8px", borderRadius: 999, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}` }}>
        <div style={{ width: 48, height: 48, borderRadius: 24, background: C.orange, border: `3px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center", rotate: `${Math.sin(f / 10) * 10}deg` }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.ink }}>@mintwithsid</div>
      </div>
      <div style={{ position: "absolute", top: 202, left: 420, display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 999, background: C.blue, border: `4px solid ${C.ink}`, fontFamily: "Inter", fontWeight: 900, fontSize: 24, color: "#fff", letterSpacing: 2, opacity: 1 - R.circ * 0.0 }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: blink ? C.yellow : "#ffffff55" }} />
        CRYPTO NEWS · 5 DEC
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${C.orange}, ${C.blue})` }} />
      {R.hero < 0.5 && R.crash < 0.05 && (
        <div style={{ position: "absolute", left: 60, top: 1236, fontFamily: "Inter", fontWeight: 800, fontSize: 21, color: "#13204a88", width: 380, lineHeight: 1.3 }}>
          Kirdaar kalpanik, daam asli (Twelve Data). Not financial advice; crypto is high-risk.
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
  const push = 1 + (t - start) * 0.012;
  const p = punchAt(t);
  return <AbsoluteFill style={{ scale: push + p, rotate: `${p * 12 * (Math.floor(t * 3) % 2 ? 1 : -1)}deg` }}>{children}</AbsoluteFill>;
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [0, "sip/braam", 0.5], [0, "sfx/impact", 0.45], [0.05, "sfx/whoosh", 0.35], [T.gayab, "sfx/glitch", 0.45], [T.gayab, "sfx/stamp", 0.4],
  [T.rohan - 0.1, "sfx/whoosh", 0.4], [T.rohan + 0.1, "sfx/pop", 0.45], [T.drop, "sfx/impact", 0.55], [T.drop, "sip/counter", 0.35], [T.drop + 0.27, "sfx/stamp", 0.65],
  [T.s2 + 0.2, "sip/notif", 0.45], [T.s2 + 0.47, "sip/notif", 0.4], [T.s2 + 0.73, "sip/notif", 0.4], [T.s2, "sip/heartbeat", 0.45], [T.dhadaam, "sfx/impact", 0.6], [T.dhadaam, "sfx/stamp", 0.5],
  [T.s3 + 0.1, "sip/riser", 0.3], [T.two, "sfx/impact", 0.55], [T.two, "sfx/stamp", 0.5],
  [T.s4 + 0.2, "sip/counter", 0.3],
  [T.s5 + 0.1, "sip/braam", 0.4], [T.s5 + 0.15, "sip/counter", 0.35], [T.s5 + 1.0, "sfx/pop", 0.45], [T.saaf, "sfx/stamp", 0.6], [T.saaf, "sfx/cash", 0.35],
  [T.s6 + 0.1, "sfx/pop", 0.45], [T.zero - 0.05, "sfx/impact", 0.7], [T.zero, "sfx/glitch", 0.45], [T.zero + 0.1, "sfx/stamp", 0.6],
  [T.s7 + 0.1, "sip/shimmer", 0.5], [T.s7 + 0.3, "sfx/cash", 0.35], [T.s7 + 1.3, "sfx/pop", 0.4], [T.s7 + 1.6, "sfx/pop", 0.4],
  [T.s8 + 0.2, "sfx/pop", 0.45], [T.s8 + 0.35, "sfx/pop", 0.45], [T.cta, "sip/notif", 0.5], [T.cta, "sfx/crowd", 0.25],
  ...CUTS.map((c): Cue => [c - 0.22, "sfx/whoosh", 0.45]),
  ...RIG.slice(1).filter(([, m]) => m === "circle" || m === "pop").map(([t]): Cue => [t + 0.05, "sfx/pop", 0.35]),
];

export const CryptoReel: React.FC = () => (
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
    <Wipes />
    <Hud />
    <Audio src={staticFile("crypto/voiceover.mp3")} />
    <Audio src={staticFile("sip/score.mp3")} volume={(f) => interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.12, 0.12, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(4)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const CryptoComposition = () => <Composition id="CryptoReel" component={CryptoReel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />;
