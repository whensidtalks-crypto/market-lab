/* ~2 min long-form (1920x1080): "Aapki LIC policy aapko kitna de rahi hai?" Endowment vs term + SIP, told through Rohan.
   Layout: content lives in x 100-1820, y 150-860. Captions own the band y 895-975. Sid sits in a circle bottom-left
   (x 80-330, y 755-1005); content never enters x<380 below y 720. In the CTA Sid moves to the right third. */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ExprName, LipSync, SidAvatar } from "../avatar/SidAvatar";
import { Burst, cl, ease, FPS, Grain } from "../sip/fx";
import words from "./captions.json";
import sync from "./lipsync.json";

export const C = {
  ink: "#0f1b3d",
  gold: "#ffc21a",
  gold2: "#f59e0b",
  orange: "#ff7a00",
  blue: "#1d6bff",
  red: "#ff2d55",
  green: "#10b26c",
  purple: "#7b4dff",
  grey: "#8a94ad",
  cream: "#fff8ee",
  sand: "#f6ead6",
  sky: "#e7f2ff",
  mint: "#e3f7ec",
};
const fr = (s: number) => Math.round(s * FPS);
const END = 126.0;
const TOTAL = fr(END);
const back = Easing.bezier(0.34, 1.45, 0.64, 1);
const X0 = 100; // left margin

/* ---------- timeline (seconds in the voiceover) ---------- */
const T = {
  kaagaz: 0.98, almaari: 2.00, hB: 4.03, chup: 4.55, l13: 5.69, kha: 6.36, hC: 7.95, dbl: 9.52, hD: 10.63, par: 12.34, y20: 12.93, six: 15.70,
  s2: 17.25, age: 18.67, job: 19.84, uncle: 20.69, bima: 23.60,
  s3: 25.23, prem: 26.55, x20: 28.33, cover: 30.41, mat: 33.38,
  s4: 34.57, teen: 38.43,
  s5: 39.35, j1: 41.80, six2: 44.94, fd: 46.80,
  s6: 47.84, inf20: 51.45, inf6: 53.11,
  s7: 54.32, fam: 58.13, ghar: 59.91,
  s8: 61.05, crore: 63.62, tprem: 65.40, t10k: 66.76,
  s9: 67.62, m3333: 70.60, r12: 75.02, l33: 76.58, r10: 77.55, l25: 78.34,
  s10: 79.46, cov10: 80.35, cr1: 81.57, das: 82.85, wahi: 83.64, sur: 85.34,
  s11: 88.83, guar: 90.64, risk: 92.58, eq: 95.79,
  s12: 98.26, three: 99.88, five: 102.49, surr: 104.00,
  s13: 106.09, ins: 107.37, inv: 109.45, term: 111.82, sip: 112.88,
  s14: 113.53, calc: 116.02, adv: 117.00,
  s15: 117.74, cmt: 120.20, papa: 122.09,
};
const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.s11, T.s12, T.s13, T.s14, T.s15];
const HITS = [0, T.almaari, T.hB, T.l13, T.hC, T.dbl, T.hD, T.y20, T.six, T.prem, T.cover, T.mat, T.teen, T.six2, T.fd, T.inf6, T.ghar, T.crore, T.t10k, T.m3333, T.l33, T.cr1, T.das, T.guar, T.risk, T.five, T.surr, T.ins, T.term, T.sip, T.cmt];
const punchAt = (t: number) => HITS.reduce((a, h) => a + (t >= h ? 0.035 * Math.exp(-(t - h) * 9) : 0), 0);

/* ---------- Sid rig ---------- */
type Rig = { hx: number; hy: number; s: number; r: number };
const HEAD = { x: 545, y: 795 };
const MODE: Record<string, Rig> = {
  circle: { hx: 205, hy: 880, s: 0.3, r: 125 },
  side: { hx: 1585, hy: 600, s: 0.82, r: 1900 },
};
const RIG: [number, keyof typeof MODE][] = [[0, "circle"], [T.s15, "side"]];
const rigAt = (t: number): Rig & { circ: number; side: number } => {
  let i = 0;
  while (i + 1 < RIG.length && t >= RIG[i + 1][0]) i++;
  const [t0, m] = RIG[i];
  const prev = i > 0 ? MODE[RIG[i - 1][1]] : MODE[m];
  const cur = MODE[m];
  const k = i === 0 ? 1 : interpolate(t, [t0, t0 + 0.6], [0, 1], { ...cl, easing: back });
  const kr = i === 0 ? 1 : interpolate(t, [t0, t0 + 0.5], [0, 1], { ...cl, easing: ease });
  const L = (a: number, b: number) => a + (b - a) * k;
  const r = Math.exp(Math.log(prev.r) + (Math.log(cur.r) - Math.log(prev.r)) * kr);
  return { hx: L(prev.hx, cur.hx), hy: L(prev.hy, cur.hy), s: L(prev.s, cur.s), r, circ: interpolate(r, [150, 700], [1, 0], cl), side: m === "side" ? k : 0 };
};
const EXPR_AT: [number, ExprName][] = [
  [0, "serious"], [T.hB, "concern"], [T.hC, "bright"], [T.hD, "skeptic"], [T.s2, "bright"], [T.s3, "neutral" as ExprName], [T.mat, "raise"], [T.s4, "serious"], [T.fd, "skeptic"], [T.s6, "concern"], [T.s7, "serious"],
  [T.s8, "bright"], [T.l33, "excited"], [T.das, "excited"], [T.s11, "neutral" as ExprName], [T.s12, "concern"], [T.s13, "serious"], [T.term, "bright"], [T.s14, "raise"], [T.s15, "excited"],
];
const exprAt = (_p: number, t: number) => [...EXPR_AT].reverse().find(([s]) => t >= s)?.[1];

