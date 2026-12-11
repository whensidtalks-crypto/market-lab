/* Reel (1080x1920): "Uncle vs Rohan" argue about an LIC endowment policy in a living room; Sid closes.
   Layout: header y 40-200 · graphics board y 215-865 · captions y 890-990 · stage (full-body characters) y 1010-1920. */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LipSync, SidAvatar } from "../avatar/SidAvatar";
import { Bills, Bond, C, Chip, House, lakh, Pop, Shield, Sparkles, Stamp, Sticker } from "../policy/PolicyStory";
import { Burst, cl, ease, FPS, Grain } from "../sip/fx";
import words from "./captions.json";
import spans from "./lines.json";
import sync from "./lipsync.json";

type Span = { spk: "U" | "R" | "S"; line: number; s: number; e: number; w0: number; w1: number };
type Wd = { w: string; s: number; e: number; end: boolean; comma: boolean };
const SP = spans as Span[];
const WORDS = words as Wd[];
const LS = sync as LipSync;
const fr = (s: number) => Math.round(s * FPS);
const END = SP[SP.length - 1].e + 2.2;
const TOTAL = fr(END);
const ws = (line: number, k = 0) => {
  const sp = SP.find((x) => x.line === line) ?? SP[SP.length - 1];
  return WORDS[Math.min(sp.w1 - 1, sp.w0 + k)].s;
};
const spanAt = (t: number) => {
  let i = 0;
  while (i + 1 < SP.length && t >= SP[i + 1].s - 0.08) i++;
  return i;
};
const speaking = (t: number, who: "U" | "R" | "S") => {
  const sp = SP[spanAt(t)];
  return sp.spk === who && t >= sp.s - 0.05 && t <= sp.e + 0.05;
};
const mouthAt = (f: number) => LS.open[Math.min(LS.open.length - 1, Math.max(0, f))] ?? 0;
const COL = { U: C.orange, R: C.blue, S: C.green };
const NAME = { U: "UNCLE", R: "ROHAN", S: "SID" };
const STAGE_Y = 1010;
const FEET = 1835;
const POS = { U: 300, R: 785 };

/* ---------------- full-body character ---------------- */
type Mood = "neutral" | "smug" | "shock" | "think" | "happy" | "worried";
const MOOD_AT: Record<"U" | "R", [number, Mood][]> = {
  U: [[0, "happy"], [ws(1, 0), "neutral"], [ws(1, 9), "shock"], [ws(3, 0), "smug"], [ws(4, 11), "worried"], [ws(5, 0), "think"], [ws(6, 0), "worried"], [ws(7, 0), "smug"], [ws(8, 0), "think"], [ws(11, 2), "shock"], [ws(12, 3), "shock"], [ws(13, 0), "smug"], [ws(14, 4), "think"], [ws(15, 0), "happy"]],
  R: [[0, "neutral"], [ws(1, 0), "smug"], [ws(3, 0), "think"], [ws(4, 0), "neutral"], [ws(5, 0), "think"], [ws(6, 0), "neutral"], [ws(7, 0), "smug"], [ws(8, 0), "happy"], [ws(13, 0), "think"], [ws(14, 0), "neutral"], [ws(15, 0), "happy"]],
};
const moodAt = (who: "U" | "R", t: number) => [...MOOD_AT[who]].reverse().find(([s]) => t >= s)?.[1] ?? "neutral";

