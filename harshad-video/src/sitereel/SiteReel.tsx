/* mintwithsid.com promo reel (1080x1920, ~35 s): Rohan wants an ₹80 lakh flat on an ₹80,000 salary; the site's
   ADVANCED calculators show him the real picture. Screens are recreated in the site's own style (mint palette,
   Bricolage Grotesque); every figure comes from the site's formulas (sitereel/calc.js → numbers.json).
   Layout: header y 40-200 · phone / scene y 230-1330 · captions y 1360 · Rohan (left) + Sid narrator (right) below. */
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LipSync, SidAvatar } from "../avatar/SidAvatar";
import { House, Sparkles } from "../policy/PolicyStory";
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

/* ---------- scenes ---------- */
const S0: React.FC = () => (
  <>
    <Sparkles n={14} seed="s0" />
    <Pop at={-8} from={1} style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center" }}>
      <Big c={M.ink} size={76}>Kya Rohan ye flat</Big>
      <Big c={M.mintd} size={92} style={{ marginTop: 6 }}>afford kar sakta hai? 🤔</Big>
    </Pop>
    <Pop at={-8} from={1} style={{ position: "absolute", left: 375, top: 450, scale: 0.8 + Math.sin(useCurrentFrame() / 6) * 0.02 }}><House w={330} /></Pop>
    <Pop at={wf(0, 2)} from={0.3} d={9} style={{ position: "absolute", left: 70, top: 830, rotate: "-4deg" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: M.mut }}>SALARY</div><Big c={M.ink} size={92}>₹80,000</Big>
    </Pop>
    <Pop at={wf(0, 8)} from={0.2} d={8} style={{ position: "absolute", right: 60, top: 990, rotate: "4deg", textAlign: "right" }}>
      <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: M.mut }}>FLAT 😍</div><Big c={M.loss} size={120}>₹80 LAKH</Big>
    </Pop>
    <Burst at={wf(0, 8)} x={760} y={1080} color={M.mint2} n={22} spread={360} />
  </>
);
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [wf(1, 3), wf(1, 5)], [0, N.flatEmi / 80000], { ...cl, easing: ease });
  return (
    <>
      <Pop at={fr(SC[1])} from={0.5} style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center" }}>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 40, color: M.mut }}>FLAT KI EMI</div>
        <Big c={M.loss} size={200} style={{ marginTop: 6 }}><Count from={0} to={N.flatEmi} at={wf(1, 1)} dur={20} fmt={inr} /></Big>
        <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 50, color: M.ink }}>/ mahina</div>
      </Pop>
      <div style={{ position: "absolute", left: 90, right: 90, top: 760 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: M.mut, marginBottom: 10 }}><span>SALARY ₹80,000</span><span>{Math.round(p * 100)}%</span></div>
        <div style={{ height: 90, background: "#fff", border: `5px solid ${M.ink}`, borderRadius: 30, overflow: "hidden" }}>
          <div style={{ width: `${p * 100}%`, height: "100%", background: `linear-gradient(90deg, ${M.amber}, ${M.loss})` }} />
        </div>
      </div>
      <Sticker at={wf(1, 7)} x={200} y={940} bg={M.loss} rot={-5} size={74}>70% SALARY GAYI! 😰</Sticker>
    </>
  );
};
const TOOLS = ["Loan Eligibility", "Home Affordability", "EMI Affordability", "Rent vs Buy", "Prepay or Invest", "Emergency Fund", "Life Insurance Need", "50/30/20 Budget"];
const S2: React.FC = () => {
  const a = fr(SC[2]);
  const f = useCurrentFrame();
  const slide = interpolate(f, [a, a + 10], [500, 0], { ...cl, easing: ease });
  return (
    <div style={{ position: "absolute", inset: 0, translate: `0 ${slide}px` }}>
      <Phone typeAt={a + 2}>
        <Pop at={a + 14} from={0.9}><H sub="Look at income, expenses, EMIs and savings together.">Advanced calculators for big money decisions</H></Pop>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {TOOLS.map((t, i) => (
            <Pop key={t} at={a + 20 + i * 2} from={0.7}>
              <div style={{ background: "#fff", border: `2px solid ${M.line}`, borderRadius: 20, padding: "16px 16px", height: 96, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 10, fontFamily: BR, fontWeight: 700, fontSize: 27, color: M.ink, lineHeight: 1.1 }}>
                <span style={{ width: 14, height: 14, borderRadius: 7, background: M.mint, flex: "none" }} />{t}
              </div>
            </Pop>
          ))}
        </div>
      </Phone>
      <Sticker at={a + 30} x={560} y={200} rot={6} bg={M.mint} size={48}>8 ADVANCED TOOLS</Sticker>
    </div>
  );
};
const S3: React.FC = () => {
  const a = fr(SC[3]);
  return (
    <>
      <Phone url="mintwithsid.com/…/loan-eligibility">
        <H>Loan Eligibility Calculator</H>
        <Field l="Net monthly salary" v="₹80,000" at={a + 2} />
        <Field l="Monthly living expenses" v="₹30,000" at={a + 4} />
        <Field l="Savings to protect" v="20%" at={a + 6} />
        <Field l="Rate · Tenure" v="9% · 20 yrs" at={a + 8} />
        <Result l="Most a bank may sanction" at={wf(3, 4)}>{L(N.el.Lb)}</Result>
        <Result l="Loan you can comfortably afford" at={wf(3, 10)} big c={M.mintd}>{L(N.el.L)}</Result>
        <Verdict at={wf(3, 10) + 8} tone="g">Your own budget is the limit, not the bank.</Verdict>
      </Phone>
      <Sticker at={wf(3, 4)} x={40} y={225} rot={-5} bg={M.mut} size={50}>BANK: ₹44 L 🏦</Sticker>
      <Sticker at={wf(3, 10)} x={590} y={250} rot={5} bg={M.mint} size={50}>BUDGET: ₹38 L ✅</Sticker>
    </>
  );
};
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[4]);
  const draw = interpolate(f, [a + 6, wf(4, 9)], [0, 1], { ...cl, easing: ease });
  const W = 600, Hh = 380, max = 2.3e7;
  const pts = (k: 1 | 2) => [[0, 0, 0] as number[], ...N.rb.ser].slice(0, Math.max(2, Math.ceil(draw * 16))).map(([y, b, r], i) => `${i ? "L" : "M"}${(y / 15) * W} ${Hh - (((k === 1 ? b : r) || (i === 0 ? (k === 1 ? 1.6e6 : 2.16e6) : 0)) / max) * Hh}`).join(" ");
  return (
    <>
      <Phone url="mintwithsid.com/…/rent-vs-buy">
        <H sub="₹80 L home · rent ₹25,000 · over 15 years">Rent vs Buy Calculator</H>
        <div style={{ background: "#fff", border: `2px solid ${M.line}`, borderRadius: 22, padding: "18px 20px 10px" }}>
          <div style={{ fontFamily: BR, fontWeight: 800, fontSize: 30, color: M.ink, marginBottom: 8 }}>Your wealth over time</div>
          <svg width={W} height={Hh + 10} style={{ overflow: "visible" }}>
            {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={W} y1={Hh * g} y2={Hh * g} stroke={M.line} strokeWidth={2} />)}
            <line x1={0} x2={W} y1={Hh} y2={Hh} stroke={M.ink} strokeWidth={3} />
            <path d={pts(1)} fill="none" stroke={M.amber} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
            <path d={pts(2)} fill="none" stroke={M.mint} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", gap: 24, fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: M.mut, marginTop: 6 }}>
            <span><span style={{ color: M.amber }}>●</span> Buy</span><span><span style={{ color: M.mint }}>●</span> Rent and invest</span>
          </div>
        </div>
        <div style={{ height: 14 }} />
        <Result l="Renting is ahead by" at={wf(4, 10)} big c={M.mintd}>{L(N.rb.nr - N.rb.nb)}</Result>
      </Phone>
      <Sticker at={wf(4, 10)} x={430} y={250} rot={6} bg={M.mint} size={64}>+₹81 LAKH 🤯</Sticker>
    </>
  );
};
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[5]), b = wf(5, 6);
  const fill = interpolate(f, [a + 6, a + 26], [0, 1], { ...cl, easing: ease });
  return f < b - 2 ? (
    <>
      <Phone url="mintwithsid.com/…/emergency-fund">
        <H sub="Essentials ₹30,000/month · private job · 1 dependent">Emergency Fund Calculator</H>
        <Result l="Emergency fund you need" at={a + 2} big c={M.mintd}>{inr(N.ef.T)}</Result>
        <Result l="Months of expenses to cover" at={a + 6}>{N.ef.mo.toFixed(1)} months</Result>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ flex: 1, height: 70, borderRadius: 14, background: i < N.ef.mo * fill ? (i + 1 > N.ef.mo ? `linear-gradient(90deg, ${M.mint} 50%, ${M.line} 50%)` : M.mint) : M.line }} />)}
        </div>
        <div style={{ height: 14 }} />
        <Verdict at={a + 12} tone="i">Keep it in a savings account and liquid fund, not in shares.</Verdict>
      </Phone>
      <Sticker at={wf(5, 2)} x={520} y={250} rot={6} bg={M.mint} size={60}>7.5 MAHINE 🛟</Sticker>
    </>
  ) : (
    <>
      <Phone url="mintwithsid.com/…/life-insurance">
        <H sub="Age 28 · retire at 60 · income ₹9.6 L/yr">Life Insurance Need Calculator</H>
        <Result l="Extra term cover you need" at={b} big c={M.mintd}>₹{(N.ln.add / 1e7).toFixed(2)} Cr</Result>
        <Pop at={b + 6} from={0.9}>
          <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: M.mut, margin: "8px 0" }}>What your family would need</div>
          <div style={{ display: "flex", height: 60, borderRadius: 16, overflow: "hidden", border: `2px solid ${M.line}` }}>
            <div style={{ flex: N.ln.pv, background: "#3b82f6" }} /><div style={{ flex: 2500000, background: "#a78bfa" }} />
          </div>
          <div style={{ display: "flex", gap: 20, fontFamily: "Inter", fontWeight: 700, fontSize: 22, color: M.mut, marginTop: 8 }}><span>● Income replacement</span><span>● Future goals</span></div>
        </Pop>
        <div style={{ height: 14 }} />
        <Verdict at={b + 12} tone="a">You have a gap. A term plan for the extra amount would close it.</Verdict>
      </Phone>
      <Sticker at={wf(5, 7)} x={460} y={250} rot={6} bg={M.ink} size={60}>₹1.8 CR COVER 🛡</Sticker>
    </>
  );
};
const S6: React.FC = () => {
  const a = fr(SC[6]);
  const items = ["Loan within budget", "Rent + invest the gap", "Emergency fund first", "Term cover sorted"];
  return (
    <>
      <Pop at={a} from={0.4} style={{ position: "absolute", left: 0, right: 0, top: 280, textAlign: "center" }}><Big c={M.mintd} size={110}>SAHI DECISION ✅</Big></Pop>
      <div style={{ position: "absolute", left: 140, right: 140, top: 470 }}>
        {items.map((t, i) => (
          <Pop key={t} at={a + 8 + i * 6} from={0.6} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, background: "#fff", border: `4px solid ${M.ink}`, borderRadius: 26, padding: "18px 26px", boxShadow: `0 8px 0 ${M.ink}`, fontFamily: BR, fontWeight: 800, fontSize: 46, color: M.ink }}>
              <span style={{ width: 54, height: 54, borderRadius: 27, background: M.mint, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 }}>✓</span>{t}
            </div>
          </Pop>
        ))}
      </div>
      <Burst at={a + 30} x={540} y={700} color={M.mint2} n={26} spread={420} />
    </>
  );
};
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const a = fr(SC[7]);
  const pulse = 1 + Math.sin((f - a) / 5) * 0.03;
  return (
    <>
      <Sparkles n={16} seed="s7" />
      <Pop at={a} from={0.3} d={9} style={{ position: "absolute", left: 0, right: 0, top: 270, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Logo size={190} />
        <div style={{ marginTop: 16 }}><Word size={130} /></div>
        <Big c={M.ink} size={90} style={{ marginTop: -6 }}>.com</Big>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, padding: "0 80px" }}>
        {["8 ADVANCED CALCULATORS", "52 FREE TOOLS", "RUNS IN YOUR BROWSER"].map((t, i) => <Pop key={t} at={wf(7, 3) + i * 4} from={0.5}><Pill bg={i === 0 ? M.mint : M.ink} c={i === 0 ? "#fff" : M.mint2} size={40}>{t}</Pill></Pop>)}
      </div>
      <Pop at={wf(7, 5)} from={0.5} style={{ position: "absolute", left: 0, right: 0, top: 1020, display: "flex", justifyContent: "center" }}>
        <div style={{ scale: pulse, background: M.mint, color: M.dark, fontFamily: BR, fontWeight: 800, fontSize: 52, padding: "22px 50px", borderRadius: 30, boxShadow: `0 12px 0 ${M.mintd}` }}>Explore Advanced Calculators →</div>
      </Pop>
    </>
  );
};
const SCENES = [S0, S1, S2, S3, S4, S5, S6, S7];