/* ---------- building blocks ---------- */
export const Pop: React.FC<{ at?: number; children: React.ReactNode; style?: React.CSSProperties; from?: number; damping?: number }> = ({ at = 0, children, style, from = 0.4, damping = 11 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - at, fps, config: { damping, stiffness: 190, mass: 0.7 } });
  return <div style={{ scale: from + (1 - from) * s, opacity: interpolate(s, [0, 0.25], [0, 1], cl), ...style }}>{children}</div>;
};
export const Sticker = (c: string, d = 7, ink = C.ink, sw = 3): React.CSSProperties => ({ color: c, textShadow: `0 ${d}px 0 ${ink}`, WebkitTextStroke: `${sw}px ${ink}`, paintOrder: "stroke fill" });
const Head: React.FC<{ lines: [string, string, number?][]; at?: number; top?: number; left?: number; width?: number; center?: boolean }> = ({ lines, at = 0, top = 150, left = X0, width = 1720, center }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left, top, width, fontFamily: "Anton", lineHeight: 1.02, letterSpacing: 1, textAlign: center ? "center" : "left" }}>
      {lines.map(([txt, col, size = 96], i) => {
        const s = spring({ frame: f - at - i * 3, fps, config: { damping: 12, stiffness: 210, mass: 0.6 } });
        return (
          <div key={i} style={{ transformOrigin: center ? "center" : "left center", translate: `${(1 - s) * (center ? 0 : -380)}px ${(1 - s) * (center ? 60 : 0)}px`, scale: `${(0.6 + 0.4 * s) * (1 + (1 - s) * 0.25)} ${0.6 + 0.4 * s}`, opacity: interpolate(s, [0, 0.2], [0, 1], cl), fontSize: size, whiteSpace: "nowrap", ...Sticker(col) }}>
            {txt}
          </div>
        );
      })}
    </div>
  );
};
export const Box: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; at?: number; pad?: number; bg?: string; from?: number }> = ({ children, style, at = 0, pad = 32, bg = "#fff", from = 0.75 }) => (
  <Pop at={at} from={from} damping={14} style={{ position: "absolute", ...style }}>
    <div style={{ background: bg, borderRadius: 36, border: `5px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}, 0 30px 60px #0f1b3d22`, padding: pad, position: "relative", overflow: "hidden", height: "100%", boxSizing: "border-box" }}>{children}</div>
  </Pop>
);
export const Chip: React.FC<{ color: string; children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ color, children, style, dark }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "8px 24px", borderRadius: 999, background: color, color: dark ? C.ink : "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 32, letterSpacing: 1, border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);
export const Stamp: React.FC<{ at: number; text: string; color?: string; rot?: number; size?: number; style?: React.CSSProperties; dark?: boolean }> = ({ at, text, color = C.red, rot = -8, size = 80, style, dark }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [at, at + 6], [0, 1], { ...cl, easing: ease });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", rotate: `${rot}deg`, scale: 2 - k, opacity: k, ...style }}>
      <div style={{ fontFamily: "Anton", fontSize: size, color: dark ? C.ink : "#fff", background: color, padding: "2px 26px", borderRadius: 16, border: `6px solid ${C.ink}`, boxShadow: `0 9px 0 ${C.ink}`, letterSpacing: 2, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};
export const Shake: React.FC<{ at: number; dur?: number; amp?: number; children: React.ReactNode }> = ({ at, dur = 12, amp = 12, children }) => {
  const f = useCurrentFrame();
  const k = f >= at && f < at + dur ? 1 - (f - at) / dur : 0;
  return <AbsoluteFill style={{ translate: `${(random(`sx${f}`) - 0.5) * amp * 2 * k}px ${(random(`sy${f}`) - 0.5) * amp * 2 * k}px` }}>{children}</AbsoluteFill>;
};
const Note: React.FC<{ children: React.ReactNode; top?: number; left?: number; width?: number }> = ({ children, top = 822, left = 420, width = 1400 }) => (
  <div style={{ position: "absolute", left, top, width, fontFamily: "Inter", fontWeight: 700, fontSize: 21, color: "#0f1b3d88", lineHeight: 1.3 }}>{children}</div>
);
export const lakh = (v: number) => `₹${v.toFixed(v < 10 ? 1 : 0)} L`;
export const Sparkles: React.FC<{ n?: number; seed?: string }> = ({ n = 12, seed = "spk" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }).map((_, i) => {
        const x = 420 + random(`${seed}x${i}`) * 1400;
        const y = 150 + random(`${seed}y${i}`) * 680;
        const tw = Math.max(0, Math.sin(f / 7 + i * 2.1));
        return (
          <svg key={i} width={36} height={36} viewBox="0 0 40 40" style={{ position: "absolute", left: x, top: y, scale: 0.3 + tw, opacity: tw }}>
            <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" fill={i % 3 ? C.gold : "#fff"} />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};
const Bg: React.FC<{ tint?: string; burst?: string; cx?: string; cy?: string }> = ({ tint = C.sky, burst, cx = "50%", cy = "45%" }) => {
  const f = useCurrentFrame();
  const blobs = [
    [12, 20, 700, C.orange],
    [88, 25, 760, C.blue],
    [30, 90, 680, C.gold],
    [80, 85, 600, C.purple],
  ] as const;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${C.cream} 0%, ${tint} 100%)`, overflow: "hidden" }}>
      {burst && <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${f * 0.4}deg at ${cx} ${cy}, ${burst}22 0deg 7deg, transparent 7deg 14deg)` }} />}
      {burst && <AbsoluteFill style={{ background: `radial-gradient(circle at ${cx} ${cy}, #ffffffee 0%, #ffffff00 40%)` }} />}
      {blobs.map(([x, y, r, c], i) => (
        <div key={i} style={{ position: "absolute", left: `${x + Math.sin(f / 60 + i) * 3}%`, top: `${y + Math.cos(f / 75 + i * 2) * 3}%`, width: r, height: r, marginLeft: -r / 2, marginTop: -r / 2, borderRadius: "50%", background: c, opacity: 0.11, filter: "blur(80px)" }} />
      ))}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${C.ink}1a 2.5px, transparent 2.5px)`, backgroundSize: "46px 46px", backgroundPosition: `${(f * 0.5) % 46}px 0`, opacity: 0.6 }} />
    </AbsoluteFill>
  );
};

/* ---------- flat illustrations ---------- */
const Person: React.FC<{ size: number; kind: "rohan" | "uncle"; talk?: boolean }> = ({ size, kind, talk }) => {
  const f = useCurrentFrame();
  const mouth = talk ? 4 + Math.abs(Math.sin(f / 2.5)) * 10 : 4;
  const blink = f % 90 < 4 ? 1 : 12;
  const skin = kind === "rohan" ? "#f1c29a" : "#e3ab82";
  const shirt = kind === "rohan" ? C.blue : C.orange;
  return (
    <svg viewBox="0 0 300 380" width={size} height={size * 1.27} style={{ overflow: "visible" }}>
      <path d="M40 380 C40 280 90 250 150 250 C210 250 260 280 260 380 Z" fill={shirt} stroke={C.ink} strokeWidth={7} />
      {kind === "rohan" ? <path d="M120 252 L150 300 L180 252" fill="#fff" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /> : <path d="M150 256 L150 340" stroke={C.ink} strokeWidth={6} />}
      <rect x={128} y={210} width={44} height={50} fill={skin} stroke={C.ink} strokeWidth={6} />
      <ellipse cx={150} cy={140} rx={88} ry={98} fill={skin} stroke={C.ink} strokeWidth={7} />
      {kind === "rohan" ? (
        <path d="M62 132 C58 60 110 34 154 38 C206 40 244 70 238 132 C222 100 196 84 160 92 C130 98 96 96 62 132 Z" fill={C.ink} />
      ) : (
        <>
          <path d="M64 150 C58 120 66 96 80 88 L86 140 Z M236 150 C242 120 234 96 220 88 L214 140 Z" fill="#c9ccd6" stroke={C.ink} strokeWidth={5} />
          <circle cx={118} cy={142} r={24} fill="none" stroke={C.ink} strokeWidth={6} />
          <circle cx={182} cy={142} r={24} fill="none" stroke={C.ink} strokeWidth={6} />
          <path d="M142 142 L158 142" stroke={C.ink} strokeWidth={6} />
          <path d="M110 196 C126 182 140 186 150 192 C160 186 174 182 190 196 C172 200 160 198 150 196 C140 198 128 200 110 196 Z" fill="#555c70" stroke={C.ink} strokeWidth={4} />
        </>
      )}
      <ellipse cx={118} cy={144} rx={8} ry={blink === 1 ? 1.5 : 10} fill={C.ink} />
      <ellipse cx={182} cy={144} rx={8} ry={blink === 1 ? 1.5 : 10} fill={C.ink} />
      <ellipse cx={150} cy={kind === "uncle" ? 214 : 200} rx={18} ry={mouth} fill="#7a1f2b" stroke={C.ink} strokeWidth={4} />
      <ellipse cx={62} cy={148} rx={12} ry={20} fill={skin} stroke={C.ink} strokeWidth={5} />
      <ellipse cx={238} cy={148} rx={12} ry={20} fill={skin} stroke={C.ink} strokeWidth={5} />
    </svg>
  );
};
export const Bond: React.FC<{ w: number; stamp?: number; stampText?: string }> = ({ w, stamp = 0, stampText = "MATURITY ₹20 LAKH" }) => (
  <div style={{ width: w, height: w * 1.25, background: "#fffdf4", border: `6px solid ${C.ink}`, borderRadius: 18, boxShadow: `0 14px 0 ${C.ink}`, position: "relative", overflow: "hidden", padding: 34, boxSizing: "border-box" }}>
    <div style={{ position: "absolute", inset: 14, border: `4px double ${C.gold2}`, borderRadius: 10 }} />
    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: w * 0.05, color: C.gold2, letterSpacing: 4, textAlign: "center", marginTop: 10 }}>LIFE INSURANCE</div>
    <div style={{ fontFamily: "Anton", fontSize: w * 0.11, color: C.ink, textAlign: "center", lineHeight: 1.1 }}>ENDOWMENT<br />POLICY</div>
    {[0.62, 0.5, 0.7, 0.45, 0.58].map((k, i) => (
      <div key={i} style={{ height: 12, width: `${k * 100}%`, background: "#0f1b3d22", borderRadius: 6, margin: "20px auto 0" }} />
    ))}
    <svg viewBox="0 0 100 100" width={w * 0.26} height={w * 0.26} style={{ position: "absolute", right: 34, bottom: 30 }}>
      <circle cx={50} cy={50} r={44} fill={C.red} stroke={C.ink} strokeWidth={5} />
      <path d="M30 88 L22 112 L40 100 L50 116 L52 92" fill={C.red} stroke={C.ink} strokeWidth={4} />
      <text x={50} y={60} textAnchor="middle" fontFamily="Anton" fontSize={30} fill="#fff">SEAL</text>
    </svg>
    {stamp > 0 && (
      <div style={{ position: "absolute", left: 30, top: w * 0.86, rotate: "-12deg", scale: 2 - stamp, opacity: stamp, border: `6px solid ${C.green}`, color: C.green, fontFamily: "Anton", fontSize: w * 0.075, padding: "2px 16px", borderRadius: 12, whiteSpace: "nowrap" }}>{stampText}</div>
    )}
  </div>
);
export const Shield: React.FC<{ size: number; color: string; label: string; sub?: string; crack?: number }> = ({ size, color, label, sub, crack = 0 }) => (
  <div style={{ position: "relative", width: size, height: size * 1.12 }}>
    <svg viewBox="0 0 200 224" width={size} height={size * 1.12} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d="M100 8 L188 40 L180 120 Q170 184 100 216 Q30 184 20 120 L12 40 Z" fill={color} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      {crack > 0 && <path d="M100 12 L88 70 L112 100 L84 150 L104 214" fill="none" stroke={C.ink} strokeWidth={7} strokeDasharray={240} strokeDashoffset={240 * (1 - crack)} />}
    </svg>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: size * 0.08 }}>
      <div style={{ fontFamily: "Anton", fontSize: size * 0.2, color: "#fff", ...Sticker("#fff", 4, C.ink, 3), lineHeight: 1 }}>{label}</div>
      {sub && <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: size * 0.075, color: "#fff", letterSpacing: 2, marginTop: 6 }}>{sub}</div>}
    </div>
  </div>
);
export const Bills: React.FC<{ w: number; n?: number; color?: string }> = ({ w, n = 5, color = C.green }) => (
  <div style={{ position: "relative", width: w, height: w * 0.5 + n * 12 }}>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: i * 4, top: (n - 1 - i) * 12, width: w, height: w * 0.5, borderRadius: 14, background: color, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: w * 0.26, height: w * 0.26, borderRadius: "50%", border: "5px solid #ffffffaa", color: "#fff", fontFamily: "Anton", fontSize: w * 0.15, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
      </div>
    ))}
  </div>
);
export const House: React.FC<{ w: number }> = ({ w }) => (
  <svg viewBox="0 0 240 220" width={w} height={w * 0.92}>
    <path d="M20 100 L120 20 L220 100" fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    <rect x={44} y={96} width={152} height={114} rx={8} fill="#fff" stroke={C.ink} strokeWidth={8} />
    {[78, 120, 162].map((x, i) => (
      <g key={i}>
        <circle cx={x} cy={136} r={i === 1 ? 14 : 17} fill={["#f1c29a", "#e9b88f", "#f1c29a"][i]} stroke={C.ink} strokeWidth={5} />
        <path d={`M${x - 22} 196 C${x - 22} 168 ${x + 22} 168 ${x + 22} 196 Z`} fill={[C.blue, C.gold, C.purple][i]} stroke={C.ink} strokeWidth={5} />
      </g>
    ))}
  </svg>
);

/* ================= shots ================= */
/* S1 HOOK in four fast beats:
   A "Ruko! ye kaagaz aapke ghar ki almaari mein..."  cupboard bursts open, the policy flies at camera
   B "...chupchaap ₹13 lakh tak kha raha hai!"        the policy chomps falling notes, red counter
   C "Ghar waale: paisa double ho jaayega!"            happy bubble, ₹10 L -> ₹20 L
   D "Haan, double... par 20 saal mein. Sirf 6%!"     calendar races 2026 -> 2046, 6% slams in */
const Almirah: React.FC<{ open: number; w: number }> = ({ open, w }) => (
  <div style={{ position: "relative", width: w, height: w * 1.35, perspective: 1400 }}>
    <div style={{ position: "absolute", inset: 0, background: "#5b3a1e", border: `8px solid ${C.ink}`, borderRadius: 18, boxShadow: `0 14px 0 ${C.ink}` }} />
    <div style={{ position: "absolute", inset: 22, background: "radial-gradient(circle at 50% 40%, #fff6c9, #f3b54a 70%)", borderRadius: 8, border: `5px solid ${C.ink}` }} />
    {[0, 1].map((i) => (
      <div key={i} style={{ position: "absolute", top: 14, bottom: 14, [i ? "right" : "left"]: 14, width: (w - 28) / 2, background: "#8a5a2b", border: `6px solid ${C.ink}`, borderRadius: 10, transformOrigin: i ? "right center" : "left center", transform: `rotateY(${(i ? 1 : -1) * open * 105}deg)`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", inset: 22, border: `5px solid #0f1b3d55`, borderRadius: 8 }} />
        <div style={{ position: "absolute", top: "48%", [i ? "left" : "right"]: 16, width: 14, height: 56, background: C.gold, border: `4px solid ${C.ink}`, borderRadius: 7 }} />
      </div>
    ))}
  </div>
);
const Teeth: React.FC<{ w: number; bite: number }> = ({ w, bite }) => {
  const n = 7;
  const tri = (y0: number, dir: number) => Array.from({ length: n }, (_, i) => { const x = (i / n) * w, x2 = ((i + 0.5) / n) * w, x3 = ((i + 1) / n) * w; return `M${x} ${y0} L${x2} ${y0 + dir * 46} L${x3} ${y0} Z`; }).join(" ");
  return (
    <svg width={w} height={200} style={{ position: "absolute", left: 0, top: "50%", marginTop: -100, overflow: "visible" }}>
      <rect x={0} y={100 - 70 * bite} width={w} height={140 * bite} fill="#7a1f2b" stroke={C.ink} strokeWidth={6} />
      <g transform={`translate(0 ${-70 * bite})`}><path d={tri(100, 1)} fill="#fff" stroke={C.ink} strokeWidth={5} /></g>
      <g transform={`translate(0 ${70 * bite})`}><path d={tri(100, -1)} fill="#fff" stroke={C.ink} strokeWidth={5} /></g>
    </svg>
  );
};
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const B = fr(T.hB), Cc = fr(T.hC), D = fr(T.hD);
  const beat = f < B ? 0 : f < Cc ? 1 : f < D ? 2 : 3;
  const flash = [B, Cc, D].reduce((a, b) => a + (f >= b && f < b + 5 ? 1 - (f - b) / 5 : 0), 0);
  if (beat === 0) {
    const open = interpolate(f, [fr(T.almaari) - 4, fr(T.almaari) + 6], [0, 1], { ...cl, easing: back });
    const fly = spring({ frame: f - fr(T.almaari) - 4, fps, config: { damping: 13, stiffness: 120, mass: 0.8 } });
    return (
      <AbsoluteFill>
        <Bg tint="#ffe3d3" burst={C.red} cx="50%" cy="48%" />
        <Shake at={0} dur={14} amp={22}>
          <Stamp at={-4} text="RUKO!" rot={-8} size={170} style={{ left: 420, top: 170 }} />
        </Shake>
        <Pop at={2} from={0.6} style={{ position: "absolute", left: 1180, top: 160 }}><Almirah open={open} w={430} /></Pop>
        {f >= fr(T.almaari) && (
          <div style={{ position: "absolute", left: 1230 - 270 * fly, top: 260 - 100 * fly, scale: 0.3 + 0.7 * fly, rotate: `${(1 - fly) * 40 - 6}deg`, transformOrigin: "center", opacity: interpolate(fly, [0, 0.1], [0, 1], cl) }}>
            <Bond w={340} />
          </div>
        )}
        <Pop at={fr(T.kaagaz)} from={0.5} style={{ position: "absolute", left: 430, top: 505 }}>
          <div style={{ fontFamily: "Anton", fontSize: 92, lineHeight: 1.02, ...Sticker(C.ink, 6, C.ink, 0) }}>
            YE KAAGAZ<br /><span style={{ ...Sticker(C.orange, 7) }}>AAPKE GHAR</span><br />MEIN BHI HAI!
          </div>
        </Pop>
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      </AbsoluteFill>
    );
  }
  if (beat === 1) {
    const lf = f - B;
    const bite = Math.abs(Math.sin(lf / 3.2)) * 0.9 + 0.1;
    const v = interpolate(f, [fr(T.l13) - 2, fr(T.l13) + 20], [0, 13], { ...cl, easing: ease });
    return (
      <AbsoluteFill>
        <Bg tint="#ffd5dc" burst={C.red} cx="27%" cy="48%" />
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, transparent 45%, #ff2d5544 100%)" }} />
        {Array.from({ length: 9 }).map((_, i) => {
          const st = i * 5;
          const k = interpolate(lf, [st, st + 18], [0, 1], cl);
          if (k <= 0 || k >= 1) return null;
          return (
            <div key={i} style={{ position: "absolute", left: 1100 - 620 * k + Math.sin(i) * 40, top: 160 + 330 * k + (i % 3) * 30, rotate: `${i * 40 + lf * 9}deg`, scale: 1 - 0.6 * k }}>
              <Bills w={150} n={1} />
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 430, top: 250, rotate: `${Math.sin(lf / 2) * 3}deg` }}>
          <div style={{ position: "relative" }}>
            <Bond w={300} />
            <Teeth w={300} bite={bite} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 900, top: 190 }}>
          <Pop at={fr(T.chup)} from={0.5}><Chip color={C.ink} style={{ color: C.gold, fontSize: 40 }}>🤫 CHUPCHAAP</Chip></Pop>
          <Shake at={fr(T.l13)} dur={14} amp={16}>
            <div style={{ position: "absolute", left: 0, top: 80, fontFamily: "Anton", fontSize: 250, lineHeight: 1, whiteSpace: "nowrap", ...Sticker(C.red, 14, C.ink, 6) }}>₹{Math.round(v)} LAKH</div>
          </Shake>
          {f >= fr(T.kha) && (
            <Pop at={fr(T.kha)} from={0.3} damping={9} style={{ position: "absolute", left: 0, top: 360 }}>
              <div style={{ fontFamily: "Anton", fontSize: 92, whiteSpace: "nowrap", ...Sticker("#fff", 7) }}>TAK KHA RAHA HAI!</div>
            </Pop>
          )}
        </div>
        <Note top={822}>vs ₹1 Cr term plan + ₹3,333/month SIP at an assumed 12%: ~₹33 L vs ~₹20 L after 20 years. Full maths ahead.</Note>
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      </AbsoluteFill>
    );
  }
  if (beat === 2) {
    const lf = f - Cc;
    return (
      <AbsoluteFill>
        <Bg tint="#e5f8ec" burst={C.green} cx="35%" cy="50%" />
        <Sparkles n={14} seed="dbl" />
        <Pop at={Cc} from={0.5} style={{ position: "absolute", left: 440, top: 260 }}><House w={420} /></Pop>
        <Pop at={Cc + 4} from={0.3} damping={9} style={{ position: "absolute", left: 900, top: 190, transformOrigin: "left bottom" }}>
          <div style={{ position: "relative", background: "#fff", border: `6px solid ${C.ink}`, borderRadius: 40, padding: "22px 40px", boxShadow: `0 10px 0 ${C.ink}`, fontFamily: "Anton", fontSize: 92, lineHeight: 1.05, color: C.ink, whiteSpace: "nowrap" }}>
            "PAISA <span style={{ color: C.green }}>DOUBLE</span><br />HO JAAYEGA!"
            <div style={{ position: "absolute", left: 60, bottom: -32, width: 46, height: 46, background: "#fff", borderRight: `6px solid ${C.ink}`, borderBottom: `6px solid ${C.ink}`, rotate: "45deg" }} />
          </div>
        </Pop>
        <Pop at={fr(T.dbl)} from={0.3} style={{ position: "absolute", left: 930, top: 560 }}>
          <div style={{ fontFamily: "Anton", fontSize: 120, whiteSpace: "nowrap", ...Sticker(C.blue, 8) }}>₹10 L <span style={{ color: C.ink }}>→</span> <span style={{ ...Sticker(C.green, 8) }}>₹20 L</span> <span style={{ fontSize: 90 }}>{lf > 4 ? "🤑" : ""}</span></div>
        </Pop>
        <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      </AbsoluteFill>
    );
  }
  const yr = Math.round(interpolate(f, [fr(T.y20) - 4, fr(T.y20) + 26], [2026, 2046], { ...cl, easing: Easing.bezier(0.5, 0, 0.3, 1) }));
  const six = fr(T.six) - 6;
  return (
    <AbsoluteFill>
      <Bg tint="#fff0d6" burst={f >= six ? C.orange : undefined} cx="70%" cy="50%" />
      <Pop at={D} from={0.4} style={{ position: "absolute", left: 430, top: 170 }}>
        <div style={{ fontFamily: "Anton", fontSize: 110, whiteSpace: "nowrap", ...Sticker(C.green, 8) }}>DOUBLE? ✓ HAAN...</div>
      </Pop>
      <Pop at={fr(T.par)} from={0.4} style={{ position: "absolute", left: 440, top: 340 }}>
        <div style={{ width: 400, background: "#fff", border: `6px solid ${C.ink}`, borderRadius: 28, boxShadow: `0 12px 0 ${C.ink}`, overflow: "hidden", textAlign: "center" }}>
          <div style={{ background: C.red, color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 34, padding: 10, letterSpacing: 4, borderBottom: `6px solid ${C.ink}` }}>PAR 20 SAAL MEIN</div>
          <div style={{ fontFamily: "Anton", fontSize: 170, color: C.ink, lineHeight: 1.15 }}>{yr}</div>
        </div>
      </Pop>
      {f >= six && (
        <Shake at={six + 6} dur={14} amp={14}>
          <Pop at={six} from={0.2} damping={8} style={{ position: "absolute", left: 960, top: 330 }}>
            <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 52, color: C.ink, lineHeight: 1.05 }}>YAANI SAALANA SIRF</div>
            <div style={{ fontFamily: "Anton", fontSize: 330, lineHeight: 0.95, ...Sticker(C.orange, 16, C.ink, 7) }}>~6%</div>
          </Pop>
        </Shake>
      )}
      <Burst at={fr(T.six)} x={1300} y={560} color={C.orange} n={34} spread={560} />
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

