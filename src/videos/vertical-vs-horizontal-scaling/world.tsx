import React from "react";
import {Diorama} from "../../shared/diorama/Diorama";
import {directed, drift, follow, orbit, type Shot, type V3} from "../../shared/diorama/camera";
import {along, Block, DAY, hash, House, Hub, Road, Server, Tree, Van} from "../../shared/diorama/props";
import {useCurrentFrame} from "../../shared/motion/clock";
import {frameAtWord} from "../../shared/timings";
import {VOICE} from "./timing";

/**
 * Scale up vs scale out: one town, two sites fed by the same road. Left (z < 0): ONE
 * server that grows into a tower until it hits a ceiling. Right (z > 0): servers added
 * side by side behind a load balancer. Times are beats (30/s) from words.
 * Facts: f-1001..f-1008 (Microsoft Learn). Illustrative world, no real brands.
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
  adding: w("thing2", "adding"),
  servers2: w("thing2", "servers"),
  balancer: w("thing2", "balancer"),
  fails: w("thing2", "fails"),
  others: w("thing2", "others"),
  ceilingS: w("ruler", "But"),
  hits: w("ruler", "hits"),
  restart: w("ruler", "restart"),
  catch: w("closing", "catch"),
  any: w("closing", "Any"),
  session: w("closing", "session"),
  cant: w("closing", "can't"),
  sticky: w("closing", "sticky"),
  keep: w("closing", "Keep"),
  need: w("closing", "need"),
  add: w("payoff", "add"),
  servers3: w("payoff", "servers"),
  auto: w("payoff", "automatically"),
  remove: w("payoff", "remove"),
  again: w("payoff", "again"),
};

// ── places ──
const START: V3 = [-350, 0, 0];
const FORK = -60;
const UP_Z = -70;
const OUT_Z = 80;
const TOWER: V3 = [105, 0, UP_Z];
const HUB: V3 = [20, 0, OUT_Z];
const STORE: V3 = [300, 0, OUT_Z];
/** Right-site servers, in the order they appear; the strips face the lane (z = OUT_Z). */
const SERVERS: V3[] = [
  [110, 0, 50],
  [110, 0, 110],
  [170, 0, 50],
  [170, 0, 110],
  [230, 0, 50],
  [230, 0, 110],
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
  // the push against the ceiling: a small bounce back after it hits
  const bump = beat >= B.hits + 12 ? Math.sin(Math.min(1, (beat - B.hits - 12) / 10) * Math.PI) * -4 : 0;
  return h + bump;
};
const towerWide = (beat: number) => 1 + 0.08 * (smooth(step(beat, B.bigger, 12)) + smooth(step(beat, B.processors, 12)) + smooth(step(beat, B.memory, 12)));
const towerState = (beat: number): "ok" | "busy" | "off" => {
  if (beat >= B.restart && beat < B.restart + 48) return "off";
  return beat < B.bigger ? "busy" : "ok";
};

// ── the right site (scale out) ──
const riseAt = (i: number) => [-1, B.adding, B.servers2, B.add, B.servers3, B.auto][i];
const sinkAt = (i: number) => (i === 5 ? B.remove : i === 4 ? B.again : Infinity);
const serverRise = (i: number, beat: number) => (i === 0 ? 1 : step(beat, riseAt(i), 14) * (1 - step(beat, sinkAt(i), 14)));
const hubRise = (beat: number) => step(beat, B.balancer, 14);
/** The session cube's server; a visitor landing elsewhere before the shared store exists is lost (red). */
const blueTripArrive = [B.cant, B.need];
const outState = (i: number, beat: number): "ok" | "busy" | "down" | "off" => {
  if (beat < B.balancer) return "busy";
  if (i === 1 && beat >= B.fails && beat < B.ceilingS) return "down";
  if (i === 2 && beat >= B.cant && beat < B.cant + 36) return "down";
  if (i === 0 && beat >= B.sticky && beat < B.keep + 20) return "busy";
  return "ok";
};
const exists = (i: number, beat: number) => serverRise(i, beat) > 0.5;

