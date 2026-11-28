import {useCurrentFrame as useRealFrame, useVideoConfig} from "remotion";

/**
 * Animation time, in 30 fps "beats". Shared components and scenes are written in
 * beats (a pop is 11 beats, a fade 10), so they keep the same speed at any frame
 * rate: at 60 fps the clock advances half a beat per frame and motion is smoother.
 * Word anchors (`wordFrame`) and scene `duration` props are in beats too.
 * Sequencing (`<Sequence from>`), SFX cues and anything that converts frames to
 * seconds use real frames (`useRealFrame`, `useVideoConfig().fps`).
 */
export const BEAT_FPS = 30;

export const useCurrentFrame = (): number => {
  const frame = useRealFrame();
  const {fps} = useVideoConfig();
  return (frame * BEAT_FPS) / fps;
};

export {useRealFrame};