/* S2 Rohan meets Uncle */
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const u = fr(T.uncle) - fr(T.s2), b = fr(T.bima) - fr(T.s2);
  const uk = spring({ frame: f - u + 6, fps: FPS, config: { damping: 14, stiffness: 120 } });
  return (
    <AbsoluteFill>
      <Bg tint="#e6f0ff" />
      <Pop at={0} from={0.5} style={{ position: "absolute", left: 470, top: 230 }}>
        <Person size={330} kind="rohan" />
      </Pop>
      <div style={{ position: "absolute", left: 420, top: 690, display: "flex", gap: 14 }}>
        <Pop at={4} from={0.3}><Chip color={C.blue}>ROHAN</Chip></Pop>
        <Pop at={fr(T.age - T.s2)} from={0.3}><Chip color={C.gold} dark>30 SAAL</Chip></Pop>
        <Pop at={fr(T.job - T.s2)} from={0.3}><Chip color={C.green}>PEHLI NAUKRI</Chip></Pop>
      </div>
      <div style={{ position: "absolute", left: 1340 + (1 - uk) * 600, top: 250, opacity: uk }}>
        <Person size={330} kind="uncle" talk={f > u && f < u + 130} />
        <div style={{ textAlign: "center", marginTop: 10 }}>
          <Chip color={C.orange}>"HELPFUL" UNCLE</Chip>
        </div>
      </div>
      {f >= u && (
        <Pop at={u + 4} from={0.4} style={{ position: "absolute", left: 780, top: 170, transformOrigin: "right bottom" }}>
          <div style={{ position: "relative", width: 640, background: "#fff", border: `5px solid ${C.ink}`, borderRadius: 34, padding: "22px 30px", boxShadow: `0 8px 0 ${C.ink}`, fontFamily: "Anton", fontSize: 54, lineHeight: 1.1, color: C.ink }}>
            "Beta, ek <span style={{ color: C.orange }}>POLICY</span> le lo!"
            {f >= b && <div style={{ fontSize: 50, color: C.green, marginTop: 8 }}>BIMA BHI, BACHAT BHI!</div>}
            <div style={{ position: "absolute", right: 60, bottom: -28, width: 40, height: 40, background: "#fff", borderRight: `5px solid ${C.ink}`, borderBottom: `5px solid ${C.ink}`, rotate: "45deg" }} />
          </div>
        </Pop>
      )}
    </AbsoluteFill>
  );
};

