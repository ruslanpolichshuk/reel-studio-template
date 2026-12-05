// Субтитры: читаем public/subs.srt (если HAS_SUBS = true), иначе черновые фразы из timeline.ts.
import React, { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, SAFE, SAFE_W } from "./brand";
import { FPS, HAS_SUBS, SUBS_FILE } from "./config";
import { DUR, enter } from "./motion";
import { Cue, DRAFT_CUES, parseSrt } from "./timeline";

/** Фразы субтитров. Пока subs.srt читается, рендер ждёт (delayRender). */
export function useCues(): Cue[] {
  const [cues, setCues] = useState<Cue[]>(DRAFT_CUES);
  const [handle] = useState(() => (HAS_SUBS ? delayRender(`Читаем public/${SUBS_FILE}`) : null));
  useEffect(() => {
    if (handle === null) return;
    fetch(staticFile(SUBS_FILE))
      .then((r) => {
        if (!r.ok) throw new Error(`subs.srt: ${r.status}`);
        return r.text();
      })
      .then((txt) => {
        const list = parseSrt(txt);
        if (list.length) setCues(list);
      })
      .catch((err) => console.warn("subs.srt не прочитан, остаются черновые субтитры", err))
      .finally(() => continueRender(handle));
  }, [handle]);
  return cues;
}

/** Фраза на этом кадре. Пауза короче 0,4 с не открывает пустоту: фраза держится до следующей. */
function activeCue(cues: Cue[], t: number): Cue | null {
  for (let i = 0; i < cues.length; i++) {
    const c = cues[i];
    const next = cues[i + 1];
    const end = next && next.start - c.end < 0.4 ? next.start : c.end;
    if (t >= c.start && t < end) return c;
  }
  return null;
}

export const Subtitles: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const cue = activeCue(cues, frame / FPS);
  if (!cue) return null;
  const p = enter(frame, Math.round(cue.start * FPS), DUR.fast);
  // тире не остаётся одно на строке
  const text = cue.text.replace(/\s+([—–:])/g, " $1");
  return (
    <div
      style={{
        position: "absolute",
        left: SAFE.left,
        width: SAFE_W,
        top: 1300,
        height: SAFE.bottom - 1300 - 12, // низ субтитров — над запретной нижней зоной
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        backgroundColor: C.espresso, // ровная плашка: текст всегда на чистом
      }}
    >
      <div
        style={{
          fontFamily: FONT.text,
          fontWeight: 600,
          fontSize: 60,
          lineHeight: 1.2,
          color: C.paper,
          textAlign: "center",
          textWrap: "balance",
          opacity: 0.35 + 0.65 * Math.min(1, p),
          transform: `translateY(${(1 - p) * 16}px)`,
        }}
      >
        {text}
      </div>
    </div>
  );
};
