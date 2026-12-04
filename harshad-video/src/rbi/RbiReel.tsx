/* 9:16 reel: RBI policy 4 Dec 2026, what it means for your household. */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import words from "./captions.json";
import { Backdrop, Burst, Camera, cl, ease, Enter, FPS, Glass, Grain, Kinetic, LightLeak, Odometer, P, Pill, SceneStart, Tr, TR_FRAMES, useAt, useSpring, Vignette } from "../sip/fx";

type W = { w: string; s: number; e: number; end: boolean; comma: boolean };
const WORDS = words as W[];
const LAST = WORDS[WORDS.length - 1].e;
const END = LAST + 1.4;
const TOTAL = Math.round(END * FPS);
const fr = (s: number) => Math.round(s * FPS);
/** start time of the n-th occurrence of a caption token */
const at = (text: string, nth = 1) => {
  let c = 0;
  for (const w of WORDS) if (w.w === text && ++c === nth) return w.s;
  throw new Error(`word ${text} #${nth} not found`);
};

/* ---------- captions (centre-lower, pill highlight) ---------- */
const CHUNKS: W[][] = (() => {
  const out: W[][] = [];
  let cur: W[] = [];
  for (const w of WORDS) {
    cur.push(w);
    if (w.end || w.comma || cur.length >= 3) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length) out.push(cur);
  return out;
})();
const HL = (w: string) => (/₹|%|\d/.test(w) ? P.gold : /EMI|mehng|badh|paar/i.test(w) ? P.red : /FD|Achhi|prepay|lock/i.test(w) ? P.green : P.rahul);
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const idx = CHUNKS.findIndex((c, i) => {
    const next = CHUNKS[i + 1];
    return t >= c[0].s - 0.05 && t < (next ? next[0].s - 0.05 : c[c.length - 1].e + 1.0);
  });
  if (idx < 0) return null;
  const chunk = CHUNKS[idx];
  const sf = (chunk[0].s - 0.05) * fps;
  const k = interpolate(f, [sf, sf + 5], [0, 1], { ...cl, easing: ease });
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1300, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "8px 12px", scale: 0.85 + 0.15 * k, opacity: k }}>
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        const col = HL(w.w);
        return (
          <span key={i} style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 76, padding: "2px 20px 8px", borderRadius: 20, color: active ? P.ink : P.white, background: active ? col : "transparent", boxShadow: active ? `0 0 34px ${col}99` : "none", textShadow: active ? "none" : "0 4px 18px #000, 0 0 6px #000", WebkitTextStroke: active ? "0" : "3px rgba(0,0,0,0.65)", scale: active ? 1.08 : 1, rotate: active ? "-2deg" : "0deg", display: "inline-block" }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- helpers ---------- */
const Appear: React.FC<{ t: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; dx?: number; sc?: number }> = ({ t, children, style, dy = 80, dx = 0, sc = 0.85 }) => {
  const a = useAt();
  const s = useSpring(a(t));
  return (
    <div style={{ position: "absolute", opacity: Math.min(1, s * 1.5), translate: `${(1 - s) * dx}px ${(1 - s) * dy}px`, scale: sc + (1 - sc) * s, filter: `blur(${(1 - Math.min(1, s)) * 8}px)`, ...style }}>{children}</div>
  );
};
const Col: React.FC<{ top: number; children: React.ReactNode; gap?: number }> = ({ top, children, gap = 0 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", flexDirection: "column", alignItems: "center", gap }}>{children}</div>
);
const Lbl: React.FC<{ children: React.ReactNode; c?: string; s?: number }> = ({ children, c = P.soft, s = 34 }) => (
  <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: s, letterSpacing: 4, color: c, textTransform: "uppercase" }}>{children}</div>
);
const useRamp = (a: number, b: number, from = 0, to = 1) => {
  const A = useAt();
  const f = useCurrentFrame();
  return interpolate(f, [A(a), A(b)], [from, to], { ...cl, easing: ease });
};
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 1180, textAlign: "center", fontFamily: "Inter", fontWeight: 600, fontSize: 24, color: "#ffffff88" }}>{children}</div>
);

/* ---------- shots ---------- */
const T = {
  hook: 0,
  rbi: at("RBI"),
  why: at("Wajah"),
  you: at("Ab"),
  good: at("Achhi"),
  todo: at("To", 1),
  cta: at("Follow"),
};