/* S3 policy details */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s3);
  const paid = interpolate(f, [at(T.x20), at(T.x20) + 24], [0, 10], { ...cl, easing: ease });
  const mat = interpolate(f, [at(T.mat), at(T.mat) + 22], [0, 20], { ...cl, easing: ease });
  const Tile: React.FC<{ a: number; left: number; label: string; color: string; children: React.ReactNode }> = ({ a, left, label, color, children }) => (
    <Box at={a} style={{ left, top: 320, width: 440, height: 400 }} bg="#fff">
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color, letterSpacing: 3 }}>{label}</div>
      {children}
    </Box>
  );
  return (
    <AbsoluteFill>
      <Bg tint="#fdf0dc" />
      <Head lines={[["ROHAN KI POLICY", C.ink, 96]]} left={420} top={160} />
      <Tile a={at(T.prem)} left={420} label="PREMIUM" color={C.blue}>
        <div style={{ fontFamily: "Anton", fontSize: 108, color: C.ink, lineHeight: 1.1 }}>₹50,000</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: "#0f1b3d99" }}>har saal × 20 saal</div>
        {f >= at(T.x20) && <div style={{ marginTop: 20 }}><Chip color={C.blue} style={{ fontSize: 34 }}>KUL: {lakh(paid)}</Chip></div>}
      </Tile>
      <Tile a={at(T.cover)} left={890} label="COVER (BIMA)" color={C.red}>
        <div style={{ fontFamily: "Anton", fontSize: 96, color: C.ink, lineHeight: 1.1, whiteSpace: "nowrap" }}>₹10 LAKH</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: "#0f1b3d99" }}>sum assured</div>
      </Tile>
      <Tile a={at(T.mat) - 6} left={1360} label="20 SAAL BAAD" color={C.green}>
        <div style={{ fontFamily: "Anton", fontSize: 100, color: C.green, lineHeight: 1.1 }}>~{lakh(mat)}</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: "#0f1b3d99" }}>maturity (with bonus)</div>
      </Tile>
      <Note top={770}>Illustration: age 30, ₹10 L sum assured, 20-year term, bonus ~₹45–50 per ₹1,000 a year + final bonus. Actual bonuses vary every year.</Note>
    </AbsoluteFill>
  );
};

