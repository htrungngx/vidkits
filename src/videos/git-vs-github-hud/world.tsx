import React from "react";
import {AbsoluteFill} from "remotion";
import * as THREE from "three";
import {Diorama} from "../../shared/diorama/Diorama";
import {directed, orbit, type Pose, type PoseFn, type Shot, type V3} from "../../shared/diorama/camera";
import {Block, NIGHT} from "../../shared/diorama/props";
import {Tags, type TagSpec} from "../../shared/diorama/Tags";
import {BigStat, CellGrid, Hud, StatPanel, Terminal, type TermLine} from "../../shared/hud/Hud";
import {useCurrentFrame} from "../../shared/motion/clock";
import {frameAtWord} from "../../shared/timings";
import {VOICE} from "./timing";

/**
 * Git vs GitHub, night-hud, told as one example night (docs/visuals/night-hud.md, rules 7–10).
 * One street: Mai's café (left, roof cut away), GitHub's servers (middle), Leo's flat (right).
 * A fibre line on poles runs along the street and stays live all night; only the café Wi-Fi
 * fails. Commits are amber cards over Mai's laptop; copies travel only along drawn links:
 * Wi-Fi dots → router → wall cable → street cabinet → fibre → servers → Leo's router → Wi-Fi → Leo.
 * The same four hashes appear on every screen (illustrative). The camera only travels along
 * the street and the fibre, so no move crosses an empty place.
 * Facts: f-0402, f-0403, f-1101, f-1102, f-1103. Times are beats (30/s) from words.
 */
const w = (scene: string, word: string, nth = 1) => frameAtWord(VOICE, 30, scene, word, nth);

const B = {
  heres: w("hook", "Here's"),
  mai: w("hook", "Mai"),
  wifi: w("hook", "Wi-Fi"),
  down: w("hook", "down"),
  team: w("hook", "team"),
  can: w("hook", "Can"),
  git: w("thing1", "Git"),
  commit1: w("thing1", "commit"),
  snapshot: w("thing1", "snapshot"),
  second: w("thing1", "Second"),
  commit2: w("thing1", "commit", 2),
  third: w("thing1", "Third"),
  commit3: w("thing1", "commit", 3),
  still: w("thing1", "Still"),
  fourth: w("thing1", "fourth"),
  breaks: w("thing1", "breaks"),
  history: w("thing1", "history"),
  jumps: w("thing1", "jumps"),
  properly: w("thing1", "properly"),
  commitsAgain: w("thing1", "commits"),
  but: w("thing2", "But"),
  team2: w("thing2", "team"),
  right: w("thing2", "Right"),
  four: w("thing2", "four"),
  thats: w("thing2", "That's"),
  github: w("thing2", "GitHub"),
  whole: w("thing2", "whole"),
  ruler: w("ruler", "At"),
  back: w("ruler", "back"),
  pushes: w("ruler", "pushes"),
  receives: w("ruler", "receives"),
  eight: w("ruler", "eight"),
  pulls: w("ruler", "pulls"),
  runs: w("ruler", "runs"),
  so: w("closing", "So"),
  payoff: w("payoff", "Git"),
  shares: w("payoff", "shares"),
  share: w("share", "Which"),
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const step = (beat: number, at: number, len = 10) => clamp01((beat - at) / len);
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mixV = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

/** Position along a 3D polyline at t (0..1), at constant speed (vertical runs count too). */
const along3 = (pts: readonly V3[], t: number): V3 => {
  const segs = pts.slice(1).map((b, i) => ({a: pts[i], b, len: Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1], b[2] - pts[i][2])}));
  const total = segs.reduce((s, x) => s + x.len, 0);
  let d = clamp01(t) * total;
  for (const s of segs) {
    if (d <= s.len) return mixV(s.a, s.b, s.len ? d / s.len : 1);
    d -= s.len;
  }
  return pts[pts.length - 1];
};

// ── geography: the street runs along x at z = 0; everything faces it (−z, towards the camera) ──
const CAFE: V3 = [-250, 0, 85];
const CAFE_W = 130;
const CAFE_D = 90;
const DC: V3 = [50, 0, 110];
const DC_W = 160;
const DC_D = 100;
const DC_H = 70;
const LEO: V3 = [300, 0, 85];
const LEO_W = 110;
const LEO_D = 80;
const WALL_H = 34;
const TABLE_Y = 14;
const FIBRE_Z = 30;
const FIBRE_Y = 40;
const CABINET: V3 = [-178, 0, 24];
const DC_DROP_X = -10;
const LEO_DROP_X = 262;

// inside the café
const MAI_TABLE: V3 = [-222, 0, 72];
const MAI_LAPTOP: V3 = [MAI_TABLE[0], TABLE_Y, MAI_TABLE[2] + 3];
const MAI_SEAT: V3 = [MAI_TABLE[0], 0, MAI_TABLE[2] - 13];
const CAFE_ROUTER: V3 = [-192, 24, 86];
const CAFE_CLOCK: V3 = [-270, 26, CAFE[2] + CAFE_D / 2 - 2];
// inside Leo's flat
const LEO_DESK: V3 = [314, 0, 80];
const LEO_LAPTOP: V3 = [LEO_DESK[0], TABLE_Y, LEO_DESK[2] + 4];
const LEO_SEAT: V3 = [LEO_DESK[0], 0, LEO_DESK[2] - 12];
const LEO_ROUTER: V3 = [262, 24, 96];
const LEO_CLOCK: V3 = [330, 26, LEO[2] + LEO_D / 2 - 2];

// ── links (the only roads data may take) ──
const wifiArc = (from: V3, to: V3): V3[] =>
  Array.from({length: 13}, (_, i) => {
    const t = i / 12;
    const p = mixV(from, to, t);
    return [p[0], p[1] + Math.sin(t * Math.PI) * 18, p[2]];
  });
