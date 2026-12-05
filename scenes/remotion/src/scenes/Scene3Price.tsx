// Сцена 3 · 9–14 с · чашка с паром, цена. Цена — единственный терракотовый акцент кадра,
// появляется на слове «тысяча» (priceAt — из тайминга голоса, см. timeline.ts).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, SAFE, SAFE_CX, SAFE_W, W } from "../brand";
import { FPS } from "../config";
import { DUR, enter, leave } from "../motion";
import { Text } from "./Text";

export const Scene3Price: React.FC<{ len: number; priceAt: number }> = ({ len, priceAt }) => {
  const frame = useCurrentFrame();
  const out = leave(frame, len);
  const a1 = enter(frame, 0, DUR.mid);
  const a2 = enter(frame, 30, DUR.mid);
  const cup = enter(frame, 4, DUR.slow);
  const steam = Math.min(1, enter(frame, 14, DUR.slow));
  const price = enter(frame, priceAt, DUR.mid, "pop");

  const cx = SAFE_CX;
  const rim = 765 + (1 - cup) * 80;
  const t = frame / FPS;
  const steamPath = (dx: number, i: number) => {
    const pts: string[] = [];
    for (let k = 0; k <= 24; k++) {
      const u = k / 24;
      const y = rim - 40 - u * 150;
      const x = cx + dx + Math.sin(u * 5.5 + t * 2.6 + i * 1.7) * 14 * u;
      pts.push(`${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <Text x={SAFE.left} y={305} size={40} weight={500} color={C.straw} letterSpacing={6} opacity={a1}>LATTE TALQAN</Text>
      <Text x={SAFE.left} y={376} dy={(1 - a1) * 30} size={96} font="display" weight={500} italic color={C.paper} opacity={a1}>
        тёплый · ореховый
      </Text>
      <Text x={SAFE.left} y={485} dy={(1 - a2) * 30} size={48} color={C.straw} opacity={a2}>без лишней сладости</Text>

      <svg width={W} height={1920} style={{ position: "absolute", opacity: Math.min(1, cup) }}>
        <ellipse cx={cx} cy={rim + 270} rx={240} ry={36} fill={C.wormwood} />
        <path d={`M ${cx + 182 + 56 * Math.cos(-Math.PI * 0.45)} ${rim + 95 + 56 * Math.sin(-Math.PI * 0.45)} A 56 56 0 0 1 ${cx + 182} ${rim + 95 + 56}`}
          fill="none" stroke={C.paper} strokeWidth={26} />
        <path fill={C.paper}
          d={`M ${cx - 175} ${rim} L ${cx + 175} ${rim} C ${cx + 170} ${rim + 160} ${cx + 135} ${rim + 255} ${cx} ${rim + 258} C ${cx - 135} ${rim + 255} ${cx - 170} ${rim + 160} ${cx - 175} ${rim} Z`} />
        <ellipse cx={cx} cy={rim} rx={175} ry={34} fill={C.paper} />
        <ellipse cx={cx} cy={rim + 2} rx={152} ry={25} fill={C.straw} />
        {[-62, 0, 62].map((dx, i) => (
          <path key={dx} d={steamPath(dx, i)} fill="none" stroke={C.paper} strokeWidth={9} strokeLinecap="round"
            opacity={0.55 * steam * (0.75 + 0.25 * Math.sin(t * 2.4 + i * 2))} />
        ))}
      </svg>

      {price > 0 && (
        <div
          style={{
            position: "absolute", left: SAFE.left, width: SAFE_W, top: 1100, textAlign: "center",
            fontFamily: "Onest", fontWeight: 600, fontSize: 170, lineHeight: 1, color: C.qyzyl,
            opacity: Math.min(1, price * 1.6),
            transform: `translateY(${(1 - price) * 30}px) scale(${0.7 + 0.3 * price})`,
          }}
        >
          1&nbsp;550&nbsp;₸
        </div>
      )}
    </AbsoluteFill>
  );
};