const Arm: React.FC<{ x: number; y: number; a1: number; a2: number; sleeve: string; skin: string; w?: number }> = ({ x, y, a1, a2, sleeve, skin, w = 46 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a1})`}>
    <rect x={-w / 2} y={-10} width={w} height={150} rx={w / 2} fill={sleeve} stroke={C.ink} strokeWidth={7} />
    <g transform={`translate(0 130) rotate(${a2})`}>
      <rect x={-w / 2 + 4} y={-8} width={w - 8} height={130} rx={(w - 8) / 2} fill={skin} stroke={C.ink} strokeWidth={7} />
      <circle cx={0} cy={128} r={27} fill={skin} stroke={C.ink} strokeWidth={7} />
    </g>
  </g>
);

const Character: React.FC<{ who: "U" | "R" }> = ({ who }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const talk = speaking(t, who);
  const open = talk ? mouthAt(f) : 0;
  const mood = moodAt(who, t);
  const face = who === "U" ? 1 : -1; // looks toward the other person
  const uncle = who === "U";
  const skin = uncle ? "#e0a57c" : "#f1c29a";
  const top = uncle ? "#f4e6c8" : C.blue;
  const ph = who === "U" ? 0 : 1.7;
  const breathe = Math.sin(t * 1.6 + ph) * 3;
  const g = talk ? 1 : 0;
  const gk = interpolate(f, [0, 1], [0, 0]) + g; // gesture strength
  const wav = Math.sin(t * 5.2 + ph) * 0.5 + Math.sin(t * 8.1 + ph) * 0.5;
  // arms: near arm (toward the other) gestures while talking; shock throws both hands up; happy = thumbs up-ish
  const near = { x: uncle ? 288 : 112, sgn: uncle ? -1 : 1 };
  const far = { x: uncle ? 112 : 288, sgn: uncle ? 1 : -1 };
  let nearA = near.sgn * (12 + gk * (55 + 22 * wav)), nearB = near.sgn * (gk * (55 + 25 * Math.sin(t * 6.3 + ph)));
  let farA = far.sgn * (10 + gk * 10 * Math.sin(t * 3 + ph)), farB = far.sgn * (8 + gk * 20);
  if (mood === "shock") { nearA = near.sgn * 150; nearB = near.sgn * 30; farA = far.sgn * 150; farB = far.sgn * 30; }
  if (mood === "think" && !talk) { farA = far.sgn * 25; farB = far.sgn * 150; }
  if (mood === "smug" && !talk) { nearA = near.sgn * 35; nearB = -near.sgn * 70; farA = far.sgn * 35; farB = -far.sgn * 70; }
  if (mood === "happy" && !talk) { nearA = near.sgn * 95; nearB = near.sgn * 70; }
  const blink = (f + (uncle ? 0 : 40)) % 110 < 4;
  const brow = mood === "shock" ? -14 : mood === "worried" ? -6 : mood === "smug" ? 4 : 0;
  const tiltHead = (talk ? Math.sin(t * 4.4 + ph) * 3.5 : 0) + (mood === "think" ? -6 * face : 0) + (mood === "shock" ? 0 : 0);
  const lean = talk ? face * 2.5 : 0;
  const dx = face * 10;
  const mouthW = mood === "shock" ? 18 : 24;
  const mouthH = mood === "shock" ? 26 : 3 + open * 22;
  const shockJump = mood === "shock" ? -Math.abs(Math.sin(t * 9)) * 6 : 0;
  return (
    <svg viewBox="0 0 400 830" width={400} height={830} style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${breathe * 0.4 + shockJump}) rotate(${lean} 200 800)`}>
        <ellipse cx={200} cy={812} rx={150} ry={16} fill="#0f1b3d22" />
        {/* legs */}
        {uncle ? (
          <>
            <path d="M140 540 L132 790 L190 790 L198 560 Z M202 560 L210 790 L268 790 L260 540 Z" fill="#fbfbf6" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
            <path d="M118 800 Q160 778 196 800 Z M204 800 Q240 778 282 800 Z" fill="#7a4a24" stroke={C.ink} strokeWidth={6} />
          </>
        ) : (
          <>
            <path d="M138 455 L134 785 L192 785 L198 500 Z M202 500 L208 785 L266 785 L262 455 Z" fill="#2f4a7a" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
            <path d="M118 800 Q120 772 196 778 L198 804 Z M282 800 Q280 772 204 778 L202 804 Z" fill="#fff" stroke={C.ink} strokeWidth={6} />
          </>
        )}
        {/* far arm (behind torso) */}
        <Arm x={far.x} y={278} a1={farA} a2={farB} sleeve={uncle ? top : top} skin={skin} />
        {/* torso */}
        {uncle ? (
          <>
            <path d="M112 270 Q200 240 288 270 L300 440 Q318 520 290 600 L110 600 Q82 520 100 440 Z" fill={top} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
            <path d="M128 272 L160 262 L176 590 L122 590 Q104 470 128 272 Z M272 272 L240 262 L224 590 L278 590 Q296 470 272 272 Z" fill="#7b4b2a" stroke={C.ink} strokeWidth={6} />
            <path d="M200 262 L200 420" stroke={C.ink} strokeWidth={5} />
            {[300, 340, 380].map((y) => <circle key={y} cx={200} cy={y} r={5} fill={C.gold} stroke={C.ink} strokeWidth={2} />)}
            <path d="M246 330 L262 326 L264 352 L248 356 Z" fill={C.red} stroke={C.ink} strokeWidth={3} />
          </>
        ) : (
          <>
            <path d="M114 268 Q200 244 286 268 L282 470 L118 470 Z" fill={top} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
            <path d="M170 258 L200 300 L230 258" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
            <path d="M118 455 L282 455 L282 478 L118 478 Z" fill="#1f3358" stroke={C.ink} strokeWidth={6} />
            <text x={200} y={390} textAnchor="middle" fontFamily="Anton" fontSize={50} fill="#ffffffcc">₹</text>
          </>
        )}
        {/* neck + head */}
        <rect x={178} y={222} width={44} height={46} fill={skin} stroke={C.ink} strokeWidth={7} />
        <g transform={`rotate(${tiltHead} 200 230)`}>
          <ellipse cx={122} cy={148} rx={14} ry={22} fill={skin} stroke={C.ink} strokeWidth={6} />
          <ellipse cx={278} cy={148} rx={14} ry={22} fill={skin} stroke={C.ink} strokeWidth={6} />
          <ellipse cx={200} cy={140} rx={80} ry={92} fill={skin} stroke={C.ink} strokeWidth={8} />
          {uncle ? (
            <path d="M124 150 C118 112 130 86 146 76 L150 132 Z M276 150 C282 112 270 86 254 76 L250 132 Z" fill="#c9ccd6" stroke={C.ink} strokeWidth={5} />
          ) : (
            <path d="M120 130 C112 58 168 34 206 38 C258 40 290 74 282 132 C266 98 236 84 196 92 C164 98 140 102 120 130 Z" fill={C.ink} />
          )}
          {/* brows */}
          <path d={`M${156 + dx} ${104 + brow} q16 ${mood === "worried" ? 6 : -8} 32 0`} fill="none" stroke={uncle ? "#7d8190" : C.ink} strokeWidth={7} strokeLinecap="round" />
          <path d={`M${212 + dx} ${104 + brow} q16 ${mood === "worried" ? 6 : -8} 32 ${mood === "smug" ? -6 : 0}`} fill="none" stroke={uncle ? "#7d8190" : C.ink} strokeWidth={7} strokeLinecap="round" />
          {/* eyes */}
          {[172, 228].map((x) => (
            <ellipse key={x} cx={x + dx} cy={134} rx={mood === "shock" ? 13 : 10} ry={blink ? 1.5 : mood === "shock" ? 15 : mood === "smug" ? 7 : 12} fill={C.ink} />
          ))}
          {uncle && (
            <>
              <circle cx={172 + dx} cy={134} r={25} fill="none" stroke={C.ink} strokeWidth={6} />
              <circle cx={228 + dx} cy={134} r={25} fill="none" stroke={C.ink} strokeWidth={6} />
              <path d={`M${197 + dx} 134 L${203 + dx} 134`} stroke={C.ink} strokeWidth={6} />
            </>
          )}
          <path d={`M${200 + dx * 1.4} 140 q${6 * face} 18 ${-2 * face} 24`} fill="none" stroke="#0f1b3d66" strokeWidth={5} strokeLinecap="round" />
          {/* mouth */}
          <ellipse cx={200 + dx} cy={uncle ? 196 : 190} rx={mouthW} ry={mouthH} fill={mood === "happy" && !talk ? "none" : "#7a1f2b"} stroke={C.ink} strokeWidth={5} />
          {mood === "happy" && !talk && <path d={`M${176 + dx} 186 Q${200 + dx} 210 ${224 + dx} 186`} fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />}
          {uncle && <path d={`M${160 + dx} 182 C${180 + dx} 166 ${194 + dx} 172 ${200 + dx} 178 C${206 + dx} 172 ${220 + dx} 166 ${240 + dx} 182 C${222 + dx} 186 ${210 + dx} 184 ${200 + dx} 182 C${190 + dx} 184 ${178 + dx} 186 ${160 + dx} 182 Z`} fill="#5d6273" stroke={C.ink} strokeWidth={4} />}
          {mood === "worried" && <path d={`M${262 - dx} 92 q8 14 0 22 q-8 -8 0 -22`} fill="#8fd3ff" stroke={C.ink} strokeWidth={3} />}
        </g>
        {/* near arm (in front) */}
        <Arm x={near.x} y={278} a1={nearA} a2={nearB} sleeve={top} skin={skin} />
      </g>
    </svg>
  );
};