// ── traffic ──
const SPAWN = 15;
const LIFE = 72;
const upRoute: V3[] = [START, [FORK, 0, 0], [FORK, 0, UP_Z], [TOWER[0] - 40, 0, UP_Z]];
const outRoute = (s: number): V3[] => {
  const [sx, , sz] = SERVERS[s];
  return [START, [FORK, 0, 0], [FORK, 0, OUT_Z], HUB, [sx, 0, OUT_Z], [sx, 0, sz + (sz > OUT_Z ? -22 : 22)]];
};
/** Van n departs at n * SPAWN; even vans go to the tower, odd to the right site. */
const vanTarget = (n: number): number => {
  const dep = n * SPAWN;
  if (n % 2 === 0) return -1;
  const arrive = dep + LIFE;
  if (dep < B.balancer - LIFE * 0.5) return 0;
  if (dep >= B.sticky - 40 && dep < B.keep) return 0; // sticky: everyone stuck on server 1
  const ok = SERVERS.map((_, i) => i).filter((i) => exists(i, arrive) && outState(i, arrive) !== "down" && !(i === 2 && arrive < B.need + 10 && arrive >= B.cant - 30));
  return ok[Math.floor(n / 2) % ok.length];
};
const vanAt = (n: number, beat: number) => {
  const t = (beat - n * SPAWN) / LIFE;
  if (t < 0 || t > 1) return null;
  const s = vanTarget(n);
  return along(s < 0 ? upRoute : outRoute(s), t);
};

/** The blue visitor: two scripted trips to server 3, the first lost, the second served. */
const BLUE_LIFE = 80;
const blueAt = (beat: number) => {
  for (const arr of blueTripArrive) {
    const t = (beat - (arr - BLUE_LIFE)) / BLUE_LIFE;
    if (t >= 0 && t <= 1) return along(outRoute(2), t);
  }
  return null;
};
const blueFollow = (beat: number): V3 => along(outRoute(2), (beat - (B.cant - BLUE_LIFE)) / BLUE_LIFE).p;

/** Queue at the tower: arrivals every 20 beats, served at the tower's speed (a pure simulation). */
const upQueue = (beat: number) => {
  let q = 1;
  for (let b = 0; b <= beat; b++) {
    if (b % 20 === 0 && b > 0) q++;
    const st = towerState(b);
    const every = st === "off" ? Infinity : st === "busy" ? 42 : 9;
    if (b % every === 0 && b > 0) q = Math.max(0, q - 1);
  }
  return Math.min(9, q);
};
const outQueue = (beat: number) => {
  let q = 1;
  for (let b = 0; b <= beat; b++) {
    if (b % 20 === 10) q++;
    const every = b < B.balancer ? 42 : 7;
    if (b % every === 0 && b > 0) q = Math.max(0, q - 1);
  }
  return Math.min(9, q);
};

// ── camera ──
const shots: Shot[] = [
  {at: 0, pose: drift([-20, 0, 10], 195, 34, 1300, {from: 0, degPerSec: 2})},
  {at: B.hookYour, pose: drift([50, 0, 5], 200, 30, 760, {from: B.hookYour, degPerSec: 2}), move: 30},
  {at: B.hookBigger, pose: orbit([100, 20, UP_Z], 210, 22, 400), move: 9},
  {at: B.hookMore, pose: orbit([150, 0, OUT_Z], 175, 36, 460), move: 9},
  {at: B.up, pose: drift([TOWER[0], 38, UP_Z], 200, 9, 330, {from: B.up, degPerSec: 4, fov: 32}), move: 14},
  {at: B.works, pose: drift([TOWER[0], 50, UP_Z], 235, 22, 430, {from: B.works, degPerSec: 4}), move: 22},
  {at: B.out, pose: drift([150, 0, OUT_Z], 170, 46, 540, {from: B.out, degPerSec: -3}), move: 9},
  {at: B.balancer, pose: drift([HUB[0], 8, OUT_Z], 200, 30, 320, {from: B.balancer, degPerSec: 4}), move: 16},
  {at: B.fails, pose: orbit([110, 20, 110], 200, 20, 210), move: 0},
  {at: B.others, pose: drift([150, 0, OUT_Z], 190, 40, 580, {from: B.others}), move: 20},
  {at: B.ceilingS, pose: drift([TOWER[0], 90, UP_Z], 240, 10, 440, {from: B.ceilingS, degPerSec: 3}), move: 12},
  {at: B.restart, pose: orbit([TOWER[0], 40, UP_Z], 192, 12, 230), move: 0},
  {at: B.catch, pose: drift([150, 0, OUT_Z], 200, 38, 620, {from: B.catch}), move: 9},
  {at: B.any, pose: follow(blueFollow, [-170, 170, -40], 30), move: 18},
  {at: B.session, pose: orbit([110, 34, 50], 215, 34, 240), move: 10},
  {at: B.cant, pose: orbit([170, 18, 50], 130, 22, 230), move: 0},
  {at: B.sticky, pose: drift([110, 0, 70], 160, 46, 500, {from: B.sticky, degPerSec: 3}), move: 16},
  {at: B.keep, pose: drift([235, 10, OUT_Z], 160, 34, 460, {from: B.keep, degPerSec: 3}), move: 22},
  {at: B.add, pose: drift([40, 0, 15], 200, 38, 1350, {from: B.add, degPerSec: 2.5}), move: 34},
];
export const camera = directed(shots);

