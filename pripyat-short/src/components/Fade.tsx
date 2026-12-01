import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// Плавне з'явлення/зникнення сцени (кросфейд між шарами).
export const Fade: React.FC<{ children: React.ReactNode; inF?: number; outF?: number }> = ({ children, inF = 10, outF = 10 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = interpolate(frame, [0, inF, durationInFrames - outF, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
