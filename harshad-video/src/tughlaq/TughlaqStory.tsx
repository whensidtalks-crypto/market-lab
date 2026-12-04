/* "Jab India mein ghar-ghar sikke chhapne lage": Tughlaq token-currency story (long, Gemini voice), 1920x1080. */
import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { cl, ease, Enter, FPS, Grain, P, SceneStart, TR_FRAMES, Vignette } from "../sip/fx";
import words from "./captions.json";
import { SHOTS } from "./shots";
const K = { want: "#ff4f7b", save: "#22e07a" };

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
  /₹|%|\d|÷/.test(w) ? P.gold : /nakli|mitti|mehngai|galta|khatam|dikkat|paagal|bura/i.test(w) ? P.red : /Sultan|Tughlaq|Delhi|Daulatabad|China|taksaal|chaandi|sona|sone|Barani/i.test(w) ? P.aman : /Emergency|fund|bachein|tez|asli|return|genius/i.test(w) ? P.green : P.rahul;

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
  [14.19, "1329 · DELHI", P.aman],
  [24.11, "PLAN", P.gold],
  [42.19, "DIKKAT", P.red],
  [60.09, "ECONOMICS", P.purple],
  [79.83, "ANJAAM", P.gold],
  [92.61, "TWIST: AAJ", P.red],
  [118.23, "72 KA RULE", P.gold],
  [143.8, "BACHAV", P.green],
  [162.9, "", P.white],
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
  [0.6, "sfx/pop", 0.35], [0.9, "sfx/pop", 0.35], [1.2, "sfx/pop", 0.35], [1.5, "sfx/pop", 0.35], [1.8, "sfx/pop", 0.35],
  [2.2, "sfx/cash", 0.5], [2.6, "sfx/impact", 0.5], [2.6, "sip/braam", 0.45],
  [4.3, "sfx/stamp", 0.6], [7.3, "sfx/stamp", 0.55], [10.0, "sfx/pop", 0.45], [12.6, "sfx/glitch", 0.3],
  [14.2, "sip/riser", 0.35], [15.2, "sfx/impact", 0.35], [16.8, "sip/shimmer", 0.35],
  [20.5, "sfx/whoosh", 0.3], [23.2, "sfx/pop", 0.4],
  [24.3, "sfx/paper", 0.45], [28.3, "sip/shimmer", 0.5],
  [30.2, "sip/shimmer", 0.35], [31.0, "sfx/whoosh", 0.4], [31.7, "sfx/cash", 0.5],
  [33.8, "sfx/paper", 0.55], [39.0, "sip/counter", 0.3], [41.2, "sfx/pop", 0.4],
  [42.2, "sip/heartbeat", 0.45], [44.2, "sfx/pop", 0.4], [46.8, "sfx/glitch", 0.3],
  [49.6, "sfx/stamp", 0.2], [50.2, "sfx/stamp", 0.2], [50.8, "sfx/stamp", 0.2], [51.6, "sfx/pop", 0.45], [53.0, "sfx/pop", 0.35],
  [54.5, "sfx/pop", 0.3], [55.2, "sfx/pop", 0.3], [55.9, "sfx/pop", 0.3], [56.6, "sfx/pop", 0.3], [58.3, "sfx/stamp", 0.65], [58.3, "sfx/crowd", 0.3],
  [63.2, "sfx/cash", 0.35], [64.8, "sfx/cash", 0.4], [67.0, "sfx/impact", 0.4],
  [72.0, "sfx/glitch", 0.35],
  [73.5, "sfx/cash", 0.55], [74.6, "sfx/cash", 0.4], [77.6, "sfx/impact", 0.5],
  [79.9, "sip/heartbeat", 0.35], [82.2, "sip/counter", 0.35], [84.3, "sfx/cash", 0.45],
  [86.4, "sfx/cash", 0.45], [87.8, "sfx/pop", 0.35],
  [89.8, "sip/riser", 0.3], [91.2, "sfx/stamp", 0.65], [91.2, "sip/braam", 0.4],
  [92.7, "sip/braam", 0.5], [93.8, "sip/counter", 0.35], [97.4, "sip/heartbeat", 0.4], [99.0, "sfx/pop", 0.4],
  [103.4, "sip/counter", 0.3], [105.4, "sfx/pop", 0.35],
  [108.3, "sfx/pop", 0.4], [109.8, "sip/counter", 0.35], [112.8, "sfx/glitch", 0.3],
  [115.6, "sip/counter", 0.35], [117.2, "sfx/impact", 0.45],
  [118.3, "sip/shimmer", 0.4], [121.6, "sfx/pop", 0.5], [124.3, "sip/counter", 0.35], [126.2, "sfx/impact", 0.4],
  [129.2, "sip/counter", 0.35], [133.2, "sfx/glitch", 0.3], [136.0, "sfx/impact", 0.5],
  [139.4, "sfx/pop", 0.4], [141.9, "sfx/stamp", 0.65],
  [146.6, "sfx/pop", 0.45], [152.4, "sfx/pop", 0.45], [157.5, "sfx/pop", 0.45],
  [163.5, "sfx/pop", 0.45], [164.9, "sfx/pop", 0.45], [166.6, "sip/notif", 0.4],
  [170.2, "sfx/pop", 0.6], [170.3, "sfx/cash", 0.4],
];

export const TughlaqStory: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((s, i) => {
      const next = SHOTS[i + 1]?.t ?? END;
      return (
        <Sequence key={i} from={fr(s.t)} durationInFrames={fr(next) - fr(s.t) + (SHOTS[i + 1] ? TR_FRAMES : 0)} name={`S${i + 1}`}>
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
    <Audio src={staticFile("tughlaq/voiceover.mp3")} />
    <Sequence durationInFrames={fr(120)} layout="none">
      <Audio src={staticFile("sip/score.mp3")} volume={(f) => interpolate(f, [0, 15, fr(118), fr(120)], [0, 0.13, 0.13, 0], cl)} />
    </Sequence>
    <Sequence from={fr(118)} layout="none">
      <Audio src={staticFile("sip/score.mp3")} volume={(f) => interpolate(f + fr(118), [fr(118), fr(120), fr(167.4), fr(167.8), TOTAL - 12, TOTAL], [0, 0.13, 0.13, 0.3, 0.3, 0], cl)} />
    </Sequence>
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(5)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const TughlaqComposition = () => <Composition id="TughlaqStory" component={TughlaqStory} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />;