const R1: React.FC = () => {
  const a = useAt();
  const f = useCurrentFrame();
  const siren = 0.5 + 0.5 * Math.sin(f / 3);
  const emi = useRamp(0.6, 1.8, 41822, 43391);
  return (
    <AbsoluteFill>
      <Backdrop mood="crash" seed={31} />
      <AbsoluteFill style={{ background: `radial-gradient(60% 40% at 50% 0%, rgba(255,40,70,${0.35 * siren}), transparent 70%)` }} />
      <Camera push={0.08} shake={[a(0.15)]}>
        <Col top={250}>
          <Pill color={P.red} style={{ fontSize: 40, padding: "10px 30px", opacity: siren * 0.5 + 0.5 }}>● BREAKING · RBI</Pill>
        </Col>
        <Col top={380}>
          <Kinetic text="EMI" size={330} font="Anton" delay={0} from="scale" color={P.white} glow={P.red} />
          <Kinetic text="BADHEGI!" size={190} font="Anton" delay={5} color={P.red} glow={P.red} stagger={1.2} />
        </Col>
        <Appear t={0.5} style={{ left: 140, top: 990 }}>
          <Glass style={{ width: 800, padding: "26px 36px", display: "flex", alignItems: "center", gap: 24 }} tint="255,51,85">
            <div style={{ width: 80, height: 80, borderRadius: 20, background: P.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 54, color: "#fff" }}>₹</div>
            <div style={{ fontFamily: "Inter" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#ffb3bf", letterSpacing: 2 }}>HOME LOAN EMI</div>
              <Odometer value={Math.round(emi)} prefix="₹" suffix="/mo" size={70} color={P.white} />
            </div>
            <div style={{ marginLeft: "auto", fontFamily: "Anton", fontSize: 80, color: P.red }}>▲</div>
          </Glass>
        </Appear>
      </Camera>
    </AbsoluteFill>
  );
};

const STEPS: [string, number][] = [
  ["Pehle", 5.25],
  ["Oct '26", 5.5],
  ["Dec '26", 6.0],
];
const R2: React.FC = () => {
  const a = useAt();
  const f = useCurrentFrame();
  const r = useRamp(at("5.5%") - 0.1, at("6%") + 0.3, 5.5, 6.0);
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={32} />
      <Camera push={0.06} punch={[a(at("6%"))]}>
        <Col top={230}>
          <Lbl s={40}>RBI · Repo Rate</Lbl>
          <Odometer value={Number(r.toFixed(2))} decimals={2} suffix="%" size={250} glow={P.red} />
        </Col>
        <Appear t={at("0.5%")} sc={2} style={{ left: 0, right: 0, top: 560, textAlign: "center" }}>
          <Pill color={P.red} style={{ fontSize: 60, padding: "12px 40px" }}>+0.50% HIKE</Pill>
        </Appear>
        <Appear t={at("Lagataar")} style={{ left: 140, top: 720 }}>
          <Glass style={{ width: 800, padding: "30px 40px" }}>
            <Lbl s={28}>Lagataar doosri baar</Lbl>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 40, height: 300, marginTop: 20 }}>
              {STEPS.map(([m, v], i) => {
                const k = interpolate(f, [a(at("Lagataar")) + i * 5, a(at("Lagataar")) + i * 5 + 12], [0, 1], { ...cl, easing: ease });
                const h = ((v - 4.8) / 1.3) * 260 * k;
                const c = i === 2 ? P.red : i === 1 ? P.aman : "#5b6585";
                return (
                  <div key={m} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                    <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 40, color: P.white, opacity: k }}>{v.toFixed(2)}%</div>
                    <div style={{ width: "100%", height: h, borderRadius: 16, background: `linear-gradient(180deg, ${c}, ${c}55)`, boxShadow: i === 2 ? `0 0 30px ${P.red}` : "none" }} />
                    <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "#ffffffaa" }}>{m}</div>
                  </div>
                );
              })}
            </div>
          </Glass>
        </Appear>
      </Camera>
      <Note>Source: RBI MPC policy, 4 Dec 2026 · 6–0 vote</Note>
    </AbsoluteFill>
  );
};

