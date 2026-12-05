import React from "react";
import type {SfxCue} from "../../shared/audio/Sfx";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {paletteFor} from "../../shared/palettes";
import {frameAtWord} from "../../shared/timings";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";
import video from "./video.json";
import {World3D} from "./world";

/** This video's palette (rotated per video, §6) and outro (§5 Endings), from video.json. */
export const PALETTE = paletteFor((video as {palette?: string}).palette);
const OUTRO = (video as {outro?: {cta?: string; next?: string}}).outro;

/** SFX cues in real frames (60 fps), on the camera's turns and the world's changes. */
const cue = (scene: string, word: string, nth?: number) => frameAtWord(VOICE, FPS, scene, word, nth);
const SFX_CUES: SfxCue[] = [
  {at: cue("hook", "bigger"), id: "whoosh"},
  {at: cue("hook", "more"), id: "whoosh"},
  {at: cue("thing1", "bigger"), id: "pop"},
  {at: cue("thing1", "processors"), id: "pop"},
  {at: cue("thing1", "memory"), id: "pop"},
  {at: cue("thing2", "out"), id: "whoosh"},
  {at: cue("thing2", "copies"), id: "pop"},
  {at: cue("thing2", "same"), id: "pop"},
  {at: cue("thing2", "balancer"), id: "riser"},
  {at: cue("thing2", "Add"), id: "pop"},
  {at: cue("thing2", "fails"), id: "drop"},
  {at: cue("ruler", "hits"), id: "boom"},
  {at: cue("ruler", "restart"), id: "glitch"},
  {at: cue("closing", "catch"), id: "whoosh"},
  {at: cue("closing", "can't"), id: "drop"},
  {at: cue("closing", "Keep"), id: "riser"},
  {at: cue("closing", "need"), id: "ding"},
  {at: cue("payoff", "remove"), id: "whoosh"},
  {at: cue("payoff", "add"), id: "pop"},
  {at: cue("payoff", "automatically"), id: "pop"},
];

/** The video: shared frame + this video's scenes over one diorama (world.tsx). */
export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate voice={VOICE} fps={FPS} outroHold={OUTRO_HOLD} scenes={scenes} palette={PALETTE} safe={safe} outro={OUTRO} sfx={SFX_CUES} background={<World3D />} captionPlate progress />
);
