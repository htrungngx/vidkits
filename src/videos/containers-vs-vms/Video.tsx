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

const cue = (scene: string, word: string, nth?: number) => frameAtWord(VOICE, FPS, scene, word, nth);
/** Retention kit (§3, §8): whoosh on each cut, accents on the beats that carry the comparison. */
const SFX_CUES: SfxCue[] = [
  {at: cue("hook", "second"), id: "pop"},
  {at: cue("thing1", "A") - 6, id: "whoosh"},
  {at: cue("thing2", "A") - 6, id: "whoosh"},
  {at: cue("thing2", "skips"), id: "glitch"},
  {at: cue("ruler", "With") - 6, id: "whoosh"},
  {at: cue("ruler", "second"), id: "ding"},
  {at: cue("closing", "But"), id: "boom"},
  {at: cue("payoff", "So") - 6, id: "whoosh"},
  {at: cue("share", "Tell") - 6, id: "whoosh"},
];

/** The video: shared frame + this video's scenes. `safe` draws the safe zones (stills only). */
export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate voice={VOICE} fps={FPS} outroHold={OUTRO_HOLD} scenes={scenes} palette={PALETTE} safe={safe} outro={OUTRO} sfx={SFX_CUES} progress />
);
