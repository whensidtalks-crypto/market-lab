/* "Japan ka ₹12,000 secret": Kakeibo story, 1920x1080. */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { cl, ease, Enter, FPS, Grain, P, SceneStart, TR_FRAMES, Vignette } from "../sip/fx";
import words from "./captions.json";
import { K, SHOTS } from "./shots";

type W = { w: string; s: number; e: number; end: boolean; comma: boolean };
const WORDS = words as W[];
const END = WORDS[WORDS.length - 1].e + 1.6;
const fr = (s: number) => Math.round(s * FPS);
const TOTAL = fr(END);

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
const HL = (w: string) =>
  /₹|%|\d/.test(w) ? P.gold : /Shauk|Swiggy|shopping|sale|party|tap|khaali|dard|faltu/i.test(w) ? K.want : /Kakeibo|Tanaka|Japan|notebook|Hani|Motoko/i.test(w) ? P.red : /bachat|saving|SIP|bacha/i.test(w) ? P.green : P.rahul;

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
  const k = interpolate(f, [sf, sf + 6], [0, 1], { ...cl, easing: ease });
  return (
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 54, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 10px", translate: `0 ${(1 - k) * 30}px`, opacity: k }}>
      {chunk.map((w, i) => {
        const active = t >= w.s - 0.03 && t <= w.e + 0.06;
        const col = HL(w.w);
        return (
          <span
            key={i}
            style={{
              fontFamily: "Inter",
              fontWeight: 900,
              fontSize: 60,
              padding: "2px 18px 6px",
              borderRadius: 18,
              color: active ? P.ink : P.white,
              background: active ? col : "transparent",
              boxShadow: active ? `0 0 30px ${col}88` : "none",
              textShadow: active ? "none" : "0 4px 18px rgba(0,0,0,0.95), 0 0 6px #000",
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

const CHAPTERS: [number, string, string][] = [
  [0, "", P.white],
  [12.3, "ROHAN KI KAHANI", P.aman],
  [25.5, "TANAKA-SAN", P.red],
  [31.7, "1904 · JAPAN", P.gold],
  [36.6, "RULE 1", P.green],
  [41.6, "RULE 2", P.gold],
  [53.6, "RULE 3", P.rahul],
  [60.0, "4 SAWAAL", P.purple],
  [68.0, "RESULT", P.green],
  [80.9, "BONUS: SIP", P.gold],
  [90.6, "", P.white],
];
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = f / fps;
  const i = CHAPTERS.findIndex((c, k) => t >= c[0] && t < (CHAPTERS[k + 1]?.[0] ?? 999));
  const [s, label, col] = CHAPTERS[i];
  const k = interpolate(t, [s, s + 0.35], [0, 1], { ...cl, easing: ease });
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 6, background: "#ffffff12" }}>
        <div style={{ height: "100%", width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${K.want}, ${P.gold}, ${K.save})`, boxShadow: `0 0 14px ${P.gold}` }} />
      </div>
      <div style={{ position: "absolute", top: 36, left: 44, display: "flex", alignItems: "center", gap: 12, padding: "8px 20px 8px 8px", borderRadius: 999, background: "rgba(10,14,30,0.6)", border: "2px solid #ffffff22", backdropFilter: "blur(10px)" }}>
        <div style={{ width: 40, height: 40, borderRadius: 20, background: P.gold, color: P.ink, fontFamily: "Anton", fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>₹</div>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 26, color: "#fff" }}>@mintwithsid</div>
      </div>
      {label && (
        <div style={{ position: "absolute", top: 36, right: 44, padding: "10px 24px", borderRadius: 999, fontFamily: "Inter", fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#fff", background: "rgba(10,14,30,0.6)", border: `2px solid ${col}99`, backdropFilter: "blur(10px)", opacity: k, translate: `${(1 - k) * 40}px 0` }}>
          <span style={{ display: "inline-block", width: 12, height: 12, borderRadius: 6, background: col, marginRight: 12, boxShadow: `0 0 10px ${col}` }} />
          {label}
        </div>
      )}
    </>
  );
};

type Cue = [number, string, number];
const TRS: Record<string, [string, number]> = { glitch: ["sfx/glitch", 0.4], flash: ["sfx/impact", 0.35], none: ["", 0] };
const CUES: Cue[] = [
  ...SHOTS.slice(1).map((s): Cue => {
    const [file, v] = TRS[s.tr] ?? ["sfx/whoosh", 0.35];
    return [s.t - 0.12, file, v];
  }),
  [0.3, "sip/counter", 0.35], [2.1, "sfx/pop", 0.4], [3.0, "sfx/impact", 0.55], [3.0, "sip/braam", 0.45],
  [6.3, "sfx/pop", 0.35], [8.1, "sfx/cash", 0.5], [10.5, "sip/riser", 0.4], [11.2, "sip/shimmer", 0.55],
  [15.0, "sfx/cash", 0.5], [15.9, "sip/notif", 0.45], [17.0, "sip/notif", 0.45], [17.6, "sip/notif", 0.45], [18.5, "sip/notif", 0.45],
  [19.36, "sfx/pop", 0.5], [19.8, "sfx/pop", 0.5], [20.12, "sfx/pop", 0.5],
  [22.3, "sfx/pop", 0.4], [23.6, "sip/heartbeat", 0.4], [27.04, "sip/shimmer", 0.4], [29.15, "sfx/impact", 0.35], [31.1, "sfx/pop", 0.3],
  [32.0, "sip/counter", 0.35], [33.4, "sfx/paper", 0.45], [37.8, "sfx/paper", 0.4], [39.4, "sfx/pop", 0.35], [40.5, "sfx/cash", 0.45],
  [44.56, "sfx/pop", 0.45], [46.64, "sfx/pop", 0.45], [48.84, "sfx/pop", 0.45], [51.04, "sfx/pop", 0.45],
  [55.4, "sfx/paper", 0.4], [56.88, "sfx/stamp", 0.6], [58.56, "sfx/stamp", 0.5],
  [61.6, "sfx/impact", 0.35], [62.76, "sfx/pop", 0.4], [63.64, "sfx/pop", 0.4], [64.76, "sfx/pop", 0.4], [65.96, "sfx/pop", 0.4],
  [70.64, "sip/braam", 0.4], [72.72, "sfx/glitch", 0.25], [73.5, "sip/riser", 0.45], [75.2, "sip/counter", 0.4], [77.12, "sfx/cash", 0.5], [77.12, "sfx/crowd", 0.35],
  [79.8, "sip/shimmer", 0.45], [82.56, "sfx/pop", 0.4], [84.4, "sip/counter", 0.45], [87.2, "sfx/cash", 0.5], [87.2, "sip/shimmer", 0.5],
  [89.28, "sfx/impact", 0.5], [89.28, "sip/braam", 0.45], [92.4, "sfx/pop", 0.3], [92.7, "sfx/pop", 0.3], [93.0, "sfx/pop", 0.3], [93.3, "sfx/pop", 0.3],
  [96.16, "sfx/pop", 0.6],
];

export const KakeiboStory: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((s, i) => {
      const next = SHOTS[i + 1]?.t ?? END;
      return (
        <Sequence key={i} from={fr(s.t)} durationInFrames={fr(next) - fr(s.t) + (SHOTS[i + 1] ? TR_FRAMES : 0)} name={`K${i + 1}`}>
          <SceneStart value={s.t}>
            <Enter tr={s.tr}>
              <s.C />
            </Enter>
          </SceneStart>
        </Sequence>
      );
    })}
    <Vignette strength={0.45} />
    <Grain opacity={0.06} />
    <Hud />
    <Captions />
    <Audio src={staticFile("kakeibo/voiceover.mp3")} />
    <Audio src={staticFile("sip/score.mp3")} volume={(f) => interpolate(f, [0, 15, fr(94), fr(94.4), TOTAL - 12, TOTAL], [0, 0.15, 0.15, 0.32, 0.32, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(5)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const KakeiboComposition = () => <Composition id="KakeiboStory" component={KakeiboStory} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />;