/* ---------------- living room ---------------- */
const Room: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #fbe9cf 0%, #f5dcb8 62%)" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(90deg, #00000008 0 2px, transparent 2px 60px)" }} />
      {/* window */}
      <div style={{ position: "absolute", left: 640, top: 1060, width: 300, height: 300, background: "linear-gradient(180deg, #9fd4ff, #d8f0ff)", border: `10px solid #8a5a2b`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 140, top: 0, bottom: 0, width: 10, background: "#8a5a2b" }} />
        <div style={{ position: "absolute", top: 140, left: 0, right: 0, height: 10, background: "#8a5a2b" }} />
        <div style={{ position: "absolute", left: 40 + (f % 600) * 0.15, top: 50, width: 90, height: 30, borderRadius: 20, background: "#fff" }} />
      </div>
      {/* wall clock */}
      <div style={{ position: "absolute", left: 130, top: 1080, width: 120, height: 120, borderRadius: 60, background: "#fff", border: `8px solid ${C.ink}` }}>
        <div style={{ position: "absolute", left: 56, top: 18, width: 6, height: 44, background: C.ink, transformOrigin: "bottom center", rotate: `${f * 0.5}deg` }} />
        <div style={{ position: "absolute", left: 55, top: 32, width: 8, height: 30, background: C.red, transformOrigin: "bottom center", rotate: `${f * 0.04}deg` }} />
      </div>
      {/* sofa */}
      <svg width={1080} height={420} style={{ position: "absolute", left: 0, top: 1440 }}>
        <rect x={120} y={60} width={840} height={150} rx={40} fill="#c0504d" stroke={C.ink} strokeWidth={8} />
        <rect x={90} y={150} width={900} height={120} rx={30} fill="#d9615d" stroke={C.ink} strokeWidth={8} />
        <rect x={60} y={110} width={90} height={190} rx={30} fill="#b84744" stroke={C.ink} strokeWidth={8} />
        <rect x={930} y={110} width={90} height={190} rx={30} fill="#b84744" stroke={C.ink} strokeWidth={8} />
      </svg>
      {/* plant */}
      <svg width={160} height={330} style={{ position: "absolute", left: 930, top: 1430 }}>
        {[-40, -15, 10, 35].map((a, i) => <ellipse key={i} cx={80} cy={90} rx={22} ry={80} fill={i % 2 ? "#2fa35c" : "#3dbb6c"} stroke={C.ink} strokeWidth={5} transform={`rotate(${a + Math.sin(f / 40 + i) * 3} 80 170)`} />)}
        <path d="M40 170 L120 170 L108 260 L52 260 Z" fill="#c46b2c" stroke={C.ink} strokeWidth={6} />
      </svg>
      {/* floor */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1720, bottom: 0, background: "repeating-linear-gradient(90deg, #b07a46 0 180px, #a56f3d 180px 184px)", borderTop: `8px solid ${C.ink}` }} />
      <div style={{ position: "absolute", left: 140, right: 140, top: 1760, height: 120, borderRadius: "50%", background: "#e6c26a", border: `6px solid ${C.ink}`, opacity: 0.9 }} />
    </AbsoluteFill>
  );
};

