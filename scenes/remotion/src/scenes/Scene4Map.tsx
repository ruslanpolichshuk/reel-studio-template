// Сцена 4 · 14–19 с · мини-карта, пин, адрес и часы. Терракота — только пин.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, SAFE, W } from "../brand";
import { DUR, enter, leave } from "../motion";
import { Text } from "./Text";

const Street: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; color: string; w: number }> = ({ x1, y1, x2, y2, p, color, w }) =>
  p > 0 ? (
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * Math.min(1, p)} y2={y1 + (y2 - y1) * Math.min(1, p)} stroke={color} strokeWidth={w} strokeLinecap="round" />
  ) : null;

export const Scene4Map: React.FC<{ len: number; hoursAt: number }> = ({ len, hoursAt }) => {
  const frame = useCurrentFrame();
  const out = leave(frame, len);
  const garden = enter(frame, 6, DUR.mid);
  const pin = enter(frame, 20, DUR.mid, "pop");
  const t1 = enter(frame, 18, DUR.mid);
  const t2 = enter(frame, 26, DUR.mid);
  const t3 = enter(frame, hoursAt, DUR.mid); // часы — на словах «Каждый день…»
  const px = 600;
  const py = 700 - (1 - pin) * 160;

  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <svg width={W} height={1920} style={{ position: "absolute" }}>
        {garden > 0 && (
          <g opacity={Math.min(1, garden)} transform={`translate(705 495) scale(${0.9 + 0.1 * garden})`}>
            <rect x={-185} y={-140} width={370} height={270} rx={44} fill={C.wormwood} />
          </g>
        )}
        <Street x1={40} y1={700} x2={W - 40} y2={700} p={enter(frame, 0, DUR.slow)} color={C.straw} w={12} />
        <Street x1={470} y1={300} x2={470} y2={840} p={enter(frame, 4, DUR.slow)} color={C.straw} w={8} />
        <Street x1={40} y1={430} x2={470} y2={560} p={enter(frame, 8, DUR.slow)} color={C.dusk} w={6} />
        <Street x1={470} y1={780} x2={W - 40} y2={840} p={enter(frame, 12, DUR.slow)} color={C.dusk} w={6} />
        {pin > 0 && (
          <g opacity={Math.min(1, pin * 2)}>
            <path
              d={`M ${px + 40 * Math.cos(Math.PI * 0.82)} ${py - 78 + 40 * Math.sin(Math.PI * 0.82)} A 40 40 0 1 1 ${px + 40 * Math.cos(Math.PI * 2.18)} ${py - 78 + 40 * Math.sin(Math.PI * 2.18)} L ${px} ${py} Z`}
              fill={C.qyzyl}
            />
            <circle cx={px} cy={py - 80} r={15} fill={C.espresso} />
          </g>
        )}
      </svg>
      {garden > 0 && (
        <>
          <Text x={555} y={410} size={52} font="note" weight={500} color={C.espresso} opacity={garden}>Ботанический</Text>
          <Text x={555} y={465} size={52} font="note" weight={500} color={C.espresso} opacity={garden}>сад</Text>
        </>
      )}
      <Text x={120} y={642} size={44} font="note" weight={500} color={C.straw} opacity={enter(frame, 14, DUR.mid)}>ул. Орынбор</Text>

      <Text x={SAFE.left} y={914} dy={(1 - t1) * 40} size={80} weight={600} color={C.paper} opacity={t1}>ул. Орынбор, 25</Text>
      <Text x={SAFE.left} y={1006} dy={(1 - t2) * 40} size={52} color={C.straw} opacity={t2}>у Ботанического сада</Text>
      <Text x={SAFE.left} y={1093} dy={(1 - t3) * 40} size={56} font="note" weight={500} color={C.straw} opacity={t3}>каждый день</Text>
      <Text x={SAFE.left - 4} y={1150} dy={(1 - t3) * 40} size={130} font="display" weight={600} color={C.paper} opacity={t3}>8:00–22:00</Text>
    </AbsoluteFill>
  );
};
