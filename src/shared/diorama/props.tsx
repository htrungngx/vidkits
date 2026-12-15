import React from "react";
import type {V3} from "./camera";

/**
 * Low-poly props for diorama videos: procedural geometry only (no models, no
 * licences), flat-shaded, casting soft shadows. Colours come from `DAY`.
 * Scatter with `hash`, never Math.random (every frame must be identical on re-render).
 */
export const DAY = {
  sky: "#CFE6F2",
  grass: "#A8CB74",
  road: "#9AA1A6",
  marking: "#F4F1E6",
  pastel: ["#F28B6B", "#F6C35B", "#7FB9E0", "#E99AB8", "#9FD3A6", "#F4E3C1"],
  roof: "#EDE6D6",
  tank: "#E7EEF2",
  /** The one accent: whatever the narration is about right now. */
  accent: "#FF7A3D",
  accentTop: "#FFE3D4",
  server: "#3B4A5C",
  ok: "#7CF0B1",
  bad: "#FF4D4D",
  van: "#FFFFFF",
  parcel: "#C98B4E",
  trunk: "#8A6A4A",
  leaf: "#5FA04A",
  ink: "#16181A",
} as const;

/**
 * The night look (docs/visuals/night-hud.md): a blue-grey world with colour kept for
 * signal only. cyan = live / ours / OK, red = broken or threat, amber = a counted
 * number, mint = the result. Only emitters glow.
 */
export const NIGHT = {
  sky: "#0D141C",
  ground: "#121A23",
  grid: "#1E2B38",
  block: "#283646",
  blockHi: "#364759",
  blockLo: "#1E2834",
  line: "#3A4C5E",
  white: "#E8EEF3",
  cyan: "#38D6FF",
  red: "#FF4A55",
  amber: "#FFB23F",
  mint: "#3EE6A8",
  dim: "#6B7A89",
} as const;

export const hash = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

export const Block: React.FC<{p: V3; s: V3; c: string; r?: number; emissive?: number}> = ({p, s, c, r = 0, emissive = 0}) => (
  <mesh position={[...p]} rotation={[0, r, 0]} castShadow receiveShadow>
    <boxGeometry args={[...s]} />
    <meshStandardMaterial color={c} flatShading roughness={0.9} emissive={c} emissiveIntensity={emissive} />
  </mesh>
);

/** Flat strip on the ground, from `a` to `b` (x/z), `w` wide. */
export const Road: React.FC<{a: V3; b: V3; w?: number}> = ({a, b, w = 16}) => {
  const dx = b[0] - a[0];
  const dz = b[2] - a[2];
  return <Block p={[(a[0] + b[0]) / 2, 0.3, (a[2] + b[2]) / 2]} s={[Math.hypot(dx, dz) + w, 0.6, w]} r={-Math.atan2(dz, dx)} c={DAY.road} />;
};

/** A tube house: tall and narrow, a balcony stripe, a water tank on the roof. */
export const House: React.FC<{x: number; z: number; i: number}> = ({x, z, i}) => {
  const h = 26 + hash(i) * 26;
  return (
    <group position={[x, 0, z]}>
      <Block p={[0, h / 2, 0]} s={[16, h, 22]} c={DAY.pastel[i % DAY.pastel.length]} />
      <Block p={[0, h + 1, 0]} s={[17, 2, 23]} c={DAY.roof} />
      <Block p={[8.6, h * 0.55, 0]} s={[1.2, 3, 18]} c="#2E3A44" />
      <mesh position={[0, h + 5, -4]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[2.6, 2.6, 10, 10]} />
        <meshStandardMaterial color={DAY.tank} flatShading />
      </mesh>
    </group>
  );
};

export const Tree: React.FC<{x: number; z: number; i: number}> = ({x, z, i}) => {
  const s = 5 + hash(i + 50) * 4;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 4, 0]} castShadow>
        <cylinderGeometry args={[0.8, 1.1, 8, 6]} />
        <meshStandardMaterial color={DAY.trunk} flatShading />
      </mesh>
      <mesh position={[0, 8 + s * 0.6, 0]} castShadow>
        <icosahedronGeometry args={[s, 0]} />
        <meshStandardMaterial color={DAY.leaf} flatShading />
      </mesh>
    </group>
  );
};