/* ---------------- camera on the stage ---------------- */
type Shot = "W" | "U" | "R";
const SHOT: Shot[] = ["U", "R", "R", "U", "R", "U", "R", "U", "W", "W", "U", "R", "R", "U", "R", "U", "W"];
const shotTf = (s: Shot) => (s === "W" ? { k: 1, x: 540 } : { k: 1.28, x: POS[s] });
const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const i = spanAt(t);
  const cur = shotTf(SHOT[i] ?? "W");
  const prev = shotTf(SHOT[i - 1] ?? SHOT[i] ?? "W");
  const k = i === 0 ? 1 : interpolate(f, [fr(SP[i].s - 0.08), fr(SP[i].s - 0.08) + 7], [0, 1], { ...cl, easing: ease });
  const z = prev.k + (cur.k - prev.k) * k;
  const x = prev.x + (cur.x - prev.x) * k;
  const tx = 540 - x; // keep the focus person near centre-ish
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: `${x}px ${STAGE_Y + 160}px`, transform: `translateX(${tx * (z - 1) * 0.9}px) scale(${z})` }}>
        <Room />
        {(["U", "R"] as const).map((w) => (
          <div key={w} style={{ position: "absolute", left: POS[w] - 200, top: FEET - 830 + 20, width: 400, height: 830 }}>
            <Character who={w} />
          </div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- graphics board: one card per line ---------------- */
const Board: React.FC<{ children: React.ReactNode; tint?: string }> = ({ children, tint = "#fff" }) => (
  <div style={{ position: "absolute", left: 50, top: 215, width: 980, height: 650, background: tint, borderRadius: 44, border: `7px solid ${C.ink}`, boxShadow: `0 14px 0 ${C.ink}`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: `radial-gradient(${C.ink}12 2.5px, transparent 2.5px)`, backgroundSize: "40px 40px" }} />
    {children}
  </div>
);
const Big: React.FC<{ c: string; size?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ c, size = 120, children, style }) => (
  <div style={{ fontFamily: "Anton", fontSize: size, lineHeight: 1.02, whiteSpace: "nowrap", ...Sticker(c, 8), ...style }}>{children}</div>
);
const Foot: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 40, right: 40, bottom: 22, fontFamily: "Inter", fontWeight: 700, fontSize: 21, color: "#0f1b3d88", lineHeight: 1.3 }}>{children}</div>
);
const Center: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 0 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center" }}>{children}</div>
);