const CARD_HOME = (k: number): V3 => [MAI_LAPTOP[0], MAI_LAPTOP[1] + 22 + k * 4.2, MAI_LAPTOP[2] + 6];
const LEO_CARD = (k: number): V3 => [LEO_LAPTOP[0], LEO_LAPTOP[1] + 22 + k * 4.2, LEO_LAPTOP[2] + 6];
const MAI_WIFI = wifiArc([MAI_LAPTOP[0], MAI_LAPTOP[1] + 12, MAI_LAPTOP[2]], CAFE_ROUTER);
const LEO_WIFI = wifiArc(LEO_ROUTER, [LEO_LAPTOP[0], LEO_LAPTOP[1] + 12, LEO_LAPTOP[2]]);
/** Router → along its shelf → down the café's side wall → under the pavement → street cabinet → up the pole. */
const CAFE_CABLE: V3[] = [CAFE_ROUTER, [-186, 24, 86], [-184, 1, 86], [-184, 1, CABINET[2]], [CABINET[0], 1, CABINET[2]], [CABINET[0], FIBRE_Y, FIBRE_Z]];
const DC_ENTRY: V3[] = [[DC_DROP_X, FIBRE_Y, FIBRE_Z], [DC_DROP_X, 10, FIBRE_Z], [DC_DROP_X, 10, DC[2] - DC_D / 2]];
const LEO_CABLE: V3[] = [[LEO_DROP_X, FIBRE_Y, FIBRE_Z], [LEO_DROP_X, 1, FIBRE_Z], [LEO_DROP_X, 1, LEO_ROUTER[2]], LEO_ROUTER];
const RACK_SLOT = (k: number): V3 => [DC[0] - 45 + k * 30, 30, DC[2] - 34];

const PUSH_ROUTE = (k: number): V3[] => [CARD_HOME(k), ...MAI_WIFI, ...CAFE_CABLE, ...DC_ENTRY, RACK_SLOT(k)];
const PULL_ROUTE = (k: number): V3[] => [RACK_SLOT(k), ...[...DC_ENTRY].reverse(), ...LEO_CABLE, ...LEO_WIFI, LEO_CARD(k)];

// ── the night's data (illustrative hashes, one set everywhere) ──
const COMMITS = [
  {hash: "a1f3c9e", msg: "Fix login bug", at: B.commit1},
  {hash: "b72d04a", msg: "Fix signup email", at: B.commit2},
  {hash: "3c1e9b2", msg: "Fix cart total", at: B.commit3},
  {hash: "7d4a8f0", msg: "Fix checkout", at: B.commitsAgain},
];
const BAD = {at: B.fourth + 6, gone: B.jumps + 8};
const wifiOn = (beat: number) => beat < B.down || beat >= B.back;
const commitsOnLaptop = (beat: number) => COMMITS.filter((c) => beat >= c.at).length + (beat >= BAD.at && beat < BAD.gone ? 1 : 0);
const appBroken = (beat: number) => beat >= B.breaks && beat < B.jumps + 8;
const PUSH_LIFE = 90;
const pushDep = (k: number) => B.pushes + 4 + k * 8;
const PULL_LIFE = 70;
const pullDep = (k: number) => B.pulls + 2 + k * 7;

// ── clocks: 11 PM at the start, 1 AM when the Wi-Fi returns, 8 AM at Leo's ──
const cafeHours = (beat: number) => (beat < B.ruler ? lerp(23, 24.6, ease(clamp01(beat / B.ruler))) : lerp(24.6, 25, step(beat, B.ruler, 20)));
const leoHours = (beat: number) => (beat < B.eight - 20 ? cafeHours(beat) : lerp(25, 32, ease(step(beat, B.eight - 20, 26))));

// ── camera: between places, the look point only moves along the street and the fibre ──
const AZ = 228;
const at3 = (look: V3, az: number, el: number, dist: number, fov = 28): Pose => orbit(look, az, el, dist, fov);
/** Hold a framing with a slow orbit, so the frame never stands still. */
const hold = (look: V3, az: number, el: number, dist: number, from: number, deg = 2.2): PoseFn => (beat) => at3(look, az + ((beat - from) / 30) * deg, el, dist);
/** Ride along the fibre from x0 to x1 (the street stays in frame), then settle on `land`. */
const ride = (x0: number, x1: number, from: number, len: number, land: Pose, start?: Pose): PoseFn => (beat) => {
  const t = ease(step(beat, from, len));
  const mid = at3([lerp(x0, x1, t), 20, FIBRE_Z + 24], AZ, 36, 640);
  if (start && t < 0.22) {
    const k = ease(t / 0.22);
    return {pos: mixV(start.pos, mid.pos, k), look: mixV(start.look, mid.look, k), fov: lerp(start.fov, mid.fov, k)};
  }
  if (t < 0.75) return mid;
  const k = ease((t - 0.75) / 0.25);
  return {pos: mixV(mid.pos, land.pos, k), look: mixV(mid.look, land.look, k), fov: lerp(mid.fov, land.fov, k)};
};
const follow3 = (fn: (beat: number) => V3, az: number, el: number, dist: number): PoseFn => (beat) => at3(fn(beat), az, el, dist, 30);

