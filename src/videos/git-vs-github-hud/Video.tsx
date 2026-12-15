import React from "react";
import type {SfxCue} from "../../shared/audio/Sfx";
import {ShortsTemplate} from "../../shared/frame/ShortsTemplate";
import {paletteFor} from "../../shared/palettes";
import {frameAtWord} from "../../shared/timings";
import {scenes} from "./scenes";
import {FPS, OUTRO_HOLD, VOICE} from "./timing";
import video from "./video.json";
import {World3D} from "./world";

/** Palette rotates for the series card and outro only; the night world keeps its signal colours (night-hud.md). */
export const PALETTE = paletteFor((video as {palette?: string}).palette);
const OUTRO = (video as {outro?: {cta?: string; next?: string}}).outro;

/** SFX on the story's changes: Wi-Fi down, three commits, the crash, Wi-Fi back, push, pull, the demo (≤ 10). */
const cue = (scene: string, word: string, nth?: number) => frameAtWord(VOICE, FPS, scene, word, nth);
const SFX_CUES: SfxCue[] = [
  {at: cue("hook", "Here's"), id: "whoosh"},
  {at: cue("hook", "down"), id: "glitch"},
  {at: cue("thing1", "commit"), id: "tick"},
  {at: cue("thing1", "commit", 2), id: "tick"},
  {at: cue("thing1", "commit", 3), id: "tick"},
  {at: cue("thing1", "breaks"), id: "drop"},
  {at: cue("ruler", "back"), id: "ding"},
  {at: cue("ruler", "pushes"), id: "whoosh"},
  {at: cue("ruler", "pulls"), id: "whoosh"},
  {at: cue("ruler", "runs"), id: "pop"},
];

/** The video: shared frame + the series card over one night world (world.tsx). */
export const Video: React.FC<{safe: boolean}> = ({safe}) => (
  <ShortsTemplate voice={VOICE} fps={FPS} outroHold={OUTRO_HOLD} scenes={scenes} palette={PALETTE} safe={safe} outro={OUTRO} sfx={SFX_CUES} background={<World3D />} captionLook="pill" progress />
);
