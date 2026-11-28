import React from "react";
import {interpolate} from "remotion";
import {useCurrentFrame} from "../motion/clock";
import {clamp, easeOut} from "../motion/anim";
import {FONT, type Palette} from "../theme";

/**
 * A small label tag: a kicker, a source line, a date, "not to scale". Keep it
 * under `kickerMaxChars`. Position it yourself, inside the safe area.
 */
export const Chip: React.FC<{
  label: string;
  palette: Palette;
  at?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({label, palette, at = 0, color, style}) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + 10], [0, 1], {...clamp, easing: easeOut});
  return (
    <div
      style={{
        position: "absolute",
        display: "inline-block",
        padding: "12px 24px",
        borderRadius: palette.flat ? 12 : 999,
        background: palette.flat ? palette.surface : `${palette.deep}E6`,
        border: palette.flat ? "none" : `2px solid ${color ?? palette.accent}`,
        color: color ?? palette.accent,
        fontFamily: palette.flat ? FONT.display : FONT.sans,
        fontWeight: palette.flat ? 700 : 800,
        fontSize: palette.flat ? 34 : 30,
        letterSpacing: palette.flat ? 0 : 2,
        textTransform: palette.flat ? "none" : "uppercase",
        whiteSpace: "nowrap",
        opacity: k,
        transform: `translateY(${(1 - k) * 16}px)`,
        ...style,
      }}
    >
      {label}
    </div>
  );
};