const Card: React.FC<{ idx: number }> = ({ idx }) => {
  const f = useCurrentFrame();
  const sp = SP[idx];
  const a = fr(sp.s);
  const w = (k: number) => fr(WORDS[Math.min(sp.w1 - 1, sp.w0 + k)].s);
  switch (sp.line) {
    case 0:
      return (
        <Board tint="#fff7e8">
          <Sparkles n={10} seed="c0" />
          <Pop at={-6} from={0.6} style={{ position: "absolute", left: 70, top: 70, rotate: "-6deg" }}><Bond w={300} /></Pop>
          <div style={{ position: "absolute", left: 430, top: 90 }}>
            <Pop at={-4} from={0.4}><Chip color={C.ink} style={{ color: C.gold, fontSize: 34 }}>UNCLE 🆚 ROHAN</Chip></Pop>
            <Pop at={w(2)} from={0.4} style={{ marginTop: 30 }}><Big c={C.orange} size={100}>"POLICY</Big><Big c={C.orange} size={100}>LE LO!"</Big></Pop>
            {f >= w(9) && <Pop at={w(9)} from={0.3} damping={9} style={{ marginTop: 18 }}><Big c={C.green} size={110}>DOUBLE! 🤑</Big></Pop>}
          </div>
        </Board>
      );
    case 1: {
      const six = w(9);
      return (
        <Board tint="#eef4ff">
          <Center top={70}>
            <Pop at={a} from={0.5}><Big c={C.blue} size={110}>₹10 L → ₹20 L</Big></Pop>
            <Pop at={w(2)} from={0.5} style={{ marginTop: 14 }}><Chip color={C.ink} style={{ color: "#fff", fontSize: 40 }}>⏳ 20 SAAL MEIN</Chip></Pop>
            {f >= six - 6 && (
              <div style={{ translate: f >= six && f < six + 12 ? `${(((f * 7919) % 13) - 6) * 2}px ${(((f * 104729) % 11) - 5) * 2}px` : "0 0" }}>
                <Pop at={six - 6} from={0.2} damping={8} style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
                  <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 44, color: C.ink, lineHeight: 1.05, textAlign: "right" }}>SAALANA<br />SIRF</div>
                  <Big c={C.orange} size={230}>~6%</Big>
                </Pop>
              </div>
            )}
          </Center>
          <Foot>₹50,000/yr × 20 yrs → ~₹20 L maturity ≈ 6.2% a year (illustration; typical endowment IRR ~4–6%).</Foot>
        </Board>
      );
    }
    case 2: {
      const bar = (pct: number, d: number) => interpolate(f, [a + d, a + d + 14], [0, pct], { ...cl, easing: ease });
      return (
        <Board tint="#fff4e0">
          <div style={{ position: "absolute", left: 210, bottom: 120, display: "flex", gap: 120, alignItems: "flex-end" }}>
            {[["ENDOWMENT", 6, C.orange, 0], ["BANK FD", 6.5, C.grey, 4]].map(([l, p, c, d]) => (
              <div key={l as string} style={{ width: 200, textAlign: "center" }}>
                <div style={{ fontFamily: "Anton", fontSize: 64, color: C.ink }}>~{bar(p as number, d as number).toFixed(1)}%</div>
                <div style={{ height: bar(p as number, d as number) * 55, background: c as string, border: `6px solid ${C.ink}`, borderRadius: "18px 18px 0 0" }} />
                <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: C.ink, marginTop: 8 }}>{l}</div>
              </div>
            ))}
          </div>
          <Stamp at={w(2)} text="FD JITNA!" rot={-8} size={96} style={{ left: 300, top: 40 }} />
        </Board>
      );
    }
    case 3:
      return (
        <Board tint="#eafaf0">
          <Center top={130}>
            <Pop at={a} from={0.3} damping={9}>
              <svg viewBox="0 0 60 60" width={190} height={190}><circle cx={30} cy={30} r={27} fill={C.green} stroke={C.ink} strokeWidth={4} /><path d="M17 31 L27 41 L44 21" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Pop>
            <Pop at={w(2)} from={0.4} style={{ marginTop: 20 }}><Big c={C.green} size={130}>GUARANTEE!</Big></Pop>
          </Center>
        </Board>
      );
    case 4: {
      const k = interpolate(f, [w(11) - 4, w(11) + 16], [1, 0.62], { ...cl, easing: ease });
      const v = interpolate(f, [w(11) - 4, w(11) + 16], [20, 6.2], { ...cl, easing: ease });
      return (
        <Board tint="#ffecec">
          <Pop at={a} from={0.4} style={{ position: "absolute", left: 50, top: 40 }}><Chip color={C.red} style={{ fontSize: 40 }}>📈 MEHNGAI</Chip></Pop>
          <div style={{ position: "absolute", left: 80, top: 190, scale: k, transformOrigin: "left top", filter: `saturate(${k})` }}>
            <Pop at={w(4)} from={0.4}><Bills w={320} n={6} /></Pop>
          </div>
          {f >= w(4) && (
            <div style={{ position: "absolute", left: 470, top: 170 }}>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 34, color: "#0f1b3d99" }}>{f >= w(11) ? "AAJ KE HISAAB SE" : "2046 KE"}</div>
              <Big c={f >= w(11) ? C.red : C.green} size={200}>{lakh(v)}</Big>
            </div>
          )}
          <Foot>Assumes 6% average inflation: ₹20 L ÷ 1.06^20 ≈ ₹6.2 L in today's money.</Foot>
        </Board>
      );
    }
    case 5:
      return (
        <Board tint="#f2f2f7">
          <Pop at={a} from={0.4} style={{ position: "absolute", left: 360, top: 90 }}><Shield size={300} color={C.grey} label="₹10 L" sub="BIMA COVER" /></Pop>
        </Board>
      );
    case 6: {
      const crack = interpolate(f, [a + 4, a + 18], [0, 1], cl);
      return (
        <Board tint="#eef0ff">
          <Pop at={-10} from={1} style={{ position: "absolute", left: 90, top: 100 }}><Shield size={260} color={C.grey} label="₹10 L" sub="COVER" crack={crack} /></Pop>
          <Pop at={w(2)} from={0.5} style={{ position: "absolute", left: 470, top: 80 }}><House w={360} /></Pop>
          {f >= w(3) && <Pop at={w(3)} from={0.3} damping={9} style={{ position: "absolute", left: 420, top: 460 }}><Big c={C.red} size={84}>KITNE SAAL? 😟</Big></Pop>}
        </Board>
      );
    }
    case 7:
      return (
        <Board tint="#fff7e8">
          <Center top={170}>
            <Pop at={a} from={0.3} damping={9}><Big c={C.orange} size={110}>"TO TU KYA</Big></Pop>
            <Pop at={a + 6} from={0.3} damping={9}><Big c={C.orange} size={110}>KAREGA?" 🤨</Big></Pop>
          </Center>
        </Board>
      );
    case 8:
      return (
        <Board tint="#eafaf0">
          <Pop at={a} from={0.4} style={{ position: "absolute", left: 60, top: 50 }}><Big c={C.ink} size={90}>₹50,000 / SAAL</Big></Pop>
          {f >= w(2) && <Pop at={w(2)} from={0.4} style={{ position: "absolute", left: 60, top: 200 }}><Chip color={C.green} style={{ fontSize: 46 }}>₹10,000 →</Chip></Pop>}
          {f >= w(4) && <Pop at={w(4)} from={0.2} damping={9} style={{ position: "absolute", left: 480, top: 150 }}><Shield size={360} color={C.green} label="₹1 CRORE" sub="TERM INSURANCE" /></Pop>}
          <Foot>Healthy 30-year-old non-smoker, ₹1 Cr cover to ~60: roughly ₹9,000–12,000/yr. Compare live quotes.</Foot>
        </Board>
      );
    case 9:
      return (
        <Board tint="#eef4ff">
          <Pop at={a} from={0.4} style={{ position: "absolute", left: 60, top: 70 }}><Chip color={C.ink} style={{ color: C.gold, fontSize: 46 }}>BAAKI ₹40,000 →</Chip></Pop>
          {f >= w(2) && (
            <Pop at={w(2)} from={0.3} damping={9} style={{ position: "absolute", left: 60, top: 210 }}>
              <div style={{ background: C.green, border: `6px solid ${C.ink}`, borderRadius: 30, boxShadow: `0 10px 0 ${C.ink}`, padding: "20px 40px", color: "#fff" }}>
                <div style={{ fontFamily: "Anton", fontSize: 110 }}>INDEX FUND SIP</div>
                <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40 }}>≈ ₹3,333 / MAHINA</div>
              </div>
            </Pop>
          )}
        </Board>
      );
    case 10: {
      const yr = Math.round(interpolate(f, [a + 2, a + 30], [2026, 2046], { ...cl, easing: ease }));
      return (
        <Board tint="#fff4e0">
          <Center top={110}>
            <Pop at={a} from={0.4}>
              <div style={{ width: 460, background: "#fff", border: `7px solid ${C.ink}`, borderRadius: 30, boxShadow: `0 12px 0 ${C.ink}`, overflow: "hidden", textAlign: "center" }}>
                <div style={{ background: C.red, color: "#fff", fontFamily: "Inter", fontWeight: 900, fontSize: 38, padding: 12, letterSpacing: 4, borderBottom: `7px solid ${C.ink}` }}>20 SAAL BAAD?</div>
                <div style={{ fontFamily: "Anton", fontSize: 200, color: C.ink, lineHeight: 1.15 }}>{yr}</div>
              </div>
            </Pop>
          </Center>
        </Board>
      );
    }
    case 11: {
      const draw = interpolate(f, [a, w(3)], [0, 1], { ...cl, easing: Easing.bezier(0.45, 0, 0.3, 1) });
      const W = 820, H = 320;
      const fv = (r: number, y: number) => (y <= 0 ? 0 : (3333 * ((1 + r / 1200) ** (y * 12) - 1) / (r / 1200) * (1 + r / 1200)) / 1e5);
      const path = (r: number) => Array.from({ length: Math.floor(draw * 80) + 1 }, (_, i) => i / 4).map((y, i) => `${i ? "L" : "M"}${(y / 20) * W} ${H - (fv(r, y) / 36) * H}`).join(" ");
      return (
        <Board tint="#f3fff7">
          <svg width={W} height={H} style={{ position: "absolute", left: 80, top: 190, overflow: "visible" }}>
            <line x1={0} x2={W} y1={H} y2={H} stroke={C.ink} strokeWidth={5} />
            <path d={Array.from({ length: Math.floor(draw * 80) + 1 }, (_, i) => i / 4).map((y, i) => `${i ? "L" : "M"}${(y / 20) * W} ${H - (0.4 * y / 36) * H}`).join(" ")} fill="none" stroke={C.grey} strokeWidth={6} strokeDasharray="12 10" />
            <path d={path(10)} fill="none" stroke={C.blue} strokeWidth={10} strokeLinecap="round" />
            <path d={path(12)} fill="none" stroke={C.green} strokeWidth={12} strokeLinecap="round" />
          </svg>
          {f >= w(2) && <Pop at={w(2)} from={0.3} style={{ position: "absolute", left: 60, top: 40 }}><Chip color={C.green} style={{ fontSize: 46 }}>12% → ₹33 LAKH</Chip></Pop>}
          {f >= w(5) && <Pop at={w(5)} from={0.3} style={{ position: "absolute", left: 60, top: 120 }}><Chip color={C.blue} style={{ fontSize: 46 }}>10% → ₹25 LAKH</Chip></Pop>}
          <Foot>₹3,333/month for 20 years (₹8 L invested, dashed). Returns are assumptions, not guaranteed.</Foot>
        </Board>
      );
    }
    case 12: {
      const Row: React.FC<{ l: string; c: string; m: string; cov: string; win?: boolean; at: number }> = ({ l, c, m, cov, win, at }) => (
        <Pop at={at} from={0.5}>
          <div style={{ display: "flex", alignItems: "center", width: 880, background: win ? "#effff5" : "#fff", border: `6px solid ${C.ink}`, borderRadius: 26, boxShadow: `0 8px 0 ${C.ink}`, overflow: "hidden" }}>
            <div style={{ width: 300, alignSelf: "stretch", background: c, color: "#fff", fontFamily: "Anton", fontSize: 50, display: "flex", alignItems: "center", justifyContent: "center", borderRight: `6px solid ${C.ink}` }}>{l}</div>
            <div style={{ flex: 1, padding: "14px 26px" }}>
              <div style={{ fontFamily: "Anton", fontSize: 60, color: C.ink }}>{m}</div>
              <div style={{ fontFamily: "Anton", fontSize: 60, color: win ? C.green : C.ink }}>🛡 {cov}</div>
            </div>
          </div>
        </Pop>
      );
      return (
        <Board tint="#fffbea">
          <div style={{ position: "absolute", left: 50, top: 50, display: "flex", flexDirection: "column", gap: 26 }}>
            <Row l="ENDOWMENT" c={C.grey} m="~₹20 L" cov="₹10 L" at={a} />
            <Row l="TERM + SIP" c={C.green} m="₹25–33 L" cov="₹1 CRORE" win at={w(3)} />
          </div>
          <Stamp at={w(4)} text="10x BIMA!" color={C.gold} dark rot={-6} size={84} style={{ left: 560, top: 470 }} />
          <Burst at={w(4)} x={760} y={520} color={C.gold} n={24} spread={380} />
        </Board>
      );
    }
    case 13:
      return (
        <Board tint="#fff4e6">
          <Center top={120}>
            <Pop at={a} from={0.3} damping={9}>
              <svg viewBox="0 0 60 60" width={190} height={190}><path d="M30 4 L57 54 L3 54 Z" fill={C.orange} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /><rect x={27} y={20} width={6} height={20} fill="#fff" /><circle cx={30} cy={46} r={3.5} fill="#fff" /></svg>
            </Pop>
            <Pop at={w(4)} from={0.4} style={{ marginTop: 20 }}><Big c={C.orange} size={120}>MARKET RISK!</Big></Pop>
          </Center>
        </Board>
      );
    case 14: {
      const d = interpolate(f, [w(2), w(8) + 10], [0, 1], { ...cl, easing: ease });
      const W = 820, H = 300;
      const line = (g: number, wob: number) => Array.from({ length: Math.floor(d * 40) + 1 }, (_, i) => i / 2).map((y, i) => `${i ? "L" : "M"}${(y / 20) * W} ${H - (((1 + g) ** y * (1 + wob * (Math.sin(y * 2.1) * 0.08 + Math.sin(y * 5.3) * 0.05)) - 1) / 9) * H}`).join(" ");
      return (
        <Board tint="#f3fff7">
          <Pop at={a} from={0.4} style={{ position: "absolute", left: 60, top: 40 }}><Chip color={C.ink} style={{ color: C.gold, fontSize: 40 }}>✓ HAAN, RISK HAI. PAR 20 SAAL MEIN...</Chip></Pop>
          <svg width={W} height={H} style={{ position: "absolute", left: 80, top: 190, overflow: "visible" }}>
            <line x1={0} x2={W} y1={H} y2={H} stroke={C.ink} strokeWidth={5} />
            <path d={line(0.065, 0)} fill="none" stroke={C.grey} strokeWidth={9} strokeLinecap="round" />
            <path d={line(0.115, 1)} fill="none" stroke={C.green} strokeWidth={12} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: 90, top: 520, display: "flex", gap: 16 }}><Chip color={C.green} style={{ fontSize: 30 }}>EQUITY</Chip><Chip color={C.grey} style={{ fontSize: 30 }}>FD</Chip></div>
          <Foot>Illustrative shape. Equity has often beaten FDs over long periods, but not always, and not every year.</Foot>
        </Board>
      );
    }
    case 15:
      return (
        <Board tint="#fff7e8">
          <Sparkles n={14} seed="c15" />
          <Pop at={a} from={0.4} style={{ position: "absolute", left: 90, top: 60, rotate: "-4deg" }}>
            <div style={{ width: 360, height: 460, background: "#fff", border: `6px solid ${C.ink}`, borderRadius: 18, boxShadow: `0 12px 0 ${C.ink}`, padding: 26, boxSizing: "border-box" }}>
              <div style={{ fontFamily: "Anton", fontSize: 50, color: C.green }}>TERM PLAN</div>
              <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 26, color: C.ink, marginBottom: 16 }}>APPLICATION FORM</div>
              {["Naam: Sharma Uncle", "Cover: ₹1 Crore", "Signature: ✍️"].map((x) => <div key={x} style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 26, color: C.ink, borderBottom: "3px dashed #0f1b3d44", padding: "14px 0" }}>{x}</div>)}
            </div>
          </Pop>
          <Stamp at={w(5)} text="UNCLE CONVINCED! 😄" color={C.green} rot={-8} size={64} style={{ left: 430, top: 300 }} />
        </Board>
      );
    default:
      return <SidCard a={a} />;
  }
};

