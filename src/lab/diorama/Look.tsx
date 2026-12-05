import {ThreeCanvas} from "@remotion/three";
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import * as THREE from "three";
import {FONT} from "../../shared/theme";
import type {CameraRig} from "../../shared/three/cameraPath";
import {PathCamera} from "../../shared/three/PathCamera";

/**
 * Look test: a bright isometric 3D diorama (daylight, low-poly, soft shadows),
 * the style of the owner's reference reel, built from scratch with procedural
 * geometry (no models, no licences). Subject: a load balancer handing requests
 * (vans with parcels) from a neighbourhood to three servers in turn.
 * Every frame is a pure function of time (docs/visuals/3d-explainer.md rule 1).
 */
export const LOOK = {w: 1080, h: 1920, fps: 60, seconds: 5};

const C = {
  sky: "#CFE6F2",
  grass: "#A8CB74",
  grassDark: "#94BA62",
  road: "#9AA1A6",
  marking: "#F4F1E6",
  pavement: "#D9D3C4",
  houses: ["#F28B6B", "#F6C35B", "#7FB9E0", "#E99AB8", "#9FD3A6", "#F4E3C1"],
  roof: "#EDE6D6",
  tank: "#E7EEF2",
  hub: "#FF7A3D",
  hubTop: "#FFE3D4",
  server: "#3B4A5C",
  serverLight: "#7CF0B1",
  van: "#FFFFFF",
  parcel: "#C98B4E",
  trunk: "#8A6A4A",
  leaf: "#5FA04A",
};

/** Seeded hash, so scatter is the same in every frame (no Math.random). */
const hash = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string; r?: number}> = ({p, s, c, r = 0}) => (
  <mesh position={p} rotation={[0, r, 0]} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} flatShading roughness={0.9} />
  </mesh>
);

/** A tube house: tall and narrow, a balcony stripe, a water tank on the roof. */
const House: React.FC<{x: number; z: number; i: number}> = ({x, z, i}) => {
  const h = 26 + hash(i) * 26;
  const c = C.houses[i % C.houses.length];
  return (
    <group position={[x, 0, z]}>
      <Box p={[0, h / 2, 0]} s={[16, h, 22]} c={c} />
      <Box p={[0, h + 1, 0]} s={[17, 2, 23]} c={C.roof} />
      <Box p={[8.6, h * 0.55, 0]} s={[1.2, 3, 18]} c="#2E3A44" />
      <mesh position={[0, h + 5, -4]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[2.6, 2.6, 10, 10]} />
        <meshStandardMaterial color={C.tank} flatShading />
      </mesh>
    </group>
  );
};

const Tree: React.FC<{x: number; z: number; i: number}> = ({x, z, i}) => {
  const s = 5 + hash(i + 50) * 4;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 4, 0]} castShadow>
        <cylinderGeometry args={[0.8, 1.1, 8, 6]} />
        <meshStandardMaterial color={C.trunk} flatShading />
      </mesh>
      <mesh position={[0, 8 + s * 0.6, 0]} castShadow>
        <icosahedronGeometry args={[s, 0]} />
        <meshStandardMaterial color={C.leaf} flatShading />
      </mesh>
    </group>
  );
};

/** A server block: dark slab with status lights that blink when a van arrives. */
const Server: React.FC<{x: number; z: number; hit: number}> = ({x, z, hit}) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 16, 0]} s={[30, 32, 26]} c={C.server} />
    {[0, 1, 2, 3].map((k) => (
      <mesh key={k} position={[15.2, 6 + k * 7, 0]}>
        <boxGeometry args={[0.6, 2.2, 20]} />
        <meshStandardMaterial color={C.serverLight} emissive={C.serverLight} emissiveIntensity={0.4 + hit * 1.6} />
      </mesh>
    ))}
  </group>
);

const Van: React.FC<{pos: THREE.Vector3; heading: number}> = ({pos, heading}) => (
  <group position={pos} rotation={[0, heading, 0]}>
    <Box p={[0, 4, 0]} s={[12, 7, 7]} c={C.van} />
    <Box p={[7, 3, 0]} s={[4, 5, 6.6]} c={C.hub} />
    <Box p={[-1, 8.6, 0]} s={[5, 2.6, 4.5]} c={C.parcel} />
  </group>
);

/** Road network: houses (west) → hub (centre) → three servers (east). */
const HUB = new THREE.Vector3(0, 0, 0);
const START = new THREE.Vector3(-150, 0, 0);
const SERVERS = [new THREE.Vector3(130, 0, -70), new THREE.Vector3(130, 0, 0), new THREE.Vector3(130, 0, 70)];
const lerpPath = (pts: THREE.Vector3[], t: number) => {
  const seg = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1)));
  const k = t * (pts.length - 1) - seg;
  return {pos: pts[seg].clone().lerp(pts[seg + 1], k), dir: pts[seg + 1].clone().sub(pts[seg])};
};

