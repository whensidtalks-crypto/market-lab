import { Still } from "remotion";
import { MyComposition } from "./Composition";
import { ReelComposition } from "./Reel";
import { Thumbnail } from "./Thumbnail";
import { SipComposition } from "./sip/SipStory";
import { SipThumb } from "./sip/SipThumb";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <ReelComposition />
      <SipComposition />
      <Still id="SipThumb" component={SipThumb} width={1280} height={720} />
      {(["boxes", "vsbar", "sticker", "stamp"] as const).map((v) => (
        <Still key={v} id={`Thumb-${v}`} component={Thumbnail} defaultProps={{ variant: v }} width={1280} height={720} />
      ))}
    </>
  );
};
