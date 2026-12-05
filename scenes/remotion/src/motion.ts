// Почерк движения: три длительности, появление замедляется (пружина), уход короче и ускоряется.
import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./config";

export const DUR = { fast: 6, mid: 12, slow: 20 } as const; // кадры

export const SPRINGS = {
  smooth: { mass: 1, stiffness: 120, damping: 22 }, // без перелёта: текст, линии
  card: { mass: 1, stiffness: 140, damping: 16 }, // лёгкий перелёт: карточка
  pop: { mass: 0.8, stiffness: 200, damping: 12 }, // заметный перелёт: цена, пин, призыв
} as const;

export type SpringKind = keyof typeof SPRINGS;

/** Появление 0 → 1 (с пружиной может чуть перелететь за 1). */
export const enter = (frame: number, start: number, dur: number = DUR.mid, kind: SpringKind = "smooth") =>
  spring({ frame: frame - start, fps: FPS, config: SPRINGS[kind], durationInFrames: dur });

/** Уход 0 → 1 за последние dur кадров сцены длиной len. */
export const leave = (frame: number, len: number, dur: number = DUR.fast) =>
  interpolate(frame, [len - dur, len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

/** Плавное ease-out между кадрами a и b (для медленных фоновых движений). */
export const easeOutBetween = (frame: number, a: number, b: number) =>
  interpolate(frame, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
