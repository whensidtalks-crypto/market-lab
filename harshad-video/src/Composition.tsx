import { Audio } from "@remotion/media";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { SCENE } from "./kit";
import { SCENES } from "./scenes";

export const MyComposition = () => {
  return (
    <Composition
      id="HarshadMehta"
      component={HarshadVideo}
      durationInFrames={SCENES.length * SCENE}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

export const HarshadVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SCENES.map((S, i) => (
        <Sequence key={i} from={i * SCENE} durationInFrames={SCENE} name={`Scene ${i + 1}`}>
          <S />
        </Sequence>
      ))}
      <Audio src={staticFile("voiceover.mp3")} />
    </AbsoluteFill>
  );
};