/* S4 three shocks */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const tn = fr(T.teen) - fr(T.s4);
  return (
    <AbsoluteFill>
      <Bg tint="#ffe3e8" burst={f >= tn ? C.red : undefined} />
      <Head lines={[["SUNNE MEIN BADA...", C.blue, 96], ["PAR ISME CHHUPE HAIN", C.ink, 80]]} left={420} top={150} />
      <Shake at={tn} dur={14} amp={14}>
        {[0, 1, 2].map((i) => (
          <Pop key={i} at={10 + i * 4} from={0.2} damping={9} style={{ position: "absolute", left: 470 + i * 450, top: 440, rotate: `${(i - 1) * 4}deg` }}>
            <div style={{ width: 380, height: 300, background: C.ink, borderRadius: 34, border: `6px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.red}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <svg viewBox="0 0 60 100" width={70} height={116}>
                <path d="M36 0 L6 56 L28 56 L20 100 L56 40 L34 40 Z" fill={C.gold} stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
              </svg>
              <div style={{ fontFamily: "Anton", fontSize: 60, color: "#fff", letterSpacing: 2 }}>{f >= tn + i * 4 ? `JHATKA #${i + 1}` : "?"}</div>
            </div>
          </Pop>
        ))}
      </Shake>
    </AbsoluteFill>
  );
};

/* S5 shock 1: return ~6% = FD */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s5);
  const bar = (a: number, pct: number) => interpolate(f, [a, a + 18], [0, pct], { ...cl, easing: ease });
  const B: React.FC<{ a: number; pct: number; label: string; color: string; left: number }> = ({ a, pct, label, color, left }) => {
    const v = bar(a, pct);
    return (
      <div style={{ position: "absolute", left, bottom: 330, width: 200 }}>
        <div style={{ fontFamily: "Anton", fontSize: 64, textAlign: "center", color: C.ink }}>{v > 0.1 ? `~${v.toFixed(1)}%` : ""}</div>
        <div style={{ height: v * 52, background: color, border: `5px solid ${C.ink}`, borderRadius: "18px 18px 0 0", boxShadow: `inset 0 -20px 0 #0000001a` }} />
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, textAlign: "center", color: C.ink, marginTop: 10 }}>{label}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Bg tint="#fff1d6" />
      <Pop at={0} from={0.4} style={{ position: "absolute", left: 420, top: 150 }}><Chip color={C.red} style={{ fontSize: 36 }}>JHATKA #1 · RETURN</Chip></Pop>
      <Pop at={10} from={0.5} style={{ position: "absolute", left: 420, top: 260 }}>
        <div style={{ fontFamily: "Anton", fontSize: 110, lineHeight: 1.05, ...Sticker(C.blue, 7) }}>₹10 L <span style={{ color: C.ink }}>→</span> <span style={{ color: C.green }}>₹20 L</span></div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: "#0f1b3d99", marginTop: 8 }}>20 saal mein "double"</div>
      </Pop>
      {f >= at(T.six2) - 2 && (
        <Pop at={at(T.six2)} from={0.3} damping={9} style={{ position: "absolute", left: 420, top: 520 }}>
          <div style={{ background: "#fff", border: `5px solid ${C.ink}`, borderRadius: 30, padding: "16px 30px", boxShadow: `0 10px 0 ${C.ink}`, fontFamily: "Anton", fontSize: 76, color: C.ink }}>
            = sirf <span style={{ color: C.orange }}>~6%</span> saalana
          </div>
        </Pop>
      )}
      <div style={{ position: "absolute", left: 1180, top: 0, width: 640, height: 1080 }}>
        <B a={at(T.six2) - 4} pct={6} label="ENDOWMENT" color={C.orange} left={60} />
        <B a={at(T.fd) - 6} pct={6.5} label="BANK FD" color={C.grey} left={340} />
        <div style={{ position: "absolute", left: 30, right: 40, bottom: 326, height: 6, background: C.ink, borderRadius: 3 }} />
      </div>
      <Stamp at={at(T.fd) + 4} text="FD JITNA!" rot={-6} size={84} style={{ left: 720, top: 680 }} />
      <Note>Endowment IRR typically ~4–6% (PrimeInvestor, Zerodha Varsity and other analyses). Our illustration: ₹50k × 20 yrs → ~₹20 L ≈ 6.2%. FD rates vary.</Note>
    </AbsoluteFill>
  );
};

/* S6 shock 2: inflation */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s6);
  const k = interpolate(f, [at(T.inf6) - 4, at(T.inf6) + 16], [1, 0.72], { ...cl, easing: ease });
  const val = interpolate(f, [at(T.inf6) - 4, at(T.inf6) + 16], [20, 6.2], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Bg tint="#ffe9e2" />
      <Pop at={0} from={0.4} style={{ position: "absolute", left: 420, top: 150 }}><Chip color={C.red} style={{ fontSize: 36 }}>JHATKA #2 · MEHNGAI</Chip></Pop>
      <Pop at={at(T.inf20)} from={0.5} style={{ position: "absolute", left: 470, top: 280 }}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: "#0f1b3d99", marginBottom: 16 }}>2046 MEIN MILENGE</div>
        <div style={{ scale: k, transformOrigin: "left top", filter: `saturate(${0.3 + 0.7 * k})` }}>
          <Bills w={380} n={6} />
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 1040, top: 290 }}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, color: "#0f1b3d99" }}>{f >= at(T.inf6) ? "AAJ KE HISAAB SE" : "₹20 LAKH ki value"}</div>
        <div style={{ fontFamily: "Anton", fontSize: 220, lineHeight: 1, ...Sticker(f >= at(T.inf6) ? C.red : C.green, 12, C.ink, 5) }}>{lakh(val)}</div>
        {f >= at(T.inf6) + 10 && (
          <Pop at={at(T.inf6) + 10} from={0.4}>
            <Chip color={C.ink} style={{ color: C.gold }}>2/3 VALUE MAHANGAI KHA GAYI</Chip>
          </Pop>
        )}
      </div>
      <Note>Assumes 6% average inflation for 20 years: ₹20 L ÷ 1.06^20 ≈ ₹6.2 L in today's money.</Note>
    </AbsoluteFill>
  );
};

/* S7 shock 3: cover too small */
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s7);
  const crack = interpolate(f, [at(T.fam) + 10, at(T.fam) + 22], [0, 1], cl);
  const needs = ["Ghar ka kharcha", "Bachchon ki fees", "Home loan EMI", "Parents ki dawai", "Shaadi, future..."];
  return (
    <AbsoluteFill>
      <Bg tint="#eef0ff" />
      <Pop at={0} from={0.4} style={{ position: "absolute", left: 420, top: 150 }}><Chip color={C.red} style={{ fontSize: 36 }}>JHATKA #3 · BIMA</Chip></Pop>
      <Pop at={4} from={0.5} style={{ position: "absolute", left: 440, top: 260 }}><House w={420} /></Pop>
      <Pop at={at(T.fam)} from={0.4} style={{ position: "absolute", left: 930, top: 260 }}>
        <Shield size={300} color={C.grey} label="₹10 L" sub="COVER" crack={crack} />
      </Pop>
      <div style={{ position: "absolute", left: 1300, top: 250, display: "flex", flexDirection: "column", gap: 14 }}>
        {needs.map((n, i) => (
          <Pop key={n} at={at(T.fam) + 8 + i * 5} from={0.4} style={{ translate: `${interpolate(f, [at(T.fam) + 8 + i * 5, at(T.fam) + 18 + i * 5], [80, 0], { ...cl, easing: ease })}px 0` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", border: `4px solid ${C.ink}`, borderRadius: 22, boxShadow: `0 6px 0 ${C.ink}`, padding: "10px 22px", fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.ink, whiteSpace: "nowrap" }}>
              <span style={{ width: 22, height: 22, borderRadius: 11, background: C.red, display: "inline-block" }} />
              {n}
            </div>
          </Pop>
        ))}
      </div>
      {f >= at(T.ghar) && (
        <Pop at={at(T.ghar)} from={0.3} damping={9} style={{ position: "absolute", left: 470, top: 700 }}>
          <div style={{ fontFamily: "Anton", fontSize: 72, ...Sticker(C.red, 6) }}>KYA ITNE MEIN GHAR CHALEGA?</div>
        </Pop>
      )}
    </AbsoluteFill>
  );
};

/* S8 path 2: term insurance */
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s8);
  return (
    <AbsoluteFill>
      <Bg tint={C.mint} burst={f >= at(T.crore) ? C.green : undefined} cx="52%" cy="48%" />
      <Head lines={[["RAASTA #2", C.green, 110]]} left={420} top={150} />
      <Pop at={6} from={0.5} style={{ position: "absolute", left: 440, top: 330 }}><Person size={260} kind="rohan" /></Pop>
      {f >= at(T.crore) - 4 && (
        <Pop at={at(T.crore)} from={0.2} damping={9} style={{ position: "absolute", left: 880, top: 260 }}>
          <Shield size={380} color={C.green} label="₹1 CRORE" sub="TERM INSURANCE" />
        </Pop>
      )}
      {f >= at(T.tprem) && (
        <Box at={at(T.tprem)} style={{ left: 1330, top: 300, width: 470, height: 330 }}>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: C.blue, letterSpacing: 3 }}>PREMIUM</div>
          <div style={{ fontFamily: "Anton", fontSize: 104, color: C.ink, lineHeight: 1.1 }}>{f >= at(T.t10k) ? "~₹10,000" : "?"}</div>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: "#0f1b3d99" }}>saal ka</div>
          {f >= at(T.t10k) + 8 && <div style={{ marginTop: 12 }}><Chip color={C.green} style={{ fontSize: 26 }}>PURE PROTECTION</Chip></div>}
        </Box>
      )}
      <Note>Healthy 30-year-old non-smoker, ₹1 Cr cover to ~age 60: roughly ₹9,000–12,000/year in 2026 quotes. Compare live quotes.</Note>
    </AbsoluteFill>
  );
};

