/* mintwithsid.com promo reel v3 (1080x1920, render at --scale=1.3333 for 2K 1440x2560, ~36 s): Rohan is about to book an
   ₹80 lakh flat; the site's ADVANCED calculators stop him and he switches to a better plan. Screens are recreated in the site's own style (mint palette,
   Bricolage Grotesque); every figure comes from the site's formulas (sitereel/calc.js → numbers.json).
   Layout: header y 40-200 · phone / scene y 230-1330 · captions y 1360 · Rohan (left) + Sid narrator (right) below. */
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LipSync, SidAvatar } from "../avatar/SidAvatar";
import { Character } from "../reelpolicy/PolicyReel";
import { Burst, cl, ease, FPS, Grain } from "../sip/fx";
import words from "./captions.json";
import spans from "./lines.json";
import sync from "./lipsync.json";
import N from "./numbers.json";

loadFont({ family: "Bricolage", url: staticFile("fonts/Bricolage.woff2"), weight: "200 800" });

/* site palette (light theme of mintwithsid.com) */
const M = { bg: "#f2f8f4", ink: "#0e2a21", mint: "#12b886", mint2: "#3ddba6", mintd: "#0a7556", mut: "#45605a", line: "#d6e5dd", tint: "#e3f4ec", loss: "#d9482f", amber: "#f59e0b", dark: "#0c211b", white: "#fff" };
const BR = "Bricolage, Inter, sans-serif";
type Wd = { w: string; s: number; e: number; end: boolean; comma: boolean };
type Sp = { line: number; w0: number; w1: number; s: number; e: number };
const WORDS = words as Wd[];
const SP = spans as Sp[];
const LS = sync as LipSync;
const fr = (s: number) => Math.round(s * FPS);
const ws = (line: number, k = 0) => WORDS[Math.min(SP[line].w1 - 1, SP[line].w0 + k)].s;
const wf = (line: number, k = 0) => fr(ws(line, k));
const END = SP[SP.length - 1].e + 1.8;
const TOTAL = fr(END);
const SC = [0, ...SP.slice(1).map((s) => s.s - 0.1)]; // scene starts (one scene per line)
const sceneAt = (t: number) => { let i = 0; while (i + 1 < SC.length && t >= SC[i + 1]) i++; return i; };
const L = (x: number) => `₹${(x / 1e5).toFixed(2)} L`;
const inr = (x: number) => "₹" + Math.round(x).toLocaleString("en-IN");

const Pop: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; from?: number; d?: number }> = ({ at, children, style, from = 0.5, d = 11 }) => {
  const f = useCurrentFrame();
  const s = spring({ frame: f - at, fps: FPS, config: { damping: d, stiffness: 190, mass: 0.7 } });
  return <div style={{ scale: from + (1 - from) * s, opacity: interpolate(s, [0, 0.25], [0, 1], cl), ...style }}>{children}</div>;
};
const Count: React.FC<{ from: number; to: number; at: number; dur?: number; fmt: (x: number) => string }> = ({ from, to, at, dur = 18, fmt }) => {
  const f = useCurrentFrame();
  return <>{fmt(interpolate(f, [at, at + dur], [from, to], { ...cl, easing: ease }))}</>;
};
const Logo: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 40 40" width={size} height={size}>
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6df5c5" /><stop offset="1" stopColor="#0fa573" /></linearGradient></defs>
    <rect x={2} y={2} width={36} height={36} rx={11} fill="url(#lg)" />
    <path d="M8 27 L16 19 L21 24 L32 11" fill="none" stroke="#06281c" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M25 11 H32 V18" fill="none" stroke="#06281c" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Word: React.FC<{ size: number }> = ({ size }) => (
  <span style={{ fontFamily: BR, fontWeight: 800, fontSize: size, letterSpacing: -1 }}><span style={{ color: M.mint }}>mint</span><span style={{ color: M.mut }}>with</span><span style={{ color: M.ink }}>sid</span></span>
);
const Big: React.FC<{ c: string; size: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ c, size, children, style }) => (
  <div style={{ fontFamily: BR, fontWeight: 800, fontSize: size, color: c, lineHeight: 1, letterSpacing: -2, whiteSpace: "nowrap", ...style }}>{children}</div>
);
const Pill: React.FC<{ bg: string; c?: string; size?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ bg, c = "#fff", size = 36, children, style }) => (
  <div style={{ display: "inline-block", background: bg, color: c, fontFamily: BR, fontWeight: 800, fontSize: size, padding: "8px 24px", borderRadius: 999, whiteSpace: "nowrap", ...style }}>{children}</div>
);

