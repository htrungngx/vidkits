import React from "react";
import {AbsoluteFill} from "remotion";
import {Diorama} from "../../shared/diorama/Diorama";
import {directed, drift, follow, orbit, type Shot, type V3} from "../../shared/diorama/camera";
import {along, Block, DAY, hash, House, Hub, Road, Server, Tree, Van} from "../../shared/diorama/props";
import {Tags, type TagSpec} from "../../shared/diorama/Tags";
import {useCurrentFrame} from "../../shared/motion/clock";
import {frameAtWord} from "../../shared/timings";
import {VOICE} from "./timing";

/**
 * Scale up vs scale out: one town, one road that forks to two sites running the same app.
 * Left (z < 0): ONE server that grows into a tower until it hits a ceiling. Right (z > 0):
 * copies of the same server added side by side behind a load balancer. Every server
 * faces the road it is fed from (-x, towards the camera). A load bar beside each server
 * shows its share of the traffic: that is what "spreading the load" looks like.
 * Times are beats (30/s) from words. Facts: f-1001..f-1009 (Microsoft Learn). Illustrative.
 */
const w = (scene: string, word: string, nth = 1) => frameAtWord(VOICE, 30, scene, word, nth);

export const B = {
  hookYour: w("hook", "Your"),
  hookBigger: w("hook", "bigger"),
  hookMore: w("hook", "more"),
  up: w("thing1", "up"),
  bigger: w("thing1", "bigger"),
  processors: w("thing1", "processors"),
  memory: w("thing1", "memory"),
  works: w("thing1", "works"),
  out: w("thing2", "out"),
  copies: w("thing2", "copies"),
  same: w("thing2", "same"),
  side: w("thing2", "side", 2),
  balancer: w("thing2", "balancer"),
  spreads: w("thing2", "spreads"),
  slice: w("thing2", "slice"),
  need: w("thing2", "Need"),
  addCopy: w("thing2", "Add"),
  fails: w("thing2", "fails"),
  others: w("thing2", "others"),
  rulerStart: w("ruler", "But"),
  hits: w("ruler", "hits"),
  restart: w("ruler", "restart"),
  catch: w("closing", "catch"),
  any: w("closing", "Any"),
  session: w("closing", "session"),
  cant: w("closing", "can't"),
  keep: w("closing", "Keep"),
  needEnd: w("closing", "need"),
  many: w("payoff", "Many"),
  add: w("payoff", "add"),
  auto: w("payoff", "automatically"),
  drops: w("payoff", "drops"),
  remove: w("payoff", "remove"),
  them: w("payoff", "them"),
};

// ── places ──
const START: V3 = [-350, 0, 0];
const FORK = -60;
const UP_Z = -70;
const OUT_Z = 80;
const TOWER: V3 = [105, 0, UP_Z];
const HUB: V3 = [20, 0, OUT_Z];
/** The junction street the copies' lanes leave from. */
const JX = 80;
const STORE: V3 = [310, 0, OUT_Z];
/** Copies of the same server, in the order they appear. All face -x. */
const COPIES: V3[] = [
  [140, 0, 80],
  [140, 0, 20],
  [140, 0, 140],
  [220, 0, 50],
  [220, 0, 110],
  [220, 0, 170],
];
const CEILING = 122;

const step = (beat: number, at: number, len = 10) => Math.min(1, Math.max(0, (beat - at) / len));
const smooth = (t: number) => t * t * (3 - 2 * t);

// ── the tower (scale up) ──
const towerH = (beat: number) => {
  const grow: [number, number][] = [
    [B.bigger, 60],
    [B.processors, 86],
    [B.memory, 110],
    [B.hits, CEILING],
  ];
  let h = 32;
  for (const [at, to] of grow) h += (to - h) * smooth(step(beat, at, 12));
  const bump = beat >= B.hits + 12 ? Math.sin(Math.min(1, (beat - B.hits - 12) / 10) * Math.PI) * -4 : 0;
  return h + bump;
};
const towerWide = (beat: number) => 1 + 0.08 * (smooth(step(beat, B.bigger, 12)) + smooth(step(beat, B.processors, 12)) + smooth(step(beat, B.memory, 12)));
const towerOff = (beat: number) => beat >= B.restart && beat < B.restart + 48;
const towerState = (beat: number): "ok" | "busy" | "off" => (towerOff(beat) ? "off" : beat < B.bigger ? "busy" : "ok");
/** Tower capacity in "servers": 1, then each step adds more. */
const towerCap = (beat: number) => 1 + 0.6 * (step(beat, B.bigger, 12) + step(beat, B.processors, 12) + step(beat, B.memory, 12));