/**
 * A server block; `state` lights its strips: ok (green), busy (amber), down (red), off (grey).
 * `rise` 0..1 grows it out of the ground; `h` is its height (more floors, more strips),
 * `wide` scales its footprint, `r` turns it (the strips face local -x).
 */
export const Server: React.FC<{p: V3; state?: "ok" | "busy" | "down" | "off"; pulse?: number; rise?: number; h?: number; wide?: number; r?: number}> = ({p, state = "ok", pulse = 0, rise = 1, h = 32, wide = 1, r = 0}) => {
  const light = state === "down" ? DAY.bad : state === "busy" ? "#FFC23D" : state === "off" ? "#55606B" : DAY.ok;
  if (rise <= 0) return null;
  const strips = Math.max(1, Math.floor((h - 4) / 7));
  return (
    <group position={[p[0], 0, p[2]]} rotation={[0, r, 0]} scale={[wide, rise, wide]}>
      <Block p={[0, h / 2, 0]} s={[30, h, 26]} c={DAY.server} />
      {Array.from({length: strips}, (_, k) => (
        <Block key={k} p={[-15.2, 6 + k * 7, 0]} s={[0.6, 2.2, 20]} c={light} emissive={state === "off" ? 0 : 0.35 + pulse * 1.4} />
      ))}
    </group>
  );
};

/** The hub (a load balancer, a router…): the accent-coloured round building. */
export const Hub: React.FC<{p: V3; rise?: number; pulse?: number}> = ({p, rise = 1, pulse = 0}) => {
  if (rise <= 0) return null;
  return (
    <group position={[p[0], 0, p[2]]} scale={[1, rise, 1]}>
      <mesh position={[0, 6, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[18, 20, 12, 24]} />
        <meshStandardMaterial color={DAY.accent} flatShading emissive={DAY.accent} emissiveIntensity={pulse * 0.6} />
      </mesh>
      <mesh position={[0, 13, 0]} castShadow>
        <cylinderGeometry args={[12, 18, 3, 24]} />
        <meshStandardMaterial color={DAY.accentTop} flatShading />
      </mesh>
    </group>
  );
};

/** A delivery van with a parcel: a request travelling the network. */
export const Van: React.FC<{p: V3; heading: number; tint?: string}> = ({p, heading, tint = DAY.accent}) => (
  <group position={[...p]} rotation={[0, heading, 0]}>
    <Block p={[0, 4, 0]} s={[12, 7, 7]} c={DAY.van} />
    <Block p={[7, 3, 0]} s={[4, 5, 6.6]} c={tint} />
    <Block p={[-1, 8.6, 0]} s={[5, 2.6, 4.5]} c={DAY.parcel} />
  </group>
);

/** Position and heading along a polyline at t (0..1), at constant speed (by arc length). */
export const along = (pts: readonly V3[], t: number): {p: V3; heading: number} => {
  const segs = pts.slice(1).map((b, i) => ({a: pts[i], b, len: Math.hypot(b[0] - pts[i][0], b[2] - pts[i][2])})).filter((s) => s.len > 0);
  const total = segs.reduce((s, x) => s + x.len, 0);
  let d = Math.max(0, Math.min(1, t)) * total;
  for (const [i, s] of segs.entries()) {
    if (d <= s.len || i === segs.length - 1) {
      const f = Math.min(1, d / s.len);
      return {p: [s.a[0] + (s.b[0] - s.a[0]) * f, s.a[1] + (s.b[1] - s.a[1]) * f, s.a[2] + (s.b[2] - s.a[2]) * f], heading: Math.atan2(-(s.b[2] - s.a[2]), s.b[0] - s.a[0])};
    }
    d -= s.len;
  }
  return {p: pts[0], heading: 0};
};
