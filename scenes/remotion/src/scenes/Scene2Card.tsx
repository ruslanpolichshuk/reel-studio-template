// Сцена 2 · 4–9 с · бумажная карточка «Latte Talqan» выезжает снизу, состав появляется по строкам.
// Терракоты в этой сцене нет.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../brand";
import { DUR, enter, leave } from "../motion";
import { Text } from "./Text";

const CARD = { x: 80, y: 300, w: 820, h: 860 };
const PAD = 64;
// Строки состава под слова «эспрессо, молоко и талкан» — кадры от начала сцены (черновой тайминг).
// Есть words.json с таймингом по словам — подставьте сюда (секунда слова − начало сцены) × 30.
const ROWS: [string, number][] = [["эспрессо", 36], ["молоко", 50], ["талкан", 64]];
const NOTE_AT = 82; // «обжаренная пшеница»

export const Scene2Card: React.FC<{ len: number }> = ({ len }) => {
  const frame = useCurrentFrame();
  const out = leave(frame, len);
  const p = enter(frame, 0, DUR.slow, "card");
  const line = Math.min(1, enter(frame, 14, DUR.mid));
  const note = enter(frame, NOTE_AT, DUR.mid);

  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <div
        style={{
          position: "absolute", left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h,
          transform: `translateY(${(1 - p) * 1700 + out * 120}px) rotate(-1.2deg)`,
        }}
      >
        {/* тень — сплошная, без размытия */}
        <div style={{ position: "absolute", left: 14, top: 18, width: CARD.w, height: CARD.h, background: "rgba(0,0,0,0.28)", borderRadius: 4 }} />
        <div style={{ position: "absolute", inset: 0, background: C.paper, borderRadius: 4 }} />
        {/* полоска скотча */}
        <div style={{ position: "absolute", left: CARD.w / 2 - 120, top: -30, width: 240, height: 60, background: "rgba(205,178,126,0.72)", transform: "rotate(3deg)" }} />

        <Text x={PAD} y={82} size={140} font="display" weight={600} color={C.espresso}>Latte</Text>
        <Text x={PAD} y={208} size={170} font="display" weight={500} italic color={C.espresso}>Talqan</Text>
        <div style={{ position: "absolute", left: PAD, top: 408, height: 4, width: (CARD.w - 2 * PAD) * line, background: C.straw }} />

        {ROWS.map(([word, at], i) => {
          const q = enter(frame, at, DUR.mid);
          if (q <= 0) return null;
          const top = 468 + i * 92;
          return (
            <div key={word} style={{ position: "absolute", left: PAD, top, opacity: Math.min(1, q), transform: `translateX(${(1 - q) * 40}px)` }}>
              <div style={{ position: "absolute", left: 0, top: 15, width: 24, height: 24, borderRadius: 12, background: C.wormwood }} />
              <Text x={48} y={0} size={64} weight={500} color={C.espresso}>{word}</Text>
            </div>
          );
        })}
        {note > 0 && (
          <Text x={PAD + 48} y={740} dy={(1 - note) * 20} rotate={-2} size={64} font="note" weight={500} color={C.dusk} opacity={note}>
            ↑ обжаренная пшеница
          </Text>
        )}
      </div>
    </AbsoluteFill>
  );
};
