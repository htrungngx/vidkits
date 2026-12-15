import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {useFormat} from "../format";
import {clamp, easeOut} from "../motion/anim";
import {useCurrentFrame} from "../motion/clock";
import {FONT} from "../theme";
import {projectToScreen} from "../three/cameraPath";
import {toCamPose, type PoseFn, type V3} from "./camera";

/**
 * Labels pinned to things in a diorama ("copy 1", "session"): a small flat tag with a
 * stem down to a 3D point, projected through the same directed camera as the canvas,
 * so it stays on its object while the camera moves. Sentence case, no tracking (§6).
 * Render it next to <Diorama> (it is HTML, not WebGL). Times are beats.
 */
export type TagSpec = {
  /** World point the stem ends on (fixed, or moving with a traveller). */
  p: V3 | ((beat: number) => V3);
  text: string;
  from: number;
  to?: number;
  tone?: "ink" | "good" | "bad" | "info";
  /** Night look: false keeps the text's own case (hashes, file names). */
  caps?: boolean;
};

const DOTS = {ink: "#E8EEF3", good: "#3EE6A8", bad: "#FF4A55", info: "#38D6FF"} as const;

const TONES = {
  ink: {bg: "#FFFFFF", fg: "#16181A"},
  good: {bg: "#0E7A55", fg: "#FFFFFF"},
  bad: {bg: "#D93A2B", fg: "#FFFFFF"},
  info: {bg: "#1F5FA8", fg: "#FFFFFF"},
} as const;

/** Tags keep out of the callout box (top) and the captions (bottom). */
const TOP = 520;
const BOTTOM = 1480;

export const Tags: React.FC<{camera: PoseFn; tags: readonly TagSpec[]; look?: "day" | "night"; top?: number; bottom?: number}> = ({camera, tags, look = "day", top = TOP, bottom = BOTTOM}) => {
  const beat = useCurrentFrame();
  const {w, h, safe} = useFormat();
  const pose = toCamPose(camera(beat));
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {tags.map((t, i) => {
        if (beat < t.from || (t.to !== undefined && beat >= t.to)) return null;
        const p = typeof t.p === "function" ? t.p(beat) : t.p;
        const s = projectToScreen(pose, p, w, h);
        if (!s.onScreen || s.y < top || s.y > bottom) return null;
        const k = interpolate(beat, [t.from, t.from + 7], [0, 1], {...clamp, easing: easeOut});
        const o = t.to === undefined ? 1 : interpolate(beat, [t.to - 5, t.to], [1, 0], clamp);
        const c = TONES[t.tone ?? "ink"];
        const half = (t.text.length * 40 * 0.56 + 36) / 2 + 24; // estimated tag width, so a wide tag never runs off the edge
        // inside the safe box (§7): the panel's left edge, and the button column on the right
        const left = safe.panelLeft;
        const right = (y: number) => Math.min(safe.panelLeft + safe.panelMaxW, safe.rail && y >= safe.rail.fromY ? safe.rail.x : w - 24);
        const x = Math.min(right(s.y - 90) - half + 24, Math.max(left + half - 24, s.x));
        if (look === "night") {
          // night-hud: a dark translucent chip, a signal dot, tracked caps (instrument label), a thin stem
          const nhalf = (t.text.length * 19 + 90) / 2;
          const nx = Math.min(right(s.y - 90) - nhalf, Math.max(left + nhalf, s.x));
          return (
            <div key={i} style={{position: "absolute", left: nx, top: s.y, transform: `translate(-50%, -100%) translateY(${(1 - k) * 12}px)`, opacity: k * o, display: "flex", flexDirection: "column", alignItems: "center"}}>
              <div style={{display: "flex", alignItems: "center", gap: 12, background: "rgba(10,16,23,0.82)", border: "1.5px solid rgba(255,255,255,0.12)", borderRadius: 14, color: "#E8EEF3", fontFamily: FONT.display, fontSize: 30, fontWeight: 700, letterSpacing: t.caps === false ? 0.5 : 2.5, textTransform: t.caps === false ? "none" : "uppercase", padding: "10px 20px", whiteSpace: "nowrap"}}>
                <div style={{width: 14, height: 14, borderRadius: 7, background: DOTS[t.tone ?? "ink"]}} />
                {t.text}
              </div>
              <div style={{width: 2, height: 40, background: "rgba(232,238,243,0.5)"}} />
            </div>
          );
        }
        return (
          <div key={i} style={{position: "absolute", left: x, top: s.y, transform: `translate(-50%, -100%) translateY(${(1 - k) * 14}px)`, opacity: k * o, display: "flex", flexDirection: "column", alignItems: "center"}}>
            <div style={{background: c.bg, color: c.fg, fontFamily: FONT.display, fontSize: 40, fontWeight: 700, padding: "8px 18px", whiteSpace: "nowrap"}}>{t.text}</div>
            <div style={{width: 3, height: 34, background: c.bg}} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
