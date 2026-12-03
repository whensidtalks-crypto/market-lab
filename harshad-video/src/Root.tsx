import { Still } from "remotion";
import { MyComposition } from "./Composition";
import { ReelComposition } from "./Reel";
import { Thumbnail } from "./Thumbnail";
import { SipComposition } from "./sip/SipStory";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <ReelComposition />
      <SipComposition />
      {(["boxes", "vsbar", "sticker", "stamp"] as const).map((v) => (
        <Still key={v} id={`Thumb-${v}`} component={Thumbnail} defaultProps={{ variant: v }} width={1280} height={720} />
      ))}
    </>
  );
};
