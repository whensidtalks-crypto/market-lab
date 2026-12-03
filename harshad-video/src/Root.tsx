import { Still } from "remotion";
import { MyComposition } from "./Composition";
import { Thumbnail } from "./Thumbnail";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Still id="Thumbnail" component={Thumbnail} width={1280} height={720} />
    </>
  );
};
