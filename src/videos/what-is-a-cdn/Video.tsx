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

/** SFX cues are real frames (60 fps), anchored to words. */
const cue = (scene: string, word: string, nth?: number) => frameAtWord(VOICE, FPS, scene, word, nth);
const SFX_CUES: SfxCue[] = [
  {at: cue("hook", "CDN"), id: "pop"},
  {at: cue("problem", "Every") - 12, id: "whoosh"},
  {at: cue("layer1", "A") - 12, id: "whoosh"},
  {at: cue("layer2", "When") - 12, id: "whoosh"},
  {at: cue("layer2", "short"), id: "ding"},
  {at: cue("hardest", "bonus"), id: "boom"},
  {at: cue("payoff", "So") - 12, id: "whoosh"},
  {at: cue("share", "Tell") - 12, id: "whoosh"},
];

/** The video: shared frame + this video's scenes. `safe` draws the safe zones (stills only). */
export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate voice={VOICE} fps={FPS} outroHold={OUTRO_HOLD} scenes={scenes} palette={PALETTE} safe={safe} outro={OUTRO} sfx={SFX_CUES} progress />
);
