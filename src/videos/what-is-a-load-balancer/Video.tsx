import React from "react";
import type {SfxCue} from "../../shared/audio/Sfx";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {paletteFor} from "../../shared/palettes";
import {frameAtWord} from "../../shared/timings";
import {World3D} from "./world";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";
import video from "./video.json";

/** This video's palette (rotated per video, §6) and outro (§5 Endings), from video.json. */
export const PALETTE = paletteFor((video as {palette?: string}).palette);
const OUTRO = (video as {outro?: {cta?: string; next?: string}}).outro;

/** SFX cues in real frames (60 fps), on the camera's turns: whips, cuts, reveals. */
const cue = (scene: string, word: string, nth?: number) => frameAtWord(VOICE, FPS, scene, word, nth);
const SFX_CUES: SfxCue[] = [
  {at: cue("hook", "load"), id: "whoosh"},
  {at: cue("problem", "breaks"), id: "glitch"},
  {at: cue("layer1", "balancer"), id: "riser"},
  {at: cue("layer1", "several"), id: "pop"},
  {at: cue("layer2", "smarter"), id: "whoosh"},
  {at: cue("hardest", "fails"), id: "drop"},
  {at: cue("hardest", "healthy"), id: "ding"},
  {at: cue("payoff", "add"), id: "pop"},
];

/** The video: shared frame + this video's scenes. `safe` draws the safe zones (stills only). */
export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate voice={VOICE} fps={FPS} outroHold={OUTRO_HOLD} scenes={scenes} palette={PALETTE} safe={safe} outro={OUTRO} sfx={SFX_CUES} background={<World3D />} captionPlate progress />
);
