import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Chip} from "../../shared/caption/Chip";
import {WordSlam} from "../../shared/caption/WordSlam";
import {CompareBars} from "../../shared/chart/CompareBars";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "../../shared/frame/SafeZones";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {CrossOut} from "../../shared/marks/CrossOut";
import {clamp, easeOut, ramp} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";
import {wordFrame} from "../../shared/timings";

/**
 * iPhone Duo vs Galaxy Z Fold 8, flow D. Both phones are drawn TO SCALE from
 * their measured outlines (GSMArena / Tom's Guide, f-0105, f-0106):
 *   Duo   unfolded 117.8 x 164.6 mm, folded 84.1 wide
 *   Fold8 unfolded 123.9 x 161.4 mm, folded 81.9 wide (Samsung: 161.4 tall, 123.9 wide)
 * at MM px per millimetre. Every appearance is anchored to a spoken word.
 * On-frame text: thing1, thing2, ruler (numbers the ear cannot hold).
 */
const MM = 2.95;
const DUO = {name: "iPhone Duo", open: 117.8, shut: 84.1, h: 164.6, body: "#2B2F36", edge: "#C9CDD3", glow: "#F5A524"};
const FOLD = {name: "Galaxy Z Fold 8", open: 123.9, shut: 81.9, h: 161.4, body: "#13233F", edge: "#7FA7E8", glow: "#3FD0FF"};
const GAP = 40;
const PHONE_TOP = 640;

type PhoneSpec = typeof DUO;

/** One phone, seen from the front, opening from its folded width to its open width. */
const Phone: React.FC<{spec: PhoneSpec; x: number; open: number; lit: number; crease: number; palette: Palette}> = ({spec, x, open, lit, crease, palette}) => {
  const w = (spec.shut + (spec.open - spec.shut) * open) * MM;
  const h = spec.h * MM;
  const dim = 0.35 + 0.65 * lit;
  return (
    <div style={{position: "absolute", left: x, top: PHONE_TOP, width: w, height: h, opacity: dim}}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 34,
          background: spec.body,
          border: `6px solid ${spec.edge}`,
          boxShadow: lit > 0.5 ? `0 0 ${60 * lit}px ${spec.glow}88` : "none",
        }}
      />
      {/* the inner screen */}
      <div
        style={{
          position: "absolute",
          inset: 16,
          borderRadius: 22,
          background: `linear-gradient(160deg, ${spec.glow}55, ${palette.deep} 70%)`,
        }}
      />
      {/* the crease, down the middle, only once the phone is open */}
      <div
        style={{
          position: "absolute",
          left: w / 2 - 3,
          top: 18,
          width: 6,
          height: h - 36,
          background: "linear-gradient(90deg, rgba(255,255,255,0.0), rgba(255,255,255,0.55), rgba(255,255,255,0.0))",
          opacity: open * crease,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: h + 22,
          left: -10,
          width: w + 20,
          textAlign: "center",
          fontFamily: FONT.sans,
          fontWeight: 800,
          fontSize: 34,
          color: palette.text,
          textShadow: "0 2px 10px rgba(0,0,0,0.7)",
        }}
      >
        {spec.name}
      </div>
    </div>
  );
};

/** Both phones side by side, centred in the panel at their current widths. */
const Pair: React.FC<{
  palette: Palette;
  openDuo: number;
  openFold: number;
  litDuo?: number;
  litFold?: number;
  creaseDuo?: number;
  creaseFold?: number;
  lift?: number;
}> = ({palette, openDuo, openFold, litDuo = 1, litFold = 1, creaseDuo = 1, creaseFold = 1, lift = 0}) => {
  const wd = (DUO.shut + (DUO.open - DUO.shut) * openDuo) * MM;
  const wf = (FOLD.shut + (FOLD.open - FOLD.shut) * openFold) * MM;
  const left = PANEL_LEFT + (PANEL_MAX_W - (wd + GAP + wf)) / 2;
  return (
    <AbsoluteFill style={{transform: `translateY(${-lift}px)`}}>
      <Phone spec={DUO} x={left} open={openDuo} lit={litDuo} crease={creaseDuo} palette={palette} />
      <Phone spec={FOLD} x={left + wd + GAP} open={openFold} lit={litFold} crease={creaseFold} palette={palette} />
    </AbsoluteFill>
  );
};

