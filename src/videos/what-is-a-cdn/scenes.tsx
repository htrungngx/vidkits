import {FileCode, MessageCircle, Palette as PaletteIcon, ShieldCheck, Snail, Zap} from "lucide-react";
import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "../../shared/frame/SafeZones";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {ThemedIcon} from "../../shared/icons/ThemedIcon";
import {WORLD_LAND, WORLD_VIEWBOX, worldXY} from "../../shared/map/data/world-land";
import {clamp, easeOut, ramp} from "../../shared/motion/anim";
import {useCurrentFrame} from "../../shared/motion/clock";
import {FONT, type Palette} from "../../shared/theme";
import {wordFrame} from "../../shared/timings";

/**
 * What is a CDN?, flow H, flat design (pine), 60 fps (scenes in 30 fps beats).
 * One picture: a flat world map (Natural Earth, public domain, s-0802). You (accent
 * dot) in Southeast Asia, the site's own server (ink dot) across the Pacific; the
 * CDN's copies are unlabeled dots, placed for illustration only, not any provider's
 * real locations. Facts: f-0801..f-0805 (MDN).
 */
const MAP_W = 1200;
const MAP_X = -60; // crops 18° of ocean at each side; every point used stays in frame
const MAP_H = (MAP_W * WORLD_VIEWBOX.h) / WORLD_VIEWBOX.w;
const MAP_TOP = STAGE_TOP + 230;
const toPx = (lon: number, lat: number) => {
  const {x, y} = worldXY(lon, lat);
  return {x: MAP_X + (x / WORLD_VIEWBOX.w) * MAP_W, y: MAP_TOP + (y / WORLD_VIEWBOX.h) * MAP_H};
};
const YOU = toPx(106.7, 10.8);
const ORIGIN = toPx(-77.5, 39);
/** Illustrative copy locations (not any real provider's). */
const EDGES = [
  [103.8, 1.4],
  [139.7, 35.7],
  [72.9, 19.1],
  [151.2, -33.9],
  [8.7, 50.1],
  [-0.1, 51.5],
  [28, -26.2],
  [-46.6, -23.5],
  [-118.2, 34],
].map(([lon, lat]) => toPx(lon, lat));
const NEAREST = EDGES[0];

/** Quadratic arc between two points, lifted by `lift` px; `t` 0..1 gives the point along it. */
const arc = (a: {x: number; y: number}, b: {x: number; y: number}, lift: number) => {
  const c = {x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - lift};
  const at = (t: number) => ({x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t ** 2 * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t ** 2 * b.y});
  return {d: `M${a.x},${a.y} Q${c.x},${c.y} ${b.x},${b.y}`, at};
};
const LONG = arc(YOU, ORIGIN, 260);
const SHORT = arc(YOU, NEAREST, 60);