const WIDE_LOOK: V3 = [40, 0, 60];
const WIDE = (from: number, deg = 0.8, dist = 2150): PoseFn => (beat) => at3([25, 0, 75], 262 + ((beat - from) / 30) * deg, 40, dist, 30);
const CAFE_LOOK: V3 = [CAFE[0], 10, CAFE[2] - 10];
const MAI_LOOK: V3 = [MAI_TABLE[0], 20, MAI_TABLE[2] + 2];
const ROUTER_LOOK: V3 = [(MAI_TABLE[0] + CAFE_ROUTER[0]) / 2, 22, 80];
const LEO_LOOK: V3 = [LEO_DESK[0], 20, LEO_DESK[2] + 2];
const DC_LOOK: V3 = [DC[0], 26, DC[2] - 40];
const firstPush = (beat: number) => along3(PUSH_ROUTE(0), (beat - pushDep(0)) / PUSH_LIFE);
const firstPull = (beat: number) => along3(PULL_ROUTE(0), (beat - pullDep(0)) / PULL_LIFE);
const MAI_SHOT = at3(MAI_LOOK, 252, 30, 220);
const LEO_SHOT = at3(LEO_LOOK, 252, 30, 230);
const ROUTER_SHOT = at3(ROUTER_LOOK, 206, 24, 230);

const shots: Shot[] = [
  {at: 0, pose: WIDE(0)},
  {at: B.heres, pose: hold(CAFE_LOOK, 222, 42, 560, B.heres), move: 40},
  {at: B.mai, pose: hold(MAI_LOOK, 250, 30, 210, B.mai), move: 26},
  {at: B.wifi, pose: hold(ROUTER_LOOK, 206, 24, 230, B.wifi), move: 16},
  {at: B.team, pose: ride(CAFE[0], LEO[0], B.team, 50, LEO_SHOT, ROUTER_SHOT)},
  {at: B.can, pose: ride(LEO[0], CAFE[0], B.can, 44, MAI_SHOT, LEO_SHOT)},
  {at: B.git, pose: hold(MAI_LOOK, 258, 28, 200, B.git), move: 20},
  {at: B.commit1, pose: hold([MAI_LAPTOP[0], 30, MAI_LAPTOP[2]], 246, 22, 200, B.commit1, 3), move: 14},
  {at: B.third, pose: hold([MAI_LAPTOP[0], 32, MAI_LAPTOP[2]], 272, 26, 210, B.third, -3), move: 16},
  {at: B.still, pose: hold(ROUTER_LOOK, 204, 22, 220, B.still), move: 14},
  {at: B.breaks, pose: hold([MAI_LAPTOP[0], 20, MAI_LAPTOP[2]], 260, 18, 150, B.breaks, 1.5), move: 9},
  {at: B.history, pose: hold([MAI_LAPTOP[0], 34, MAI_LAPTOP[2]], 236, 16, 180, B.history, 3), move: 14},
  {at: B.properly, pose: hold(MAI_LOOK, 250, 30, 220, B.properly), move: 16},
  {at: B.team2, pose: ride(CAFE[0], LEO[0], B.team2, 50, LEO_SHOT, at3(MAI_LOOK, 250, 30, 220))},
  {at: B.right, pose: WIDE(B.right), move: 34},
  {at: B.github, pose: hold(DC_LOOK, 218, 24, 440, B.github), move: 30},
  {at: B.whole, pose: hold([170, 10, 80], AZ, 36, 900, B.whole, 1.5), move: 26},
  {at: B.ruler, pose: ride(170, CAFE[0], B.ruler, 46, at3(ROUTER_LOOK, 210, 26, 240), at3([170, 10, 80], AZ, 36, 900))},
  {at: B.pushes, pose: follow3(firstPush, 226, 30, 330), move: 18},
  {at: B.receives, pose: hold(DC_LOOK, 224, 26, 400, B.receives), move: 22},
  {at: B.eight, pose: ride(DC[0], LEO[0], B.eight, 32, at3(LEO_LOOK, 248, 32, 290), at3(DC_LOOK, 224, 26, 400))},
  {at: B.pulls, pose: follow3(firstPull, 222, 30, 330), move: 14},
  {at: B.runs, pose: hold(LEO_LOOK, 256, 26, 210, B.runs), move: 16},
  {at: B.so, pose: WIDE(B.so), move: 34},
  {at: B.payoff, pose: WIDE(B.payoff, 1.6, 2050), move: 30},
  {at: B.share, pose: ride(CAFE[0], DC[0], B.share, 60, at3(DC_LOOK, 222, 26, 420), at3([25, 0, 75], 264, 40, 2050))},
];
export const camera = directed(shots);

