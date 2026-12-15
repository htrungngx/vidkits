import React from "react";
import {interpolate} from "remotion";
import {useFormat} from "../format";
import {clamp, easeOut} from "../motion/anim";
import {useCurrentFrame} from "../motion/clock";
import {FONT} from "../theme";
import {NIGHT} from "../diorama/props";

/**
 * night-hud (docs/visuals/night-hud.md): the status bar that stays on screen all video,
 * a state metric (● LIVE / ○ CUT) and a number metric, with a scope chip under it.
 * The caller computes the values from the beat (words in voice.json), so every change
 * sits on the word that causes it. Times are beats (30/s).
 */
export type StateMetric = {label: string; on: boolean; onText: string; offText: string; flippedAt?: number};
export type NumberMetric = {label: string; value: string; unit?: string; color?: string; bumpedAt?: number; chevron?: boolean};

const LABEL: React.CSSProperties = {fontSize: 22, fontWeight: 700, letterSpacing: 3, color: NIGHT.dim, textTransform: "uppercase"};

/** A flash 0..1 that decays over ~12 beats after `at`. */
const flash = (beat: number, at?: number) => (at === undefined || beat < at ? 0 : Math.max(0, 1 - (beat - at) / 12));

export const Chip: React.FC<{text: string; dot?: string; style?: React.CSSProperties}> = ({text, dot, style}) => (
  <div style={{display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(10,16,23,0.82)", border: "1.5px solid rgba(255,255,255,0.12)", borderRadius: 999, color: "#C9D3DC", fontFamily: FONT.display, fontSize: 24, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", padding: "8px 20px", whiteSpace: "nowrap", ...style}}>
    {dot ? <div style={{width: 12, height: 12, borderRadius: 6, background: dot}} /> : null}
    {text}
  </div>
);

export const Hud: React.FC<{state: StateMetric; num: NumberMetric; chip?: string; at?: number}> = ({state, num, chip, at = 0}) => {
  const beat = useCurrentFrame();
  const {safe} = useFormat();
  if (beat < at) return null;
  const k = interpolate(beat, [at, at + 9], [0, 1], {...clamp, easing: easeOut});
  const fs = flash(beat, state.flippedAt);
  const fn = flash(beat, num.bumpedAt);
  const dot = state.on ? NIGHT.cyan : "transparent";
  return (
    <div style={{position: "absolute", left: safe.panelLeft, top: safe.top + 24, width: safe.panelMaxW, opacity: k, transform: `translateY(${(1 - k) * -16}px)`, fontFamily: FONT.display}}>
      <div style={{display: "flex", alignItems: "stretch", background: "rgba(12,18,25,0.88)", border: "1.5px solid rgba(255,255,255,0.10)", borderRadius: 22, padding: "16px 26px", gap: 28}}>
        <div style={{minWidth: 230}}>
          <div style={LABEL}>{state.label}</div>
          <div style={{display: "flex", alignItems: "center", gap: 14, marginTop: 4}}>
            <div style={{width: 22, height: 22, borderRadius: 11, background: dot, border: state.on ? "none" : `3px solid ${NIGHT.dim}`, boxShadow: state.on ? `0 0 18px ${NIGHT.cyan}` : "none"}} />
            <div style={{fontSize: 52, fontWeight: 800, letterSpacing: 1, color: state.on ? "#FFFFFF" : `rgba(255,${Math.round(255 - 180 * fs)},${Math.round(255 - 170 * fs)},1)`}}>{state.on ? state.onText : state.offText}</div>
          </div>
        </div>
        <div style={{width: 1.5, background: "rgba(255,255,255,0.12)"}} />
        <div style={{flex: 1}}>
          <div style={LABEL}>{num.label}</div>
          <div style={{display: "flex", alignItems: "baseline", gap: 12, marginTop: 4}}>
            <div style={{fontSize: 60, fontWeight: 800, color: num.color ?? NIGHT.amber, transform: `scale(${1 + fn * 0.18})`, transformOrigin: "0% 70%", lineHeight: 1}}>{num.value}</div>
            {num.unit ? <div style={{fontSize: 28, fontWeight: 600, color: "#C9D3DC"}}>{num.unit}</div> : null}
          </div>
        </div>
        {num.chevron ? <div style={{alignSelf: "center", fontSize: 40, fontWeight: 800, color: NIGHT.amber, lineHeight: 0.6}}>⌃<br />⌃</div> : null}
      </div>
      {chip ? <Chip text={chip} style={{marginTop: 14}} /> : null}
    </div>
  );
};

/** One data panel at a time, under the HUD, from `at` to `out` (beats). */
export const StatPanel: React.FC<{at: number; out?: number; title?: string; children: React.ReactNode; top?: number}> = ({at, out = Infinity, title, children, top}) => {
  const beat = useCurrentFrame();
  const {safe} = useFormat();
  if (beat < at || beat >= out) return null;
  const k = interpolate(beat, [at, at + 8], [0, 1], {...clamp, easing: easeOut});
  const o = out === Infinity ? 1 : interpolate(beat, [out - 6, out], [1, 0], clamp);
  return (
    <div style={{position: "absolute", left: safe.panelLeft, top: top ?? safe.top + 250, width: safe.panelMaxW, opacity: k * o, transform: `translateY(${(1 - k) * 18}px)`, background: "rgba(12,18,25,0.9)", border: "1.5px solid rgba(255,255,255,0.10)", borderRadius: 22, padding: "22px 28px", fontFamily: FONT.display, color: "#FFFFFF", boxSizing: "border-box"}}>
      {title ? <div style={{...LABEL, textAlign: "center", marginBottom: 16}}>{title}</div> : null}
      {children}
    </div>
  );
};

/** A big number with its unit and a label under it (the closing tally, a head start). */
export const BigStat: React.FC<{value: string; unit?: string; label: string; color?: string; size?: number}> = ({value, unit, label, color = NIGHT.amber, size = 120}) => (
  <div style={{textAlign: "center", flex: 1}}>
    <div style={{fontSize: size, fontWeight: 800, color, lineHeight: 1, letterSpacing: -2}}>
      {value}
      {unit ? <span style={{fontSize: 48, marginLeft: 8}}>{unit}</span> : null}
    </div>
    <div style={{...LABEL, color: "#C9D3DC", marginTop: 10}}>{label}</div>
  </div>
);

/** A grid of small cells, each coloured by the caller (empty, counted, done). */
export const CellGrid: React.FC<{n: number; cols: number; color: (i: number) => string | null; label?: (i: number) => string}> = ({n, cols, color, label}) => (
  <div style={{display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10}}>
    {Array.from({length: n}, (_, i) => {
      const c = color(i);
      return (
        <div key={i} style={{height: 64, borderRadius: 10, border: `2px solid ${c ?? "rgba(255,255,255,0.14)"}`, background: c ? `${c}33` : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, letterSpacing: 1.5, color: c ?? NIGHT.dim}}>
          {label ? label(i) : null}
        </div>
      );
    })}
  </div>
);

/**
 * A terminal panel: real commands only (`$ git push`), then plain result rows such as
 * `git log --oneline` lines. Never invent a tool's output wording (night-hud.md rule 10).
 * Each line appears at its own beat; commands type out over ~10 beats.
 */
export type TermLine = {text: string; at: number; color?: string; cmd?: boolean};
export const Terminal: React.FC<{at: number; out?: number; title: string; lines: readonly TermLine[]; top?: number}> = ({at, out, title, lines, top}) => {
  const beat = useCurrentFrame();
  return (
    <StatPanel at={at} out={out} top={top}>
      <div style={{...LABEL, marginBottom: 12}}>{title}</div>
      <div style={{fontFamily: FONT.data, fontSize: 30, lineHeight: 1.45}}>
        {lines.map((l, i) => {
          if (beat < l.at) return null;
          const shown = l.cmd ? Math.ceil(l.text.length * Math.min(1, (beat - l.at) / 10)) : l.text.length;
          return (
            <div key={i} style={{color: l.color ?? (l.cmd ? "#FFFFFF" : "#C9D3DC"), whiteSpace: "pre"}}>
              {l.cmd ? <span style={{color: NIGHT.cyan}}>$ </span> : null}
              {l.text.slice(0, shown)}
            </div>
          );
        })}
      </div>
    </StatPanel>
  );
};