const World: React.FC<{palette: Palette}> = ({palette}) => (
  <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${WORLD_VIEWBOX.w} ${WORLD_VIEWBOX.h}`} style={{position: "absolute", left: MAP_X, top: MAP_TOP}}>
    <path d={WORLD_LAND} fill={palette.surface} />
  </svg>
);

const Dot: React.FC<{p: {x: number; y: number}; color: string; r?: number; at?: number; ring?: number; palette: Palette}> = ({p, color, r = 12, at = -1, ring = -1, palette}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 8], [0, 1], {...clamp, easing: easeOut});
  const ringK = ring >= 0 ? ramp(frame, ring, 24) : 0;
  return (
    <>
      {ring >= 0 && ringK > 0 && ringK < 1 ? (
        <div style={{position: "absolute", left: p.x - r - 40 * ringK, top: p.y - r - 40 * ringK, width: (r + 40 * ringK) * 2, height: (r + 40 * ringK) * 2, borderRadius: "50%", border: `3px solid ${color}`, opacity: 1 - ringK}} />
      ) : null}
      <div style={{position: "absolute", left: p.x - r * k, top: p.y - r * k, width: r * 2 * k, height: r * 2 * k, borderRadius: "50%", background: color, boxShadow: `0 0 0 4px ${palette.bg}`}} />
    </>
  );
};

/** A path drawn on, plus a packet travelling it between `from` and `to` (beats); `back` returns it. */
const Trip: React.FC<{path: ReturnType<typeof arc>; color: string; palette: Palette; from: number; to: number; back?: [number, number]; dashed?: boolean}> = ({path, color, palette, from, to, back, dashed}) => {
  const frame = useCurrentFrame();
  const animated = to > from;
  const go = animated ? interpolate(frame, [from, to], [0, 1], {...clamp, easing: easeOut}) : 1;
  const ret = back ? interpolate(frame, back, [1, 0], {...clamp, easing: easeOut}) : 1;
  const t = back && frame >= back[0] ? ret : go;
  const moving = animated && frame >= from && (back ? frame <= back[1] : frame <= to);
  const pkt = path.at(t);
  return (
    <>
      <svg width={1080} height={1920} style={{position: "absolute", left: 0, top: 0}}>
        <path d={path.d} fill="none" stroke={color} strokeWidth={4} strokeDasharray={dashed ? "14 12" : undefined} strokeLinecap="round" />
      </svg>
      {moving ? <div style={{position: "absolute", left: pkt.x - 14, top: pkt.y - 14, width: 28, height: 28, borderRadius: 6, background: color, border: `4px solid ${palette.bg}`}} /> : null}
    </>
  );
};

/** Left-aligned display line (not a centred head, not tracked capitals). */
const Head: React.FC<{text: string; palette: Palette; at?: number; size?: number; top?: number; color?: string}> = ({text, palette, at = -1, size = 92, top = STAGE_TOP + 20, color}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 10], [0, 1], {...clamp, easing: easeOut});
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top, fontFamily: FONT.display, fontWeight: 800, fontSize: size, letterSpacing: -2.5, lineHeight: 1.02, color: color ?? palette.text, opacity: k, transform: `translateY(${(1 - k) * 18}px)`}}>
      {text}
    </div>
  );
};

/** A plain bar whose length is the trip, to scale between the two arcs. */
const TripBar: React.FC<{label: string; frac: number; at: number; y: number; color: string; palette: Palette}> = ({label, frac, at, y, color, palette}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const k = interpolate(frame, [at, at + 18], [0, 1], {...clamp, easing: easeOut});
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, top: y, width: PANEL_MAX_W}}>
      <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: 38, color: palette.muted, marginBottom: 10}}>{label}</div>
      <div style={{height: 22, width: PANEL_MAX_W * frac * k, background: color}} />
    </div>
  );
};
const dist = (a: {x: number; y: number}, b: {x: number; y: number}) => Math.hypot(a.x - b.x, a.y - b.y);
const SHORT_FRAC = dist(YOU, NEAREST) / dist(YOU, ORIGIN);

const f = (words: Parameters<typeof wordFrame>[0], w: string, n = 1) => wordFrame(words, w, n);

/** hook: frame 0 already shows the map, you, the far server and the long route; the copies appear on "CDN". */
const Hook: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <Head text="Far away. Still fast." palette={palette} />
    <World palette={palette} />
    <Trip path={LONG} color={palette.muted} palette={palette} from={-1} to={-1} dashed />
    <Dot p={ORIGIN} color={palette.text} palette={palette} ring={f(words, "continent")} />
    <Dot p={YOU} color={palette.accent} palette={palette} r={14} />
    {EDGES.map((e, i) => (
      <Dot key={i} p={e} color={palette.accent} r={12} at={f(words, "CDN") + i * 2} palette={palette} />
    ))}
  </AbsoluteFill>
);

/** problem: the request goes all the way there and back; the trip bar grows on "farther". */
const Problem: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <World palette={palette} />
    <Trip path={LONG} color={palette.text} palette={palette} from={f(words, "travels")} to={f(words, "back") - 2} back={[f(words, "back"), f(words, "farther")]} />
    <Dot p={ORIGIN} color={palette.text} palette={palette} />
    <Dot p={YOU} color={palette.accent} palette={palette} r={14} />
    <TripBar label="the trip" frac={1} at={f(words, "farther")} y={STAGE_TOP + 40} color={palette.text} palette={palette} />
    <Head text="Latency" palette={palette} at={f(words, "latency")} top={STAGE_TOP + 170} />
  </AbsoluteFill>
);

/** layer1: the network: copies spread over many places, each with the same files. */
const Layer1: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const fCopies = f(words, "copies");
  return (
    <AbsoluteFill>
      <Head text="Copies, everywhere." palette={palette} at={f(words, "content")} size={84} />
      <World palette={palette} />
      <Dot p={ORIGIN} color={palette.text} palette={palette} />
      {EDGES.map((e, i) => (
        <React.Fragment key={i}>
          <Dot p={e} color={palette.accent} r={14} at={f(words, "spread") + i * 3} ring={f(words, "spread") + i * 3} palette={palette} />
          {frame >= fCopies + i * 2 ? <div style={{position: "absolute", left: e.x + 18, top: e.y - 40, width: 24, height: 32, background: palette.text, opacity: ramp(frame, fCopies + i * 2, 8)}} /> : null}
        </React.Fragment>
      ))}
      <div style={{position: "absolute", left: ORIGIN.x + 18, top: ORIGIN.y - 40, width: 24, height: 32, background: palette.text, opacity: ramp(frame, fCopies, 8)}} />
      {/* what the copies hold (f-0806): static files */}
      <ThemedIcon icon={PaletteIcon} palette={palette} x={PANEL_LEFT + 60} y={STAGE_TOP + 200} size={110} tone="warn" label="styles" at={f(words, "stylesheets")} />
      <ThemedIcon icon={FileCode} palette={palette} x={PANEL_LEFT + 230} y={STAGE_TOP + 200} size={110} tone="warn" label="scripts" at={f(words, "JavaScript")} />
    </AbsoluteFill>
  );
};

/** layer2: the closest copy answers; the two trips, to scale. */
const Layer2: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <World palette={palette} />
    <Trip path={LONG} color={palette.muted} palette={palette} from={-1} to={-1} dashed />
    <Trip path={SHORT} color={palette.accent} palette={palette} from={f(words, "closest")} to={f(words, "answers")} back={[f(words, "answers") + 2, f(words, "data") + 6]} />
    <Dot p={ORIGIN} color={palette.text} palette={palette} />
    {EDGES.map((e, i) => (
      <Dot key={i} p={e} color={palette.accent} r={i === 0 ? 16 : 12} palette={palette} ring={i === 0 ? f(words, "closest") : -1} />
    ))}
    <Dot p={YOU} color={palette.accent} palette={palette} r={14} />
    <TripBar label="from the far server" frac={1} at={f(words, "long")} y={STAGE_TOP + 110} color={palette.muted} palette={palette} />
    <TripBar label="from the closest copy" frac={SHORT_FRAC} at={f(words, "short")} y={STAGE_TOP} color={palette.accent} palette={palette} />
  </AbsoluteFill>
);

/** Crowd of viewers placed around the copies (illustrative). */
const CROWD = EDGES.flatMap((e, i) => [0, 1, 2].map((j) => ({x: e.x + Math.cos(i * 2.1 + j * 2.4) * (40 + j * 18), y: e.y + Math.sin(i * 1.7 + j * 2.2) * (30 + j * 12), edge: e})));

/** hardest: a crowd shows up; each person is served by a nearby copy; the site's own server stays calm. */
const Hardest: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const fCrowd = f(words, "crowd");
  const fShare = f(words, "share");
  const fFewer = f(words, "fewer");
  const load = interpolate(frame, [fCrowd, fCrowd + 20, fFewer, fFewer + 20], [0.2, 0.95, 0.95, 0.18], clamp);
  return (
    <AbsoluteFill>
      <World palette={palette} />
      <svg width={1080} height={1920} style={{position: "absolute", left: 0, top: 0}}>
        {CROWD.map((c, i) => {
          const k = ramp(frame, fShare + (i % 9) * 2, 10);
          return k > 0 ? <line key={i} x1={c.x} y1={c.y} x2={c.x + (c.edge.x - c.x) * k} y2={c.y + (c.edge.y - c.y) * k} stroke={palette.accent} strokeWidth={3} /> : null;
        })}
      </svg>
      {CROWD.map((c, i) => (
        <Dot key={i} p={c} color={palette.text} r={6} at={fCrowd + (i % 9) * 1.5} palette={palette} />
      ))}
      {EDGES.map((e, i) => (
        <Dot key={i} p={e} color={palette.accent} r={13} palette={palette} />
      ))}
      <Dot p={ORIGIN} color={palette.text} palette={palette} r={14} />
      <div style={{position: "absolute", left: PANEL_LEFT, top: STAGE_TOP + 40, width: PANEL_MAX_W}}>
        <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: 38, color: palette.muted, marginBottom: 10}}>load on the site's own server</div>
        <div style={{height: 22, width: PANEL_MAX_W, background: palette.surface}}>
          <div style={{height: 22, width: PANEL_MAX_W * load, background: load > 0.6 ? palette.bad : palette.good}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** payoff: the map at rest, and the two things it buys you. */
const Payoff: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    {useCurrentFrame() < f(words, "faster") ? <Head text="Closer is faster." palette={palette} top={STAGE_TOP + 30} size={84} /> : null}
    <World palette={palette} />
    <Trip path={SHORT} color={palette.accent} palette={palette} from={-1} to={-1} />
    {EDGES.map((e, i) => (
      <Dot key={i} p={e} color={palette.accent} r={12} palette={palette} />
    ))}
    <Dot p={YOU} color={palette.accent} palette={palette} r={14} />
    <ThemedIcon icon={Zap} palette={palette} x={PANEL_LEFT + 90} y={STAGE_TOP + 70} size={140} tone="warn" label="faster pages" at={f(words, "faster")} />
    <ThemedIcon icon={ShieldCheck} palette={palette} x={PANEL_LEFT + 330} y={STAGE_TOP + 70} size={140} tone="good" label="spikes survived" at={f(words, "survive")} />
  </AbsoluteFill>
);

/** share: which site still feels slow? then the outro. */
const Share: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <ThemedIcon icon={Snail} palette={palette} x={PANEL_LEFT + 180} y={STAGE_TOP + 380} size={240} tone="muted" at={f(words, "slow")} />
    <ThemedIcon icon={MessageCircle} palette={palette} x={PANEL_LEFT + PANEL_MAX_W - 180} y={STAGE_TOP + 380} size={240} tone="warn" at={f(words, "comments")} />
  </AbsoluteFill>
);

export const scenes: Record<string, SceneComponent> = {
  hook: Hook,
  problem: Problem,
  layer1: Layer1,
  layer2: Layer2,
  hardest: Hardest,
  payoff: Payoff,
  share: Share,
};
