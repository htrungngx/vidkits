import {useThree} from "@react-three/fiber";
import {ThreeCanvas} from "@remotion/three";
import React from "react";
import {AbsoluteFill} from "remotion";
import * as THREE from "three";
import {useFormat} from "../format";
import {useCurrentFrame} from "../motion/clock";
import type {PoseFn} from "./camera";
import {DAY, NIGHT} from "./props";

/**
 * An isometric diorama stage (docs/visuals/3d-diorama.md; `look="night"`: night-hud.md): daylight from one
 * warm sun, a sky-blue fill, soft shadows, a ground that never ends in frame, and a
 * camera driven by a directed PoseFn in beats. Pass it as `background` to
 * ShortsTemplate so ONE canvas runs the whole video: the camera can then travel
 * between scenes instead of cutting, and captions, callouts and the outro sit on top.
 * Needs the ANGLE GL backend (remotion.config.ts) when HTML overlaps the canvas.
 */
const Camera: React.FC<{camera: PoseFn}> = ({camera}) => {
  const beat = useCurrentFrame();
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const pose = camera(beat);
  cam.aspect = size.width / size.height;
  cam.position.set(...pose.pos);
  cam.fov = pose.fov;
  cam.up.set(0, 1, 0);
  cam.lookAt(...pose.look);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
  return null;
};

export const Diorama: React.FC<{camera: PoseFn; children: React.ReactNode; groundSize?: number; shadowSpan?: number; look?: "day" | "night"; sky?: string}> = ({camera, children, groundSize = 6000, shadowSpan = 420, look = "day", sky}) => {
  const {w, h} = useFormat();
  const night = look === "night";
  return (
    <AbsoluteFill style={{background: sky ?? (night ? NIGHT.sky : DAY.sky)}}>
      <ThreeCanvas width={w} height={h} shadows camera={{fov: 26, near: 5, far: 9000, position: [0, 600, 900]}}>
        <Camera camera={camera} />
        {night ? <fog attach="fog" args={[sky ?? NIGHT.sky, 1900, 5200]} /> : null}
        {night ? <hemisphereLight args={["#9DB9D8", "#0B1118", 1.5]} /> : <hemisphereLight args={["#EAF6FF", "#7E9B5A", 0.9]} />}
        <directionalLight
          position={[-220, 360, 180]}
          intensity={night ? 1.5 : 1.9}
          color={night ? "#BFD3EC" : "#FFF1DC"}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-shadowSpan}
          shadow-camera-right={shadowSpan}
          shadow-camera-top={shadowSpan}
          shadow-camera-bottom={-shadowSpan}
          shadow-camera-far={2000}
          shadow-bias={-0.0005}
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[groundSize, groundSize]} />
          <meshStandardMaterial color={night ? NIGHT.ground : DAY.grass} />
        </mesh>
        {night ? <gridHelper args={[3000, 75, NIGHT.grid, NIGHT.grid]} position={[0, 0.2, 0]} /> : null}
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
