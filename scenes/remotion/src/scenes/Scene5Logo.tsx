// Сцена 5 · 19–23 с · знак Q, SARYARQA, слоган, призыв. Терракота — только солнце в знаке.
// Знак нарисован по public/logo.svg (viewBox знака 200×200), слово SARYARQA берём из самого logo.svg.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, SAFE, SAFE_CX, SAFE_W } from "../brand";
import { DUR, enter } from "../motion";
import { Text } from "./Text";

const SIGN_SCALE = 2.3;
const SIGN_CY = 520;
const RING = 2 * Math.PI * 66;

// Слово в logo.svg: x 28…735, базовая линия y 300 (viewBox 754×330). Показываем только полосу y 215…330.
const WORD_W = 640;
const K = WORD_W / 707;
const BASELINE = 880;

export const Scene5Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const ring = Math.min(1, enter(frame, 0, DUR.slow));
  const sun = enter(frame, 10, DUR.slow);
  const tail = Math.min(1, enter(frame, 16, DUR.mid));
  const word = enter(frame, 24, DUR.mid);
  const slogan = enter(frame, 32, DUR.mid);
  const cta = enter(frame, 44, DUR.mid, "pop");

  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 200 200"
        width={200 * SIGN_SCALE}
        height={200 * SIGN_SCALE}
        style={{ position: "absolute", left: SAFE_CX - 96 * SIGN_SCALE, top: SIGN_CY - 100 * SIGN_SCALE }}
      >
        <defs>
          <clipPath id="s5-horizon">
            <rect x={0} y={0} width={200} height={114} />
          </clipPath>
        </defs>
        {sun > 0 && <circle cx={96} cy={114 + (1 - sun) * 30} r={27} fill={C.qyzyl} clipPath="url(#s5-horizon)" />}
        <circle cx={96} cy={100} r={66} fill="none" stroke={C.paper} strokeWidth={11}
          strokeDasharray={`${RING * ring} ${RING}`} transform="rotate(-90 96 100)" />
        {tail > 0 && <line x1={42} y1={119.5} x2={42 + 154 * tail} y2={119.5} stroke={C.paper} strokeWidth={11} />}
      </svg>

      <div
        style={{
          position: "absolute", left: 0, width: 1080, top: BASELINE - (300 - 215) * K, height: (330 - 215) * K,
          overflow: "hidden", opacity: Math.min(1, word), transform: `translateY(${(1 - word) * 30}px)`,
        }}
      >
        <Img src={staticFile("logo.svg")} style={{ position: "absolute", width: 754 * K, left: SAFE_CX - WORD_W / 2 - 28 * K, top: -215 * K }} />
      </div>

      <Text x={SAFE.left} width={SAFE_W} y={935} dy={(1 - slogan) * 30} size={76} font="display" weight={500} italic color={C.straw} opacity={slogan}>
        dala · kofe · dos
      </Text>

      {cta > 0 && (
        <div style={{ position: "absolute", left: SAFE.left, width: SAFE_W, top: 1170 - 56, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              height: 112, padding: "0 44px", borderRadius: 999, border: `3px solid ${C.straw}`, boxSizing: "border-box",
              display: "flex", alignItems: "center", fontFamily: "Onest", fontWeight: 600, fontSize: 58, color: C.paper,
              opacity: Math.min(1, cta * 1.5), transform: `scale(${0.85 + 0.15 * cta})`, whiteSpace: "nowrap",
            }}
          >
            Сохраните на прогулку
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