/* ---------- phone with the site inside ---------- */
const PX = 170, PY = 240, PW = 740, PH = 1080;
const Phone: React.FC<{ children: React.ReactNode; url?: string; typeAt?: number }> = ({ children, url = "mintwithsid.com", typeAt }) => {
  const f = useCurrentFrame();
  const n = typeAt == null ? url.length : Math.round(interpolate(f, [typeAt, typeAt + 16], [0, url.length], cl));
  return (
    <div style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, background: M.ink, borderRadius: 78, padding: 18, boxSizing: "border-box", boxShadow: "0 40px 80px #0e2a2140" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", background: M.bg, borderRadius: 62, overflow: "hidden" }}>
        <div style={{ height: 66, display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", borderBottom: `2px solid ${M.line}` }}>
          <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 26, color: M.mut, background: M.bg, padding: "6px 26px", borderRadius: 999 }}>🔒 {url.slice(0, n)}{typeAt != null && n < url.length ? "|" : ""}</div>
        </div>
        <div style={{ height: 86, display: "flex", alignItems: "center", gap: 14, padding: "0 34px", borderBottom: `3px solid ${M.mint2}66` }}><Logo size={52} /><Word size={40} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 152, bottom: 0, padding: "26px 36px" }}>{children}</div>
      </div>
    </div>
  );
};
const H: React.FC<{ children: React.ReactNode; sub?: string }> = ({ children, sub }) => (
  <div style={{ marginBottom: 18 }}>
    <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 48, color: M.ink, letterSpacing: -1, lineHeight: 1.05 }}>{children}</div>
    {sub && <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 22, color: M.mut, marginTop: 6 }}>{sub}</div>}
  </div>
);
const Field: React.FC<{ l: string; v: string; at: number }> = ({ l, v, at }) => (
  <Pop at={at} from={0.9}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", border: `2px solid ${M.line}`, borderRadius: 18, padding: "12px 20px", marginBottom: 10 }}>
      <span style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: M.mut }}>{l}</span>
      <span style={{ fontFamily: BR, fontWeight: 800, fontSize: 30, color: M.ink }}>{v}</span>
    </div>
  </Pop>
);
const Result: React.FC<{ l: string; at: number; big?: boolean; c?: string; children: React.ReactNode }> = ({ l, at, big, c = M.ink, children }) => (
  <Pop at={at} from={0.6} d={10}>
    <div style={{ background: big ? M.tint : "#fff", border: `3px solid ${big ? M.mint : M.line}`, borderRadius: 24, padding: "14px 22px", marginBottom: 12 }}>
      <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: M.mut }}>{l}</div>
      <div style={{ fontFamily: BR, fontWeight: 800, fontSize: big ? 72 : 50, color: c, letterSpacing: -1.5, lineHeight: 1.1 }}>{children}</div>
    </div>
  </Pop>
);
const Verdict: React.FC<{ at: number; tone: "g" | "a" | "i"; children: React.ReactNode }> = ({ at, tone, children }) => (
  <Pop at={at} from={0.8}>
    <div style={{ display: "flex", gap: 12, background: tone === "a" ? "#fff4e0" : M.tint, borderLeft: `8px solid ${tone === "a" ? M.amber : M.mint}`, borderRadius: 16, padding: "14px 18px", fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: M.ink, lineHeight: 1.3 }}>
      <span>{tone === "a" ? "⚠️" : "✅"}</span><span>{children}</span>
    </div>
  </Pop>
);
/* a big overlay sticker that sits over the phone edge so the key number reads at reel size */
const Sticker: React.FC<{ at: number; x: number; y: number; rot?: number; bg: string; children: React.ReactNode; size?: number }> = ({ at, x, y, rot = -4, bg, children, size = 64 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [0, 1], { ...cl, easing: ease });
  return <div style={{ position: "absolute", left: x, top: y, rotate: `${rot}deg`, scale: 1.8 - 0.8 * k, opacity: k, background: bg, color: "#fff", fontFamily: BR, fontWeight: 800, fontSize: size, padding: "6px 30px", borderRadius: 22, border: `6px solid ${M.ink}`, boxShadow: `0 10px 0 ${M.ink}`, whiteSpace: "nowrap", letterSpacing: -1 }}>{children}</div>;
};

