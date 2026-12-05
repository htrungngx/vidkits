import React from "react";
import {Diorama} from "../../shared/diorama/Diorama";
import {directed, drift, follow, orbit, type Shot, type V3} from "../../shared/diorama/camera";
import {along, DAY, House, Hub, Road, Server, Tree, Van, hash} from "../../shared/diorama/props";
import {useCurrentFrame} from "../../shared/motion/clock";
import {frameAtWord} from "../../shared/timings";
import {VOICE} from "./timing";

/**
 * The load-balancer world: one diorama for the whole video (ShortsTemplate background),
 * so the camera travels between scenes. Times are beats (30 per second), from words.
 * The route runs +x from the neighbourhood to the hub to the servers; the camera
 * mostly sits behind the start (azimuth ~195°) so the route climbs the 9:16 frame.
 * Facts: f-0901..f-0906 (AWS ELB docs, nginx docs). Illustrative world, no real brands.
 */
const w = (scene: string, word: string, nth = 1) => frameAtWord(VOICE, 30, scene, word, nth);

const START: V3 = [-260, 0, 0];
const HUB: V3 = [0, 0, 0];
const SERVERS: V3[] = [
  [160, 0, -70],
  [160, 0, 0],
  [160, 0, 70],
  [250, 0, -35],
  [250, 0, 35],
];

// Story beats (all from the voice)
export const B = {
  queue: w("hook", "line"),
  lbIn: w("layer1", "balancer"),
  several: w("layer1", "several"),
  spreads: w("layer1", "spreads"),
  round: w("layer2", "round"),
  smarter: w("layer2", "smarter"),
  checking: w("hardest", "checking"),
  fails: w("hardest", "fails"),
  healthy: w("hardest", "healthy"),
  add: w("payoff", "add"),
  breaks: w("problem", "breaks"),
  front: w("layer1", "Every"),
  sticky: w("layer2", "stick"),
};
/** The junction where the server street meets the main road; every server has its own lane off it. */
const JX = 60;

/** Which servers exist and can take traffic at a beat. */
const serverState = (i: number, beat: number): "ok" | "busy" | "down" | "off" => {
  if (beat < B.lbIn) return i === 1 ? (beat >= B.breaks ? "down" : "busy") : "off";
  if (i >= 3) return beat >= B.add ? "ok" : "off";
  if (i === 1 && beat >= B.fails) return "down";
  return "ok";
};
const rise = (i: number, beat: number) => {
  const at = i === 1 ? -1 : i >= 3 ? B.add : B.several;
  return at < 0 ? 1 : Math.min(1, Math.max(0, (beat - at) / 14));
};
const healthy = (beat: number) => SERVERS.map((_, i) => i).filter((i) => serverState(i, beat) === "ok");

/** Vans after the load balancer arrives: one every 14 beats, routed by the method in force at departure. */
const SPAWN = 14;
const LIFE = 70;
/** Vans drive on the roads: main road → through the hub → junction → along the server street → the server's lane. */
const routeTo = (s: number): V3[] => [START, HUB, [JX, 0, 0], [JX, 0, SERVERS[s][2]], [SERVERS[s][0] - 22, 0, SERVERS[s][2]]];
/** The visitor who sticks to one server (every third van in "stick"). */
const STICKY_SERVER = 2;
const isSticky = (n: number) => {
  const dep = B.spreads + n * SPAWN;
  return dep >= B.sticky && dep < B.checking && n % 3 === 0;
};
const vanTarget = (n: number) => {
  const dep = B.spreads + n * SPAWN;
  const ok = healthy(dep + LIFE * 0.4);
  if (dep >= B.smarter && dep < B.sticky) return ok.includes(1) ? 1 : ok[0]; // least connected: server 2 has the fewest
  if (isSticky(n)) return STICKY_SERVER; // the same visitor, the same server
  return ok[n % ok.length]; // round robin over the healthy servers
};
export const vanAt = (n: number, beat: number) => {
  const dep = B.spreads + n * SPAWN;
  const t = (beat - dep) / LIFE;
  if (t < 0 || t > 1) return null;
  return {...along(routeTo(vanTarget(n)), t), target: vanTarget(n)};
};
/** The van the camera rides with in "round robin". */
const RIDER = Math.max(0, Math.ceil((B.round - 20 - B.spreads) / SPAWN));
/** Where the rider is, held at its start before departure and at the server after arrival (the camera never snaps). */
const riderAt = (beat: number): V3 => along(routeTo(vanTarget(RIDER)), (beat - (B.spreads + RIDER * SPAWN)) / LIFE).p;

