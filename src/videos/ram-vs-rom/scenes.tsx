import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {Chip} from "../../shared/caption/Chip";
import {StrikeReplace} from "../../shared/caption/StrikeReplace";
import {WordSlam} from "../../shared/caption/WordSlam";
import {CompareBars} from "../../shared/chart/CompareBars";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "../../shared/frame/SafeZones";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {Stamp} from "../../shared/marks/Stamp";
import {clamp, easeOut} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";
import {wordFrame} from "../../shared/timings";

/**
 * RAM vs ROM, flow D, visual archive-plate (§5c). The two real things are photos
 * on light cards (s-0205, s-0206), held still, hard cut in, provenance on frame.
 * The EPROM is a kind of ROM and is labelled so; the phone's "ROM" is flash and
 * is never shown with the EPROM photo (f-0205, f-0206).
 * On-frame text: hook (spec line), ruler (bars), closing (ROM → FLASH).
 */
const RAM = {
  src: "images/ram-vs-rom/ram-ddr4.jpg",
  ratio: 1600 / 389,
  name: "RAM stick (DDR4) · photo 2021",
  credit: "PantheraLeo1359531 · Wikimedia · CC BY 4.0",
  color: "#3FD0FF",
};
const ROM = {
  src: "images/ram-vs-rom/rom-eprom.jpg",
  ratio: 1600 / 1202,
  name: "ROM chip (EPROM) · photo 2010",
  credit: "yellowcloud · Wikimedia · CC BY 2.0",
  color: "#FFC83D",
};
type PlateSpec = typeof RAM;

/** A photo on a light card with its provenance under it. Appears with a hard cut on `at`. */
const Plate: React.FC<{
  spec: PlateSpec;
  x: number;
  y: number;
  w: number;
  at?: number;
  off?: number;
  palette: Palette;
}> = ({spec, x, y, w, at = 0, off = 0}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const h = w / spec.ratio;
  return (
    <div style={{position: "absolute", left: x, top: y, width: w + 24, padding: 12, background: "#F4F1EA", borderRadius: 18, boxShadow: `0 0 0 4px ${spec.color}, 0 18px 50px rgba(0,0,0,0.55)`}}>
      <div style={{position: "relative", width: w, height: h, borderRadius: 8, overflow: "hidden", background: "#000"}}>
        <Img src={staticFile(spec.src)} style={{width: w, height: h, objectFit: "cover", filter: `grayscale(${off}) brightness(${1 - 0.8 * off})`}} />
      </div>
      <div style={{marginTop: 8, fontFamily: FONT.sans, fontSize: 24, fontWeight: 800, color: "#1B1B1B", whiteSpace: "nowrap"}}>{spec.name}</div>
      <div style={{fontFamily: FONT.sans, fontSize: 20, fontWeight: 600, color: "#555", whiteSpace: "nowrap"}}>{spec.credit}</div>
    </div>
  );
};

const CARD = PANEL_MAX_W - 24;

/** hook: the spec line on frame 0, both real things below it; "ROM" shakes on "true". */
const Hook: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const fTrue = wordFrame(words, "true");
  const fRom = wordFrame(words, "ROM");
  const shake = interpolate(frame, [fTrue, fTrue + 12], [1, 0], clamp) * Math.sin(frame * 2.2) * 10;
  const romLabel = interpolate(frame, [fRom - 4, fRom + 4], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top: STAGE_TOP, textAlign: "center", fontFamily: FONT.sans, fontWeight: 900, fontSize: 76, color: palette.text, lineHeight: 1.15}}>
        <span style={{color: RAM.color}}>12GB RAM</span>
        <br />
        <span style={{color: ROM.color, display: "inline-block", transform: `translateX(${shake}px)`}}>
          256GB {romLabel > 0.5 ? '"ROM"' : "storage"}
        </span>
      </div>
      <Plate spec={RAM} x={PANEL_LEFT} y={STAGE_TOP + 220} w={CARD} palette={palette} />
      <Plate spec={ROM} x={PANEL_LEFT + 150} y={STAGE_TOP + 520} w={CARD - 300} palette={palette} />
    </AbsoluteFill>
  );
};