/* S9 the rest goes to SIP */
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s9);
  const draw = interpolate(f, [at(T.r12) - 30, at(T.l33)], [0, 1], { ...cl, easing: Easing.bezier(0.45, 0, 0.3, 1) });
  const W = 760, H = 420;
  const fv = (a: number, yrs: number) => {
    const r = a / 1200, n = yrs * 12;
    return yrs <= 0 ? 0 : (3333 * ((1 + r) ** n - 1) / r * (1 + r)) / 1e5;
  };
  const X = (y: number) => (y / 20) * W, Y = (v: number) => H - (v / 36) * H;
  const path = (a: number) => Array.from({ length: Math.floor(draw * 80) + 1 }, (_, i) => i / 4).map((y, i) => `${i ? "L" : "M"}${X(y).toFixed(1)} ${Y(fv(a, y)).toFixed(1)}`).join(" ");
  const inv = Array.from({ length: Math.floor(draw * 80) + 1 }, (_, i) => i / 4).map((y, i) => `${i ? "L" : "M"}${X(y).toFixed(1)} ${Y(0.4 * y).toFixed(1)}`).join(" ");
  const yr = draw * 20;
  return (
    <AbsoluteFill>
      <Bg tint="#e8f7ef" />
      <div style={{ position: "absolute", left: 420, top: 160, display: "flex", flexDirection: "column", gap: 22 }}>
        <Pop at={2} from={0.5}>
          <div style={{ fontFamily: "Anton", fontSize: 64, color: C.ink, lineHeight: 1.1 }}>
            ₹50,000 <span style={{ color: C.red }}>− ₹10,000</span>
            <br />= <span style={{ color: C.green }}>₹40,000</span> bache
          </div>
        </Pop>
        {f >= at(T.m3333) - 2 && (
          <Pop at={at(T.m3333)} from={0.3} damping={9}>
            <div style={{ background: C.green, border: `5px solid ${C.ink}`, borderRadius: 28, boxShadow: `0 10px 0 ${C.ink}`, padding: "14px 26px", color: "#fff", fontFamily: "Anton", fontSize: 64, display: "inline-block" }}>
              ₹3,333 / MAHINA
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 28, letterSpacing: 2 }}>INDEX FUND SIP</div>
            </div>
          </Pop>
        )}
      </div>
      <Box at={at(T.r12) - 34} style={{ left: 980, top: 150, width: 840, height: 650 }} pad={30}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 26, color: "#0f1b3d88", letterSpacing: 2 }}>SIP VALUE · SAAL {Math.round(yr)}</div>
          <div style={{ fontFamily: "Anton", fontSize: 54, color: C.green }}>{lakh(fv(12, yr))}</div>
        </div>
        <svg width={W} height={H} style={{ overflow: "visible", marginTop: 26, marginLeft: 10 }}>
          {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} stroke={C.ink} strokeOpacity={0.08} strokeWidth={3} strokeDasharray="10 12" />)}
          <line x1={0} x2={W} y1={H} y2={H} stroke={C.ink} strokeWidth={4} />
          <path d={inv} fill="none" stroke={C.grey} strokeWidth={6} strokeDasharray="12 10" />
          <path d={path(10)} fill="none" stroke={C.blue} strokeWidth={9} strokeLinecap="round" />
          <path d={path(12)} fill="none" stroke={C.green} strokeWidth={11} strokeLinecap="round" />
          {[0, 5, 10, 15, 20].map((y) => <text key={y} x={X(y)} y={H + 34} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={22} fill="#0f1b3d88">{y}</text>)}
        </svg>
        {f >= at(T.l33) && (
          <Pop at={at(T.l33)} from={0.3} style={{ position: "absolute", left: 50, top: 110 }}><Chip color={C.green} style={{ fontSize: 30 }}>12% → ₹33 L</Chip></Pop>
        )}
        {f >= at(T.l25) - 6 && (
          <Pop at={at(T.l25) - 6} from={0.3} style={{ position: "absolute", left: 50, top: 180 }}><Chip color={C.blue} style={{ fontSize: 30 }}>10% → ₹25 L</Chip></Pop>
        )}
        {draw > 0.6 && <div style={{ position: "absolute", left: 520, top: 430, fontFamily: "Inter", fontWeight: 900, fontSize: 24, color: C.grey }}>jama kiye: ₹8 L</div>}
      </Box>
      <Note left={420} width={540} top={640}>Monthly SIP ₹3,333 for 20 years at 10% / 12% a year. Returns are assumptions, not guaranteed.</Note>
    </AbsoluteFill>
  );
};

/* S10 side-by-side */
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s10);
  const Col: React.FC<{ left: number; title: string; color: string; money: string; cover: string; win?: boolean; a: number }> = ({ left, title, color, money, cover, win, a }) => (
    <Box at={a} style={{ left, top: 250, width: 640, height: 520 }} pad={0} bg={win ? "#f1fff6" : "#fff"}>
      <div style={{ background: color, padding: "18px 30px", fontFamily: "Anton", fontSize: 60, color: "#fff", borderBottom: `5px solid ${C.ink}` }}>{title}</div>
      <div style={{ padding: "26px 30px" }}>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: "#0f1b3d88", letterSpacing: 2 }}>20 SAAL BAAD PAISA</div>
        <div style={{ fontFamily: "Anton", fontSize: 86, color: C.ink }}>{money}</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: "#0f1b3d88", letterSpacing: 2, marginTop: 10 }}>BIMA COVER</div>
        <div style={{ fontFamily: "Anton", fontSize: 86, color: win && f >= at(T.cr1) ? C.green : C.ink, scale: win && f >= at(T.cr1) ? 1 + 0.1 * Math.exp(-(f - at(T.cr1)) / 6) : 1, transformOrigin: "left center" }}>{win ? (f >= at(T.cr1) ? cover : "...") : cover}</div>
      </div>
    </Box>
  );
  return (
    <AbsoluteFill>
      <Bg tint="#eaf3ff" burst={f >= at(T.das) ? C.gold : undefined} cx="75%" cy="60%" />
      <Head lines={[["SAME ₹50,000 / SAAL", C.ink, 86]]} left={420} top={150} />
      <Col left={420} title="ENDOWMENT" color={C.grey} money="~₹20 L" cover="₹10 L" a={2} />
      <Col left={1180} title="TERM + SIP" color={C.green} money="₹25–33 L" cover="₹1 CRORE" win a={8} />
      <Stamp at={at(T.das)} text="10x COVER!" color={C.gold} dark rot={8} size={70} style={{ left: 1360, top: 790 }} />
      {f >= at(T.wahi) && (
        <Pop at={at(T.sur)} from={0.4} style={{ position: "absolute", left: 1210, top: 160 }}>
          <Chip color={C.green} style={{ fontSize: 30 }}>₹13 L TAK ZYADA + 10x SURAKSHA</Chip>
        </Pop>
      )}
    </AbsoluteFill>
  );
};

/* S11 fair: guarantee vs risk; long run */
const S11: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s11);
  const eqDraw = interpolate(f, [at(T.risk) + 34, at(T.eq) + 30], [0, 1], { ...cl, easing: ease });
  const W = 620, H = 200;
  const line = (g: number) => Array.from({ length: Math.floor(eqDraw * 40) + 1 }, (_, i) => i / 2).map((y, i) => {
    const wob = g > 0.08 ? Math.sin(y * 2.1) * 0.08 + Math.sin(y * 5.3) * 0.05 : 0;
    const v = (1 + g) ** y * (1 + wob);
    return `${i ? "L" : "M"}${((y / 20) * W).toFixed(1)} ${(H - ((v - 1) / 9) * H).toFixed(1)}`;
  }).join(" ");
  return (
    <AbsoluteFill>
      <Bg tint="#f3f1ea" />
      <Head lines={[["SACH BOLEIN TOH...", C.blue, 86]]} left={420} top={150} />
      <Box at={at(T.guar) - 10} style={{ left: 420, top: 270, width: 520, height: 230 }} bg="#f1fff6">
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 60 60" width={70} height={70}><circle cx={30} cy={30} r={27} fill={C.green} stroke={C.ink} strokeWidth={4} /><path d="M17 31 L27 41 L44 21" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={{ fontFamily: "Anton", fontSize: 54, color: C.ink, lineHeight: 1.05 }}>ENDOWMENT<br /><span style={{ color: C.green }}>GUARANTEE</span></div>
        </div>
      </Box>
      <Box at={at(T.risk) - 10} style={{ left: 420, top: 540, width: 520, height: 230 }} bg="#fff7ea">
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 60 60" width={70} height={70}><path d="M30 4 L57 54 L3 54 Z" fill={C.orange} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /><rect x={27} y={20} width={6} height={20} fill="#fff" /><circle cx={30} cy={46} r={3.5} fill="#fff" /></svg>
          <div style={{ fontFamily: "Anton", fontSize: 54, color: C.ink, lineHeight: 1.05 }}>SIP<br /><span style={{ color: C.orange }}>MARKET RISK</span></div>
        </div>
      </Box>
      {f >= at(T.risk) + 24 && (
        <Box at={at(T.risk) + 24} style={{ left: 1020, top: 270, width: 800, height: 500 }}>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: "#0f1b3d88", letterSpacing: 2 }}>LAMBE TIME MEIN (20 SAAL)</div>
          <svg width={W} height={H} style={{ overflow: "visible", marginTop: 40, marginLeft: 20 }}>
            <line x1={0} x2={W} y1={H} y2={H} stroke={C.ink} strokeWidth={4} />
            <path d={line(0.065)} fill="none" stroke={C.grey} strokeWidth={8} strokeLinecap="round" />
            <path d={line(0.115)} fill="none" stroke={C.green} strokeWidth={10} strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", gap: 16, marginTop: 30 }}>
            <Chip color={C.green} style={{ fontSize: 26 }}>EQUITY</Chip>
            <Chip color={C.grey} style={{ fontSize: 26 }}>FD</Chip>
          </div>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 21, color: "#0f1b3d88", marginTop: 14 }}>Illustrative shape only. Equity has often beaten FDs over long periods, but not always, and not every year.</div>
        </Box>
      )}
    </AbsoluteFill>
  );
};

