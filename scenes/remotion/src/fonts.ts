// Шрифты бренда из public/fonts/ (Google Fonts, лицензия OFL). Onest и Cormorant — переменные: один файл на 400–600.
// Рендер ждёт загрузки (delayRender), иначе первые кадры выйдут системным шрифтом.
import { continueRender, delayRender, staticFile } from "remotion";

const RANGE = {
  latin:
    "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  "latin-ext":
    "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
  cyrillic: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
  "cyrillic-ext": "U+0460-052F, U+1C80-1C8A, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
} as const;
type Subset = keyof typeof RANGE;

const FACES: { family: string; file: string; weight: string; style: string; subsets: Subset[] }[] = [
  { family: "Onest", file: "onest", weight: "400 600", style: "normal", subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"] },
  { family: "Cormorant", file: "cormorant", weight: "500 600", style: "normal", subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"] },
  { family: "Cormorant", file: "cormorant-italic", weight: "500", style: "italic", subsets: ["latin", "cyrillic"] },
  { family: "Caveat", file: "caveat", weight: "500", style: "normal", subsets: ["latin", "cyrillic"] },
];

let started = false;

export function loadBrandFonts() {
  if (started || typeof document === "undefined") return;
  started = true;
  const handle = delayRender("Загружаем шрифты бренда");
  const faces = FACES.flatMap((f) =>
    f.subsets.map(
      (s) =>
        new FontFace(f.family, `url(${staticFile(`fonts/${f.file}-${s}.woff2`)}) format("woff2")`, {
          weight: f.weight,
          style: f.style,
          unicodeRange: RANGE[s],
        }),
    ),
  );
  Promise.all(faces.map((face) => face.load()))
    .then(() => faces.forEach((face) => document.fonts.add(face)))
    .catch((err) => console.error("Шрифт не загрузился", err))
    .finally(() => continueRender(handle));
}
