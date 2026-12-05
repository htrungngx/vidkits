import * as THREE from "three";
import type {CamPose} from "../three/cameraPath";

/**
 * Camera direction for diorama videos (docs/visuals/3d-diorama.md), in 30 fps beats
 * (src/shared/motion/clock). A video is a list of shots; each starts at a beat
 * (anchored to the word that names its subject) and either cuts in or moves in
 * from the previous shot over `move` beats, so the camera travels between
 * subjects instead of jumping. Every pose is a pure function of the beat.
 */
export type V3 = readonly [number, number, number];
export type Pose = {pos: V3; look: V3; fov: number};
export type PoseFn = (beat: number) => Pose;

const v = (a: V3) => new THREE.Vector3(...a);
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** A camera on a sphere around `look`: azimuth and elevation in degrees, distance in world units. */
export const orbit = (look: V3, az: number, el: number, dist: number, fov = 26): Pose => {
  const a = THREE.MathUtils.degToRad(az);
  const e = THREE.MathUtils.degToRad(el);
  return {pos: [look[0] + Math.cos(a) * Math.cos(e) * dist, look[1] + Math.sin(e) * dist, look[2] + Math.sin(a) * Math.cos(e) * dist], look, fov};
};

/** A held shot that never stands still: it orbits `degPerSec` degrees and pushes in `pushPerSec` (fraction of distance) per second. */
export const drift = (look: V3, az: number, el: number, dist: number, o: {from: number; degPerSec?: number; pushPerSec?: number; fov?: number} = {from: 0}): PoseFn => (beat) => {
  const s = Math.max(0, beat - o.from) / 30;
  return orbit(look, az + s * (o.degPerSec ?? 1.5), el, dist * (1 - Math.min(0.4, s * (o.pushPerSec ?? 0.02))), o.fov);
};

/** Follow a moving subject: the camera keeps `offset` from it and looks at it (a chase shot). */
export const follow = (subject: (beat: number) => V3, offset: V3, fov = 30): PoseFn => (beat) => {
  const p = subject(beat);
  return {pos: [p[0] + offset[0], p[1] + offset[1], p[2] + offset[2]], look: p, fov};
};

export type Shot = {
  /** Beat the shot starts: `wordBeat(...)` of the word that names its subject. */
  at: number;
  pose: Pose | PoseFn;
  /** Beats to travel from the previous shot's pose (0 = hard cut, 8 ≈ whip, 30 ≈ glide). */
  move?: number;
};

const poseAt = (p: Pose | PoseFn, beat: number): Pose => (typeof p === "function" ? p(beat) : p);

/** The directed camera: the pose at any beat, with eased travel between consecutive shots. */
export const directed = (shots: readonly Shot[]): PoseFn => {
  const sorted = [...shots].sort((a, b) => a.at - b.at);
  return (beat) => {
    let i = 0;
    while (i + 1 < sorted.length && sorted[i + 1].at <= beat) i++;
    const shot = sorted[i];
    const to = poseAt(shot.pose, beat);
    const move = shot.move ?? 0;
    if (i === 0 || move <= 0 || beat >= shot.at + move) return to;
    const from = poseAt(sorted[i - 1].pose, beat);
    const t = ease((beat - shot.at) / move);
    return {pos: mix(from.pos, to.pos, t), look: mix(from.look, to.look, t), fov: from.fov + (to.fov - from.fov) * t};
  };
};

/** The kit's camera pose type, for components that project 3D points to the screen. */
export const toCamPose = (p: Pose): CamPose => ({position: v(p.pos), target: v(p.look), fov: p.fov});