/* S12 bitter truth: lapses + surrender loss */
const S12: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s12);
  const torn = interpolate(f, [at(T.five), at(T.five) + 10], [0, 1], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Bg tint="#ffe6ea" />
      <Head lines={[["EK KADWA SACH", C.red, 100]]} left={420} top={150} />
      {[0, 1, 2].map((i) => {
        const bad = i === 2;
        return (
          <Pop key={i} at={at(T.three) + i * 4} from={0.4} style={{ position: "absolute", left: 440 + i * 260, top: 300, rotate: `${(i - 1) * 5 + (bad ? torn * 10 : 0)}deg`, translate: bad ? `${torn * 30}px ${torn * 40}px` : undefined, filter: bad ? `grayscale(${torn})` : undefined }}>
            <div style={{ scale: 0.5, transformOrigin: "left top" }}>
              <Bond w={440} />
            </div>
          </Pop>
        );
      })}
      <Stamp at={at(T.five) + 4} text="5 SAAL SE PEHLE BAND" rot={-8} size={50} style={{ left: 500, top: 640 }} />
      <div style={{ position: "absolute", left: 1310, top: 300, width: 520 }}>
        <Pop at={at(T.three) + 6} from={0.4}>
          <div style={{ fontFamily: "Anton", fontSize: 120, lineHeight: 1, ...Sticker(C.red, 8) }}>1 IN 3+</div>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.ink, lineHeight: 1.2 }}>policies 5 saal bhi nahi chalti</div>
        </Pop>
        {f >= at(T.surr) && (
          <Pop at={at(T.surr)} from={0.4} style={{ marginTop: 40 }}>
            <Chip color={C.red} style={{ fontSize: 28 }}>SURRENDER = BHAARI NUKSAAN</Chip>
          </Pop>
        )}
      </div>
      <Note>61st-month persistency ~63% for LIC and top private insurers in FY25 (IRDAI-based reports); industry-wide often lower. Early surrender value is usually far below premiums paid.</Note>
    </AbsoluteFill>
  );
};

/* S13 the rule */
const S13: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s13);
  return (
    <AbsoluteFill>
      <Bg tint="#fff3d6" burst={C.gold} />
      <Sparkles n={12} seed="rule" />
      <Pop at={4} from={0.4} style={{ position: "absolute", left: 420, top: 160 }}><Chip color={C.ink} style={{ color: C.gold, fontSize: 34 }}>SIMPLE RULE</Chip></Pop>
      <Pop at={at(T.ins)} from={0.4} style={{ position: "absolute", left: 420, top: 260 }}>
        <div style={{ fontFamily: "Anton", fontSize: 130, lineHeight: 1, whiteSpace: "nowrap", ...Sticker(C.blue, 9) }}>
          INSURANCE <span style={{ color: C.red }}>≠</span> <span style={{ color: C.green }}>INVESTMENT</span>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 420, top: 520, display: "flex", alignItems: "center", gap: 40 }}>
        {f >= at(T.term) - 4 && (
          <Box at={at(T.term)} style={{ position: "relative", width: 520, height: 220 }} bg="#f1fff6">
            <div style={{ fontFamily: "Anton", fontSize: 44, color: C.green }}>STEP 1</div>
            <div style={{ fontFamily: "Anton", fontSize: 86, color: C.ink, lineHeight: 1.05 }}>TERM PLAN</div>
          </Box>
        )}
        {f >= at(T.sip) - 6 && (
          <>
            <Pop at={at(T.sip) - 6} from={0.3}><div style={{ fontFamily: "Anton", fontSize: 100, color: C.ink }}>→</div></Pop>
            <Box at={at(T.sip)} style={{ position: "relative", width: 520, height: 220 }} bg="#eef4ff">
              <div style={{ fontFamily: "Anton", fontSize: 44, color: C.blue }}>STEP 2</div>
              <div style={{ fontFamily: "Anton", fontSize: 86, color: C.ink, lineHeight: 1.05 }}>SIP</div>
            </Box>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* S14 caution for existing policies */
const S14: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s14);
  const rows: [number, string, string, boolean][] = [
    [6, "Jaldbaazi mein SURRENDER mat karo", C.red, false],
    [at(T.calc), "Policy ka asli return (IRR) calculate karo", C.blue, true],
    [at(T.adv), "Fee-only / SEBI-registered advisor se poochho", C.green, true],
  ];
  return (
    <AbsoluteFill>
      <Bg tint="#eef2ff" />
      <Head lines={[["PURANI POLICY HAI?", C.ink, 100]]} left={420} top={150} />
      <div style={{ position: "absolute", left: 420, top: 320, display: "flex", flexDirection: "column", gap: 26 }}>
        {rows.map(([a, txt, col, ok], i) => (
          <Pop key={i} at={a} from={0.5} style={{ translate: `${interpolate(f, [a, a + 10], [-80, 0], { ...cl, easing: ease })}px 0` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, background: "#fff", border: `5px solid ${C.ink}`, borderRadius: 26, boxShadow: `0 8px 0 ${C.ink}`, padding: "16px 30px", width: 1240, boxSizing: "border-box" }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: col, border: `4px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: "Anton", fontSize: 40 }}>{ok ? "✓" : "!"}</div>
              <div style={{ fontFamily: "Anton", fontSize: 58, color: C.ink }}>{txt}</div>
            </div>
          </Pop>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* S15 CTA */
const S15: React.FC = () => {
  const f = useCurrentFrame();
  const at = (s: number) => fr(s) - fr(T.s15);
  return (
    <AbsoluteFill>
      <Bg tint="#e3f0ff" burst={C.gold} cx="30%" cy="45%" />
      <Sparkles n={10} seed="cta" />
      <Head lines={[["AAPKE GHAR MEIN", C.ink, 92], ["KITNI POLICIES?", C.orange, 120]]} left={X0} top={160} width={1200} />
      <div style={{ position: "absolute", left: X0, top: 470, display: "flex", gap: 22 }}>
        {["1", "2", "3+"].map((o, i) => (
          <Pop key={o} at={14 + i * 4} from={0.3} damping={9}>
            <div style={{ padding: "6px 44px", borderRadius: 26, background: [C.green, C.blue, C.red][i], border: `5px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, fontFamily: "Anton", fontSize: 80, color: "#fff" }}>{o}</div>
          </Pop>
        ))}
      </div>
      <Stamp at={at(T.cmt)} text="COMMENT KARO!" rot={-5} size={80} style={{ left: X0 + 10, top: 640 }} />
      {f >= at(T.papa) && (
        <Pop at={at(T.papa)} from={0.3} damping={9} style={{ position: "absolute", left: 720, top: 650 }}>
          <Chip color={C.green} style={{ fontSize: 38 }}>
            <svg viewBox="0 0 40 40" width={36} height={36}><path d="M6 20 L34 6 L24 34 L19 22 Z" fill="#fff" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" /></svg>
            PAPA KO BHEJO
          </Chip>
        </Pop>
      )}
    </AbsoluteFill>
  );
};

const SHOTS: { t: number; C: React.FC }[] = [
  { t: 0, C: S1 }, { t: T.s2, C: S2 }, { t: T.s3, C: S3 }, { t: T.s4, C: S4 }, { t: T.s5, C: S5 }, { t: T.s6, C: S6 }, { t: T.s7, C: S7 }, { t: T.s8, C: S8 },
  { t: T.s9, C: S9 }, { t: T.s10, C: S10 }, { t: T.s11, C: S11 }, { t: T.s12, C: S12 }, { t: T.s13, C: S13 }, { t: T.s14, C: S14 }, { t: T.s15, C: S15 },
];

