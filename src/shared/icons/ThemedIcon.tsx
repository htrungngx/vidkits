import type {LucideIcon} from "lucide-react";
import React from "react";
import {interpolate} from "remotion";
import {useCurrentFrame} from "../motion/clock";
import {clamp, easeOut} from "../motion/anim";
import {FONT, type Palette} from "../theme";

export type Tone = "accent" | "soft" | "warn" | "good" | "bad" | "text" | "muted";

/** A palette role as a colour; icons never take a hex code (§6). */
export const toneColor = (p: Palette, tone: Tone) =>
  ({accent: p.accent, soft: p.accentSoft, warn: p.warn, good: p.good, bad: p.bad, text: p.text, muted: p.muted})[tone];

/**
 * The channel's one icon style (§5 "Icons and logos: one style"): a Lucide line
 * icon (ISC licence) in a palette role, on a dark glass tile with a ring and a
 * glow in the same role. Every icon in every video goes through this, so a
 * profile grid reads as one channel and an icon never looks pasted in.
 *
 * `at` pops it in on a frame (scene-relative); `dim` fades it back when another
 * element is the subject; `tile: false` draws the bare icon (inside a diagram).
 */
export const ThemedIcon: React.FC<{
  icon: LucideIcon;
  palette: Palette;
  x: number;
  y: number;
  size?: number;
  tone?: Tone;
  label?: string;
  at?: number;
  dim?: number;
  tile?: boolean;
  /** A small badge in the corner: a check, a cross, a count. */
  badge?: {icon: LucideIcon; tone: Tone; at?: number};
}> = ({icon: Icon, palette, x, y, size = 220, tone = "accent", label, at = -1, dim = 0, tile = true, badge}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 7, at + 11], [0, 1.1, 1], {...clamp, easing: easeOut});
  const c = toneColor(palette, tone);
  const iconSize = tile ? size * 0.52 : size;
  const b = badge ? (badge.at === undefined || badge.at < 0 ? 1 : interpolate(frame, [badge.at, badge.at + 8], [0, 1], {...clamp, easing: easeOut})) : 0;
  const bc = badge ? toneColor(palette, badge.tone) : c;
  const BadgeIcon = badge?.icon;
  return (
    <div style={{position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${k})`, opacity: 1 - dim * 0.65}}>
      {tile ? (
        <div
          style={
            palette.flat
              ? // flat: a solid tile, square corners softened, no border, no glow
                {position: "absolute", inset: 0, borderRadius: size * 0.14, background: palette.surface}
              : {
                  position: "absolute",
                  inset: 0,
                  borderRadius: size * 0.26,
                  background: `linear-gradient(155deg, ${palette.surface}, ${palette.deep})`,
                  border: `3px solid ${c}AA`,
                  boxShadow: `0 0 ${size * 0.22}px ${c}55, inset 0 1px 0 rgba(255,255,255,0.08)`,
                }
          }
        />
      ) : null}
      <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", filter: palette.flat ? "none" : `drop-shadow(0 0 ${size * 0.06}px ${c}AA)`}}>
        <Icon size={iconSize} color={c} strokeWidth={palette.flat ? 2 : 2.25} absoluteStrokeWidth={false} />
      </div>
      {BadgeIcon && b > 0 ? (
        <div
          style={{
            position: "absolute",
            right: -size * 0.1,
            top: -size * 0.1,
            width: size * 0.38,
            height: size * 0.38,
            borderRadius: size * 0.19,
            background: palette.flat ? bc : palette.deep,
            border: palette.flat ? "none" : `3px solid ${bc}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${b})`,
          }}
        >
          <BadgeIcon size={size * 0.22} color={palette.flat ? palette.bg : bc} strokeWidth={3} />
        </div>
      ) : null}
      {label ? (
        <div style={{position: "absolute", left: -size * 0.5, right: -size * 0.5, top: size + size * 0.08, textAlign: "center", fontFamily: palette.flat ? FONT.display : FONT.sans, fontWeight: palette.flat ? 700 : 800, fontSize: Math.max(30, size * 0.17), color: palette.text, textShadow: palette.flat ? "none" : "0 2px 10px rgba(0,0,0,0.7)"}}>
          {label}
        </div>
      ) : null}
    </div>
  );
};