const R3: React.FC = () => {
  const a = useAt();
  const fill = useRamp(at("Mehngai") - 0.1, at("6%", 2) + 0.4, 0, 6.09);
  const lim = 6;
  const H = 640;
  return (
    <AbsoluteFill>
      <Backdrop mood="crash" seed={33} />
      <Camera push={0.06} shake={[a(at("paar"))]}>
        <Col top={220}>
          <Kinetic text="MEHNGAI" size={150} font="Anton" delay={a(at("Mehngai"))} color={P.white} glow={P.red} />
        </Col>
        {/* thermometer */}
        <div style={{ position: "absolute", left: 200, top: 420, width: 130, height: H, borderRadius: 70, background: "#1a1d2c", border: "6px solid #ffffff30", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${(fill / 8) * 100}%`, background: `linear-gradient(0deg, ${P.red}, #ff8a8a)`, boxShadow: `0 0 40px ${P.red}` }} />
        </div>
        <div style={{ position: "absolute", left: 160, top: 420 + H * (1 - lim / 8), width: 300, borderTop: "6px dashed #fff" }} />
        <div style={{ position: "absolute", left: 470, top: 420 + H * (1 - lim / 8) - 18, fontFamily: "Inter", fontWeight: 900, fontSize: 30, color: "#fff" }}>RBI LIMIT 6%</div>
        <div style={{ position: "absolute", left: 420, top: 660 }}>
          <Lbl s={30}>CPI · October 2026</Lbl>
          <Odometer value={Number(fill.toFixed(2))} decimals={2} suffix="%" size={170} color={P.red} glow={P.red} />
        </div>
        <Appear t={at("Khana")} dx={200} dy={0} style={{ left: 420, top: 900 }}>
          <Pill color={P.gold} dark style={{ fontSize: 44, padding: "12px 30px" }}>FOOD 8.94%</Pill>
        </Appear>
        <Appear t={at("petrol")} dx={200} dy={0} style={{ left: 420, top: 1010 }}>
          <Pill color="#ffffff" dark style={{ fontSize: 44, padding: "12px 30px" }}>FUEL ▲</Pill>
        </Appear>
      </Camera>
      <Note>Source: MoSPI CPI, Oct 2026 (provisional)</Note>
    </AbsoluteFill>
  );
};

const R4: React.FC = () => {
  const a = useAt();
  const emi = useRamp(at("EMI", 2), at("EMI", 2) + 1.2, 41822, 43391);
  const yr = useRamp(at("₹19,000") - 0.3, at("₹19,000") + 0.6, 0, 18828);
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={34} />
      <Camera push={0.05} punch={[a(at("₹1,600"))]}>
        <Col top={220}>
          <Kinetic text="AAP PAR ASAR" size={120} font="Anton" delay={a(at("Ab"))} color={P.white} glow={P.gold} />
        </Col>
        <Appear t={at("₹50 lakh")} style={{ left: 90, top: 400 }}>
          <Glass style={{ width: 900, padding: "34px 44px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#ffffffbb" }}>
              <span>Home loan ₹50L</span>
              <span>20 saal</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 26 }}>
              <div>
                <Lbl s={24}>Pehle · 8.0%</Lbl>
                <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 62, color: "#ffffffaa", textDecoration: "line-through" }}>₹41,822</div>
              </div>
              <div style={{ fontFamily: "Anton", fontSize: 70, color: P.red }}>→</div>
              <div style={{ textAlign: "right" }}>
                <Lbl s={24} c={P.red}>Ab · 8.5%</Lbl>
                <Odometer value={Math.round(emi)} prefix="₹" size={62} color={P.white} />
              </div>
            </div>
            <div style={{ marginTop: 30, display: "flex", gap: 20 }}>
              <Appear t={at("₹1,600")} sc={2} style={{ position: "relative" }}>
                <Pill color={P.red} style={{ fontSize: 44, padding: "12px 28px" }}>+₹1,569 / mahina</Pill>
              </Appear>
            </div>
          </Glass>
        </Appear>
        <Appear t={at("₹19,000") - 0.3} style={{ left: 90, top: 860 }}>
          <Glass style={{ width: 900, padding: "26px 44px", display: "flex", justifyContent: "space-between", alignItems: "center" }} tint="255,210,74">
            <Lbl s={30} c={P.gold}>Saal ka extra</Lbl>
            <Odometer value={Math.round(yr)} prefix="₹" size={80} color={P.gold} glow={P.gold} />
          </Glass>
        </Appear>
        <Appear t={at("Car")} dx={-200} dy={0} style={{ left: 90, top: 1050 }}>
          <Pill color="#2a3050" style={{ fontSize: 36, border: `2px solid ${P.red}` }}>CAR LOAN ▲</Pill>
        </Appear>
        <Appear t={at("personal")} dx={200} dy={0} style={{ right: 90, top: 1050 }}>
          <Pill color="#2a3050" style={{ fontSize: 36, border: `2px solid ${P.red}` }}>PERSONAL LOAN ▲</Pill>
        </Appear>
      </Camera>
      <Note>Floating-rate loan, assuming banks pass on the full 0.5%</Note>
    </AbsoluteFill>
  );
};