// ── the copies (scale out) ──
const riseAt = [-1, B.copies, B.same, B.addCopy, B.add, B.auto];
const sinkAt = [Infinity, Infinity, Infinity, Infinity, B.them, B.remove];
const copyRise = (i: number, beat: number) => (i === 0 ? 1 : step(beat, riseAt[i], 14) * (1 - step(beat, sinkAt[i], 14)));
const exists = (i: number, beat: number) => copyRise(i, beat) > 0.5;
const hubRise = (beat: number) => step(beat, B.balancer, 14);
const copyState = (i: number, beat: number): "ok" | "busy" | "down" => {
  if (i === 1 && beat >= B.fails && beat < B.rulerStart) return "down";
  if (i === 2 && beat >= B.cant && beat < B.cant + 40) return "down";
  return beat < B.spreads ? (i === 0 ? "busy" : "ok") : "ok";
};
const serving = (beat: number) => COPIES.map((_, i) => i).filter((i) => exists(i, beat) && copyState(i, beat) !== "down");

/** Traffic, in "one server's worth": steady, then a rush before autoscale, then a quiet spell. */
const demand = (beat: number) => 1.15 + 0.6 * smooth(step(beat, B.many - 10, 30)) - 0.95 * smooth(step(beat, B.drops, 20));
/** Share of a server's capacity in use (0..1); the bars beside the servers. */
const loadAt = (i: number, beat: number) => {
  if (i < 0) return towerOff(beat) ? 1 : Math.min(1, demand(beat) / 2 / towerCap(beat));
  if (!exists(i, beat) || copyState(i, beat) === "down") return 0;
  if (beat < B.spreads) return i === 0 ? 1 : 0;
  return Math.min(1, demand(beat) / serving(beat).length);
};
/** Smoothed over the last 16 beats, so bars glide instead of jumping. */
const load = (i: number, beat: number) => [0, 4, 8, 12, 16].reduce((s, d) => s + loadAt(i, beat - d), 0) / 5;

// ── traffic ──
const SPAWN = 15;
const LIFE = 72;
const upRoute: V3[] = [START, [FORK, 0, 0], [FORK, 0, UP_Z], [TOWER[0] - 40, 0, UP_Z]];
const outRoute = (s: number): V3[] => {
  const [sx, , sz] = COPIES[s];
  return [START, [FORK, 0, 0], [FORK, 0, OUT_Z], HUB, [JX, 0, OUT_Z], [JX, 0, sz], [sx - 22, 0, sz]];
};
/** Van n departs at n * SPAWN; even vans go to the tower, odd ones to the copies, round robin over the serving ones. */
const vanTarget = (n: number): number => {
  if (n % 2 === 0) return -1;
  const ok = serving(n * SPAWN + LIFE * 0.6).filter((i) => !(i === 2 && n * SPAWN + LIFE >= B.cant - 40 && n * SPAWN < B.needEnd));
  return ok.length ? ok[Math.floor(n / 2) % ok.length] : 0;
};
const vanAt = (n: number, beat: number) => {
  const t = (beat - n * SPAWN) / LIFE;
  if (t < 0 || t > 1) return null;
  const s = vanTarget(n);
  return along(s < 0 ? upRoute : outRoute(s), t);
};

/** The blue visitor: two trips to copy 3, the first without its session (red), the second served. */
const BLUE_LIFE = 80;
const BLUE_TRIPS = [B.cant, B.needEnd];
const blueAt = (beat: number) => {
  for (const arr of BLUE_TRIPS) {
    const t = (beat - (arr - BLUE_LIFE)) / BLUE_LIFE;
    if (t >= 0 && t <= 1) return along(outRoute(2), t);
  }
  return null;
};
const blueFollow = (beat: number): V3 => along(outRoute(2), (beat - (B.cant - BLUE_LIFE)) / BLUE_LIFE).p;

/** Queue at the tower: arrivals every 20 beats, served at the tower's speed (a pure simulation). */
const upQueue = (beat: number) => {
  let q = 1;
  for (let b = 1; b <= beat; b++) {
    if (b % 20 === 0) q++;
    const st = towerState(b);
    const every = st === "off" ? Infinity : st === "busy" ? 42 : 9;
    if (b % every === 0) q = Math.max(0, q - 1);
  }
  return Math.min(9, q);
};
const outQueue = (beat: number) => {
  let q = 1;
  for (let b = 1; b <= beat; b++) {
    if (b % 20 === 10) q++;
    if (b % (b < B.spreads ? 42 : 6) === 0) q = Math.max(0, q - 1);
  }
  return Math.min(9, q);
};