// ── pieces ──
const QueueLine: React.FC<{n: number; at: V3; dir: V3; beat: number}> = ({n, at, dir, beat}) => (
  <>
    {Array.from({length: n}, (_, k) => {
      const creep = ((beat % 20) / 20) * 2;
      const d = k * 17 - creep;
      return <Van key={k} p={[at[0] - dir[0] * d, 0, at[2] - dir[2] * d]} heading={Math.atan2(-dir[2], dir[0])} tint="#9AA7B4" />;
    })}
  </>
);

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

/** Cables from the shared store to every server that exists. */
const Cables: React.FC<{beat: number}> = ({beat}) => {
  const k = step(beat, B.keep + 14, 16);
  if (k <= 0) return null;
  const x0 = STORE[0] - 18;
  const x1 = x0 - (x0 - 110) * k;
  return (
    <>
      <Block p={[(x0 + x1) / 2, 0.9, OUT_Z + 6]} s={[x0 - x1, 0.8, 2.4]} c="#2FB5A8" />
      {SERVERS.map((s, i) =>
        exists(i, beat) && s[0] >= x1 ? <Block key={i} p={[s[0], 0.9, (OUT_Z + 6 + s[2]) / 2]} s={[2.4, 0.8, Math.abs(s[2] - OUT_Z - 6) - 14]} c="#2FB5A8" /> : null,
      )}
    </>
  );
};

/** The user's session: a blue cube in server 1's memory, moved to the shared store. */
const Session: React.FC<{beat: number}> = ({beat}) => {
  if (beat < B.session - 10) return null;
  const from: V3 = [SERVERS[0][0], 38, SERVERS[0][2]];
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
    .filter((v) => v.s && !(vanTarget(v.n) >= 0 && beat < B.balancer));
  const blue = blueAt(beat);
  return (
    <Diorama camera={camera} shadowSpan={480}>
      <Road a={START} b={[FORK, 0, 0]} />
      <Road a={[FORK, 0, UP_Z]} b={[FORK, 0, OUT_Z]} />
      <Road a={[FORK, 0, UP_Z]} b={[TOWER[0] - 18, 0, UP_Z]} />
      <Road a={[FORK, 0, OUT_Z]} b={[260, 0, OUT_Z]} />
      {/* left: one server that grows */}
      <Server p={TOWER} state={towerState(beat)} h={towerH(beat)} wide={towerWide(beat)} />
      <Ceiling beat={beat} />
      <QueueLine n={upQueue(beat)} at={[TOWER[0] - 30, 0, UP_Z]} dir={[1, 0, 0]} beat={beat} />
      {/* right: more servers behind a load balancer */}
      <Hub p={HUB} rise={hubRise(beat)} />
      {SERVERS.map((s, i) => (
        <Server key={i} p={s} r={s[2] > OUT_Z ? -Math.PI / 2 : Math.PI / 2} state={outState(i, beat)} rise={serverRise(i, beat)} />
      ))}
      {beat < B.balancer + 40 ? <QueueLine n={beat < B.balancer ? outQueue(beat) : Math.max(0, outQueue(B.balancer) - Math.floor((beat - B.balancer) / 6))} at={[SERVERS[0][0] - 8, 0, OUT_Z]} dir={[1, 0, 0]} beat={beat} /> : null}
      <Store beat={beat} />
      <Cables beat={beat} />
      <Session beat={beat} />
      {/* the town */}
      {Array.from({length: 14}, (_, i) => (
        <House key={i} x={-340 + (i % 7) * 24} z={i < 7 ? -42 : 42} i={i} />
      ))}
      {Array.from({length: 26}, (_, i) => (
        <Tree key={i} x={-200 + hash(i) * 520} z={(i % 2 ? 1 : -1) * (150 + hash(i + 9) * 90)} i={i} />
      ))}
      {vans.map((v) => (
        <Van key={v.n} p={v.s!.p} heading={v.s!.heading} tint="#9AA7B4" />
      ))}
      {blue ? <Van p={blue.p} heading={blue.heading} tint="#3E8EDE" /> : null}
    </Diorama>
  );
};