const SidCard: React.FC<{ a: number }> = ({ a }) => {
  const f = useCurrentFrame();
  const sid = SP[SP.length - 1];
  const w = (k: number) => fr(WORDS[Math.min(sid.w1 - 1, sid.w0 + k)].s);
  const s = 0.36, cx = 830, cy = 430, r = 150;
  const rows: [number, string, string][] = [
    [w(10), "1  TERM PLAN", C.green],
    [w(12), "2  SIP", C.blue],
    [w(20), "⚠ PEHLE CALCULATION!", C.red],
  ];
  return (
    <Board tint="#fffbea">
      <Pop at={a} from={0.4} style={{ position: "absolute", left: 50, top: 40 }}>
        <Big c={C.blue} size={84}>INSURANCE <span style={{ color: C.red }}>≠</span></Big>
        <Big c={C.green} size={84}>INVESTMENT</Big>
      </Pop>
      <div style={{ position: "absolute", left: 50, top: 290, display: "flex", flexDirection: "column", gap: 16 }}>
        {rows.map(([at, txt, c]) => f >= at - 4 && (
          <Pop key={txt} at={at - 4} from={0.4}><Chip color={c} style={{ fontSize: 38 }}>{txt}</Chip></Pop>
        ))}
      </div>
      {f >= w(27) && <Stamp at={w(36)} text="UNCLE KO BHEJO 📤" color={C.orange} rot={-5} size={56} style={{ left: 60, top: 500 }} />}
      {/* Sid in a circle, lip-synced */}
      <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #fff, #bcd7ff)", border: `7px solid ${C.ink}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: r - 545 * s, top: r - 795 * s }}>
          <SidAvatar sync={LS} outfit="navy" bg="none" width={1080 * s} id="sidreel" />
        </div>
      </div>
      <div style={{ position: "absolute", left: cx - 70, top: cy + r - 10 }}><Chip color={C.green} style={{ fontSize: 26 }}>SID</Chip></div>
    </Board>
  );
};

