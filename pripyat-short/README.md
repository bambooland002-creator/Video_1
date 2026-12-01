# Чорнобиль, серія 1 (Remotion, 1080x1920, 30 fps, 30 с)

## Запуск
    npm install
    npm run dev        # preview у Remotion Studio
    npm run render     # out/episode1.mp4

## Ваші ассети
Покладіть файли в `public/` і впишіть шляхи в `src/config.ts`
(напр. `hero: "img/hero.png"`, `voiceover: "audio/voiceover.mp3"`).
Поки значення `null` - показуються підписані заглушки.

## Субтитри точно під озвучку
Зараз таймінг слів оцінюється за довжиною. Для точного: прогнати озвучку через Whisper
(word timestamps) і підставити `start` слів у `src/components/Subtitles.tsx`.

## Кнопки 1/2
У mp4 вони візуальні. Клікабельними вони будуть лише в Remotion Player/Studio (`<Choice onPick/>`).
У YouTube вибір відбувається через коментарі.