/* ---------- shared scene bits ---------- */
const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle, ${c} 0%, transparent 65%)`, opacity: o }} />
);
const Tap: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const f = useCurrentFrame();
  if (f < at - 8 || f > at + 16) return null;
  const k = interpolate(f, [at, at + 14], [0, 1], cl);
  const press = interpolate(f, [at - 8, at, at + 5], [1.15, 0.92, 1], cl);
  return (
    <>
      <div style={{ position: "absolute", left: x - 60 * (0.4 + k), top: y - 60 * (0.4 + k), width: 120 * (0.4 + k), height: 120 * (0.4 + k), borderRadius: "50%", border: `6px solid ${M.mint}`, opacity: 1 - k }} />
      <div style={{ position: "absolute", left: x - 20, top: y - 6, fontSize: 90, scale: press, transformOrigin: "top left", filter: "drop-shadow(0 6px 6px #0004)" }}>👆</div>
    </>
  );
};
/* the phone eases in with a slight 3D turn and floats */
const Float: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  const k = spring({ frame: f - at, fps: FPS, config: { damping: 14, stiffness: 120, mass: 0.8 } });
  return <div style={{ position: "absolute", inset: 0, perspective: 1800, translate: `0 ${(1 - k) * 380 + Math.sin(f / 22) * 6}px` }}><div style={{ position: "absolute", inset: 0, transform: `rotateY(${(1 - k) * -28}deg) rotateX(${(1 - k) * 10}deg)`, transformOrigin: "50% 60%" }}>{children}</div></div>;
};
const Building: React.FC<{ w: number }> = ({ w }) => (
  <svg viewBox="0 0 300 260" width={w} height={w * 0.867}>
    <rect x={0} y={0} width={300} height={260} fill="url(#sky)" />
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7ee8c4" /><stop offset="1" stopColor="#d9fbef" /></linearGradient></defs>
    <circle cx={240} cy={50} r={26} fill="#fff6c7" />
    <rect x={30} y={120} width={70} height={140} fill="#9bd7c2" />
    <rect x={200} y={100} width={80} height={160} fill="#9bd7c2" />
    <rect x={95} y={40} width={115} height={220} rx={6} fill="#0e2a21" />
    {Array.from({ length: 7 }).map((_, r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={110 + c * 33} y={58 + r * 28} width={22} height={16} rx={3} fill={(r * 3 + c) % 4 === 0 ? "#ffd86b" : "#3ddba6"} opacity={0.9} />))}
  </svg>
);
const Donut: React.FC<{ p: number; size: number }> = ({ p, size }) => {
  const r = 42, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ rotate: "-90deg" }}>
      <circle cx={50} cy={50} r={r} fill="none" stroke="#ffffff22" strokeWidth={13} />
      <circle cx={50} cy={50} r={r} fill="none" stroke="url(#dg)" strokeWidth={13} strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} />
      <defs><linearGradient id="dg"><stop offset="0" stopColor={M.amber} /><stop offset="1" stopColor={M.loss} /></linearGradient></defs>
    </svg>
  );
};

/* ---------- scenes ---------- */
// 0 · HOOK: about to tap BOOK NOW on an ₹80 lakh flat... STOP.
const S0: React.FC = () => {
  const f = useCurrentFrame();
  const stop = wf(0, 9); // "ruko!"
  const calc = wf(0, 10); // "Pehle"
  const sh = f >= stop && f < stop + 14 ? (((f * 7919) % 13) - 6) * 3 : 0;
  const reach = interpolate(f, [0, stop], [0, 1], cl);
  return (
    <div style={{ position: "absolute", inset: 0, translate: `${sh}px 0` }}>
      <Glow x={540} y={700} r={620} c={M.mint} o={0.35} />
      <Pop at={-8} from={1} style={{ position: "absolute", left: 0, right: 0, top: 215, textAlign: "center" }}>
        <Pill bg={M.mint2} c={M.dark} size={38}>ROHAN · 28 · SALARY ₹80,000</Pill>
      </Pop>
      <div style={{ position: "absolute", left: 150, top: 300, width: 780, background: "#fff", borderRadius: 44, overflow: "hidden", boxShadow: "0 40px 90px #0008", rotate: "-2deg" }}>
        <Building w={780} />
        <div style={{ padding: "22px 34px 30px" }}>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: M.mut }}>2 BHK · SKYLINE HEIGHTS</div>
          <Big c={M.ink} size={120} style={{ marginTop: 4 }}>₹80,00,000</Big>
          <div style={{ marginTop: 22, background: f >= stop ? "#9aa5a1" : M.mint, borderRadius: 26, padding: "22px 0", textAlign: "center", fontFamily: BR, fontWeight: 800, fontSize: 56, color: "#fff" }}>BOOK NOW →</div>
        </div>
      </div>
      {/* finger moving to the button */}
      {f < stop + 4 && <div style={{ position: "absolute", left: interpolate(reach, [0, 1], [880, 560]), top: interpolate(reach, [0, 1], [1320, 1065]), fontSize: 130, filter: "drop-shadow(0 8px 8px #0006)" }}>👆</div>}
      {f >= stop && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}>
          <div style={{ rotate: "-8deg", scale: interpolate(f, [stop, stop + 6], [2.2, 1], { ...cl, easing: ease }), opacity: interpolate(f, [stop, stop + 4], [0, 1], cl), background: M.loss, color: "#fff", fontFamily: BR, fontWeight: 800, fontSize: 190, padding: "0 60px", borderRadius: 40, border: "10px solid #fff", boxShadow: "0 20px 60px #0009", letterSpacing: -4 }}>STOP ✋</div>
        </div>
      )}
      {f >= calc && <Pop at={calc} from={0.2} d={9} style={{ position: "absolute", right: 70, top: 930, rotate: "8deg" }}><Pill bg={M.ink} c={M.mint2} size={44} style={{ border: `5px solid ${M.mint2}` }}>🧮 PEHLE NUMBERS DEKHO</Pill></Pop>}
    </div>
  );
};
// 1 · the problem: EMI eats 70% of salary
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[1]);
  const p = interpolate(f, [wf(1, 4), wf(1, 9)], [0, N.flatEmi / 80000], { ...cl, easing: ease });
  return (
    <>
      <Glow x={540} y={700} r={560} c={M.loss} o={interpolate(f, [wf(1, 9), wf(1, 9) + 10], [0.1, 0.35], cl)} />
      <Pop at={a} from={0.7} style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: 620, height: 620 }}>
          <Donut p={p} size={620} />
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <Big c="#fff" size={190}>{Math.floor(p * 100)}%</Big>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: M.mint2, marginTop: 6 }}>OF SALARY → EMI</div>
          </div>
        </div>
      </Pop>
      <Pop at={wf(1, 1)} from={0.4} style={{ position: "absolute", left: 60, top: 230 }}><div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: M.mint2 }}>SALARY</div><Big c="#fff" size={78}>₹80,000</Big></Pop>
      <Pop at={wf(1, 4)} from={0.4} style={{ position: "absolute", right: 60, top: 230, textAlign: "right" }}><div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "#ff8570" }}>EMI</div><Big c="#ff8570" size={78}><Count from={0} to={N.flatEmi} at={wf(1, 4)} dur={16} fmt={inr} /></Big></Pop>
      <Sticker at={wf(1, 9)} x={170} y={985} bg={M.loss} rot={-5} size={74}>70% SALARY GAYI! 😰</Sticker>
    </>
  );
};
// 2 · Loan Eligibility
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[2]);
  const bar = (v: number, at: number) => interpolate(f, [at, at + 14], [0, v / N.el.Lb], { ...cl, easing: ease });
  return (
    <>
      <Glow x={540} y={760} r={600} c={M.mint2} o={0.35} />
      <Float at={a - 2}>
        <Phone url="mintwithsid.com/…/loan-eligibility" typeAt={a}>
          <H sub="Advanced calculator · uses your whole budget">Loan Eligibility</H>
          <Field l="Net monthly salary" v="₹80,000" at={a + 10} />
          <Field l="Monthly living expenses" v="₹30,000" at={a + 13} />
          <Field l="Savings to protect" v="20%" at={a + 16} />
          <div style={{ background: "#fff", border: `2px solid ${M.line}`, borderRadius: 22, padding: "18px 22px", marginTop: 8 }}>
            {([["Bank may sanction", N.el.Lb, "#9aa5a1", wf(2, 7)], ["You can comfortably afford", N.el.L, M.mint, wf(2, 14)]] as const).map(([l, v, c, at]) => (
              <div key={l} style={{ marginBottom: 14, opacity: f >= at - 2 ? 1 : 0.25 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: M.mut }}><span>{l}</span><span style={{ fontFamily: BR, fontWeight: 800, fontSize: 34, color: c === M.mint ? M.mintd : M.ink }}>{L(v)}</span></div>
                <div style={{ height: 34, background: M.bg, borderRadius: 12, marginTop: 6, overflow: "hidden" }}><div style={{ width: `${bar(v, at) * 100}%`, height: "100%", background: c, borderRadius: 12 }} /></div>
              </div>
            ))}
          </div>
          <div style={{ height: 12 }} />
          <Verdict at={wf(2, 14) + 8} tone="g">Your own budget is the limit, not the bank.</Verdict>
        </Phone>
        <Tap at={a + 22} x={760} y={760} />
      </Float>
      <Sticker at={wf(2, 7)} x={36} y={222} rot={-5} bg={M.mut} size={50}>BANK: ₹44 L 🏦</Sticker>
      <Sticker at={wf(2, 14)} x={600} y={236} rot={5} bg={M.mint} size={50}>BUDGET: ₹38 L ✅</Sticker>
    </>
  );
};
// 3 · Rent vs Buy
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[3]);
  const draw = interpolate(f, [a + 8, wf(3, 15)], [0, 1], { ...cl, easing: ease });
  const W = 620, Hh = 420, max = 2.3e7;
  const ser = [[0, 1.6e6 + 560000, 2160000], ...N.rb.ser];
  const n = Math.max(2, Math.min(16, Math.ceil(draw * 16)));
  const xy = (k: 1 | 2) => ser.slice(0, n).map(([y, b, r]) => [(y / 15) * W, Hh - ((k === 1 ? b : r) / max) * Hh]);
  const path = (k: 1 | 2) => xy(k).map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const area = (k: 1 | 2) => `${path(k)} L${xy(k)[n - 1][0]} ${Hh} L0 ${Hh} Z`;
  const [ex, ey] = xy(2)[n - 1];
  return (
    <>
      <Glow x={540} y={760} r={600} c={M.mint2} o={0.35} />
      <Float at={a - 2}>
        <Phone url="mintwithsid.com/…/rent-vs-buy">
          <H sub="₹80 L flat vs rent ₹25,000 · next 15 years">Rent vs Buy</H>
          <div style={{ background: "#fff", border: `2px solid ${M.line}`, borderRadius: 22, padding: "18px 20px 12px" }}>
            <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 30, color: M.ink, marginBottom: 8 }}>Your wealth over time</div>
            <svg width={W} height={Hh + 10} style={{ overflow: "visible" }}>
              <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={M.mint} stopOpacity={0.35} /><stop offset="1" stopColor={M.mint} stopOpacity={0} /></linearGradient></defs>
              {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={W} y1={Hh * g} y2={Hh * g} stroke={M.line} strokeWidth={2} />)}
              <path d={area(2)} fill="url(#ag)" />
              <path d={path(1)} fill="none" stroke={M.amber} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
              <path d={path(2)} fill="none" stroke={M.mint} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={ex} cy={ey} r={14} fill={M.mint} stroke="#fff" strokeWidth={5} />
              <line x1={0} x2={W} y1={Hh} y2={Hh} stroke={M.ink} strokeWidth={3} />
            </svg>
            <div style={{ display: "flex", gap: 24, fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: M.mut, marginTop: 6 }}>
              <span><span style={{ color: M.amber }}>●</span> Buy</span><span><span style={{ color: M.mint }}>●</span> Rent and invest</span>
            </div>
          </div>
          <div style={{ height: 14 }} />
          <Result l="Renting is ahead by" at={wf(3, 17)} big c={M.mintd}><Count from={0} to={(N.rb.nr - N.rb.nb) / 1e5} at={wf(3, 17)} dur={18} fmt={(x) => `₹${x.toFixed(2)} L`} /></Result>
        </Phone>
      </Float>
      <Sticker at={wf(3, 17)} x={420} y={240} rot={6} bg={M.mint} size={64}>+₹81 LAKH 🤯</Sticker>
      <Burst at={wf(3, 17)} x={760} y={320} color={M.mint2} n={22} spread={360} />
    </>
  );
};
// 4-5 · the new plan, step by step (roadmap)
const STEPS: { at: () => number; icon: string; t: string; v: string; sub: string }[] = [
  { at: () => wf(4, 6), icon: "🛟", t: "Emergency fund", v: inr(N.ef.T), sub: `${N.ef.mo.toFixed(1)} months of expenses` },
  { at: () => wf(4, 9), icon: "☂️", t: "Term insurance", v: `₹${(N.ln.add / 1e7).toFixed(1)} Cr`, sub: "Life Insurance Need" },
  { at: () => wf(5, 3), icon: "📈", t: "SIP every month", v: "Rent + invest", sub: "Rent vs Buy" },
  { at: () => wf(5, 8), icon: "🏠", t: "Ghar, apne budget mein", v: "Within budget", sub: "Loan Eligibility" },
];
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[4]);
  const lineH = interpolate(f, [STEPS[0].at(), STEPS[3].at() + 6], [0, 1], cl);
  return (
    <>
      <Glow x={540} y={760} r={620} c={M.mint2} o={0.35} />
      <Pop at={a} from={0.4} d={9} style={{ position: "absolute", left: 0, right: 0, top: 225, display: "flex", justifyContent: "center", gap: 18, alignItems: "center" }}>
        <Big c={M.ink} size={84}>ROHAN KA</Big><Pill bg={M.mint} size={70} style={{ rotate: "-4deg", padding: "4px 30px" }}>NAYA PLAN ✅</Pill>
      </Pop>
      <div style={{ position: "absolute", left: 158, top: 400, width: 10, height: 860, background: M.line, borderRadius: 5 }}>
        <div style={{ width: "100%", height: `${lineH * 100}%`, background: M.mint, borderRadius: 5 }} />
      </div>
      {STEPS.map((st, i) => {
        const at = st.at();
        const on = f >= at;
        return (
          <div key={st.t} style={{ position: "absolute", left: 90, right: 70, top: 380 + i * 225, display: "flex", alignItems: "center", gap: 26 }}>
            <Pop at={at} from={0.4} d={9}>
              <div style={{ width: 146, height: 146, borderRadius: 73, background: on ? M.mint : "#fff", border: `6px solid ${on ? M.ink : M.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, boxShadow: on ? `0 0 40px ${M.mint2}` : "none" }}>{st.icon}</div>
            </Pop>
            <div style={{ flex: 1, opacity: on ? 1 : 0.18, translate: `${on ? interpolate(f, [at, at + 8], [40, 0], { ...cl, easing: ease }) : 40}px 0`, background: "#fff", border: `4px solid ${on ? M.ink : M.line}`, borderRadius: 30, padding: "18px 28px", boxShadow: on ? `0 10px 0 ${M.ink}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: BR, fontWeight: 800, fontSize: 44, color: M.ink }}>{i + 1}. {st.t}</span>
                {on && <span style={{ fontSize: 40 }}>✅</span>}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 2 }}>
                <span style={{ fontFamily: BR, fontWeight: 800, fontSize: 46, color: M.mintd }}>{st.v}</span>
                <span style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: M.mut }}>{st.sub}</span>
              </div>
            </div>
          </div>
        );
      })}
      <Burst at={STEPS[3].at() + 4} x={560} y={1150} color={M.mint2} n={28} spread={460} />
    </>
  );
};
// 6 · CTA
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[6]);
  const url = "mintwithsid.com";
  const typeAt = wf(6, 8);
  const n = Math.round(interpolate(f, [typeAt, typeAt + 14], [0, url.length], cl));
  const pulse = 1 + Math.sin((f - a) / 5) * 0.03;
  return (
    <>
      <Glow x={540} y={640} r={600} c={M.mint} o={0.45} />
      <Pop at={a} from={0.5} style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center" }}><Big c="#fff" size={64}>Bada decision? Pehle check karo 🤔</Big></Pop>
      <Pop at={a + 6} from={0.3} d={9} style={{ position: "absolute", left: 0, right: 0, top: 370, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ filter: `drop-shadow(0 0 50px ${M.mint2})` }}><Logo size={210} /></div>
      </Pop>
      <Pop at={typeAt - 4} from={0.7} style={{ position: "absolute", left: 110, right: 110, top: 660 }}>
        <div style={{ background: "#fff", borderRadius: 999, padding: "22px 40px", display: "flex", alignItems: "center", gap: 20, boxShadow: `0 0 0 8px ${M.mint}55` }}>
          <span style={{ fontSize: 50 }}>🔍</span>
          <span style={{ fontFamily: BR, fontWeight: 800, fontSize: 70, color: M.ink, letterSpacing: -1 }}>{url.slice(0, n)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 0 : 1, color: M.mint }}>|</span></span>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, padding: "0 70px" }}>
        {["8 ADVANCED CALCULATORS", "52 FREE TOOLS", "RUNS IN YOUR BROWSER"].map((t, i) => <Pop key={t} at={wf(6, 10) + i * 3} from={0.5}><Pill bg={i === 0 ? M.mint : "#ffffff18"} c={i === 0 ? M.dark : M.mint2} size={38} style={{ border: `3px solid ${M.mint2}` }}>{t}</Pill></Pop>)}
      </div>
      <Pop at={wf(6, 13)} from={0.5} style={{ position: "absolute", left: 0, right: 0, top: 1050, display: "flex", justifyContent: "center" }}>
        <div style={{ scale: pulse, background: M.mint, color: M.dark, fontFamily: BR, fontWeight: 800, fontSize: 54, padding: "24px 54px", borderRadius: 32, boxShadow: `0 12px 0 ${M.mintd}, 0 0 60px ${M.mint2}88` }}>Bilkul FREE · Try now →</div>
      </Pop>
      <Tap at={wf(6, 13) + 14} x={720} y={1100} />
    </>
  );
};
const SCENES = [S0, S1, S2, S3, S4, S4, S6];
const DARK = [true, true, false, false, false, false, true];

const Scenes: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f / FPS);
  const S = SCENES[i];
  const a = fr(SC[i]);
  const cont = i === 5; // roadmap continues from scene 4
  const k = i === 0 || cont ? 1 : interpolate(f, [a, a + 6], [0, 1], { ...cl, easing: ease });
  const dk = interpolate(f, [a - 1, a + 5], [DARK[i - 1] ? 1 : 0, DARK[i] ? 1 : 0], cl);
  return (
    <>
      <AbsoluteFill style={{ opacity: i === 0 ? 1 : dk, background: `radial-gradient(circle at 50% 35%, #134a3a 0%, ${M.dark} 60%, #061510 100%)` }} />
      <div style={{ position: "absolute", inset: 0, opacity: k, scale: 1.04 - 0.04 * k }}><S /></div>
    </>
  );
};
const isDark = (t: number) => DARK[sceneAt(t)];

/* ---------- Rohan + narrator ---------- */
const MOOD: [number, "happy" | "worried" | "shock" | "think" | "smug" | "neutral"][] = [[0, "happy"], [ws(0, 9), "shock"], [SC[1], "worried"], [ws(1, 9), "shock"], [SC[2], "think"], [ws(2, 14), "smug"], [ws(3, 17), "shock"], [SC[4], "think"], [ws(4, 3), "smug"], [SC[5], "happy"]];
const People: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const mood = [...MOOD].reverse().find(([s]) => t >= s)?.[1] ?? "neutral";
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 1480, width: 400, height: 830, scale: 0.92, transformOrigin: "top left" }}><Character who="R" moodO={mood} talkO={false} /></div>
      <div style={{ position: "absolute", left: 750, top: 1520, width: 290, height: 290, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #fff, #c8f2e2)", border: `7px solid ${M.ink}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 145 - 545 * 0.35, top: 150 - 795 * 0.35 }}><SidAvatar sync={LS} outfit="navy" bg="none" width={1080 * 0.35} id="sidsite" /></div>
      </div>
      <div style={{ position: "absolute", left: 838, top: 1790 }}><Pill bg={M.mint} size={26}>SID</Pill></div>
    </>
  );
};