const WIDE = orbit([-10, 0, 0], 195, 34, 920);

const shots: Shot[] = [
  {at: 0, pose: drift([-40, 0, 0], 195, 34, 900, {from: 0, degPerSec: 2})},
  {at: w("hook", "server"), pose: drift([120, 0, 0], 205, 26, 420, {from: w("hook", "server"), degPerSec: 4}), move: 30},
  {at: w("hook", "load"), pose: orbit([20, 0, 0], 220, 52, 820), move: 8},
  {at: w("problem", "single"), pose: drift([150, 8, 0], 150, 16, 300, {from: w("problem", "single"), degPerSec: 3}), move: 20},
  {at: B.breaks, pose: orbit([160, 22, 0], 175, 20, 190), move: 0},
  {at: w("problem", "whole"), pose: orbit([40, 0, 0], 195, 40, 760), move: 24},
  {at: w("layer1", "A"), pose: drift([-10, 0, 0], 195, 34, 920, {from: w("layer1", "A")}), move: 26},
  {at: B.lbIn, pose: drift([0, 6, 0], 210, 30, 380, {from: B.lbIn, degPerSec: 5}), move: 18},
  {at: B.several, pose: drift([90, 0, 0], 195, 36, 720, {from: B.several}), move: 22},
  {at: B.front, pose: drift([0, 8, 0], 200, 28, 300, {from: B.front, degPerSec: -4}), move: 18},
  {at: B.round, pose: follow(riderAt, [-200, 200, 30], 30), move: 16},
  {at: B.smarter, pose: drift([160, 0, 0], 255, 30, 430, {from: B.smarter, degPerSec: -3}), move: 9},
  {at: B.sticky, pose: drift([110, 0, 40], 140, 48, 520, {from: B.sticky, degPerSec: 3}), move: 14},
  {at: B.checking, pose: drift([0, 10, 0], 215, 28, 270, {from: B.checking, degPerSec: 4}), move: 20},
  {at: B.fails, pose: orbit([160, 20, 0], 190, 22, 230), move: 0},
  {at: B.healthy, pose: drift([90, 0, 0], 230, 40, 680, {from: B.healthy}), move: 22},
  {at: B.add, pose: drift([120, 0, 0], 205, 44, 1080, {from: B.add, degPerSec: 2.5}), move: 30},
];
export const camera = directed(shots);
export const WIDE_POSE = WIDE;

/** Before the load balancer: a queue of vans grows at the one server. */
const Queue: React.FC<{beat: number}> = ({beat}) => {
  if (beat >= B.lbIn + 20) return null;
  const n = Math.min(11, Math.floor(beat / 18) + 1);
  const fade = beat >= B.lbIn ? 1 - (beat - B.lbIn) / 20 : 1;
  return (
    <group scale={[1, Math.max(0.01, fade), 1]}>
      {Array.from({length: n}, (_, k) => {
        const x = 118 - k * 17;
        const arriving = k === n - 1 && beat < B.breaks ? Math.max(0, 1 - ((beat % 18) / 18)) * 60 : 0;
        return <Van key={k} p={[x - arriving, 0, 0]} heading={0} tint={k === 0 ? DAY.accent : "#9AA7B4"} />;
      })}
    </group>
  );
};

