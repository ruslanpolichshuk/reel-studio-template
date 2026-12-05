// Весь рилс: 5 сцен по таймингу, субтитры, голос и музыка.
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { C } from "./brand";
import { HAS_MUSIC, HAS_VOICE, MUSIC_FILE, MUSIC_VOLUME, VOICE_FILE } from "./config";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Card } from "./scenes/Scene2Card";
import { Scene3Price } from "./scenes/Scene3Price";
import { Scene4Map } from "./scenes/Scene4Map";
import { Scene5Logo } from "./scenes/Scene5Logo";
import { Subtitles, useCues } from "./Subtitles";
import { buildTimeline } from "./timeline";

export const SaryarqaReel: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const cues = useCues();
  const tl = buildTimeline(cues); // начало сцен — из тайминга голоса (subs.srt) или из раскадровки
  const s = tl.starts;
  const end = (i: number) => (i < 4 ? s[i + 1] : durationInFrames);
  const len = (i: number) => end(i) - s[i];

  return (
    <AbsoluteFill style={{ backgroundColor: C.espresso }}>
      <Sequence from={s[0]} durationInFrames={len(0)} name="1 · Крючок">
        <Scene1Hook len={len(0)} />
      </Sequence>
      <Sequence from={s[1]} durationInFrames={len(1)} name="2 · Карточка">
        <Scene2Card len={len(1)} />
      </Sequence>
      <Sequence from={s[2]} durationInFrames={len(2)} name="3 · Цена">
        <Scene3Price len={len(2)} priceAt={tl.priceAt - s[2]} />
      </Sequence>
      <Sequence from={s[3]} durationInFrames={len(3)} name="4 · Карта">
        <Scene4Map len={len(3)} hoursAt={tl.hoursAt - s[3]} />
      </Sequence>
      <Sequence from={s[4]} durationInFrames={len(4)} name="5 · Логотип">
        <Scene5Logo />
      </Sequence>

      <Subtitles cues={cues} />

      {HAS_VOICE && <Html5Audio src={staticFile(VOICE_FILE)} />}
      {HAS_MUSIC && (
        <Html5Audio
          src={staticFile(MUSIC_FILE)}
          loop
          volume={(f) =>
            interpolate(f, [0, 15, durationInFrames - 20, durationInFrames], [0, MUSIC_VOLUME, MUSIC_VOLUME, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      )}
    </AbsoluteFill>
  );
};
