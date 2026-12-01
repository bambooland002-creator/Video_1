// Впишіть сюди шляхи до файлів відносно папки public/ (напр. "img/hero.png").
// null = показати кольорову заглушку / без звуку.
export const ASSETS: Record<string, string | null> = {
  voiceover: null, // "audio/voiceover.mp3"
  bgDusk: null,    // сцена 1: сутінкове місто
  bgRoad: null,    // сцена 2: дорога біля автостанції
  bgNight: null,   // сцена 3-4: темрява
  hero: null,      // герой у жовтій куртці (PNG з прозорістю)
  friend: null,    // сусід зі станції
  truck: null,     // поливальна машина
  dosimeter: null, // дозиметр
  vignette: null,  // червона віньєтка (інакше буде CSS-градієнт)
};

export const FPS = 30;
export const W = 1080;
export const H = 1920;

export const COLORS = {
  yellow: "#F5B82E",
  red: "#E0312B",
  ink: "#0B0D1A",
  white: "#FFFFFF",
};

// Межі сцен у кадрах (30 fps => рівно 900 кадрів = 30 с)
export const SCENES = {
  s1: { from: 0, dur: 8 * FPS },
  s2: { from: 8 * FPS, dur: 10 * FPS },
  s3: { from: 18 * FPS, dur: 7 * FPS },
  s4: { from: 25 * FPS, dur: 5 * FPS },
};