/* ---------- captions ---------- */
const CHUNKS: Wd[][] = (() => {
  const o: Wd[][] = [];
  SP.forEach((sp) => {
    let cur: Wd[] = [];
    for (let k = sp.w0; k < sp.w1; k++) { const w = WORDS[k]; cur.push(w); if (w.end || w.comma || cur.length >= 3) { o.push(cur); cur = []; } }
    if (cur.length) o.push(cur);
  });
  return o;
})();
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const idx = CHUNKS.findIndex((c, i) => { const nx = CHUNKS[i + 1]; const le = c[c.length - 1].e + 0.35; return t >= c[0].s - 0.05 && t < (nx ? Math.min(nx[0].s - 0.05, le) : le + 0.5); });
  if (idx < 0) return null;
  const ch = CHUNKS[idx];
  const k = spring({ frame: f - (ch[0].s - 0.05) * fps, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 1362, display: "flex", justifyContent: "center", gap: 12, scale: 0.75 + 0.25 * k, opacity: Math.min(1, k * 2) }}>
      {ch.map((w, i) => {
        const on = t >= w.s - 0.03 && t <= w.e + 0.06;
        return <span key={i} style={{ fontFamily: BR, fontWeight: 800, fontSize: 58, padding: "2px 18px 8px", borderRadius: 18, whiteSpace: "nowrap", color: on ? "#fff" : M.ink, background: on ? M.mint : "#ffffffee", border: `4px solid ${M.ink}`, boxShadow: `0 6px 0 ${M.ink}`, scale: on ? 1.08 : 1, rotate: on ? "-2deg" : "0deg", display: "inline-block" }}>{w.w}</span>;
      })}
    </div>
  );
};