// ── tags: names of things, and states the eye should confirm ──
const cardTag = (k: number): V3 => [CARD_HOME(k)[0] - 2, CARD_HOME(k)[1] + 2, CARD_HOME(k)[2]];
const TAGS: TagSpec[] = [
  {p: [CAFE[0], WALL_H + 14, CAFE[2]], text: "Café", from: B.heres + 10, to: B.mai, tone: "ink"},
  {p: [MAI_TABLE[0] + 13, 32, MAI_TABLE[2]], text: "Mai", from: B.mai + 2, to: B.wifi, tone: "info"},
  {p: [CAFE_ROUTER[0], CAFE_ROUTER[1] + 9, CAFE_ROUTER[2]], text: "Wi-Fi down", from: B.down, to: B.team + 8, tone: "bad"},
  {p: [LEO_DESK[0] + 13, 32, LEO_DESK[2]], text: "Leo · waiting", from: B.team + 40, to: B.can + 6, tone: "info"},
  {p: [MAI_LAPTOP[0], 26, MAI_LAPTOP[2]], text: "Git · on her laptop", from: B.git + 2, to: B.commit1 - 6, tone: "info"},
  ...COMMITS.slice(0, 3).map((c, k) => ({p: cardTag(k), text: `${c.hash} · ${c.msg}`, from: c.at + 2, to: c.at + 30, tone: "ink" as const, caps: false})),
  {p: [CAFE_ROUTER[0], CAFE_ROUTER[1] + 9, CAFE_ROUTER[2]], text: "Still no Wi-Fi", from: B.still + 2, to: B.fourth, tone: "bad"},
  {p: [MAI_LAPTOP[0], 26, MAI_LAPTOP[2]], text: "App crashes", from: B.breaks + 2, to: B.history, tone: "bad"},
  {p: cardTag(2), text: "Back to 3c1e9b2", from: B.jumps + 10, to: B.properly, tone: "good", caps: false},
  {p: cardTag(3), text: "7d4a8f0 · Fix checkout", from: B.commitsAgain + 2, to: B.but, tone: "ink", caps: false},
  {p: [LEO_LAPTOP[0], 26, LEO_LAPTOP[2]], text: "Leo · 0 commits", from: B.team2 + 40, to: B.right, tone: "bad"},
  {p: [DC[0], DC_H + 10, DC[2]], text: "GitHub · servers", from: B.github + 4, to: B.ruler, tone: "info"},
  {p: [CAFE_ROUTER[0], CAFE_ROUTER[1] + 9, CAFE_ROUTER[2]], text: "Wi-Fi back", from: B.back, to: B.pushes + 6, tone: "good"},
  {p: [LEO_LAPTOP[0], 12, LEO_LAPTOP[2] - 6], text: "Demo runs", from: B.runs, to: B.so, tone: "good"},
  // the wide shots name every place, and in "Right now" its commit count
  {p: [CAFE[0], WALL_H + 8, CAFE[2]], text: "Mai · 4 commits", from: B.right + 20, to: B.thats, tone: "ink"},
  {p: [LEO[0], WALL_H + 8, LEO[2]], text: "Leo · 0", from: B.right + 26, to: B.thats, tone: "bad"},
  {p: [DC[0], DC_H + 8, DC[2]], text: "GitHub · 0", from: B.right + 32, to: B.thats, tone: "info"},
  {p: [CAFE[0], WALL_H + 8, CAFE[2]], text: "Mai · Git", from: B.so + 24, to: B.share + 50, tone: "ink"},
  {p: [DC[0], DC_H + 8, DC[2]], text: "GitHub", from: B.so + 30, to: B.share + 50, tone: "info"},
  {p: [LEO[0], WALL_H + 8, LEO[2]], text: "Leo", from: B.so + 36, to: B.share + 50, tone: "good"},
];

// ── small parts ──
const X_AXIS = new THREE.Vector3(1, 0, 0);
const Seg: React.FC<{a: V3; b: V3; c: string; glow?: number; t?: number}> = ({a, b, c, glow = 0, t = 1.6}) => {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const len = d.length();
  if (len < 0.01) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(X_AXIS, d.normalize());
  return (
    <mesh position={mixV(a, b, 0.5)} quaternion={q}>
      <boxGeometry args={[len, t, t]} />
      <meshStandardMaterial color={c} emissive={c} emissiveIntensity={glow} />
    </mesh>
  );
};
const Path: React.FC<{pts: readonly V3[]; c: string; glow?: number; t?: number}> = ({pts, ...rest}) => (
  <>
    {pts.slice(1).map((b, i) => (
      <Seg key={i} a={pts[i]} b={b} {...rest} />
    ))}
  </>
);
const Dot: React.FC<{p: V3; r: number; c: string; o?: number}> = ({p, r, c, o = 1}) => (
  <mesh position={[...p]}>
    <sphereGeometry args={[r, 14, 10]} />
    <meshBasicMaterial color={c} transparent={o < 1} opacity={o} depthWrite={o >= 1} />
  </mesh>
);
const Card: React.FC<{p: V3; c: string; s?: number}> = ({p, c, s = 1}) =>
  s <= 0 ? null : (
    <mesh position={[...p]} scale={s}>
      <boxGeometry args={[14, 2.2, 10]} />
      <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.9} />
    </mesh>
  );

