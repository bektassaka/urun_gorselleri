import { Composition } from "remotion";
import { Reel, reelDuration, FPS } from "./Reel";
import { REELS } from "./reels";

export const RemotionRoot: React.FC = () => (
  <>
    {Object.entries(REELS).map(([id, p]) => (
      <Composition key={id} id={id} component={Reel} defaultProps={p} durationInFrames={reelDuration(p)} fps={FPS} width={1080} height={1920} />
    ))}
  </>
);
