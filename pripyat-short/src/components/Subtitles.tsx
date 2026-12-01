import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";

type W = { text: string; key: boolean; start: number };

// Розбирає "Звичайний вечір у *Чорнобилі*." у слова; *зірочки* = ключове слово.
// Таймінг слів - пропорційно довжині. Для точного збігу з озвучкою
// замініть start на таймкоди з Whisper (див. README).
function build(text: string, dur: number, lead = 6, tail = 0.9): W[][] {
  const raw = text.split(/\s+/).filter(Boolean);
  const lens = raw.map((w) => w.replace(/\*/g, "").length + 2);
  const total = lens.reduce((a, b) => a + b, 0);
  let acc = 0;
  const words: W[] = raw.map((w, i) => {
    const start = lead + (acc / total) * dur * tail;
    acc += lens[i];
    return { text: w.replace(/\*/g, ""), key: w.includes("*"), start };
  });
  const chunks: W[][] = [];
  for (let i = 0; i < words.length; i += 4) chunks.push(words.slice(i, i + 4));
  return chunks;
}

export const Subtitles: React.FC<{ text: string; duration: number; bottom?: number }> = ({ text, duration, bottom = 300 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chunks = build(text, duration);
  let idx = 0;
  chunks.forEach((c, i) => { if (frame >= c[0].start) idx = i; });
  const chunk = chunks[idx];
  return (
    <div style={{ position: "absolute", left: 60, right: 60, bottom, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px 22px" }}>
      {chunk.map((w, i) => {
        const p = spring({ frame: frame - w.start, fps, config: { damping: 12, stiffness: 180 } });
        return (
          <span key={`${idx}-${i}`} style={{
            display: "inline-block", opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})`,
            fontFamily: "Arial Black, Impact, sans-serif", fontSize: 92, fontWeight: 900,
            color: w.key ? COLORS.red : COLORS.white,
            WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,.6)",
          }}>{w.text}</span>
        );
      })}
    </div>
  );
};