/** A seated person facing −x (towards their laptop), forearms on the table. */
const Person: React.FC<{p: V3; top: string; hair: string}> = ({p, top, hair}) => (
  <group position={[...p]} rotation={[0, Math.PI / 2, 0]}>
    <Block p={[0, 7, 0]} s={[8, 1.6, 8]} c={NIGHT.blockHi} />
    <Block p={[0, 3.5, 0]} s={[2, 7, 2]} c={NIGHT.line} />
    <Block p={[-3, 9.6, 0]} s={[10, 3.4, 7]} c="#3C4A5A" />
    <Block p={[-7.4, 5, -1.8]} s={[2.4, 9, 2.4]} c="#3C4A5A" />
    <Block p={[-7.4, 5, 1.8]} s={[2.4, 9, 2.4]} c="#3C4A5A" />
    <Block p={[0.5, 16, 0]} s={[5.4, 11, 8.4]} c={top} />
    <Block p={[-4.4, 17.6, -4.6]} s={[9, 2.4, 2.4]} c={top} />
    <Block p={[-4.4, 17.6, 4.6]} s={[9, 2.4, 2.4]} c={top} />
    <mesh position={[0.3, 25, 0]}>
      <sphereGeometry args={[3.6, 16, 12]} />
      <meshStandardMaterial color="#D9B79A" />
    </mesh>
    <mesh position={[0.4, 25.6, 0]}>
      <sphereGeometry args={[3.85, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color={hair} />
    </mesh>
    <Block p={[2.2, 24, 0]} s={[2.4, 6, 7]} c={hair} />
  </group>
);

/** A laptop on a table, screen towards +x (its owner); the screen shows code, a crash, a running app, or nothing new. */
const Laptop: React.FC<{p: V3; screen: "code" | "broken" | "ok" | "idle"; flash?: number}> = ({p, screen, flash = 0}) => {
  const face = screen === "broken" ? NIGHT.red : screen === "ok" ? NIGHT.mint : screen === "idle" ? "#24323F" : "#123247";
  return (
    <group position={[...p]} rotation={[0, Math.PI / 2, 0]}>
      <Block p={[0, 0.6, 0]} s={[11, 1.2, 16]} c="#4A596A" />
      <group position={[-5.4, 1.2, 0]} rotation={[0, 0, -0.22]}>
        <Block p={[-0.4, 6, 0]} s={[0.8, 12, 16]} c="#4A596A" />
        <mesh position={[0.08, 6, 0]}>
          <boxGeometry args={[0.2, 10.4, 14.4]} />
          <meshStandardMaterial color={face} emissive={face} emissiveIntensity={0.7 + flash} />
        </mesh>
        {screen === "code" ? [0, 1, 2, 3, 4].map((i) => <Block key={i} p={[0.3, 9.6 - i * 1.8, -4 + (i % 3) * 1.2]} s={[0.1, 0.7, 4 + ((i * 3) % 5)]} c={i === 2 ? NIGHT.amber : NIGHT.cyan} emissive={0.9} />) : null}
      </group>
    </group>
  );
};

const Router: React.FC<{p: V3; on: boolean}> = ({p, on}) => (
  <group position={[...p]}>
    <Block p={[0, -3, 0]} s={[12, 1, 8]} c={NIGHT.blockHi} />
    <Block p={[0, 0, 0]} s={[10, 3, 6]} c="#5A6B7D" />
    {[-3, 0, 3].map((x, i) => (
      <Dot key={x} p={[x, 0.4, -3.2]} r={0.7} c={i === 0 ? NIGHT.mint : on ? NIGHT.mint : NIGHT.red} />
    ))}
    <Block p={[-4, 4.5, 2]} s={[0.8, 6, 0.8]} c="#5A6B7D" />
    <Block p={[4, 4.5, 2]} s={[0.8, 6, 0.8]} c="#5A6B7D" />
  </group>
);

const WifiLink: React.FC<{pts: V3[]; on: boolean; beat: number}> = ({pts, on, beat}) => (
  <>
    {pts.map((p, i) => {
      const o = on ? 0.45 + 0.55 * Math.max(0, Math.sin((i / pts.length) * Math.PI * 2 - beat * 0.35)) : 0.3;
      return <Dot key={i} p={p} r={0.75} c={on ? NIGHT.cyan : "#4A5A6A"} o={o} />;
    })}
  </>
);

/** A wall clock on a wall that faces −z; hands from `hours` (23 = 11 PM, 25 = 1 AM). */
const Clock: React.FC<{p: V3; hours: number}> = ({p, hours}) => {
  const h = hours % 12;
  const m = (hours % 1) * 60;
  return (
    <group position={[...p]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[6, 6, 1, 28]} />
        <meshStandardMaterial color="#DCE4EB" />
      </mesh>
      <group position={[0, 0, -0.7]} rotation={[0, 0, -(h / 12) * Math.PI * 2]}>
        <Block p={[0, 1.7, 0]} s={[0.9, 3.4, 0.3]} c="#16181A" />
      </group>
      <group position={[0, 0, -0.8]} rotation={[0, 0, -(m / 60) * Math.PI * 2]}>
        <Block p={[0, 2.4, 0]} s={[0.6, 4.8, 0.3]} c="#16181A" />
      </group>
    </group>
  );
};

/** A room with its roof cut away and a low front wall (with a doorway), so the inside reads from the street. */
const Room: React.FC<{c: V3; wd: number; dp: number; floor: string}> = ({c, wd, dp, floor}) => (
  <group position={[c[0], 0, c[2]]}>
    <Block p={[0, 0.6, 0]} s={[wd, 1.2, dp]} c={floor} />
    <Block p={[0, WALL_H / 2, dp / 2]} s={[wd, WALL_H, 3]} c={NIGHT.blockHi} />
    <Block p={[-wd / 2, WALL_H / 2, 0]} s={[3, WALL_H, dp]} c={NIGHT.block} />
    <Block p={[wd / 2, WALL_H / 2, 0]} s={[3, WALL_H, dp]} c={NIGHT.block} />
    <Block p={[-wd / 4 - 6, 4, -dp / 2]} s={[wd / 2 - 12, 8, 3]} c={NIGHT.blockHi} />
    <Block p={[wd / 4 + 6, 4, -dp / 2]} s={[wd / 2 - 12, 8, 3]} c={NIGHT.blockHi} />
    <Block p={[0, WALL_H + 0.6, dp / 2]} s={[wd + 3, 1.2, 4]} c={NIGHT.line} />
  </group>
);

const Table: React.FC<{p: V3; r?: number}> = ({p, r = 9}) => (
  <group position={[p[0], 0, p[2]]}>
    <mesh position={[0, TABLE_Y - 0.6, 0]}>
      <cylinderGeometry args={[r, r, 1.2, 24]} />
      <meshStandardMaterial color="#6F5A48" />
    </mesh>
    <Block p={[0, (TABLE_Y - 1) / 2, 0]} s={[1.6, TABLE_Y - 1, 1.6]} c="#2E3A46" />
  </group>
);

const Cafe: React.FC<{beat: number}> = ({beat}) => {
  const on = wifiOn(beat);
  const saveFlash = Math.max(0, ...COMMITS.map((c) => (beat >= c.at ? 1 - (beat - c.at) / 10 : 0)));
  return (
    <group>
      <Room c={CAFE} wd={CAFE_W} dp={CAFE_D} floor="#3B3330" />
      {/* counter, espresso machine, cups, a pendant lamp */}
      <Block p={[-285, 9, 115]} s={[50, 18, 12]} c="#5B4A3E" />
      <Block p={[-298, 22, 116]} s={[10, 8, 8]} c="#8E9AA6" />
      <Block p={[-272, 19, 116]} s={[4, 3, 4]} c="#DCE4EB" />
      <Dot p={[-285, 30, 105]} r={2.2} c="#FFD9A0" />
      {/* two empty tables, each with its chair */}
      {([[-290, 0, 66], [-256, 0, 98]] as V3[]).map((t, i) => (
        <group key={i}>
          <Table p={t} r={8} />
          <Block p={[t[0] + 12, 6.6, t[2]]} s={[7, 1.4, 7]} c={NIGHT.blockHi} />
          <Block p={[t[0] + 12, 3.2, t[2]]} s={[1.4, 6.4, 1.4]} c={NIGHT.line} />
        </group>
      ))}
      {/* Mai's table: laptop, coffee, Mai */}
      <Table p={MAI_TABLE} r={11} />
      <Laptop p={MAI_LAPTOP} screen={appBroken(beat) ? "broken" : "code"} flash={saveFlash * 0.8} />
      <mesh position={[MAI_TABLE[0] + 8, TABLE_Y + 2.2, MAI_TABLE[2] - 2]}>
        <cylinderGeometry args={[1.6, 1.3, 4.4, 16]} />
        <meshStandardMaterial color="#E9EEF2" />
      </mesh>
      <Person p={MAI_SEAT} top="#C7D3DF" hair="#16120F" />
      {/* the router on its shelf, its Wi-Fi link to the laptop, its cable out to the street */}
      <Router p={CAFE_ROUTER} on={on} />
      <WifiLink pts={MAI_WIFI} on={on} beat={beat} />
      <Path pts={CAFE_CABLE} c="#56697C" t={1.2} />
      <Clock p={CAFE_CLOCK} hours={cafeHours(beat)} />
      {/* the pendant lamp over the counter and one over Mai's table: real warm light */}
      <pointLight position={[-285, 34, 100]} color="#FFD9A0" intensity={1.6} distance={150} decay={1} />
      <Block p={[MAI_TABLE[0] + 4, 38, MAI_TABLE[2] + 8]} s={[0.4, 8, 0.4]} c={NIGHT.line} />
      <mesh position={[MAI_TABLE[0] + 4, 33.4, MAI_TABLE[2] + 8]}>
        <coneGeometry args={[3.2, 2.6, 16, 1, true]} />
        <meshStandardMaterial color="#C9A27A" side={THREE.DoubleSide} />
      </mesh>
      <Dot p={[MAI_TABLE[0] + 4, 32.6, MAI_TABLE[2] + 8]} r={1} c="#FFE3B0" />
      <pointLight position={[MAI_TABLE[0] + 4, 31, MAI_TABLE[2] + 8]} color="#FFD9A0" intensity={1.4} distance={90} decay={1} />
    </group>
  );
};

const LeoFlat: React.FC<{beat: number}> = ({beat}) => {
  const synced = beat >= pullDep(3) + PULL_LIFE;
  const awake = beat >= B.eight;
  return (
    <group>
      <Room c={LEO} wd={LEO_W} dp={LEO_D} floor="#2F3A44" />
      {/* bed, bookshelf, desk */}
      <Block p={[336, 5, 104]} s={[30, 10, 22]} c="#4A5866" />
      <Block p={[336, 10.6, 104]} s={[28, 1.4, 20]} c="#AEBBC7" />
      <Block p={[275, 16, 118]} s={[10, 32, 26]} c="#4A3E36" />
      <Block p={[LEO_DESK[0], TABLE_Y - 0.6, LEO_DESK[2]]} s={[20, 1.2, 30]} c="#6F5A48" />
      <Block p={[LEO_DESK[0], (TABLE_Y - 1) / 2, LEO_DESK[2] - 13]} s={[18, TABLE_Y - 1, 1.4]} c="#2E3A46" />
      <Block p={[LEO_DESK[0], (TABLE_Y - 1) / 2, LEO_DESK[2] + 13]} s={[18, TABLE_Y - 1, 1.4]} c="#2E3A46" />
      <Laptop p={LEO_LAPTOP} screen={beat >= B.runs ? "ok" : synced ? "code" : "idle"} />
      <Person p={LEO_SEAT} top="#7E93A8" hair="#3A2A1E" />
      <Router p={LEO_ROUTER} on />
      <WifiLink pts={LEO_WIFI} on beat={beat} />
      <Path pts={LEO_CABLE} c="#56697C" t={1.2} />
      <Clock p={LEO_CLOCK} hours={leoHours(beat)} />
      {/* the back window takes the morning light from 8 AM; a desk lamp until then */}
      <Block p={[338, 22, LEO[2] + LEO_D / 2 - 1.8]} s={[22, 12, 0.6]} c={awake ? "#FFE3B0" : "#1C2733"} emissive={awake ? 0.7 : 0} />
      <Dot p={[LEO_DESK[0] - 8, TABLE_Y + 9, LEO_DESK[2] + 10]} r={1.4} c="#FFD9A0" />
      <pointLight position={[LEO_DESK[0] - 8, TABLE_Y + 12, LEO_DESK[2] + 8]} color={awake ? "#FFF1DC" : "#FFD9A0"} intensity={awake ? 2 : 1.2} distance={100} decay={1} />
    </group>
  );
};

const DataCentre: React.FC<{beat: number}> = ({beat}) => {
  const lit = step(beat, B.github, 16);
  const stored = COMMITS.map((_, k) => beat >= pushDep(k) + PUSH_LIFE);
  return (
    <group position={[DC[0], 0, DC[2]]}>
      {/* shell: back and side walls, a glass front (sill, mullions, lintel), the roof set back */}
      <Block p={[0, 0.6, 0]} s={[DC_W, 1.2, DC_D]} c="#26313C" />
      <Block p={[0, DC_H / 2, DC_D / 2]} s={[DC_W, DC_H, 3]} c={NIGHT.block} />
      <Block p={[-DC_W / 2, DC_H / 2, 0]} s={[3, DC_H, DC_D]} c={NIGHT.block} />
      <Block p={[DC_W / 2, DC_H / 2, 0]} s={[3, DC_H, DC_D]} c={NIGHT.block} />
      <Block p={[0, 3, -DC_D / 2]} s={[DC_W, 6, 3]} c={NIGHT.blockHi} />
      {[-DC_W / 2, -DC_W / 6, DC_W / 6, DC_W / 2].map((x) => (
        <Block key={x} p={[x, DC_H / 2, -DC_D / 2]} s={[3, DC_H, 3]} c={NIGHT.blockHi} />
      ))}
      <Block p={[0, DC_H, -DC_D / 2]} s={[DC_W, 3, 3]} c={NIGHT.blockHi} />
      <Block p={[0, DC_H + 1.5, 20]} s={[DC_W, 3, DC_D - 40]} c={NIGHT.blockHi} />
      {/* four racks: LED rows light up when GitHub is named; a pushed commit lights its rack's row */}
      {[0, 1, 2, 3].map((k) => (
        <group key={k} position={[-45 + k * 30, 0, -20]}>
          <Block p={[0, 24, 0]} s={[18, 48, 22]} c="#1F2A35" />
          {Array.from({length: 8}, (_, r) => {
            const on = r / 8 < lit;
            const hot = stored[k] && r === 5;
            return <Block key={r} p={[0, 6 + r * 5, -11.2]} s={[14, 1, 0.4]} c={on ? (hot ? NIGHT.cyan : "#2F8FB0") : "#2A3644"} emissive={on ? (hot ? 1.4 : 0.5) : 0} />;
          })}
        </group>
      ))}
    </group>
  );
};

const Street: React.FC<{beat: number}> = ({beat}) => (
  <group>
    <Block p={[20, 0.3, 0]} s={[900, 0.6, 40]} c="#18202A" />
    {Array.from({length: 22}, (_, i) => (
      <Block key={i} p={[-410 + i * 42, 0.7, 0]} s={[20, 0.2, 1.4]} c="#56626E" />
    ))}
    <Block p={[20, 0.9, 27]} s={[900, 1.8, 14]} c="#25303B" />
    <Block p={[20, 0.9, -27]} s={[900, 1.8, 14]} c="#25303B" />
    {/* street lamps on the far kerb (light sources may glow) */}
    {[-320, -140, 40, 220, 400].map((x) => (
      <group key={x}>
        <Block p={[x, 18, -30]} s={[1.6, 36, 1.6]} c={NIGHT.line} />
        <Block p={[x, 36, -26]} s={[1.4, 1.4, 8]} c={NIGHT.line} />
        <Dot p={[x, 35, -22]} r={1.8} c="#FFE3B0" />
        <mesh position={[x, 0.7, -16]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[14, 24]} />
          <meshBasicMaterial color="#FFE3B0" transparent opacity={0.07} depthWrite={false} />
        </mesh>
      </group>
    ))}
    {/* the fibre on poles: live all night, pulses travel it */}
    {Array.from({length: 12}, (_, i) => {
      const x = CABINET[0] + i * 40;
      return <Block key={i} p={[x, FIBRE_Y / 2, FIBRE_Z]} s={[2, FIBRE_Y, 2]} c={NIGHT.line} />;
    })}
    <Seg a={[CABINET[0], FIBRE_Y, FIBRE_Z]} b={[LEO_DROP_X, FIBRE_Y, FIBRE_Z]} c={NIGHT.cyan} glow={0.9} t={1.8} />
    {Array.from({length: 5}, (_, i) => {
      const t = (((beat / 60 + i / 5) % 1) + 1) % 1;
      return <Dot key={i} p={[lerp(CABINET[0], LEO_DROP_X, t), FIBRE_Y, FIBRE_Z]} r={1.6} c="#C8F4FF" />;
    })}
    <Path pts={DC_ENTRY} c={NIGHT.cyan} glow={0.6} t={1.4} />
    {/* the street cabinet the café's line runs into */}
    <Block p={[CABINET[0], 7, CABINET[2]]} s={[10, 14, 6]} c="#4A5A6A" />
    <Dot p={[CABINET[0] - 2.5, 11, CABINET[2] - 3.2]} r={0.6} c={NIGHT.mint} />
  </group>
);

const Cards: React.FC<{beat: number}> = ({beat}) => {
  const pop = (at: number) => (beat < at ? 0 : beat >= at + 8 ? 1 : ease((beat - at) / 8) * (1 + 0.25 * Math.sin(((beat - at) / 8) * Math.PI)));
  const badLife = beat >= BAD.gone ? 0 : pop(BAD.at) * (beat >= B.jumps ? 1 - step(beat, B.jumps, 8) : 1);
  const back = beat >= B.jumps && beat < B.properly;
  return (
    <group>
      {/* Mai's history: it stays on her laptop after the push */}
      {COMMITS.map((c, k) => (
        <Card key={k} p={CARD_HOME(k)} c={back && k === 2 ? NIGHT.mint : NIGHT.amber} s={pop(c.at)} />
      ))}
      <Card p={CARD_HOME(3)} c={NIGHT.red} s={badLife} />
      {/* pushed copies ride the links into GitHub's racks */}
      {COMMITS.map((_, k) => {
        const t = (beat - pushDep(k)) / PUSH_LIFE;
        return t > 0 && t < 1 ? <Card key={`p${k}`} p={along3(PUSH_ROUTE(k), t)} c={NIGHT.amber} s={0.8} /> : null;
      })}
      {/* Leo's pulled copies */}
      {COMMITS.map((_, k) => {
        const t = (beat - pullDep(k)) / PULL_LIFE;
        if (t <= 0) return null;
        return <Card key={`l${k}`} p={t >= 1 ? LEO_CARD(k) : along3(PULL_ROUTE(k), t)} c={t >= 1 ? NIGHT.mint : NIGHT.cyan} s={0.8} />;
      })}
    </group>
  );
};

// ── HUD state from the words ──
const scopeAt = (beat: number) => {
  if (beat >= B.share) return "GitHub servers";
  if (beat >= B.so) return "Café · GitHub · Leo";
  if (beat >= B.eight) return "Leo's flat · 8:00 AM";
  if (beat >= B.receives) return "GitHub servers";
  if (beat >= B.ruler) return "Café · 1:00 AM";
  if (beat >= B.github) return "GitHub servers";
  if (beat >= B.right) return `Café · GitHub · Leo · ${clockText(cafeHours(beat))}`;
  if (beat >= B.team2 + 30 && beat < B.right) return `Leo's flat · ${clockText(leoHours(beat))}`;
  if (beat >= B.team + 30 && beat < B.can + 30) return `Leo's flat · ${clockText(leoHours(beat))}`;
  return `Café · ${clockText(cafeHours(beat))}`;
};
/** The café chip reads the same time as the café's wall clock, to the 5 minutes. */
const clockText = (hours: number) => {
  const total = Math.floor((hours * 60) / 5) * 5;
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${h24 % 12 === 0 ? 12 : h24 % 12}:${String(m).padStart(2, "0")} ${h24 >= 12 ? "PM" : "AM"}`;
};

const FILES = ["login.js", "signup.js", "cart.js", "checkout.js", "app.css", "index.html", "api.js", "README.md"];
/** `git log --oneline` rows: newest first. */
const LOG = (upTo: number, at: number, color: string): TermLine[] =>
  COMMITS.slice(0, upTo)
    .map((c, k) => ({text: `${c.hash} ${c.msg}`, at: at + (upTo - 1 - k) * 3, color}))
    .reverse();

export const World3D: React.FC = () => {
  const beat = useCurrentFrame();
  const on = wifiOn(beat);
  const n = commitsOnLaptop(beat);
  const dawn = step(beat, B.eight - 10, 40);
  const sky = `rgb(${Math.round(lerp(13, 30, dawn))},${Math.round(lerp(20, 42, dawn))},${Math.round(lerp(28, 62, dawn))})`;
  const lastSave = [...COMMITS.map((c) => c.at), BAD.at].filter((a) => a <= beat);
  return (
    <AbsoluteFill>
      <Diorama camera={camera} look="night" shadowSpan={520} sky={sky}>
        <Street beat={beat} />
        <Cafe beat={beat} />
        <DataCentre beat={beat} />
        <LeoFlat beat={beat} />
        <Cards beat={beat} />
      </Diorama>
      <Tags camera={camera} tags={TAGS} look="night" top={640} bottom={1360} />
      <Hud
        at={B.heres}
        state={{label: "Café Wi-Fi", on, onText: "LIVE", offText: "DOWN", flippedAt: beat >= B.back ? B.back : beat >= B.down ? B.down : undefined}}
        num={{label: "Commits", value: String(n), unit: "on Mai's laptop", bumpedAt: lastSave.length ? Math.max(...lastSave) : undefined}}
        chip={scopeAt(beat)}
      />
      {/* one panel at a time; each finishes its own claim before it leaves */}
      <Terminal at={B.commit1 - 4} out={B.snapshot} title="Mai's laptop · terminal" lines={[{text: 'git commit -m "Fix login bug"', at: B.commit1 - 4, cmd: true}]} />
      <StatPanel at={B.snapshot} out={B.second} title="Commit a1f3c9e · snapshot of all files">
        <CellGrid n={8} cols={4} color={(i) => (beat >= B.snapshot + 2 + i * 1.5 ? NIGHT.amber : null)} label={(i) => FILES[i]} />
      </StatPanel>
      <Terminal
        at={B.jumps - 2}
        out={B.properly}
        title="Mai's laptop · offline"
        lines={[{text: "git reset --hard 3c1e9b2", at: B.jumps - 2, cmd: true}, {text: "git log --oneline", at: B.jumps + 16, cmd: true}, ...LOG(3, B.jumps + 28, NIGHT.amber)]}
      />
      <StatPanel at={B.four} out={B.thats} title="Right now">
        <div style={{display: "flex"}}>
          <BigStat value="4" label="commits" />
          <BigStat value="1" label="place · Mai's laptop" color={NIGHT.red} />
        </div>
      </StatPanel>
      <Terminal at={B.pushes - 4} out={B.receives} title="Mai's laptop · online" lines={[{text: "git push", at: B.pushes - 4, cmd: true}]} />
      <Terminal at={B.receives} out={B.eight} title="GitHub · demo-app · main" lines={LOG(4, B.receives + 2, NIGHT.cyan)} />
      <Terminal
        at={B.pulls - 4}
        out={B.so}
        title="Leo's laptop · 8 AM"
        lines={[{text: "git pull", at: B.pulls - 4, cmd: true}, {text: "git log --oneline", at: pullDep(3) + PULL_LIFE - 10, cmd: true}, ...LOG(4, pullDep(3) + PULL_LIFE + 2, NIGHT.mint)]}
      />
      <StatPanel at={B.payoff} out={B.share + 50} title="Git vs GitHub">
        <div style={{display: "flex"}}>
          <BigStat value="Git" label="on your laptop · offline" size={92} />
          {beat >= B.shares - 6 ? <BigStat value="GitHub" label="online · for the team" color={NIGHT.cyan} size={92} /> : <div style={{flex: 1}} />}
        </div>
      </StatPanel>
    </AbsoluteFill>
  );
};
