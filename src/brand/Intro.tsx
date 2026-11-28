import {AudioLines, Clapperboard, FileSearch, Film, PenLine, Upload} from "lucide-react";
import type {LucideIcon} from "lucide-react";
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThemedIcon} from "../shared/icons/ThemedIcon";
import {PALETTES} from "../shared/palettes";
import {clamp, easeOut} from "../shared/motion/anim";
import {FONT} from "../shared/theme";

/**
 * The README intro (docs/assets/intro.gif): minimal, futuristic, loops cleanly.
 * Not a video in the pipeline (no voice, no palette rotation). Render with
 * `bun run intro`. 1200×600, 30 fps, 7 s.
 */
export const INTRO = {w: 1200, h: 600, fps: 30, frames: 210};

const P = PALETTES.violet;
const CYAN = PALETTES.ocean.accent;

const STEPS: {icon: LucideIcon; label: string}[] = [
  {icon: FileSearch, label: "facts"},
  {icon: PenLine, label: "script"},
  {icon: AudioLines, label: "voice"},
  {icon: Clapperboard, label: "scenes"},
  {icon: Film, label: "render"},
  {icon: Upload, label: "upload"},
];

/** Perspective grid floor + a scanline: the "futuristic" layer, kept faint. */
const Grid: React.FC<{k: number}> = ({k}) => {
  const frame = useCurrentFrame();
  const scan = (frame * 6) % (INTRO.h + 200) - 100;
  return (
    <AbsoluteFill style={{opacity: k}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, ${P.surface} 0%, ${P.bg} 62%, #05040A 100%)`}} />
      <div
        style={{
          position: "absolute",
          left: -300,
          right: -300,
          top: INTRO.h * 0.55,
          height: INTRO.h,
          transform: "perspective(500px) rotateX(62deg)",
          transformOrigin: "50% 0%",
          backgroundImage: `linear-gradient(${P.accent}33 1px, transparent 1px), linear-gradient(90deg, ${P.accent}33 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          backgroundPosition: "0 0",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 75%)",
        }}
      />
      <div style={{position: "absolute", left: 0, right: 0, top: scan, height: 2, background: `linear-gradient(90deg, transparent, ${CYAN}55, transparent)`}} />
    </AbsoluteFill>
  );
};

/** The wordmark types in letter by letter with a cursor. */
const Wordmark: React.FC = () => {
  const frame = useCurrentFrame();
  const text = "vidkits";
  const n = Math.min(text.length, Math.max(0, Math.floor((frame - 8) / 3)));
  const cursorOn = Math.floor(frame / 8) % 2 === 0 || n < text.length;
  const lift = interpolate(frame, [40, 60], [0, -70], {...clamp, easing: easeOut});
  const scale = interpolate(frame, [40, 60], [1, 0.62], {...clamp, easing: easeOut});
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: INTRO.h / 2 - 70 + lift, textAlign: "center", transform: `scale(${scale})`}}>
      <span style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: 120, letterSpacing: -2, color: "#FFFFFF", textShadow: `0 0 30px ${P.accent}AA, 0 0 2px #fff`}}>
        {text.slice(0, n)}
      </span>
      <span style={{display: "inline-block", width: 10, height: 100, marginLeft: 8, verticalAlign: "-8px", background: CYAN, opacity: cursorOn ? 1 : 0, boxShadow: `0 0 16px ${CYAN}`}} />
    </div>
  );
};

/** The pipeline: six steps light up as a pulse runs through them. */
const Pipeline: React.FC = () => {
  const frame = useCurrentFrame();
  const t0 = 62;
  const span = 84;
  const show = interpolate(frame, [52, 64], [0, 1], clamp);
  const head = interpolate(frame, [t0, t0 + span], [0, 1], {...clamp, easing: easeOut});
  const size = 104;
  const left = 150;
  const right = INTRO.w - 150;
  const gap = (right - left) / (STEPS.length - 1);
  const y = INTRO.h / 2 + 50;
  return (
    <div style={{opacity: show}}>
      <div style={{position: "absolute", left, top: y - 2, width: right - left, height: 4, borderRadius: 2, background: `${P.muted}33`}} />
      <div style={{position: "absolute", left, top: y - 2, width: (right - left) * head, height: 4, borderRadius: 2, background: `linear-gradient(90deg, ${CYAN}, ${P.accent})`, boxShadow: `0 0 14px ${P.accent}`}} />
      {STEPS.map((s, i) => {
        const x = left + i * gap;
        const lit = head * (STEPS.length - 1) >= i - 0.02;
        return (
          <React.Fragment key={s.label}>
            <ThemedIcon icon={s.icon} palette={P} x={x} y={y} size={size} tone={lit ? (i === STEPS.length - 1 ? "good" : "accent") : "muted"} dim={lit ? 0 : 0.55} />
            <div style={{position: "absolute", left: x - 80, width: 160, top: y + size / 2 + 14, textAlign: "center", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 22, letterSpacing: 2, color: lit ? "#FFFFFF" : P.muted}}>
              {s.label}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** The end line: what you type, and what you get. */
const Tagline: React.FC = () => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [150, 164], [0, 1], {...clamp, easing: easeOut});
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: INTRO.h - 92, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 12}px)`}}>
      <span style={{fontFamily: "ui-monospace, Menlo, monospace", fontSize: 26, color: P.muted}}>"make a video about DNS"</span>
      <span style={{fontFamily: FONT.sans, fontSize: 26, color: CYAN, margin: "0 18px"}}>→</span>
      <span style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 26, color: "#FFFFFF"}}>a narrated, fact-checked short</span>
    </div>
  );
};

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  // Fade in from black and back out, so the GIF loops without a jump.
  const fade = Math.min(interpolate(frame, [0, 10], [0, 1], clamp), interpolate(frame, [durationInFrames - 14, durationInFrames - 1], [1, 0], clamp));
  return (
    <AbsoluteFill style={{background: "#05040A"}}>
      <AbsoluteFill style={{opacity: fade}}>
        <Grid k={1} />
        <Wordmark />
        <Pipeline />
        <Tagline />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