const R5: React.FC = () => {
  const a = useAt();
  const f = useCurrentFrame();
  const coinY = (i: number) => interpolate(f, [a(T.good) + i * 3, a(T.good) + i * 3 + 14], [-300, 0], { ...cl, easing: ease });
  return (
    <AbsoluteFill>
      <Backdrop mood="recover" seed={35} />
      <Camera push={0.07}>
        <Col top={240}>
          <Kinetic text="ACHHI KHABAR" size={130} font="Anton" delay={0} color={P.green} glow={P.green} />
        </Col>
        <div style={{ position: "absolute", left: 340, top: 520, width: 400, height: 420 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ position: "absolute", left: 60 + (i % 2) * 40, bottom: i * 52, width: 240, height: 60, borderRadius: "50%", background: `radial-gradient(circle at 40% 35%, #fff6c4, ${P.gold} 55%, #a26d00)`, border: "4px solid #7a5200", translate: `0 ${coinY(i)}px` }} />
          ))}
        </div>
        <Appear t={at("FD")} sc={2} style={{ left: 0, right: 0, top: 980, textAlign: "center" }}>
          <Pill color={P.green} dark style={{ fontSize: 64, padding: "14px 40px" }}>FD RATES ▲</Pill>
        </Appear>
        <Burst at={a(at("FD"))} x={540} y={1030} color={P.green} n={30} spread={500} />
      </Camera>
      <LightLeak color={P.green} strength={0.3} />
    </AbsoluteFill>
  );
};

const R6: React.FC = () => {
  const a = useAt();
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={36} />
      <Camera push={0.05}>
        <Col top={220}>
          <Kinetic text="AB KYA KAREIN?" size={120} font="Anton" delay={a(T.todo)} color={P.white} glow={P.purple} />
        </Col>
        {[
          ["1", "Floating loan?", "Thoda PREPAY karo", P.red, at("Floating")],
          ["2", "FD karni hai?", "High rate pe LOCK karo", P.green, at("FD", 2)],
        ].map(([n, q, aTxt, c, t], i) => (
          <Appear key={n as string} t={t as number} dx={-300} dy={0} style={{ left: 90, top: 440 + i * 330 }}>
            <Glass style={{ width: 900, padding: "34px 40px", display: "flex", alignItems: "center", gap: 34 }}>
              <div style={{ width: 120, height: 120, borderRadius: 34, background: c as string, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 84, color: P.ink, boxShadow: `0 0 40px ${c}88`, flexShrink: 0 }}>{n}</div>
              <div style={{ fontFamily: "Inter" }}>
                <div style={{ fontWeight: 800, fontSize: 38, color: "#ffffffaa" }}>{q}</div>
                <div style={{ fontWeight: 900, fontSize: 54, color: P.white, lineHeight: 1.1 }}>{aTxt}</div>
              </div>
            </Glass>
          </Appear>
        ))}
      </Camera>
      <Note>General information, not investment advice</Note>
    </AbsoluteFill>
  );
};

