import React from "react";
import type {SfxCue} from "../../shared/audio/Sfx";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {paletteFor} from "../../shared/palettes";
import {frameAtWord} from "../../shared/timings";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";
import video from "./video.json";

/** This video's palette (rotated per video, §6) and outro (§5 Endings), from video.json. */
export const PALETTE = paletteFor((video as {palette?: string}).palette);
const OUTRO = (video as {outro?: {cta?: string; next?: string}}).outro;

/** Cue a sound on the word that earns it (docs/shots/sfx/); throws if the word leaves the script. */
const cue = (scene: string, word: string, nth?: number) => frameAtWord(VOICE, FPS, scene, word, nth);
/** Retention kit (§3, §8): a whoosh on each scene cut, a few accents on the beats that carry the story. */
const SFX_CUES: SfxCue[] = [
  {at: cue("hook", "wrong"), id: "glitch"},
  {at: cue("thing1", "Docker") - 6, id: "whoosh"},
  {at: cue("thing1", "image"), id: "pop"},
  {at: cue("thing2", "Kubernetes") - 6, id: "whoosh"},
  {at: cue("ruler", "Now") - 6, id: "whoosh"},
  {at: cue("ruler", "crashing"), id: "drop"},
  {at: cue("ruler", "restarts"), id: "ding"},
  {at: cue("closing", "twist"), id: "boom"},
  {at: cue("payoff", "So") - 6, id: "whoosh"},
  {at: cue("share", "Send") - 6, id: "whoosh"},
];

/** The video: shared frame + this video's scenes. `safe` draws the safe zones (stills only). */
export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate voice={VOICE} fps={FPS} outroHold={OUTRO_HOLD} scenes={scenes} palette={PALETTE} safe={safe} outro={OUTRO} sfx={SFX_CUES} progress />
);
