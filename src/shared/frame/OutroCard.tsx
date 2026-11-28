import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {useCurrentFrame} from "../motion/clock";
import {clamp, easeOut} from "../motion/anim";
import {FONT, type Palette} from "../theme";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "./SafeZones";

export type Outro = {
  /** The call to action, e.g. "Follow for part 2". */
  cta?: string;
  /** The open loop: what the next video is about, e.g. "SSD vs HDD". */
  next?: string;
};

/**
 * The outro card (§1, §5 Endings): it plays in the silent hold after the share
 * line, over a dimmed last frame. A follow prompt plus a teaser for the next
 * video, so the end opens a loop instead of closing the app. No logo, no
 * @handle (the platform already shows the account). Rendered by ShortsTemplate
 * from `from` (absolute frame of the last word's end) to the end of the video.
 */
export const OutroCard: React.FC<{outro: Outro; palette: Palette}> = ({outro, palette}) => {
  const frame = useCurrentFrame();
  const dim = interpolate(frame, [0, 8], [0, 0.9], clamp);
  const k = interpolate(frame, [2, 14], [0, 1], {...clamp, easing: easeOut});
  const k2 = interpolate(frame, [12, 24], [0, 1], {...clamp, easing: easeOut});
  const bob = Math.sin(frame / 5) * 8;
  if (palette.flat) {
    // flat: type does the work. A solid ground, "Follow" set large, the next topic as the payoff of the end.
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{background: palette.bg, opacity: interpolate(frame, [0, 6], [0, 1], clamp)}} />
        <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top: STAGE_TOP + 160, fontFamily: FONT.display, color: palette.text, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
          <div style={{fontSize: 150, fontWeight: 800, letterSpacing: -4, lineHeight: 1}}>Follow</div>
          <div style={{marginTop: 18, fontSize: 48, fontWeight: 500, color: palette.muted}}>{outro.cta ?? "for more tech in 60 seconds"}</div>
          {outro.next ? (
            <div style={{marginTop: 120, opacity: k2, transform: `translateY(${(1 - k2) * 24}px)`}}>
              <div style={{height: 6, width: 120 * k2, background: palette.accent, marginBottom: 28}} />
              <div style={{fontSize: 44, fontWeight: 500, color: palette.muted}}>Next</div>
              <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -2, lineHeight: 1.02, color: palette.text}}>{outro.next}</div>
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: palette.bg, opacity: dim}} />
      <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top: STAGE_TOP + 180, textAlign: "center", fontFamily: FONT.sans}}>
        <div
          style={{
            display: "inline-block",
            padding: "22px 54px",
            borderRadius: 999,
            background: palette.accent,
            color: palette.bg,
            fontSize: 84,
            fontWeight: 900,
            letterSpacing: 2,
            transform: `scale(${0.6 + 0.4 * k}) translateY(${bob * k}px)`,
            opacity: k,
            boxShadow: `0 0 60px ${palette.accent}88`,
          }}
        >
          FOLLOW
        </div>
        <div style={{marginTop: 26, fontSize: 52, fontWeight: 800, color: palette.text, opacity: k}}>{outro.cta ?? "for more tech in 60 seconds"}</div>
        {outro.next ? (
          <div style={{marginTop: 90, opacity: k2, transform: `translateY(${(1 - k2) * 30}px)`}}>
            <div style={{fontSize: 40, fontWeight: 800, letterSpacing: 4, color: palette.muted}}>NEXT</div>
            <div style={{fontSize: 96, fontWeight: 900, color: palette.warn, lineHeight: 1.05}}>{outro.next}</div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