/* ---------- header (every frame) ---------- */
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", top: 58, left: 46, display: "flex", alignItems: "center", gap: 12, padding: "7px 24px 7px 7px", borderRadius: 999, background: "#fff", border: `4px solid ${M.ink}`, boxShadow: `0 6px 0 ${M.ink}` }}>
        <Logo size={48} /><div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: M.ink }}>@mintwithsid</div>
      </div>
      <div style={{ position: "absolute", top: 64, right: 46, padding: "10px 22px", borderRadius: 999, background: M.ink, fontFamily: BR, fontWeight: 800, fontSize: 30, color: M.mint2 }}>mintwithsid.com</div>
      <div style={{ position: "absolute", top: 150, left: 46, right: 46, textAlign: "center", fontFamily: "Inter", fontWeight: 700, fontSize: 19, color: isDark(f / FPS) ? "#ffffff88" : "#0e2a2180" }}>Illustration with the site's calculators and default assumptions. Not financial advice.</div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: `${(f / TOTAL) * 100}%`, background: `linear-gradient(90deg, ${M.mint2}, ${M.mintd})` }} />
    </>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [0, "sip/braam", 0.45], [0.05, "sip/heartbeat", 0.35], [ws(0, 9), "sfx/impact", 0.6], [ws(0, 9), "sfx/stamp", 0.5], [ws(0, 10), "sfx/pop", 0.45],
  ...SC.slice(1).filter((_, i) => i !== 4).map((s): Cue => [s, "sfx/whoosh", 0.22]),
  [ws(1, 4), "sip/counter", 0.35], [ws(1, 9), "sfx/glitch", 0.4], [ws(1, 9), "sfx/stamp", 0.4],
  [SC[2] + 0.1, "sip/notif", 0.45], [ws(2, 7), "sfx/stamp", 0.4], [ws(2, 14), "sfx/stamp", 0.45], [ws(2, 14), "sip/shimmer", 0.35],
  [ws(3, 17), "sfx/cash", 0.5], [ws(3, 17), "sip/shimmer", 0.35], [ws(4, 3), "sfx/pop", 0.45],
  [ws(4, 6), "sfx/pop", 0.4], [ws(4, 9), "sfx/pop", 0.4], [ws(5, 3), "sfx/pop", 0.4], [ws(5, 8), "sfx/cash", 0.45], [ws(5, 8), "sfx/crowd", 0.2],
  [SC[6], "sip/riser", 0.3], [ws(6, 8), "sip/notif", 0.4], [ws(6, 13), "sfx/pop", 0.45],
];

