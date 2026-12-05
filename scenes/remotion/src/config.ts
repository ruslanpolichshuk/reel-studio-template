// Что лежит в public/. Положили файл — поставьте true. Без файлов проект тоже рендерится.
export const HAS_VOICE = false; // public/audio/voice.wav — голос из Google AI Studio
export const HAS_SUBS = false; // public/subs.srt — субтитры по голосу; без него — черновые фразы
export const HAS_MUSIC = false; // public/music.wav — тихая музыка (по желанию)

// Имена файлов внутри public/. Голос — в папке public/audio/, как в заданиях занятия.
export const VOICE_FILE = "audio/voice.wav";
export const SUBS_FILE = "subs.srt";
export const MUSIC_FILE = "music.wav"; // подойдёт и music.mp3

export const MUSIC_VOLUME = 0.15; // голос всегда главный

// Длина ролика: 23 с × 30 = 690 кадров (раскадровка script.md).
// Голос вышел длиннее? Поставьте секунды голоса × 30 + 15 кадров запаса.
export const FPS = 30;
export const DURATION_FRAMES = 690;
