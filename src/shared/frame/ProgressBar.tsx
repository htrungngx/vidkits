import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";
import type {Palette} from "../theme";
import {PANEL_LEFT, PANEL_MAX_W, SAFE_TOP} from "./SafeZones";

/**
 * A thin bar under the platform's top UI that fills while the voice runs (§3):
 * a viewer who can see how little is left stays to the end. It fills to the
 * last word (`until`), then stays full through the outro.
 */
export const ProgressBar: React.FC<{palette: Palette; until?: number}> = ({palette, until}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const end = until ?? durationInFrames;
  const k = Math.min(1, frame / Math.max(1, end));
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, top: SAFE_TOP + 8, width: PANEL_MAX_W, height: palette.flat ? 6 : 10, borderRadius: palette.flat ? 0 : 5, background: palette.flat ? `${palette.text}33` : `${palette.surface}CC`}}>
      <div style={{width: `${k * 100}%`, height: palette.flat ? 6 : 10, borderRadius: palette.flat ? 0 : 5, background: palette.flat ? palette.text : palette.accent, boxShadow: palette.flat ? "none" : `0 0 14px ${palette.accent}`}} />
    </div>
  );
};
