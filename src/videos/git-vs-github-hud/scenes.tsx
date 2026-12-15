import React from "react";
import {AbsoluteFill} from "remotion";
import {SeriesCard, type Series} from "../../shared/frame/SeriesCard";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {wordFrame} from "../../shared/timings";
import video from "./video.json";

const SERIES = (video as {series?: Series}).series;

/** The 2D layer: only the series card. The HUD, panels and tags live with the world (world.tsx), on one clock. */
const Hook: SceneComponent = ({words, palette}) => <AbsoluteFill>{SERIES ? <SeriesCard series={SERIES} palette={palette} out={wordFrame(words, "Here's")} /> : null}</AbsoluteFill>;
const Empty: SceneComponent = () => <AbsoluteFill />;

export const scenes: Record<string, SceneComponent> = {hook: Hook, thing1: Empty, thing2: Empty, ruler: Empty, closing: Empty, payoff: Empty, share: Empty};