/** A price that counts up to its value with a thousands comma; `from` < 0 means already there at frame 0. */
const Price: React.FC<{value: number; from: number; palette: Palette; label?: string}> = ({value, from, palette, label}) => {
  const frame = useCurrentFrame();
  const k = from < 0 ? 1 : ramp(frame, from, 16);
  const show = from < 0 ? 1 : interpolate(frame, [from - 4, from + 6], [0, 1], clamp);
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top: STAGE_TOP, textAlign: "center", fontFamily: FONT.sans, opacity: show}}>
      <div style={{fontSize: 170, fontWeight: 900, lineHeight: 1, letterSpacing: -4, color: palette.warn, textShadow: "0 10px 40px rgba(0,0,0,0.5)"}}>
        ${Math.round(value * k).toLocaleString("en-US")}
      </div>
      {label ? <div style={{marginTop: 14, fontSize: 40, fontWeight: 700, color: palette.text}}>{label}</div> : null}
    </div>
  );
};

/** A slow push-in, so no frame stands still while the voice talks (§12). */
const Push: React.FC<{duration: number; children: React.ReactNode; to?: number}> = ({duration, children, to = 1.06}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, duration], [1, to], clamp);
  return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: "50% 45%"}}>{children}</AbsoluteFill>;
};


/** hook: two folded phones; both open on "unfolds"; "VS" lands on "which". */
const Hook: SceneComponent = ({words, duration, palette}) => {
  const frame = useCurrentFrame();
  const fOpen = wordFrame(words, "unfolds");
  const open = ramp(frame, fOpen - 4, 18);
  const fWhich = wordFrame(words, "which");
  const vs = interpolate(frame, [fWhich - 4, fWhich + 4], [0, 1], {...clamp, easing: easeOut});
  return (
    <Push duration={duration} to={1.08}>
      <Pair palette={palette} openDuo={open} openFold={open} />
      <Price value={2000} from={-1} palette={palette} label="for a phone that folds" />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: PHONE_TOP + 150,
          textAlign: "center",
          fontFamily: FONT.sans,
          fontWeight: 900,
          fontSize: 130,
          color: palette.warn,
          opacity: vs,
          transform: `scale(${2 - vs})`,
          textShadow: "0 8px 30px rgba(0,0,0,0.8)",
        }}
      >
        VS
      </div>
    </Push>
  );
};

/** thing1: the Duo lights up and opens; its price counts up on "$1,999". */
const Thing1: SceneComponent = ({words, duration, palette}) => {
  const frame = useCurrentFrame();
  const open = ramp(frame, wordFrame(words, "opens") - 4, 18);
  const fSafe = wordFrame(words, "safe");
  return (
    <Push duration={duration}>
      <Pair palette={palette} openDuo={open} openFold={0} litFold={0} />
      <Chip label='7.6" inside' palette={palette} at={wordFrame(words, "7.6")} style={{left: PANEL_LEFT, top: STAGE_TOP + 230}} />
      <Price value={1999} from={wordFrame(words, "$1,999")} palette={palette} />
      <Chip label="The safe pick?" palette={palette} color={palette.good} at={fSafe} style={{left: PANEL_LEFT + 380, top: STAGE_TOP + 230}} />
    </Push>
  );
};

/** thing2: the Fold 8 lights up and opens beside the Duo; same screen, $100 less. */
const Thing2: SceneComponent = ({words, duration, palette}) => {
  const frame = useCurrentFrame();
  const open = ramp(frame, wordFrame(words, "opens") - 4, 18);
  const fLess = wordFrame(words, "less");
  return (
    <Push duration={duration}>
      <Pair palette={palette} openDuo={1} openFold={open} litDuo={0.2} />
      <Chip label='Same 7.6"' palette={palette} at={wordFrame(words, "same")} style={{left: PANEL_LEFT, top: STAGE_TOP + 230}} />
      <Price value={1899} from={wordFrame(words, "$1,899")} palette={palette} />
      <Chip label="−$100" palette={palette} color={palette.good} at={fLess} style={{left: PANEL_LEFT + 420, top: STAGE_TOP + 230}} />
    </Push>
  );
};

