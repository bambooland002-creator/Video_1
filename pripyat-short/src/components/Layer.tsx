import { CSSProperties } from "react";
import { Img, staticFile } from "remotion";
import { ASSETS } from "../config";

type Props = { asset: string; label: string; color?: string; style?: CSSProperties; fit?: "cover" | "contain" };

// Показує PNG з public/, а якщо шлях не вказано в config.ts - заглушку.
export const Layer: React.FC<Props> = ({ asset, label, color = "#1c2040", style, fit = "contain" }) => {
  const src = ASSETS[asset];
  if (src) return <Img src={staticFile(src)} style={{ objectFit: fit, ...style }} />;
  return (
    <div style={{
      background: color, border: "6px dashed rgba(255,255,255,.35)", color: "rgba(255,255,255,.7)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "Arial, sans-serif", fontSize: 44, fontWeight: 700, textAlign: "center", ...style,
    }}>{label}</div>
  );
};