/** thing1: the RAM stick alone; "desk", "fast", then the power goes off and it goes dark. */
const Thing1: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const fForget = wordFrame(words, "forgets");
  const off = interpolate(frame, [fForget, fForget + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Plate spec={RAM} x={PANEL_LEFT} y={STAGE_TOP + 300} w={CARD} off={off} palette={palette} />
      <Chip label="RAM = your desk" palette={palette} color={RAM.color} at={wordFrame(words, "desk")} style={{left: PANEL_LEFT, top: STAGE_TOP + 60}} />
      <Chip label="Fast" palette={palette} color={palette.good} at={wordFrame(words, "fast")} style={{left: PANEL_LEFT + 470, top: STAGE_TOP + 60}} />
      <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top: STAGE_TOP + 600, textAlign: "center", fontFamily: FONT.sans, fontWeight: 900, fontSize: 200, color: RAM.color, opacity: 1 - off, letterSpacing: -4}}>
        RAM
      </div>
      <WordSlam word="POWER OFF = WIPED" palette={palette} color={palette.bad} size={78} top={STAGE_TOP + 700} at={wordFrame(words, "power")} shake={10} />
    </AbsoluteFill>
  );
};

/** thing2: the ROM chip alone; "keeps its data", then READ-ONLY stamped on "factory". */
const Thing2: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <Plate spec={ROM} x={PANEL_LEFT + 60} y={STAGE_TOP + 200} w={CARD - 120} palette={palette} />
    <Chip label="Keeps data with power off" palette={palette} color={ROM.color} at={wordFrame(words, "keeps")} style={{left: PANEL_LEFT, top: STAGE_TOP + 40}} />
    <Stamp text="READ-ONLY" x={PANEL_LEFT + PANEL_MAX_W / 2} y={STAGE_TOP + 480} color={palette.bad} at={wordFrame(words, "factory")} size={110} />
  </AbsoluteFill>
);

/** ruler: the same phone's two numbers, to scale; "21×" on "twenty". */
const Ruler: SceneComponent = ({words, palette}) => {
  const f = wordFrame(words, "side");
  return (
    <AbsoluteFill>
      <div style={{position: "absolute", left: PANEL_LEFT, top: STAGE_TOP + 120, fontFamily: FONT.sans, fontWeight: 800, fontSize: 44, color: palette.muted}}>
        ONE PHONE, TO SCALE
      </div>
      <CompareBars
        palette={palette}
        top={STAGE_TOP + 210}
        at={f}
        stagger={10}
        unit=" GB"
        barH={90}
        bars={[
          {label: "RAM", value: 12, color: RAM.color},
          {label: 'Storage ("ROM")', value: 256, color: ROM.color},
        ]}
      />
      <WordSlam word="21×" palette={palette} at={wordFrame(words, "twenty")} size={200} top={STAGE_TOP + 620} />
    </AbsoluteFill>
  );
};

/** closing: the turn. "ROM" struck through on "read-only", "FLASH" arrives on "flash". */
const Closing: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <StrikeReplace from='"ROM"' to="FLASH" palette={palette} kicker="Your phone's storage" at={wordFrame(words, "read-only")} swap={wordFrame(words, "flash")} top={STAGE_TOP + 120} size={150} />
    <Chip label="Erased + rewritten" palette={palette} color={palette.good} at={wordFrame(words, "erased")} style={{left: PANEL_LEFT, top: STAGE_TOP + 560}} />
    <Chip label="= every new photo" palette={palette} color={ROM.color} at={wordFrame(words, "photo")} style={{left: PANEL_LEFT + 360, top: STAGE_TOP + 660}} />
  </AbsoluteFill>
);

/** payoff: what each number decides, one line per number, each on its word. */
const Line: React.FC<{at: number; big: string; small: string; color: string; top: number}> = ({at, big, small, color, top}) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at - 4, at + 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, fontFamily: FONT.sans, textAlign: "center"}}>
      <div style={{fontSize: 120, fontWeight: 900, color, lineHeight: 1}}>{big}</div>
      <div style={{fontSize: 48, fontWeight: 800, color: "#FFFFFF", marginTop: 8}}>{small}</div>
    </div>
  );
};
const Payoff: SceneComponent = ({words}) => (
  <AbsoluteFill>
    <Line at={wordFrame(words, "12")} big="12GB RAM" small="what stays open" color={RAM.color} top={STAGE_TOP + 80} />
    <Line at={wordFrame(words, "256")} big="256GB flash" small="what you keep" color={ROM.color} top={STAGE_TOP + 460} />
  </AbsoluteFill>
);

/** share: both real things side by side again, the A and B of the title. */
const Share: SceneComponent = ({palette}) => (
  <AbsoluteFill>
    <Plate spec={RAM} x={PANEL_LEFT} y={STAGE_TOP + 120} w={CARD} palette={palette} />
    <Plate spec={ROM} x={PANEL_LEFT + 150} y={STAGE_TOP + 420} w={CARD - 300} palette={palette} />
  </AbsoluteFill>
);

/** Scene id (from narration.json) → component. */
export const scenes: Record<string, SceneComponent> = {
  hook: Hook,
  thing1: Thing1,
  thing2: Thing2,
  ruler: Ruler,
  closing: Closing,
  payoff: Payoff,
  share: Share,
};
