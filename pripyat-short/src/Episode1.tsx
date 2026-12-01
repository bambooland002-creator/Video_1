import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ASSETS, COLORS, SCENES } from "./config";
import { Layer } from "./components/Layer";
import { Fade } from "./components/Fade";
import { Hud } from "./components/Hud";
import { Subtitles } from "./components/Subtitles";
import { Choice } from "./components/Choice";
import { Vignette } from "./components/Vignette";

const Zoom: React.FC<{ from: number; to: number; dur: number; origin?: string; children: React.ReactNode }> = ({ from, to, dur, origin = "50% 60%", children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [from, to], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

const Hero: React.FC<{ x?: number; bottom?: number; scale?: number }> = ({ x = 0, bottom = 520, scale = 1 }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 8) * 6; // легке "дихання"/ходьба
  return (
    <div style={{ position: "absolute", left: 540 - 220 + x, bottom: bottom + bob, width: 440, height: 760, transform: `scale(${scale})`, transformOrigin: "50% 100%" }}>
      <Layer asset="hero" label="ГЕРОЙ (жовта куртка)" color={COLORS.yellow} style={{ width: "100%", height: "100%", color: "#000", borderRadius: 24 }} />
    </div>
  );
};

// ---- Сцена 1: 0-8 с ----
const Scene1: React.FC = () => (
  <Fade inF={1}>
    <Zoom from={1} to={1.3} dur={SCENES.s1.dur} origin="50% 70%">
      <Layer asset="bgDusk" label="ФОН: сутінковий Чорнобиль, автовокзал, річка" color="#2a2250" fit="cover" style={{ width: "100%", height: "100%" }} />
      <Hero />
    </Zoom>
    <Hud lines={["26 КВІТНЯ 1986 · 20:15 · ЧОРНОБИЛЬ"]} />
    <Subtitles text="Звичайний вечір у *Чорнобилі.* Завтра — *риболовля.*" duration={SCENES.s1.dur} />
  </Fade>
);

// ---- Сцена 2: 8-18 с ----
const Scene2: React.FC = () => {
  const f = useCurrentFrame();
  const truckX = interpolate(f, [30, 200], [1300, -700], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const glow = 0.35 + 0.25 * Math.sin(f / 10);
  const dosiIn = interpolate(f, [90, 110], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  return (
    <Fade>
      <Layer asset="bgRoad" label="ФОН: дорога біля автостанції" color="#1b1e3a" fit="cover" style={{ width: "100%", height: "100%", position: "absolute" }} />
      {/* ледь помітне світіння на півночі */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 18% at 50% 22%, rgba(255,120,60,${glow}), transparent 70%)` }} />
      <div style={{ position: "absolute", left: truckX, bottom: 760, width: 620, height: 300 }}>
        <Layer asset="truck" label="ПОЛИВАЛЬНА МАШИНА" color="#3d6b8f" style={{ width: "100%", height: "100%", borderRadius: 20 }} />
      </div>
      <Hero x={-60} bottom={380} scale={0.85} />
      <div style={{ position: "absolute", right: 60, bottom: 640, width: 200, height: 200, opacity: dosiIn, transform: `scale(${0.6 + 0.4 * dosiIn})` }}>
        <Layer asset="dosimeter" label="ДОЗИМЕТР" color="#aab" style={{ width: "100%", height: "100%", borderRadius: 24, color: "#000", fontSize: 30 }} />
      </div>
      <Hud lines={["ТЕМПЕРАТУРА: +16°C", "РАДІАЦІЯ: НЕВІДОМО"]} />
      <Subtitles text="*Поливальні* машини без упину миють *вулиці.*" duration={SCENES.s2.dur} />
    </Fade>
  );
};

// ---- Сцена 3: 18-25 с ----
const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  const fx = interpolate(f, [10, 45], [-700, 0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  return (
    <Fade>
      <Zoom from={1} to={1.15} dur={SCENES.s3.dur}>
        <Layer asset="bgNight" label="ФОН: темрява, вулиця" color="#0e1022" fit="cover" style={{ width: "100%", height: "100%" }} />
        <Hero x={230} bottom={420} scale={0.9} />
        <div style={{ position: "absolute", left: 40 + fx, bottom: 420, width: 420, height: 740 }}>
          <Layer asset="friend" label="СУСІД ЗІ СТАНЦІЇ (роба)" color="#6b7a8f" style={{ width: "100%", height: "100%", borderRadius: 24 }} />
        </div>
      </Zoom>
      <Hud lines={["СТАТУС: ПІДОЗРІЛО"]} />
      <Subtitles text="Вночі на станції була *пожежа.* Нас *викликають.*" duration={SCENES.s3.dur} />
    </Fade>
  );
};

// ---- Сцена 4: 25-30 с ----
const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  const sx = Math.sin(f * 1.7) * 7, sy = Math.cos(f * 2.1) * 7; // тремтіння
  const slide = interpolate(f, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  return (
    <Fade inF={6} outF={1}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(1.05)` }}>
        <div style={{ position: "absolute", inset: 0, display: "flex" }}>
          <div style={{ width: `${50 * slide}%`, overflow: "hidden", position: "relative" }}>
            <Layer asset="bgNight" label="1 · НА СТАНЦІЮ" color="#3a1010" fit="cover" style={{ width: 540 + 20, height: "100%", position: "absolute", left: 0 }} />
          </div>
          <div style={{ width: `${50 * slide}%`, overflow: "hidden", position: "relative", marginLeft: "auto" }}>
            <Layer asset="bgDusk" label="2 · ВДОМА" color="#102a3a" fit="cover" style={{ width: 540 + 20, height: "100%", position: "absolute", right: 0 }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 536, top: 0, bottom: 0, width: 8, background: COLORS.yellow }} />
      </AbsoluteFill>
      <Vignette />
      <Hud lines={["ЗРОБИ ВИБІР"]} />
      <Choice />
      <Subtitles text="Їдеш на *станцію* (1) чи *вдома* (2)?" duration={SCENES.s4.dur} bottom={260} />
    </Fade>
  );
};

export const Episode1: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.ink }}>
    {ASSETS.voiceover && <Audio src={staticFile(ASSETS.voiceover)} />}
    <Sequence from={SCENES.s1.from} durationInFrames={SCENES.s1.dur}><Scene1 /></Sequence>
    <Sequence from={SCENES.s2.from} durationInFrames={SCENES.s2.dur}><Scene2 /></Sequence>
    <Sequence from={SCENES.s3.from} durationInFrames={SCENES.s3.dur}><Scene3 /></Sequence>
    <Sequence from={SCENES.s4.from} durationInFrames={SCENES.s4.dur}><Scene4 /></Sequence>
  </AbsoluteFill>
);
