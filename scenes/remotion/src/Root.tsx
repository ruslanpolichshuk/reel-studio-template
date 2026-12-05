import React from "react";
import { Composition } from "remotion";
import { H, W } from "./brand";
import { DURATION_FRAMES, FPS } from "./config";
import { loadBrandFonts } from "./fonts";
import { SaryarqaReel } from "./SaryarqaReel";

loadBrandFonts();

export const RemotionRoot: React.FC = () => (
  <Composition id="SaryarqaReel" component={SaryarqaReel} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />
);