export const SiteReel: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, #ffffff 0%, ${M.bg} 55%, #dcefe5 100%)` }}>
    <AbsoluteFill style={{ backgroundImage: `radial-gradient(${M.ink}10 2px, transparent 2px)`, backgroundSize: "36px 36px" }} />
    <Scenes />
    <Captions />
    <People />
    <Hud />
    <Grain opacity={0.035} />
    <Audio src={staticFile("sitereel/voiceover.mp3")} />
    <Audio src={staticFile("policy/score.mp3")} volume={(f) => interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.07, 0.07, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(4)} layout="none"><Audio src={staticFile(`${file}.mp3`)} volume={v * 0.8} /></Sequence>
    ))}
  </AbsoluteFill>
);

export const SiteReelComposition = () => <Composition id="SiteReel" component={SiteReel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />;

/* 2K (1440x2560): the 1080x1920 layout scaled 4/3; everything is vector, so it stays sharp */
const SiteReel2K: React.FC = () => (
  <AbsoluteFill style={{ background: M.bg }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: "scale(1.3333333)", transformOrigin: "0 0" }}><SiteReel /></div>
  </AbsoluteFill>
);
export const SiteReel2KComposition = () => <Composition id="SiteReel2K" component={SiteReel2K} durationInFrames={TOTAL} fps={FPS} width={1440} height={2560} />;