const Scenes: React.FC = () => {
  const f = useCurrentFrame();
  const i = sceneAt(f / FPS);
  const S = SCENES[i];
  const a = fr(SC[i]);
  const k = i === 0 ? 1 : interpolate(f, [a, a + 6], [0, 1], { ...cl, easing: ease });
  return <div style={{ position: "absolute", inset: 0, opacity: k, translate: `0 ${(1 - k) * 40}px` }}><S /></div>;
};

/* ---------- Rohan + narrator ---------- */
const MOOD: [number, "happy" | "worried" | "shock" | "think" | "smug" | "neutral"][] = [[0, "happy"], [ws(1, 3), "worried"], [ws(1, 7), "shock"], [SC[2], "think"], [ws(3, 10), "smug"], [ws(4, 10), "shock"], [SC[5], "think"], [SC[6], "happy"]];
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
      <div style={{ position: "absolute", top: 150, left: 46, right: 46, textAlign: "center", fontFamily: "Inter", fontWeight: 700, fontSize: 19, color: "#0e2a2180" }}>Illustration with the site's calculators and default assumptions. Not financial advice.</div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: `${(f / TOTAL) * 100}%`, background: `linear-gradient(90deg, ${M.mint2}, ${M.mintd})` }} />
    </>
  );
};

type Cue = [number, string, number];
const CUES: Cue[] = [
  [0, "sip/braam", 0.45], [0.05, "sfx/pop", 0.4], [ws(0, 2), "sfx/pop", 0.4], [ws(0, 8), "sfx/cash", 0.45],
  ...SC.slice(1).map((s): Cue => [s, "sfx/whoosh", 0.22]),
  [ws(1, 1), "sip/counter", 0.35], [ws(1, 7), "sfx/impact", 0.5], [ws(1, 7), "sip/heartbeat", 0.35],
  [SC[2] + 0.1, "sip/notif", 0.45], [ws(3, 4), "sfx/stamp", 0.4], [ws(3, 10), "sfx/stamp", 0.45], [ws(3, 10), "sip/shimmer", 0.35],
  [ws(4, 10), "sfx/cash", 0.5], [ws(4, 10), "sip/shimmer", 0.35], [ws(5, 2), "sfx/pop", 0.4], [ws(5, 7), "sfx/stamp", 0.45],
  [SC[6] + 0.1, "sip/shimmer", 0.4], [SC[6] + 1, "sfx/crowd", 0.22], [SC[7], "sip/riser", 0.3], [ws(7, 5), "sfx/pop", 0.45],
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
