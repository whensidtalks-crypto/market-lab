import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { FPS, SceneStart } from "./kit";
import { Captions, ProgressBar } from "./overlay";
import { END, SCENES } from "./scenes";
import { SoundDesign } from "./sound";

export const MyComposition = () => {
  return (
    <Composition
      id="HarshadMehta"
      component={HarshadVideo}
      durationInFrames={Math.round(END * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};

export const SceneTrack: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SCENES.map(({ C: S, start }, i) => {
      const from = Math.round(start * FPS);
      const to = Math.round((SCENES[i + 1]?.start ?? END) * FPS);
      return (
        <Sequence
          key={i}
          from={from}
          durationInFrames={to - from}
          name={`Scene ${i + 1}`}
        >
          <SceneStart value={start}>
            <S />
          </SceneStart>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

export const HarshadVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SceneTrack />
      <Captions />
      <ProgressBar />
      <SoundDesign />
      <Audio src={staticFile("voiceover.mp3")} />
    </AbsoluteFill>
  );
};
