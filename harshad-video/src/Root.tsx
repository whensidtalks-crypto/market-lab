import { Still } from "remotion";
import { MyComposition } from "./Composition";
import { Thumbnail } from "./Thumbnail";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      {(["boxes", "vsbar", "sticker", "stamp"] as const).map((v) => (
        <Still key={v} id={`Thumb-${v}`} component={Thumbnail} defaultProps={{ variant: v }} width={1280} height={720} />
      ))}
    </>
  );
};
