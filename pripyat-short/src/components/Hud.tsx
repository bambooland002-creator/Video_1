import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";

export const Hud: React.FC<{ lines: string[]; top?: number; delay?: number }> = ({ lines, top = 90, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      {lines.map((t, i) => {
        const p = spring({ frame: frame - delay - i * 8, fps, config: { damping: 14 } });
        return (
          <div key={t} style={{
            transform: `translateY(${(1 - p) * -80}px)`, opacity: p,
            background: "rgba(10,12,28,.78)", color: COLORS.white, border: `3px solid ${COLORS.yellow}`,
            borderRadius: 40, padding: "14px 36px", fontFamily: "Arial Black, Impact, sans-serif",
            fontSize: 40, letterSpacing: 2,
          }}>{t}</div>
        );
      })}
    </div>
  );
};
