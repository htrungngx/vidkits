import React from "react";
import {interpolate} from "remotion";
import {PANEL_LEFT, STAGE_TOP} from "../frame/SafeZones";
import {clamp, easeOut} from "../motion/anim";
import {useCurrentFrame} from "../motion/clock";
import {FONT} from "../theme";

/**
 * The diorama's data callout (docs/visuals/3d-diorama.md): one solid dark box at the top
 * of the stage, a big line and a short line, from `at` to `out` (beats, scene-relative).
 * Flat style: sentence case, no glow.
 */
export const Callout: React.FC<{big: string; small?: string; at: number; out?: number; accent?: string}> = ({big, small, at, out = Infinity, accent = "#FFB48F"}) => {
  const frame = useCurrentFrame();
  if (frame < at || frame >= out) return null;
  const k = interpolate(frame, [at, at + 8], [0, 1], {...clamp, easing: easeOut});
  const o = out === Infinity ? 1 : interpolate(frame, [out - 6, out], [1, 0], clamp);
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, top: STAGE_TOP + 30, opacity: k * o, background: "#16181A", color: "#FFFFFF", padding: "20px 30px", fontFamily: FONT.display}}>
      <div style={{fontSize: 70, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1}}>{big}</div>
      {small ? <div style={{fontSize: 32, fontWeight: 500, color: accent, marginTop: 8}}>{small}</div> : null}
    </div>
  );
};
