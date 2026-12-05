import React from "react";
import {AbsoluteFill} from "remotion";
import {Callout} from "../../shared/diorama/Callout";
import {SeriesCard, type Series} from "../../shared/frame/SeriesCard";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {wordFrame} from "../../shared/timings";
import video from "./video.json";

const SERIES = (video as {series?: Series}).series;

/**
 * The 2D layer over the diorama (world.tsx is the background): one data callout at a
 * time, the reference's single dark box with a big line and a short line, shown on the
 * word that names it (docs/visuals/3d-diorama.md). Flat style: sentence case.
 */
const f = (words: Parameters<typeof wordFrame>[0], w: string, n = 1) => wordFrame(words, w, n);

const Hook: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    {SERIES ? <SeriesCard series={SERIES} palette={palette} out={f(words, "When")} /> : null}
    <Callout big="1 server" small="one line for everyone" at={f(words, "line")} out={f(words, "load")} />
  </AbsoluteFill>
);
const Problem: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="Server down" small="the whole site goes with it" at={f(words, "breaks")} accent="#FF8A7A" />
  </AbsoluteFill>
);
const Layer1: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="1 → 3 servers" small="traffic spread across them" at={f(words, "several")} out={f(words, "Every")} />
    <Callout big="1 front door" small="every request goes through it" at={f(words, "Every")} />
  </AbsoluteFill>
);
const Layer2: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="Round robin" small="next server, in turn" at={f(words, "round")} out={f(words, "smarter")} />
    <Callout big="Least connections" small="the emptiest server wins" at={f(words, "smarter")} out={f(words, "stick")} />
    <Callout big="Sticky sessions" small="same visitor, same server" at={f(words, "stick")} accent="#A9D4F5" />
  </AbsoluteFill>
);
const Hardest: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="Health checks" small="always watching every server" at={f(words, "checking")} out={f(words, "fails")} />
    <Callout big="2 of 3 healthy" small="traffic skips the broken one" at={f(words, "healthy")} accent="#7CF0B1" />
  </AbsoluteFill>
);
const Payoff: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="+2 servers" small="added while traffic keeps flowing" at={f(words, "add")} accent="#7CF0B1" />
  </AbsoluteFill>
);
const Share: SceneComponent = () => <AbsoluteFill />;

export const scenes: Record<string, SceneComponent> = {hook: Hook, problem: Problem, layer1: Layer1, layer2: Layer2, hardest: Hardest, payoff: Payoff, share: Share};