/** ruler: the kitchen scale. Weight bars on each number, then +53 g, then folded thickness. */
const Ruler: SceneComponent = ({words, duration, palette}) => {
  const frame = useCurrentFrame();
  const f254 = wordFrame(words, "254");
  const f201 = wordFrame(words, "201");
  const fFifty = wordFrame(words, "fifty");
  const fFolded = wordFrame(words, "Folded");
  const f97 = wordFrame(words, "9.7");
  const f113 = wordFrame(words, "11.3");
  const weightOut = interpolate(frame, [fFolded - 8, fFolded], [1, 0], clamp);
  const thickIn = interpolate(frame, [fFolded - 2, fFolded + 8], [0, 1], clamp);
  const phonesOut = interpolate(frame, [f254 - 10, f254], [1, 0], clamp);
  return (
    <Push duration={duration} to={1.04}>
      <div style={{opacity: phonesOut}}>
        <Pair palette={palette} openDuo={0} openFold={0} />
      </div>
      <div style={{opacity: weightOut}}>
        <div style={{position: "absolute", left: PANEL_LEFT, top: STAGE_TOP + 180, fontFamily: FONT.sans, fontWeight: 800, fontSize: 48, color: palette.muted, opacity: 1 - phonesOut}}>
          WEIGHT
        </div>
        <CompareBars
          palette={palette}
          top={STAGE_TOP + 270}
          at={f254}
          stagger={f201 - f254}
          unit=" g"
          bars={[
            {label: DUO.name, value: 254, color: DUO.glow},
            {label: FOLD.name, value: 201, color: FOLD.glow},
          ]}
        />
        <WordSlam word="+53 g" palette={palette} at={fFifty} size={150} top={STAGE_TOP + 600} />
      </div>
      <div style={{opacity: thickIn}}>
        <div style={{position: "absolute", left: PANEL_LEFT, top: STAGE_TOP + 180, fontFamily: FONT.sans, fontWeight: 800, fontSize: 48, color: palette.muted}}>
          FOLDED THICKNESS
        </div>
        <CompareBars
          palette={palette}
          top={STAGE_TOP + 270}
          at={f97}
          stagger={f113 - f97}
          unit=" mm"
          format={(n) => n.toFixed(1)}
          bars={[
            {label: FOLD.name, value: 9.7, color: FOLD.glow},
            {label: DUO.name, value: 11.3, color: DUO.glow},
          ]}
        />
      </div>
    </Push>
  );
};

/** closing: the turn. Both open; the Duo's crease fades on "vanish"; IP68 vs IP48 on "dust". */
const Closing: SceneComponent = ({words, duration, palette}) => {
  const frame = useCurrentFrame();
  const fVanish = wordFrame(words, "crease");
  const creaseDuo = 1 - ramp(frame, fVanish, 24);
  const fDust = wordFrame(words, "dust");
  const turn = interpolate(frame, [0, 8], [1.4, 1], {...clamp, easing: easeOut});
  return (
    <Push duration={duration}>
      <AbsoluteFill style={{transform: `scale(${turn})`}}>
        <Pair palette={palette} openDuo={1} openFold={1} litFold={0.5} creaseDuo={creaseDuo} creaseFold={1} />
      </AbsoluteFill>
      <Chip label="IP68 dust-tight" palette={palette} color={palette.good} at={fDust} style={{left: PANEL_LEFT, top: STAGE_TOP + 40}} />
      <Chip label="IP48 no dust rating" palette={palette} color={palette.bad} at={wordFrame(words, "not")} style={{left: PANEL_LEFT + 330, top: STAGE_TOP + 150}} />
    </Push>
  );
};

/** payoff: "zoom lens" crossed out on "neither"; then the choice lights one phone, then the other. */
const Payoff: SceneComponent = ({words, duration, palette}) => {
  const frame = useCurrentFrame();
  const fNeither = wordFrame(words, "neither");
  const fLighter = wordFrame(words, "lighter");
  const fCleaner = wordFrame(words, "cleaner");
  const litFold = frame < fLighter ? 1 : frame < fCleaner ? 1 : 0.3;
  const litDuo = frame < fLighter ? 1 : frame < fCleaner ? 0.3 : 1;
  const zoomOut = interpolate(frame, [fLighter - 8, fLighter], [1, 0], clamp);
  return (
    <Push duration={duration}>
      <Pair palette={palette} openDuo={1} openFold={1} litDuo={litDuo} litFold={litFold} creaseDuo={0} />
      <div style={{opacity: zoomOut}}>
        <div
          style={{
            position: "absolute",
            left: PANEL_LEFT,
            width: PANEL_MAX_W,
            top: STAGE_TOP + 40,
            textAlign: "center",
            fontFamily: FONT.sans,
            fontWeight: 900,
            fontSize: 110,
            color: palette.text,
            opacity: interpolate(frame, [fNeither - 20, fNeither - 10], [0, 1], clamp),
          }}
        >
          ZOOM LENS
        </div>
        <CrossOut x={PANEL_LEFT + 90} y={STAGE_TOP + 40} w={PANEL_MAX_W - 180} h={130} color={palette.bad} at={fNeither} />
      </div>
      <Chip label="Lighter: Fold 8" palette={palette} color={FOLD.glow} at={fLighter} style={{left: PANEL_LEFT + 360, top: STAGE_TOP + 60}} />
      <Chip label="Cleaner: Duo" palette={palette} color={DUO.glow} at={fCleaner} style={{left: PANEL_LEFT, top: STAGE_TOP + 170}} />
    </Push>
  );
};

/** share: both phones, open, a slow push; the voice carries the share line. */
const Share: SceneComponent = ({duration, palette}) => (
  <Push duration={duration} to={1.1}>
    <Pair palette={palette} openDuo={1} openFold={1} creaseDuo={0} />
  </Push>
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
