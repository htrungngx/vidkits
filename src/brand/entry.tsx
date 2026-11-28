import React from "react";
import {Composition, registerRoot} from "remotion";
import {loadFont} from "../shared/font";
import {INTRO, Intro} from "./Intro";

loadFont();

const Root: React.FC = () => <Composition id="Intro" component={Intro} durationInFrames={INTRO.frames} fps={INTRO.fps} width={INTRO.w} height={INTRO.h} />;

registerRoot(Root);
