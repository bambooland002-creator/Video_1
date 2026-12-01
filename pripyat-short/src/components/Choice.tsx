import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";

const Btn: React.FC<{ n: string; label: string; color: string; delay: number; onClick?: () => void }> = ({ n, label, color, delay, onClick }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 10 } });
  const pulse = 1 + 0.04 * Math.sin((frame - delay) / 4);
  return (
    <div onClick={onClick} style={{
      cursor: "pointer", transform: `scale(${p * pulse})`, background: color, color: "#fff", borderRadius: 36,
      border: "8px solid #000", padding: "26px 28px", width: 440, textAlign: "center",
      fontFamily: "Arial Black, Impact, sans-serif", boxShadow: "0 14px 0 rgba(0,0,0,.55)",
    }}>
      <div style={{ fontSize: 120, lineHeight: 1 }}>{n}</div>
      <div style={{ fontSize: 42, marginTop: 10 }}>{label}</div>
    </div>
  );
};

// У відрендереному mp4 кнопки візуальні; onClick працює лише в Studio/Player.
export const Choice: React.FC<{ onPick?: (n: 1 | 2) => void }> = ({ onPick }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 560, display: "flex", justifyContent: "center", gap: 40, opacity: o }}>
      <Btn n="1" label="НА СТАНЦІЮ" color={COLORS.red} delay={6} onClick={() => onPick?.(1)} />
      <Btn n="2" label="ЛИШАЮСЬ" color="#2E6BE0" delay={14} onClick={() => onPick?.(2)} />
    </div>
  );
};
