import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ASSETS } from "../config";

export const Vignette: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const beat = 0.85 + 0.15 * Math.sin(frame / 3); // пульсація
  const src = ASSETS.vignette;
  return (
    <AbsoluteFill style={{ opacity: o * beat, pointerEvents: "none" }}>
      {src ? <Img src={staticFile(src)} style={{ width: "100%", height: "100%" }} /> :
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(224,49,43,0) 35%, rgba(224,49,43,.85) 100%)" }} />}
    </AbsoluteFill>
  );
};