/** Parcels stacked by each server = its active connections (during "fewest connections"). */
const Connections: React.FC<{beat: number}> = ({beat}) => {
  if (beat < B.smarter - 6 || beat >= B.sticky) return null;
  const counts = [3, 1, 4];
  return (
    <>
      {counts.map((c, i) =>
        Array.from({length: c}, (_, k) => (
          <mesh key={`${i}-${k}`} position={[SERVERS[i][0] - 30, 3 + k * 5.4, SERVERS[i][2] + 16]} castShadow>
            <boxGeometry args={[7, 5, 7]} />
            <meshStandardMaterial color={DAY.parcel} flatShading />
          </mesh>
        )),
      )}
    </>
  );
};

/** Health pulses: rings travelling from the hub to each server while it checks them. */
const Pulses: React.FC<{beat: number}> = ({beat}) => {
  if (beat < B.checking || beat > B.healthy + 40) return null;
  const t = ((beat - B.checking) % 24) / 24;
  return (
    <>
      {[0, 1, 2].map((i) => {
        const s = SERVERS[i];
        const p: V3 = [HUB[0] + (s[0] - HUB[0]) * t, 10, HUB[2] + (s[2] - HUB[2]) * t];
        const down = serverState(i, beat) === "down";
        return (
          <mesh key={i} position={[...p]}>
            <sphereGeometry args={[3.2, 10, 8]} />
            <meshStandardMaterial color={down ? DAY.bad : DAY.ok} emissive={down ? DAY.bad : DAY.ok} emissiveIntensity={0.8} />
          </mesh>
        );
      })}
    </>
  );
};

export const World3D: React.FC = () => {
  const beat = useCurrentFrame();
  const lb = Math.min(1, Math.max(0, (beat - B.lbIn) / 14));
  const vans = beat >= B.spreads ? Array.from({length: 120}, (_, n) => n).map((n) => ({n, s: vanAt(n, beat)})).filter((v) => v.s) : [];
  return (
    <Diorama camera={camera}>
      {/* roads: the one-server road first; the hub's branches appear with it */}
      <Road a={START} b={[140, 0, 0]} />
      {lb > 0 ? <Road a={[JX, 0, -70]} b={[JX, 0, 70]} w={14} /> : null}
      {lb > 0 ? SERVERS.slice(0, beat >= B.add ? 5 : 3).map((s, i) => <Road key={i} a={[JX, 0, s[2]]} b={[s[0] - 20, 0, s[2]]} w={14} />) : null}
      <Hub p={HUB} rise={lb} pulse={beat >= B.checking && beat < B.healthy ? 0.5 + 0.5 * Math.sin(beat / 3) : 0} />
      {SERVERS.map((s, i) => (
        <Server key={i} p={s} state={serverState(i, beat)} rise={serverState(i, beat) === "off" ? 0 : rise(i, beat)} pulse={vans.some((v) => v.s!.target === i && (beat - (B.spreads + v.n * SPAWN)) / LIFE > 0.93) ? 1 : 0} />
      ))}
      {Array.from({length: 14}, (_, i) => (
        <House key={i} x={-250 + (i % 7) * 24} z={i < 7 ? -42 : 42} i={i} />
      ))}
      {Array.from({length: 22}, (_, i) => (
        <Tree key={i} x={-120 + hash(i) * 420} z={(i % 2 ? 1 : -1) * (120 + hash(i + 9) * 90)} i={i} />
      ))}
      <Queue beat={beat} />
      <Connections beat={beat} />
      <Pulses beat={beat} />
      {vans.map((v) => (
        <Van key={v.n} p={v.s!.p} heading={v.s!.heading} tint={v.n === RIDER && beat >= B.round - 20 && beat < B.smarter ? DAY.accent : isSticky(v.n) ? "#5FA8E0" : "#9AA7B4"} />
      ))}
    </Diorama>
  );
};
