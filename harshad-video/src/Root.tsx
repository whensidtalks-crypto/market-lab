import { Still } from "remotion";
import { MyComposition } from "./Composition";
import { ReelComposition } from "./Reel";
import { Thumbnail } from "./Thumbnail";
import { SipComposition } from "./sip/SipStory";
import { SipThumb } from "./sip/SipThumb";
import { RbiComposition } from "./rbi/RbiReel";
import { CharSheet } from "./kakeibo/CharSheet";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <ReelComposition />
      <SipComposition />
      <RbiComposition />
      <Still id="CharSheet" component={CharSheet} width={1920} height={1080} />
      <Still id="SipThumb" component={SipThumb} width={1280} height={720} />
      {(["boxes", "vsbar", "sticker", "stamp"] as const).map((v) => (
        <Still key={v} id={`Thumb-${v}`} component={Thumbnail} defaultProps={{ variant: v }} width={1280} height={720} />
      ))}
    </>
  );
};
