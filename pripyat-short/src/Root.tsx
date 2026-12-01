import { Composition } from "remotion";
import { Episode1 } from "./Episode1";
import { FPS, H, W } from "./config";

export const Root: React.FC = () => (
  <Composition
    id="Episode1"
    component={Episode1}
    durationInFrames={30 * FPS}
    fps={FPS}
    width={W}
    height={H}
  />
);