const Cards: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const i = spanAt(t);
  return (
    <>
      {SP.map((sp, k) => {
        const from = k === 0 ? 0 : fr(sp.s - 0.08);
        const to = k + 1 < SP.length ? fr(SP[k + 1].s - 0.08) : TOTAL;
        if (Math.abs(k - i) > 1) return null;
        return (
          <Sequence key={k} from={0} durationInFrames={TOTAL} layout="none">
            {f >= from && f < to && (
              <div style={{ position: "absolute", inset: 0, opacity: interpolate(f, [from, from + 4], [k === 0 ? 1 : 0.4, 1], cl), translate: `0 ${interpolate(f, [from, from + 6], [k === 0 ? 0 : 30, 0], { ...cl, easing: ease })}px` }}>
                <Card idx={k} />
              </div>
            )}
          </Sequence>
        );
      })}
    </>
  );
};

/* ---------------- captions (speaker coloured) ---------------- */
const CHUNKS: { ws: Wd[]; spk: "U" | "R" | "S" }[] = (() => {
  const o: { ws: Wd[]; spk: "U" | "R" | "S" }[] = [];
  SP.forEach((sp) => {
    let cur: Wd[] = [];
    for (let k = sp.w0; k < sp.w1; k++) {
      const w = WORDS[k];
      cur.push(w);
      if (w.end || w.comma || cur.length >= 3) { o.push({ ws: cur, spk: sp.spk }); cur = []; }
    }
    if (cur.length) o.push({ ws: cur, spk: sp.spk });
  });
  return o;
})();
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    const lastE = c.ws[c.ws.length - 1].e + 0.35;
    return t >= c.ws[0].s - 0.05 && t < (next ? Math.min(next.ws[0].s - 0.05, lastE) : lastE + 0.4);
  });
  if (idx < 0) return null;
  const ch = CHUNKS[idx];
  const k = spring({ frame: f - (ch.ws[0].s - 0.05) * fps, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const col = COL[ch.spk];
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: 895, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, scale: 0.75 + 0.25 * k, opacity: Math.min(1, k * 2) }}>
      <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 26, color: "#fff", background: col, border: `4px solid ${C.ink}`, borderRadius: 12, padding: "4px 12px", letterSpacing: 2 }}>{NAME[ch.spk]}</div>
      {ch.ws.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        return (
          <span key={i} style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 54, padding: "2px 16px 6px", borderRadius: 16, whiteSpace: "nowrap", color: active ? "#fff" : C.ink, background: active ? col : "#ffffffee", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}`, scale: active ? 1.08 : 1, rotate: active ? "-2deg" : "0deg", display: "inline-block" }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------------- header (every frame) ---------------- */
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 210, background: "linear-gradient(180deg, #fff8ee 70%, #fff8ee00)" }} />
      <div style={{ position: "absolute", top: 60, left: 50, display: "flex", alignItems: "center", gap: 12, padding: "7px 22px 7px 7px", borderRadius: 999, background: "#fff", border: `4px solid ${C.ink}`, boxShadow: `0 6px 0 ${C.ink}` }}>
        <div style={{ width: 46, height: 46, borderRadius: 23, background: C.orange, border: `3px solid ${C.ink}`, color: "#fff", fontFamily: "Anton", fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center", rotate: `${Math.sin(f / 10) * 10}deg` }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 32, color: C.ink }}>@mintwithsid</div>
      </div>
      <div style={{ position: "absolute", top: 66, right: 50, padding: "10px 22px", borderRadius: 999, background: C.ink, fontFamily: "Inter", fontWeight: 900, fontSize: 28, color: C.gold, letterSpacing: 1 }}>LIC POLICY 🥊 TERM + SIP</div>
      <div style={{ position: "absolute", top: 150, left: 50, right: 50, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 20, color: "#0f1b3d77" }}>Educational illustration. Not investment or insurance advice.</div>
      <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${C.orange}, ${C.blue})` }} />
    </>
  );
};