// ── camera ──
const OUT_LOOK: V3 = [160, 0, 90];
const shots: Shot[] = [
  {at: 0, pose: drift([-20, 0, 10], 195, 34, 1300, {from: 0, degPerSec: 2})},
  {at: B.hookYour, pose: drift([50, 0, 5], 200, 30, 780, {from: B.hookYour, degPerSec: 2}), move: 30},
  {at: B.hookBigger, pose: orbit([100, 20, UP_Z], 210, 22, 400), move: 9},
  {at: B.hookMore, pose: orbit([140, 0, OUT_Z], 190, 34, 440), move: 9},
  {at: B.up, pose: drift([TOWER[0], 38, UP_Z], 200, 9, 330, {from: B.up, degPerSec: 4, fov: 32}), move: 14},
  {at: B.works, pose: drift([TOWER[0], 50, UP_Z], 235, 22, 430, {from: B.works, degPerSec: 4}), move: 22},
  // scale out: front view of the copies, then the hub, then the load bars
  {at: B.out, pose: drift(OUT_LOOK, 192, 32, 560, {from: B.out, degPerSec: -2}), move: 9},
  {at: B.balancer, pose: drift([HUB[0] + 20, 8, OUT_Z], 205, 30, 340, {from: B.balancer, degPerSec: 4}), move: 16},
  {at: B.slice, pose: drift([130, 22, 80], 186, 22, 640, {from: B.slice, degPerSec: -3}), move: 16},
  {at: B.addCopy, pose: drift([180, 0, 90], 196, 36, 600, {from: B.addCopy}), move: 14},
  {at: B.fails, pose: orbit([140, 46, 20], 190, 18, 270), move: 0},
  {at: B.others, pose: drift([170, 10, 90], 200, 30, 560, {from: B.others}), move: 18},
  // the ceiling
  {at: B.rulerStart, pose: drift([TOWER[0], 90, UP_Z], 240, 10, 440, {from: B.rulerStart, degPerSec: 3}), move: 12},
  {at: B.restart, pose: orbit([TOWER[0], 40, UP_Z], 192, 12, 230), move: 0},
  // the catch: state
  {at: B.catch, pose: drift(OUT_LOOK, 200, 36, 620, {from: B.catch}), move: 9},
  {at: B.any, pose: follow(blueFollow, [-200, 200, 30], 30), move: 18},
  {at: B.session, pose: orbit([140, 34, 80], 205, 30, 250), move: 10},
  {at: B.cant, pose: orbit([140, 46, 140], 190, 20, 270), move: 0},
  {at: B.keep, pose: drift([235, 10, OUT_Z], 165, 34, 480, {from: B.keep, degPerSec: 3}), move: 22},
  // autoscale, then the widest shot
  {at: B.many, pose: drift([200, 10, 110], 196, 36, 760, {from: B.many, degPerSec: 2}), move: 24},
  {at: B.drops, pose: drift([60, 0, 30], 200, 38, 1400, {from: B.drops, degPerSec: 2.5}), move: 34},
];
export const camera = directed(shots);

