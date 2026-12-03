import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Composition, interpolate, Sequence, staticFile } from "remotion";
import { cl, FPS, Grain, SceneStart, Enter, TR_FRAMES, Vignette } from "./fx";
import { Hud, SipCaptions } from "./parts";
import { SHOTS } from "./scenes";

const END = 122.6;
const fr = (s: number) => Math.round(s * FPS);
const TOTAL = fr(END);

type Cue = [number, string, number];
const TRS: Record<string, [string, number]> = {
  glitch: ["sfx/glitch", 0.45],
  flash: ["sfx/impact", 0.4],
  none: ["", 0],
};
const CUES: Cue[] = [
  ...SHOTS.slice(1).map((s): Cue => {
    const [file, v] = TRS[s.tr] ?? ["sfx/whoosh", 0.38];
    return [s.t - 0.12, file, v];
  }),
  [0.2, "sfx/pop", 0.4], [2.72, "sfx/cash", 0.5], [2.72, "sip/shimmer", 0.4],
  [5.6, "sip/counter", 0.35], [8.0, "sip/counter", 0.35], [9.84, "sfx/impact", 0.55], [11.5, "sip/braam", 0.45],
  [14.16, "sfx/pop", 0.4], [14.8, "sfx/pop", 0.4], [15.5, "sfx/paper", 0.4], [16.96, "sfx/pop", 0.35], [17.88, "sfx/pop", 0.35], [18.96, "sfx/cash", 0.45],
  [21.72, "sfx/impact", 0.35], [23.36, "sfx/pop", 0.4], [24.24, "sfx/pop", 0.4], [26.76, "sfx/pop", 0.35], [28.28, "sfx/cash", 0.45],
  [28.9, "sip/riser", 0.5], [32.52, "sfx/stamp", 0.6], [33.16, "sfx/stamp", 0.6], [34.72, "sip/braam", 0.7], [34.72, "sfx/impact", 0.55],
  [37.0, "sfx/impact", 0.4], [40.3, "sfx/glitch", 0.3], [41.2, "sip/notif", 0.5], [41.9, "sip/notif", 0.5], [42.6, "sip/notif", 0.5],
  [44.0, "sip/heartbeat", 0.55], [49.12, "sfx/stamp", 0.7], [53.0, "sip/shimmer", 0.5], [54.0, "sfx/pop", 0.3], [55.4, "sfx/pop", 0.3], [56.1, "sfx/cash", 0.5],
  [57.44, "sfx/glitch", 0.25], [58.4, "sfx/whoosh", 0.3], [59.28, "sfx/impact", 0.4], [60.88, "sip/shimmer", 0.5], [64.72, "sfx/cash", 0.5], [64.72, "sfx/crowd", 0.3],
  [68.56, "sfx/crowd", 0.4], [68.56, "sfx/impact", 0.4], [70.1, "sfx/cash", 0.35], [72.3, "sfx/pop", 0.35], [73.16, "sfx/pop", 0.35], [77.36, "sfx/pop", 0.5], [78.6, "sfx/pop", 0.4],
  [79.7, "sip/riser", 0.5], [81.2, "sfx/whoosh", 0.5], [83.5, "sfx/impact", 0.5], [85.44, "sfx/pop", 0.35], [87.6, "sip/counter", 0.45], [89.2, "sip/shimmer", 0.55], [89.2, "sfx/cash", 0.45],
  [89.72, "sfx/pop", 0.35], [92.2, "sip/counter", 0.4], [93.5, "sfx/impact", 0.3], [94.68, "sfx/paper", 0.35], [96.0, "sfx/pop", 0.4], [98.48, "sip/braam", 0.5],
  [100.08, "sfx/pop", 0.4], [101.08, "sfx/pop", 0.4], [101.96, "sfx/pop", 0.4], [103.7, "sfx/impact", 0.55], [106.85, "sfx/whoosh", 0.35], [107.5, "sip/braam", 0.55],
  [108.72, "sfx/pop", 0.45], [110.48, "sfx/pop", 0.45], [111.94, "sfx/pop", 0.45], [116.4, "sfx/pop", 0.4], [120.32, "sfx/pop", 0.6],
];

export const SipStory: React.FC = () => (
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
    <Vignette strength={0.55} />
    <Grain opacity={0.08} />
    <Hud />
    <SipCaptions />

    <Audio src={staticFile("sip/voiceover.mp3")} />
    <Audio src={staticFile("sip/score.mp3")} volume={(f) => interpolate(f, [0, 15, fr(121.3), fr(121.6), TOTAL - 10, TOTAL], [0, 0.16, 0.16, 0.4, 0.4, 0], cl)} />
    {CUES.map(([t, file, v], i) => (
      <Sequence key={`c${i}`} from={Math.max(0, fr(t))} durationInFrames={fr(6)} layout="none">
        <Audio src={staticFile(`${file}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const SipComposition = () => <Composition id="SipStory" component={SipStory} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />;
