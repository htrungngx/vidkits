import React from "react";
import {interpolate} from "remotion";
import {clamp, easeOut} from "../motion/anim";
import {useCurrentFrame} from "../motion/clock";
import type {Palette} from "../theme";
import {FONT} from "../theme";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "./SafeZones";

export type Series = {day: number; of: number; name: string};

/**
 * The series intro ("Day 6 of 20"): a flat card in the video's palette at the top of
 * the stage, with one square per episode (done, today, still to come). Shown while the
 * voice says the intro line, from `at` to `out` (beats, relative to the scene).
 * Set `series` in video.json; the scene places the card.
 */
export const SeriesCard: React.FC<{series: Series; palette: Palette; at?: number; out: number}> = ({series, palette: p, at = 0, out}) => {
  const frame = useCurrentFrame();
  if (frame < at || frame >= out) return null;
  const k = interpolate(frame, [at, at + 9], [0, 1], {...clamp, easing: easeOut});
  const o = interpolate(frame, [out - 7, out], [1, 0], clamp);
  const today = interpolate(frame, [at + 8, at + 16], [0.4, 1], {...clamp, easing: easeOut});
  const size = Math.min(26, Math.floor((PANEL_MAX_W - 60 - (series.of - 1) * 6) / series.of));
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, top: STAGE_TOP + 30, opacity: k * o, transform: `translateY(${(1 - k) * 24}px)`, background: p.bg, color: p.text, padding: "26px 30px 30px", fontFamily: FONT.display}}>
      <div style={{fontSize: 30, fontWeight: 600, color: p.muted}}>{series.name}</div>
      <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05}}>
        Day {series.day} <span style={{color: p.muted}}>of {series.of}</span>
      </div>
      <div style={{display: "flex", gap: 6, marginTop: 18}}>
        {Array.from({length: series.of}, (_, i) => {
          const d = i + 1;
          const fill = d < series.day ? p.text : d === series.day ? p.accentSoft : p.deep;
          return <div key={i} style={{width: size, height: size, background: fill, transform: d === series.day ? `scale(${today})` : undefined}} />;
        })}
      </div>
    </div>
  );
};