const R7: React.FC = () => {
  const a = useAt();
  const f = useCurrentFrame();
  const click = a(at("updates")) ;
  const fol = f >= click;
  return (
    <AbsoluteFill>
      <Backdrop mood="night" seed={37} />
      <Camera push={0.04}>
        <Col top={330} gap={30}>
          <div style={{ width: 260, height: 260, borderRadius: "50%", padding: 10, background: `conic-gradient(from ${f * 4}deg, ${P.green}, ${P.rahul}, ${P.gold}, ${P.green})` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#0b1622", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Anton", fontSize: 150, color: P.green }}>₹</div>
          </div>
          <div style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 96, color: P.white }}>
            <span style={{ color: P.green }}>@</span>mintwithsid
          </div>
          <Lbl s={34}>Simple money updates</Lbl>
          <div style={{ marginTop: 30, padding: "26px 90px", borderRadius: 999, background: fol ? "#2c2f3a" : "linear-gradient(180deg,#ff2a6a,#d8004c)", fontFamily: "Inter", fontWeight: 900, fontSize: 60, color: "#fff", boxShadow: fol ? "none" : `0 0 ${36 + Math.sin(f / 4) * 14}px #ff2a6a`, scale: f >= click && f < click + 5 ? 0.9 : 1 }}>
            {fol ? "FOLLOWING ✓" : "FOLLOW"}
          </div>
        </Col>
        <Burst at={click} x={540} y={1010} color={P.gold} n={30} spread={380} />
      </Camera>
    </AbsoluteFill>
  );
};

const SHOTS: { t: number; C: React.FC; tr: Tr }[] = [
  { t: T.hook, C: R1, tr: "none" },
  { t: T.rbi - 0.05, C: R2, tr: "glitch" },
  { t: T.why - 0.05, C: R3, tr: "slice" },
  { t: T.you - 0.05, C: R4, tr: "push" },
  { t: T.good - 0.05, C: R5, tr: "flash" },
  { t: T.todo - 0.05, C: R6, tr: "blinds" },
  { t: T.cta - 0.05, C: R7, tr: "iris" },
];

const CUES: [number, string, number][] = [
  [0, "sip/braam", 0.5], [0.05, "sfx/impact", 0.5], [0.6, "sip/counter", 0.35],
  ...SHOTS.slice(1).map((s): [number, string, number] => [s.t - 0.1, s.tr === "glitch" ? "sfx/glitch" : s.tr === "flash" ? "sip/shimmer" : "sfx/whoosh", 0.4]),
  [at("0.5%"), "sfx/stamp", 0.55], [at("6%"), "sfx/impact", 0.45], [at("Lagataar"), "sfx/pop", 0.35],
  [at("Mehngai"), "sip/riser", 0.35], [at("paar"), "sfx/impact", 0.45], [at("Khana"), "sfx/pop", 0.35], [at("petrol"), "sfx/pop", 0.35],
  [at("EMI", 2), "sip/counter", 0.4], [at("₹1,600"), "sfx/stamp", 0.5], [at("₹19,000") - 0.3, "sfx/cash", 0.4], [at("Car"), "sfx/pop", 0.35], [at("personal"), "sfx/pop", 0.35],
  [at("FD"), "sfx/cash", 0.5], [at("Floating"), "sfx/pop", 0.4], [at("FD", 2), "sfx/pop", 0.4], [at("updates"), "sfx/pop", 0.6],
];

export const RbiReel: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((s, i) => {
      const next = SHOTS[i + 1]?.t ?? END;
      return (
        <Sequence key={i} from={fr(s.t)} durationInFrames={fr(next) - fr(s.t) + (SHOTS[i + 1] ? TR_FRAMES : 0)}>
          <SceneStart value={s.t}>
            <Enter tr={s.tr}>
              <s.C />
            </Enter>
          </SceneStart>
        </Sequence>
      );
    })}
    <Vignette strength={0.5} />
    <Grain opacity={0.07} />
    <div style={{ position: "absolute", top: 110, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, fontFamily: "Inter", fontWeight: 900 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 24px 8px 10px", borderRadius: 999, background: "rgba(8,12,26,0.65)", border: `2px solid ${P.green}88`, fontSize: 36, color: P.white, boxShadow: `0 0 20px ${P.green}33` }}>
        <span style={{ width: 40, height: 40, borderRadius: 20, background: P.green, color: P.ink, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>₹</span>
        <span><span style={{ color: P.green }}>@</span>mintwithsid</span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 3, color: "#ffffffcc" }}>
        <span style={{ color: P.red }}>●</span> RBI · 4 DEC 2026
      </div>
    </div>
    <Captions />
    <Audio src={staticFile("rbi/voiceover.mp3")} />
    <Audio src={staticFile("sip/score.mp3")} trimBefore={fr(60)} volume={(f) => interpolate(f, [0, 10, TOTAL - 30, TOTAL], [0, 0.13, 0.13, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={i} from={Math.max(0, fr(t))} durationInFrames={fr(5)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const RbiComposition = () => <Composition id="RbiReel" component={RbiReel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />;
