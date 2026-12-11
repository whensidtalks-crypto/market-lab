import { Composition, Still } from "remotion";
import { MyComposition } from "./Composition";
import { ReelComposition } from "./Reel";
import { Thumbnail } from "./Thumbnail";
import { SipComposition } from "./sip/SipStory";
import { SipThumb } from "./sip/SipThumb";
import { RbiComposition } from "./rbi/RbiReel";
import { CharSheet } from "./kakeibo/CharSheet";
import { FullBodySheet } from "./kakeibo/FullBody";
import { AdvancedSheet } from "./kakeibo/Advanced";
import { KakeiboComposition } from "./kakeibo/KakeiboStory";
import { TughlaqComposition } from "./tughlaq/TughlaqStory";
import { TughlaqThumb } from "./tughlaq/TughlaqThumb";
import { AvatarTestComposition, ExprSheetStill } from "./avatar/AvatarTest";
import { CryptoComposition } from "./crypto/CryptoReel";
import { BuffettComposition } from "./buffett/BuffettReel";
import { PolicyComposition } from "./policy/PolicyStory";
import { PolicyReelComposition } from "./reelpolicy/PolicyReel";
import { PolicyReelCoverComposition } from "./reelpolicy/PolicyReelCover";
import { SiteReel2KComposition, SiteReelComposition } from "./sitereel/SiteReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <ReelComposition />
      <SipComposition />
      <RbiComposition />
      <KakeiboComposition />
      <TughlaqComposition />
      <AvatarTestComposition />
      <CryptoComposition />
      <BuffettComposition />
      <PolicyComposition />
      <PolicyReelComposition />
      <PolicyReelCoverComposition />
      <SiteReelComposition />
      <SiteReel2KComposition />
      <ExprSheetStill />
      {(["chhapo", "atm", "lakh"] as const).map((v) => (
        <Still key={v} id={`TughlaqThumb-${v}`} component={TughlaqThumb} defaultProps={{ variant: v }} width={1920} height={1080} />
      ))}
      <Still id="CharSheet" component={CharSheet} width={1920} height={1080} />
      <Still id="FullBody1" component={FullBodySheet} defaultProps={{ page: 1 as const }} width={1920} height={1080} />
      <Still id="FullBody2" component={FullBodySheet} defaultProps={{ page: 2 as const }} width={1920} height={1080} />
      <Still id="AdvancedChars" component={AdvancedSheet} width={1920} height={1080} />
      <Composition id="AdvancedTest" component={AdvancedSheet} width={1920} height={1080} fps={30} durationInFrames={240} />
      <Still id="SipThumb" component={SipThumb} width={1280} height={720} />
      {(["boxes", "vsbar", "sticker", "stamp"] as const).map((v) => (
        <Still key={v} id={`Thumb-${v}`} component={Thumbnail} defaultProps={{ variant: v }} width={1280} height={720} />
      ))}
    </>
  );
};