/* ---------- transitions: skewed panel wipes carrying @mintwithsid ---------- */
const WIPE = 14;
const Wipes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {CUTS.map((c, i) => {
        const lf = f - (fr(c) - WIPE / 2);
        if (lf < 0 || lf > WIPE) return null;
        const p = Easing.bezier(0.6, 0, 0.4, 1)(lf / WIPE);
        const x = -3400 + 5600 * p;
        const cols = [[C.orange, C.gold, C.blue], [C.blue, C.gold, C.green], [C.green, C.gold, C.orange]][i % 3];
        return (
          <AbsoluteFill key={i} style={{ pointerEvents: "none" }}>
            <div style={{ position: "absolute", top: -60, height: 1200, left: x - 110, width: 3000, transform: "skewX(-15deg)", background: cols[1], borderLeft: `10px solid ${C.ink}` }} />
            <div style={{ position: "absolute", top: -60, height: 1200, left: x, width: 2800, transform: "skewX(-15deg)", background: cols[0], borderLeft: `10px solid ${C.ink}` }} />
            <div style={{ position: "absolute", top: -60, height: 1200, left: x + 200, width: 2400, transform: "skewX(-15deg)", background: cols[2], borderLeft: `10px solid ${C.ink}` }} />
            <div style={{ position: "absolute", top: 440, left: x + 900, fontFamily: "Anton", fontSize: 170, color: "#fff", WebkitTextStroke: `5px ${C.ink}`, paintOrder: "stroke fill", whiteSpace: "nowrap", transform: "skewX(-15deg)" }}>@mintwithsid</div>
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
  const life = 1 + 0.02 * Math.sin(t * 0.9) + punchAt(t) * 1.1;
  const s = R.s * life;
  const left = R.hx - HEAD.x * s, top = R.hy - HEAD.y * s;
  const masked = R.r < 1200;
  const S = { sync: sync as LipSync, outfit: "navy" as const, bg: "none" as const, expr: exprAt, width: 1080 * s, id: "sid" };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {R.circ > 0 && <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #fff, #bcd7ff)", opacity: R.circ, boxShadow: `0 8px 0 ${C.ink}` }} />}
      <AbsoluteFill style={{ clipPath: masked ? `circle(${R.r}px at ${R.hx}px ${R.hy}px)` : undefined }}>
        <div style={{ position: "absolute", left, top, filter: R.circ > 0.5 ? undefined : "drop-shadow(0 24px 30px #0f1b3d40)" }}>
          <SidAvatar {...S} />
        </div>
      </AbsoluteFill>
      {R.circ > 0 && (
        <>
          <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", border: `7px solid ${C.ink}`, boxSizing: "border-box", opacity: R.circ }} />
          <div style={{ position: "absolute", left: R.hx - R.r, top: R.hy - R.r, width: R.r * 2, height: R.r * 2, borderRadius: "50%", border: `5px dashed ${C.orange}`, boxSizing: "border-box", opacity: R.circ, scale: 1.1, rotate: `${f * 1.5}deg` }} />
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------- captions (own band, never linger) ---------- */
type Wd = { w: string; s: number; e: number; end: boolean; comma: boolean };
const WORDS = words as Wd[];
const CHUNKS: Wd[][] = (() => {
  const o: Wd[][] = [];
  let cur: Wd[] = [];
  for (const w of WORDS) {
    cur.push(w);
    if (w.end || w.comma || cur.length >= 4) {
      o.push(cur);
      cur = [];
    }
  }
  if (cur.length) o.push(cur);
  return o;
})();
const HL = (w: string) => (/₹|\$|%|\d|crore|lakh/i.test(w) ? C.orange : /jhatka|nahi|surrender|nuksaan|risk|mehngai|kadwa|ruko/i.test(w) ? C.red : /Rohan|policy|policies|endowment|insurance|term/i.test(w) ? C.blue : /SIP|bima|guarantee|equity|investment/i.test(w) ? C.green : C.purple);
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const R = rigAt(t);
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    const lastE = c[c.length - 1].e + 0.35;
    return t >= c[0].s - 0.05 && t < (next ? Math.min(next[0].s - 0.05, lastE) : lastE + 0.4);
  });
  if (idx < 0) return null;
  const chunk = CHUNKS[idx];
  const k = spring({ frame: f - (chunk[0].s - 0.05) * fps, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const left = interpolate(R.side, [0, 1], [400, X0]), right = interpolate(R.side, [0, 1], [100, 700]);
  return (
    <div style={{ position: "absolute", left, right, top: 900, display: "flex", justifyContent: "center", gap: 12, scale: 0.75 + 0.25 * k, opacity: Math.min(1, k * 2) }}>
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        return (
          <span key={i} style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 50, padding: "2px 16px 6px", borderRadius: 16, whiteSpace: "nowrap", color: active ? "#fff" : C.ink, background: active ? HL(w.w) : "#ffffffeb", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, scale: active ? 1.08 : 1, rotate: active ? "-2deg" : "0deg", display: "inline-block" }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- brand (every frame) ---------- */
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <>
      <div style={{ position: "absolute", top: 46, left: X0, display: "flex", alignItems: "center", gap: 12, padding: "7px 22px 7px 7px", borderRadius: 999, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}` }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: C.orange, border: `3px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center", rotate: `${Math.sin(f / 10) * 10}deg` }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: C.ink }}>@mintwithsid</div>
      </div>
      <div style={{ position: "absolute", top: 52, left: 450, padding: "8px 20px", borderRadius: 999, background: C.ink, fontFamily: "Inter", fontWeight: 900, fontSize: 22, color: C.gold, letterSpacing: 2 }}>INSURANCE vs INVESTMENT</div>
      <div style={{ position: "absolute", top: 60, right: X0, fontFamily: "Inter", fontWeight: 800, fontSize: 20, color: "#0f1b3d77" }}>Educational. Not investment or insurance advice.</div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${C.orange}, ${C.blue})` }} />
    </>
  );
};

const Camera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const start = [0, ...CUTS].filter((c) => c <= t).pop() ?? 0;
  const p = punchAt(t);
  return <AbsoluteFill style={{ scale: 1 + (t - start) * 0.006 + p }}>{children}</AbsoluteFill>;
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [0, "sip/braam", 0.55], [0, "sfx/stamp", 0.6], [0, "sfx/impact", 0.45], [T.kaagaz, "sfx/pop", 0.35], [T.almaari - 0.1, "sfx/whoosh", 0.45], [T.almaari + 0.2, "sfx/paper", 0.4],
  [T.hB - 0.15, "sfx/whoosh", 0.4], [T.hB, "sfx/glitch", 0.4], [T.chup, "sip/heartbeat", 0.5], [T.l13, "sfx/impact", 0.55], [T.l13, "sip/counter", 0.35], [T.kha, "sfx/stamp", 0.45],
  [T.hC - 0.15, "sfx/whoosh", 0.4], [T.hC + 0.1, "sip/shimmer", 0.35], [T.dbl, "sfx/cash", 0.45], [T.dbl + 0.2, "sfx/crowd", 0.2],
  [T.hD - 0.15, "sfx/whoosh", 0.4], [T.hD, "sfx/glitch", 0.3], [T.par, "sfx/pop", 0.4], [T.y20, "sip/counter", 0.4], [T.six - 0.6, "sip/riser", 0.35], [T.six, "sfx/impact", 0.55], [T.six + 0.1, "sfx/stamp", 0.45],
  [T.s2 + 0.1, "sfx/pop", 0.4], [T.uncle - 0.1, "sfx/whoosh", 0.4], [T.uncle + 0.1, "sip/notif", 0.35], [T.bima, "sfx/pop", 0.4],
  [T.prem, "sfx/pop", 0.4], [T.x20, "sip/counter", 0.35], [T.cover, "sfx/pop", 0.4], [T.mat, "sip/counter", 0.35], [T.mat + 0.6, "sfx/cash", 0.4],
  [T.teen, "sfx/impact", 0.55], [T.teen + 0.13, "sfx/stamp", 0.4], [T.teen + 0.27, "sfx/stamp", 0.4],
  [T.six2, "sfx/pop", 0.45], [T.fd + 0.13, "sfx/stamp", 0.55], [T.inf20, "sfx/pop", 0.4], [T.inf6, "sfx/glitch", 0.35], [T.inf6, "sip/counter", 0.3],
  [T.fam, "sfx/pop", 0.4], [T.fam + 0.5, "sfx/glitch", 0.3], [T.ghar, "sfx/impact", 0.45],
  [T.crore, "sip/shimmer", 0.5], [T.crore, "sfx/impact", 0.4], [T.t10k, "sfx/cash", 0.4],
  [T.m3333, "sfx/pop", 0.45], [T.r12 - 1, "sip/riser", 0.35], [T.l33, "sfx/cash", 0.45], [T.l25, "sfx/pop", 0.4],
  [T.cr1, "sfx/impact", 0.5], [T.das, "sfx/stamp", 0.55], [T.das, "sip/shimmer", 0.4],
  [T.guar - 0.3, "sfx/pop", 0.4], [T.risk - 0.3, "sfx/pop", 0.4], [T.eq - 0.4, "sfx/whoosh", 0.3],
  [T.three, "sfx/pop", 0.4], [T.five, "sfx/glitch", 0.35], [T.five + 0.13, "sfx/stamp", 0.5], [T.surr, "sfx/impact", 0.45],
  [T.ins, "sfx/impact", 0.5], [T.term, "sfx/pop", 0.45], [T.sip, "sfx/pop", 0.45],
  [T.s14 + 0.2, "sfx/pop", 0.4], [T.calc, "sfx/pop", 0.4], [T.adv, "sfx/pop", 0.4],
  [T.s15 + 0.4, "sfx/pop", 0.4], [T.cmt, "sfx/stamp", 0.55], [T.cmt, "sip/notif", 0.45], [T.papa, "sfx/whoosh", 0.4],
  ...CUTS.map((c): Cue => [c - 0.22, "sfx/whoosh", 0.4]),
];

export const PolicyStory: React.FC = () => (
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
    <Grain opacity={0.05} />
    <Audio src={staticFile("policy/voiceover.mp3")} />
    <Audio src={staticFile("policy/score.mp3")} volume={(f) => interpolate(f, [0, 10, TOTAL - 40, TOTAL], [0, 0.07, 0.07, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(4)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v * 0.8} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const PolicyComposition = () => <Composition id="PolicyStory" component={PolicyStory} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />;
