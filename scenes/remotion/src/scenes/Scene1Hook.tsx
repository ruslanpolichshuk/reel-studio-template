// Сцена 1 · 0–4 с · афиша-крючок. Кадр 0 — уже готовая афиша: половина зрителей смотрит без звука.
// Терракота в кадре одна — солнце.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, SAFE, W } from "../brand";
import { DUR, easeOutBetween, enter, leave } from "../motion";
import { Text } from "./Text";

const HY = 1170; // линия горизонта
const SUN = { x: 730, r: 150 };
const TICKS = [70, 118, 150, 205, 260, 300, 352, 410, 452, 505, 905, 948, 1000]; // травинки

export const Scene1Hook: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const out = leave(frame, len);
  const rise = easeOutBetween(frame, 0, 90); // солнце поднимается 3 с
  const sunY = HY + interpolate(rise, [0, 1], [105, 25]) + out * 60;
  const lift = -40 * out;

  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <svg width={W} height={1920} style={{ position: "absolute" }}>
        <defs>
          <clipPath id="s1-sky">
            <rect x={0} y={0} width={W} height={HY - 3} />
          </clipPath>
        </defs>
        <circle cx={SUN.x} cy={sunY} r={SUN.r} fill={C.qyzyl} clipPath="url(#s1-sky)" />
        <line x1={40} y1={HY} x2={W - 40} y2={HY} stroke={C.straw} strokeWidth={5} />
        {TICKS.map((x, i) => {
          const p = enter(frame, 6 + i * 3, DUR.mid);
          const h = 18 + ((i * 37) % 30);
          if (p <= 0) return null;
          return (
            <line key={x} x1={x} y1={HY - 2} x2={x + (i % 2 ? 6 : -5) * p} y2={HY - 2 - h * p}
              stroke={C.straw} strokeWidth={4} strokeLinecap="round" />
          );
        })}
      </svg>
      <Text x={SAFE.left} y={305} dy={lift} size={40} weight={500} color={C.straw} letterSpacing={6}>
        SARYARQA · АСТАНА
      </Text>
      <Text x={SAFE.left - 4} y={388} dy={lift} size={190} font="display" weight={600} color={C.paper}>Кофе</Text>
      <Text x={SAFE.left - 4} y={574} dy={lift} size={190} font="display" weight={600} color={C.paper}>со вкусом</Text>
      <Text x={SAFE.left - 4} y={760} dy={lift} size={190} font="display" weight={500} italic color={C.paper}>степи?</Text>
    </AbsoluteFill>
  );
};
