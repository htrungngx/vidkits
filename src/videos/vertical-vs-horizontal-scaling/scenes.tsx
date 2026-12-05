import React from "react";
import {AbsoluteFill} from "remotion";
import {Callout} from "../../shared/diorama/Callout";
import {SeriesCard, type Series} from "../../shared/frame/SeriesCard";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {wordFrame} from "../../shared/timings";
import video from "./video.json";

const SERIES = (video as {series?: Series}).series;
const GOOD = "#7CF0B1";
const BAD = "#FF8A7A";

/**
 * The 2D layer over the diorama (world.tsx is the background): the series card, then
 * one data callout at a time on the word that names it (docs/visuals/3d-diorama.md).
 */
const f = (words: Parameters<typeof wordFrame>[0], w: string, n = 1) => wordFrame(words, w, n);

const Hook: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    {SERIES ? <SeriesCard series={SERIES} palette={palette} out={f(words, "Your")} /> : null}
    <Callout big="Bigger or more?" small="same slow app, two answers" at={f(words, "bigger")} />
  </AbsoluteFill>
);
const Thing1: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="Scale up" small="one bigger machine" at={f(words, "up")} out={f(words, "works")} />
    <Callout big="No app changes" small="even if it can't be split" at={f(words, "works")} accent={GOOD} />
  </AbsoluteFill>
);
const Thing2: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="Scale out" small="copies of the same server" at={f(words, "out")} out={f(words, "A")} />
    <Callout big="Split the load" small="each copy takes a slice" at={f(words, "A")} out={f(words, "Need")} accent={GOOD} />
    <Callout big="+1 copy" small="add, don't replace" at={f(words, "Need")} out={f(words, "fails")} accent={GOOD} />
    <Callout big="1 down, 3 serving" small="the others keep going" at={f(words, "fails")} accent={GOOD} />
  </AbsoluteFill>
);
const Ruler: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="Biggest size" small="every machine has a ceiling" at={f(words, "ceiling")} out={f(words, "restart")} accent={BAD} />
    <Callout big="Restart" small="resizing a running server" at={f(words, "restart")} accent={BAD} />
  </AbsoluteFill>
);
const Closing: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="The catch" small="any copy must handle any request" at={f(words, "catch")} out={f(words, "Keep")} accent={BAD} />
    <Callout big="Shared state" small="kept outside the servers" at={f(words, "Keep")} accent={GOOD} />
  </AbsoluteFill>
);
const Payoff: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Callout big="Autoscale" small="servers added for you" at={f(words, "add")} out={f(words, "remove")} accent={GOOD} />
    <Callout big="…and removed" small="no idle machines to pay for" at={f(words, "remove")} accent={GOOD} />
  </AbsoluteFill>
);
const Share: SceneComponent = () => <AbsoluteFill />;

export const scenes: Record<string, SceneComponent> = {hook: Hook, thing1: Thing1, thing2: Thing2, ruler: Ruler, closing: Closing, payoff: Payoff, share: Share};
