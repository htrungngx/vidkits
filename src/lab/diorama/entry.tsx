import React from "react";
import {Composition, registerRoot} from "remotion";
import {loadFont} from "../../shared/font";
import {LOOK, Look} from "./Look";

loadFont();

const Root: React.FC = () => <Composition id="Look" component={Look} durationInFrames={LOOK.fps * LOOK.seconds} fps={LOOK.fps} width={LOOK.w} height={LOOK.h} />;

registerRoot(Root);