// ── labels pinned to the world ──
const top = (p: V3, h = 40): V3 => [p[0], h, p[2]];
const TAGS: TagSpec[] = [
  {p: top(TOWER, 40), text: "your app", from: B.hookYour, to: B.hookBigger},
  {p: top(COPIES[0], 40), text: "your app", from: B.hookYour, to: B.hookBigger},
  {p: (b) => top(TOWER, towerH(b) + 6), text: "1 bigger server", from: B.bigger, to: B.works},
  ...[0, 1, 2].map((i) => ({p: top(COPIES[i], 42), text: `copy ${i + 1}`, from: riseAt[Math.max(1, i)] + (i === 0 ? -6 : 6), to: B.slice})),
  ...[0, 1, 2].map((i) => ({p: top(COPIES[i], 42), text: "⅓ of the load", from: B.slice, to: B.addCopy, tone: "good" as const})),
  {p: top(COPIES[3], 42), text: "copy 4", from: B.addCopy + 6, to: B.fails, tone: "info"},
  {p: top(COPIES[1], 42), text: "down", from: B.fails, to: B.rulerStart, tone: "bad"},
  {p: [TOWER[0], CEILING + 6, TOWER[2]], text: "biggest size", from: B.hits + 4, to: B.restart, tone: "bad"},
  {p: top(TOWER, 60), text: "restarting…", from: B.restart + 2, to: B.restart + 48, tone: "bad"},
  {p: [COPIES[0][0], 50, COPIES[0][2]], text: "session", from: B.session, to: B.keep, tone: "info"},
  {p: top(COPIES[2], 42), text: "no session here", from: B.cant, to: B.keep, tone: "bad"},
  {p: [STORE[0], 44, STORE[2]], text: "shared store", from: B.keep + 12, to: B.many, tone: "info"},
  {p: top(COPIES[4], 42), text: "auto-added", from: B.add + 8, to: B.drops, tone: "good"},
  {p: top(COPIES[5], 42), text: "auto-added", from: B.auto + 8, to: B.drops, tone: "good"},
];

// ── pieces ──
const QueueLine: React.FC<{n: number; at: V3; beat: number}> = ({n, at, beat}) => (
  <>
    {Array.from({length: n}, (_, k) => (
      <Van key={k} p={[at[0] - k * 17 + ((beat % 20) / 20) * 2, 0, at[2]]} heading={0} tint="#9AA7B4" />
    ))}
  </>
);

/** A load bar standing beside a server's front: the share of its capacity in use. */
const LoadBar: React.FC<{p: V3; f: number; rise?: number}> = ({p, f, rise = 1}) => {
  if (rise <= 0.05) return null;
  const H = 34;
  const c = f > 0.85 ? DAY.bad : f > 0.55 ? "#FFC23D" : DAY.ok;
  return (
    <group position={[p[0], 0, p[2]]} scale={[1, rise, 1]}>
      <Block p={[0, H / 2, 0]} s={[3, H, 3]} c="#DDE3E8" />
      {f > 0.01 ? <Block p={[-0.3, (H * f) / 2, 0]} s={[3.4, H * f, 3.4]} c={c} emissive={0.35} /> : null}
    </group>
  );
};

const Ceiling: React.FC<{beat: number}> = ({beat}) => {
  const k = step(beat, B.hits - 4, 8);
  if (k <= 0) return null;
  const flash = beat < B.hits + 30 ? 0.5 + 0.5 * Math.cos((beat - B.hits) / 3) : 0;
  return (
    <group position={[TOWER[0], CEILING + 1.5, TOWER[2]]}>
      <mesh>
        <boxGeometry args={[70, 2, 60]} />
        <meshStandardMaterial color={DAY.bad} transparent opacity={0.28 * k + 0.2 * flash} emissive={DAY.bad} emissiveIntensity={0.3 + flash * 0.6} />
      </mesh>
      {[-1, 1].map((sx) => [-1, 1].map((sz) => <Block key={`${sx}${sz}`} p={[sx * 35, -CEILING / 2, sz * 30]} s={[1.2, CEILING, 1.2]} c={DAY.bad} />))}
    </group>
  );
};

const Store: React.FC<{beat: number}> = ({beat}) => {
  const r = step(beat, B.keep, 14);
  if (r <= 0) return null;
  return (
    <group position={[STORE[0], 0, STORE[2]]} scale={[1, r, 1]}>
      {[0, 1, 2].map((k) => (
        <mesh key={k} position={[0, 6 + k * 11, 0]} castShadow>
          <cylinderGeometry args={[17, 17, 9, 24]} />
          <meshStandardMaterial color="#2FB5A8" flatShading />
        </mesh>
      ))}
    </group>
  );
};

/** Cables from the shared store to the back of every copy. */
const CABLE = "#2FB5A8";
const Cables: React.FC<{beat: number}> = ({beat}) => {
  const k = step(beat, B.keep + 14, 16);
  if (k <= 0) return null;
  const x0 = STORE[0] - 18;
  const x1 = x0 - (x0 - 158) * k;
  return (
    <>
      <Block p={[(x0 + x1) / 2, 0.9, OUT_Z]} s={[x0 - x1, 0.8, 2.4]} c={CABLE} />
      {COPIES.map((s, i) => {
        const bx = s[0] + 22;
        if (!exists(i, beat) || bx < x1 || s[2] === OUT_Z) return null;
        return <Block key={i} p={[bx, 0.9, (OUT_Z + s[2]) / 2]} s={[2.4, 0.8, Math.abs(s[2] - OUT_Z)]} c={CABLE} />;
      })}
    </>
  );
};

