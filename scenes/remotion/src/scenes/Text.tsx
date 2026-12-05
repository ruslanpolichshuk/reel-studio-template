// Надпись с абсолютной позицией: x, y — левый верхний угол строки (line-height 1).
import React from "react";
import { FONT } from "../brand";

type Props = {
  x: number;
  y: number;
  size: number;
  font?: keyof typeof FONT;
  weight?: number;
  italic?: boolean;
  color: string;
  letterSpacing?: number;
  width?: number; // если задана — текст по центру этой ширины
  opacity?: number;
  dy?: number; // сдвиг для анимации
  rotate?: number;
  children: React.ReactNode;
};

export const Text: React.FC<Props> = ({
  x, y, size, font = "text", weight = 400, italic = false, color, letterSpacing = 0, width, opacity = 1, dy = 0, rotate = 0, children,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width,
      textAlign: width ? "center" : "left",
      whiteSpace: "nowrap",
      fontFamily: FONT[font],
      fontWeight: weight,
      fontStyle: italic ? "italic" : "normal",
      fontSize: size,
      lineHeight: 1,
      letterSpacing,
      color,
      opacity: Math.max(0, Math.min(1, opacity)),
      transform: `translateY(${dy}px) rotate(${rotate}deg)`,
      transformOrigin: "left center",
    }}
  >
    {children}
  </div>
);
