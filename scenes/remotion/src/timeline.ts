// ВРЕМЯ СЦЕН. Источник — тайминг голоса, не глаз.
// 1) Без subs.srt: черновые фразы ниже, их время совпадает с раскадровкой script.md (0 / 4 / 9 / 14 / 19 с).
// 2) С public/subs.srt (HAS_SUBS = true в config.ts): начало каждой сцены = начало фразы с ключевым словом
//    минус 3 кадра (картинка чуть опережает голос). Цена появляется на фразе «Тысяча…», часы — на «Каждый день…».
import { FPS } from "./config";

export type Cue = { start: number; end: number; text: string }; // секунды

export const DRAFT_CUES: Cue[] = [
  { start: 0.3, end: 1.6, text: "Пробовали кофе," },
  { start: 1.6, end: 3.8, text: "который пахнет степью?" },
  { start: 4.1, end: 5.2, text: "Латте «Талкан»:" },
  { start: 5.2, end: 6.7, text: "эспрессо, молоко и талкан —" },
  { start: 6.7, end: 7.6, text: "обжаренная пшеница," },
  { start: 7.6, end: 8.9, text: "как у бабушки в ауле." },
  { start: 9.1, end: 10.2, text: "Тёплый, ореховый," },
  { start: 10.2, end: 11.6, text: "без лишней сладости." },
  { start: 11.8, end: 13.9, text: "Тысяча пятьсот пятьдесят тенге." },
  { start: 14.1, end: 16.0, text: "Saryarqa — у Ботанического сада," },
  { start: 16.0, end: 17.4, text: "Орынбор, двадцать пять." },
  { start: 17.4, end: 18.9, text: "Каждый день с восьми утра." },
  { start: 19.1, end: 20.6, text: "Сохраните, чтобы зайти" },
  { start: 20.6, end: 22.2, text: "после прогулки по саду." },
];

// Раскадровка: кадры начала сцен 1–5, цена и часы работы (абсолютные кадры).
export const STORYBOARD = { starts: [0, 120, 270, 420, 570], priceAt: 354, hoursAt: 522 };

export type Timeline = { starts: number[]; priceAt: number; hoursAt: number; source: "раскадровка" | "subs.srt" };

const norm = (s: string) => s.toLowerCase().replace(/ё/g, "е");

export function buildTimeline(cues: Cue[]): Timeline {
  const fallback: Timeline = { ...STORYBOARD, starts: [...STORYBOARD.starts], source: "раскадровка" };
  if (!cues.length || cues === DRAFT_CUES) return fallback;
  const find = (re: RegExp) => cues.find((c) => re.test(norm(c.text)));
  // ключевые слова начала сцен 2–5
  const anchors = [/латте|latte/, /тепл/, /saryarqa|сарыарк|ботаническ/, /сохрани/];
  const starts = [0];
  for (const re of anchors) {
    const c = find(re);
    if (!c) return fallback; // фразы нет — берём раскадровку
    const f = Math.max(0, Math.round(c.start * FPS) - 3);
    if (f < starts[starts.length - 1] + 45) return fallback; // сцена короче 1,5 с — что-то не так с SRT
    starts.push(f);
  }
  const price = find(/тысяч|1\s?550/);
  const hours = find(/кажд|восьми|8:00/);
  return {
    starts,
    priceAt: price ? Math.round(price.start * FPS) : starts[2] + 84,
    hoursAt: hours ? Math.round(hours.start * FPS) : starts[3] + 102,
    source: "subs.srt",
  };
}

export function parseSrt(txt: string): Cue[] {
  const toSec = (s: string) => {
    const m = s.trim().match(/(\d+):(\d+):(\d+)[,.](\d+)/);
    return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] + +("0." + m[4]) : NaN;
  };
  const out: Cue[] = [];
  for (const block of txt.replace(/\r/g, "").split(/\n\s*\n/)) {
    const lines = block.trim().split("\n");
    const i = lines.findIndex((l) => l.includes("-->"));
    if (i < 0) continue;
    const [a, b] = lines[i].split("-->");
    const text = lines.slice(i + 1).join(" ").replace(/<[^>]+>/g, "").trim();
    const start = toSec(a);
    const end = toSec(b);
    if (text && !Number.isNaN(start) && !Number.isNaN(end)) out.push({ start, end, text });
  }
  return out.sort((x, y) => x.start - y.start);
}