/** The user's session: a blue cube in copy 1's memory, moved to the shared store. */
const Session: React.FC<{beat: number}> = ({beat}) => {
  if (beat < B.session - 10) return null;
  const from: V3 = [COPIES[0][0], 38, COPIES[0][2]];
  const to: V3 = [STORE[0], 34, STORE[2]];
  const t = smooth(step(beat, B.keep + 10, 30));
  const arc = Math.sin(t * Math.PI) * 60;
  const p: V3 = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t + arc, from[2] + (to[2] - from[2]) * t];
  const pop = step(beat, B.session - 10, 8);
  return <Block p={p} s={[9 * pop, 9 * pop, 9 * pop]} c="#3E8EDE" emissive={0.25} />;
};

export const World3D: React.FC = () => {
  const beat = useCurrentFrame();
  const vans = Array.from({length: Math.ceil((beat + 1) / SPAWN) + 1}, (_, n) => n)
    .map((n) => ({n, s: vanAt(n, beat)}))
    .filter((v) => v.s && !(vanTarget(v.n) >= 0 && beat < B.spreads));
  const blue = blueAt(beat);
  const live = COPIES.map((_, i) => i).filter((i) => copyRise(i, beat) > 0);
  const zs = live.map((i) => COPIES[i][2]);
  return (
    <AbsoluteFill>
      <Diorama camera={camera} shadowSpan={480}>
        <Road a={START} b={[FORK, 0, 0]} />
        <Road a={[FORK, 0, UP_Z]} b={[FORK, 0, OUT_Z]} />
        <Road a={[FORK, 0, UP_Z]} b={[TOWER[0] - 18, 0, UP_Z]} />
        <Road a={[FORK, 0, OUT_Z]} b={[JX, 0, OUT_Z]} />
        {zs.length > 1 ? <Road a={[JX, 0, Math.min(...zs)]} b={[JX, 0, Math.max(...zs)]} w={14} /> : null}
        {live.map((i) => (
          <Road key={i} a={[JX, 0, COPIES[i][2]]} b={[COPIES[i][0] - 18, 0, COPIES[i][2]]} w={14} />
        ))}
        {/* left: one server that grows */}
        <Server p={TOWER} state={towerState(beat)} h={towerH(beat)} wide={towerWide(beat)} />
        <LoadBar p={[TOWER[0] - 24, 0, TOWER[2] + 24]} f={load(-1, beat)} />
        <Ceiling beat={beat} />
        <QueueLine n={upQueue(beat)} at={[TOWER[0] - 30, 0, UP_Z]} beat={beat} />
        {/* right: copies of the same server behind a load balancer */}
        <Hub p={HUB} rise={hubRise(beat)} />
        {COPIES.map((s, i) => (
          <React.Fragment key={i}>
            <Server p={s} state={copyState(i, beat)} rise={copyRise(i, beat)} />
            <LoadBar p={[s[0] - 20, 0, s[2] + 17]} f={load(i, beat)} rise={copyRise(i, beat)} />
          </React.Fragment>
        ))}
        {beat < B.spreads + 40 ? <QueueLine n={beat < B.spreads ? outQueue(beat) : Math.max(0, outQueue(B.spreads) - Math.floor((beat - B.spreads) / 6))} at={[COPIES[0][0] - 30, 0, OUT_Z]} beat={beat} /> : null}
        <Store beat={beat} />
        <Cables beat={beat} />
        <Session beat={beat} />
        {/* the town */}
        {Array.from({length: 14}, (_, i) => (
          <House key={i} x={-340 + (i % 7) * 24} z={i < 7 ? -42 : 42} i={i} />
        ))}
        {Array.from({length: 26}, (_, i) => (
          <Tree key={i} x={-200 + hash(i) * 540} z={i % 2 ? 230 + hash(i + 9) * 90 : -(150 + hash(i + 9) * 90)} i={i} />
        ))}
        {vans.map((v) => (
          <Van key={v.n} p={v.s!.p} heading={v.s!.heading} tint="#9AA7B4" />
        ))}
        {blue ? <Van p={blue.p} heading={blue.heading} tint="#3E8EDE" /> : null}
      </Diorama>
      <Tags camera={camera} tags={TAGS} />
    </AbsoluteFill>
  );
};