const World: React.FC<{t: number}> = ({t}) => {
  // a van leaves every 0.55 s; van n goes to server n % 3 (round robin)
  const vans = Array.from({length: 10}, (_, n) => n).map((n) => {
    const life = (t - n * 0.55) / 2.6;
    if (life < 0 || life > 1) return null;
    const target = SERVERS[n % 3];
    const pts = [START, new THREE.Vector3(-30, 0, 0), HUB, new THREE.Vector3(40, 0, target.z), target.clone().add(new THREE.Vector3(-20, 0, 0))];
    const {pos, dir} = lerpPath(pts, life);
    return {pos, heading: Math.atan2(-dir.z, dir.x), n};
  });
  const hits = SERVERS.map((_, s) => {
    const last = vans.filter((v) => v && v.n % 3 === s && (t - v.n * 0.55) / 2.6 > 0.95).length;
    return Math.min(1, last);
  });
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4000, 4000]} />
        <meshStandardMaterial color={C.grass} />
      </mesh>
      {/* roads */}
      <Box p={[-75, 0.3, 0]} s={[170, 0.6, 18]} c={C.road} />
      <Box p={[40, 0.3, 0]} s={[18, 0.6, 158]} c={C.road} />
      {SERVERS.map((s, i) => (
        <Box key={i} p={[85, 0.3, s.z]} s={[90, 0.6, 14]} c={C.road} />
      ))}
      {Array.from({length: 9}, (_, i) => (
        <Box key={i} p={[-150 + i * 17, 0.7, 0]} s={[8, 0.2, 1.2]} c={C.marking} />
      ))}
      {/* the load balancer: a round hub */}
      <mesh position={[0, 6, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[18, 20, 12, 24]} />
        <meshStandardMaterial color={C.hub} flatShading />
      </mesh>
      <mesh position={[0, 13, 0]} castShadow>
        <cylinderGeometry args={[12, 18, 3, 24]} />
        <meshStandardMaterial color={C.hubTop} flatShading />
      </mesh>
      {/* neighbourhood */}
      {Array.from({length: 12}, (_, i) => (
        <House key={i} x={-170 + (i % 6) * 22} z={i < 6 ? -40 : 40} i={i} />
      ))}
      {SERVERS.map((s, i) => (
        <Server key={i} x={s.x + 8} z={s.z} hit={hits[i]} />
      ))}
      {Array.from({length: 16}, (_, i) => (
        <Tree key={i} x={-60 + hash(i) * 160} z={(i % 2 ? 1 : -1) * (95 + hash(i + 9) * 60)} i={i} />
      ))}
      {vans.map((v) => (v ? <Van key={v.n} pos={v.pos} heading={v.heading} /> : null))}
    </>
  );
};

/** Near-isometric camera: far away with a narrow lens, gliding a few degrees (a pure function of the frame). */
const isoRig: CameraRig = (frame) => {
  // behind the neighbourhood, looking up the route: houses in front, servers at the back,
  // so the route climbs the tall frame; a slow 5° glide keeps the shot alive
  const a = THREE.MathUtils.degToRad(200 - (frame / LOOK.fps) * 5);
  const r = 760;
  return {position: new THREE.Vector3(Math.cos(a) * r, r * 0.58, Math.sin(a) * r), target: new THREE.Vector3(5, 0, 0), fov: 28};
};

export const Look: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const k = interpolate(frame, [20, 40], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.sky}}>
      <ThreeCanvas width={LOOK.w} height={LOOK.h} shadows camera={{fov: 24, near: 10, far: 8000, position: [0, 900, 1500]}}>
        <PathCamera rig={isoRig} />
        <hemisphereLight args={["#EAF6FF", "#7E9B5A", 0.9]} />
        <directionalLight
          position={[-220, 360, 180]}
          intensity={1.9}
          color="#FFF1DC"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-300}
          shadow-camera-right={300}
          shadow-camera-top={300}
          shadow-camera-bottom={-300}
          shadow-bias={-0.0005}
        />
        <World t={t} />
      </ThreeCanvas>
      {/* one data callout, flat style (sentence case, no tracked caps) */}
      <div style={{position: "absolute", left: 153, top: 330, opacity: k, background: "#16181A", color: "#FFFFFF", padding: "18px 28px", fontFamily: FONT.display}}>
        <div style={{fontSize: 64, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1}}>1 → 3 servers</div>
        <div style={{fontSize: 30, fontWeight: 500, color: "#FFB48F", marginTop: 6}}>each request takes the next turn</div>
      </div>
    </AbsoluteFill>
  );
};