/* ---------------- sound ---------------- */
type Cue = [number, string, number];
const CUES: Cue[] = [
  [0, "sip/braam", 0.45], [0, "sfx/pop", 0.4],
  ...SP.slice(1).map((sp): Cue => [sp.s - 0.1, "sfx/whoosh", 0.25]),
  [ws(0, 10), "sfx/cash", 0.4], [ws(1, 9), "sfx/impact", 0.5], [ws(2, 2), "sfx/stamp", 0.5], [ws(3, 2), "sfx/pop", 0.4],
  [ws(4, 11), "sfx/glitch", 0.35], [ws(5, 0), "sfx/pop", 0.35], [ws(6, 0), "sfx/glitch", 0.3], [ws(6, 3), "sip/heartbeat", 0.4],
  [ws(8, 4), "sip/shimmer", 0.45], [ws(8, 4), "sfx/impact", 0.4], [ws(9, 2), "sfx/pop", 0.4], [ws(10, 0), "sip/counter", 0.35],
  [ws(11, 2), "sfx/cash", 0.45], [ws(11, 5), "sfx/cash", 0.4], [ws(12, 4), "sfx/stamp", 0.5], [ws(12, 4), "sip/shimmer", 0.35],
  [ws(13, 0), "sfx/pop", 0.4], [ws(14, 2), "sip/riser", 0.3], [ws(15, 5), "sfx/stamp", 0.45], [ws(15, 5), "sfx/crowd", 0.25],
];

export const PolicyReel: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff8ee" }}>
    <Stage />
    <Cards />
    <Captions />
    <Hud />
    <Grain opacity={0.04} />
    <Audio src={staticFile("reelpolicy/voiceover.mp3")} />
    <Audio src={staticFile("policy/score.mp3")} volume={(f) => interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.06, 0.06, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(4)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v * 0.8} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const PolicyReelComposition = () => <Composition id="PolicyReel" component={PolicyReel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />;
