import {
  Bug,
  BugOff,
  Check,
  Code,
  FlaskConical,
  FolderGit2,
  GitCommitHorizontal,
  Hammer,
  Hand,
  ListChecks,
  MessageCircle,
  Mountain,
  MousePointerClick,
  Package,
  Rocket,
  ShieldCheck,
  User,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import type {LucideIcon} from "lucide-react";
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "../../shared/frame/SafeZones";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {ThemedIcon, toneColor, type Tone} from "../../shared/icons/ThemedIcon";
import {clamp, easeOut, ramp} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";
import {wordFrame} from "../../shared/timings";

/**
 * What is CI/CD?, flow H, palette rose. One picture carries the video: a
 * pipeline of themed icons (code → build → test → ship → users) with a commit
 * travelling through it. CI lights the first half (f-0501, f-0502), CD the
 * second (f-0504); the two meanings of CD are two lanes (f-0505).
 * Icons only (§5 one style); no chips, so no on-frame text copies the voice (§7c).
 */
const CX = PANEL_LEFT + PANEL_MAX_W / 2;

type Stage = {icon: LucideIcon; tone: Tone};
const STAGES: Stage[] = [
  {icon: Code, tone: "soft"},
  {icon: Hammer, tone: "accent"},
  {icon: FlaskConical, tone: "accent"},
  {icon: Rocket, tone: "warn"},
  {icon: Users, tone: "good"},
];

/** A row of stages joined by a rail; stage i lights at lit[i]; a dot travels from `from` to `to`. */
const Pipeline: React.FC<{y: number; palette: Palette; lit?: number[]; travel?: [number, number]; size?: number; stages?: Stage[]; at?: number}> = ({y, palette, lit = [], travel, size = 140, stages = STAGES, at = -1}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const gap = (PANEL_MAX_W - size) / (stages.length - 1);
  const x0 = PANEL_LEFT + size / 2;
  const p = travel ? interpolate(frame, travel, [0, 1], {...clamp, easing: easeOut}) : 0;
  const head = x0 + (stages.length - 1) * gap * p;
  return (
    <>
      <div style={{position: "absolute", left: x0, top: y - 3, width: (stages.length - 1) * gap, height: 6, borderRadius: 3, background: `${palette.muted}44`}} />
      {travel ? <div style={{position: "absolute", left: x0, top: y - 4, width: head - x0, height: 8, borderRadius: 4, background: palette.accent, boxShadow: `0 0 16px ${palette.accent}`}} /> : null}
      {stages.map((s, i) => {
        const on = lit[i] !== undefined ? frame >= lit[i] : travel ? head >= x0 + i * gap - 2 : true;
        return <ThemedIcon key={i} icon={s.icon} palette={palette} x={x0 + i * gap} y={y} size={size} tone={on ? s.tone : "muted"} dim={on ? 0 : 0.6} />;
      })}
      {travel && p > 0 && p < 1 ? (
        <div style={{position: "absolute", left: head - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: palette.accent, boxShadow: `0 0 26px ${palette.accent}`}} />
      ) : null}
    </>
  );
};

const Glyph: React.FC<{text: string; palette: Palette; tone?: Tone; top: number; size?: number; at?: number}> = ({text, palette, tone = "accent", top, size = 140, at = -1}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 7, at + 11], [0, 1.1, 1], {...clamp, easing: easeOut});
  const c = toneColor(palette, tone);
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top, textAlign: "center", fontFamily: FONT.sans, fontWeight: 900, fontSize: size, color: c, transform: `scale(${k})`, textShadow: `0 0 30px ${c}88`}}>
      {text}
    </div>
  );
};

/** hook: "CI/CD" and the whole pipeline on frame 0; a commit runs through it; nobody clicks. */
const Hook: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  return (
    <AbsoluteFill>
      <Glyph text="CI/CD" palette={palette} top={STAGE_TOP + 20} size={170} />
      <Pipeline y={STAGE_TOP + 470} palette={palette} travel={[f("pushes"), f("nobody")]} />
      <ThemedIcon icon={MousePointerClick} palette={palette} x={CX} y={STAGE_TOP + 790} size={210} tone="muted" at={f("pressing")} badge={{icon: X, tone: "bad", at: f("button")}} />
    </AbsoluteFill>
  );
};

/** problem: piles of changes fall into one heap; the bug hides; the heap is a mountain. */
const Problem: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string) => wordFrame(words, w);
  const fPiles = f("piles");
  const fMountain = f("mountain");
  const piles = [0, 1, 2, 3, 4, 5];
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Users} palette={palette} x={CX} y={STAGE_TOP + 120} size={150} tone="soft" at={f("teams")} />
      {piles.map((i) => {
        const at = fPiles + i * 4;
        const fall = interpolate(frame, [at, at + 12], [-160, 0], {...clamp, easing: easeOut});
        const x = CX + (i % 3 - 1) * 130 + (i > 2 ? 65 : 0);
        const y = STAGE_TOP + 560 - (i > 2 ? 120 : 0) + fall;
        return frame >= at && frame < fMountain ? <ThemedIcon key={i} icon={Code} palette={palette} x={x} y={y} size={120} tone="soft" /> : null;
      })}
      {frame >= fMountain ? <ThemedIcon icon={Mountain} palette={palette} x={CX} y={STAGE_TOP + 500} size={280} tone="accent" at={fMountain} /> : null}
      <ThemedIcon icon={Bug} palette={palette} x={CX + 210} y={STAGE_TOP + 330} size={110} tone="bad" at={f("bug")} dim={ramp(frame, f("hides"), 10) * 0.8} />
    </AbsoluteFill>
  );
};

/** layer1: CI. Small commits flow into the shared repo; every commit is built and tested; the bug is caught. */
const Layer1: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fEvery = f("Every");
  const first = frame < fEvery;
  const fCaught = f("caught");
  return (
    <AbsoluteFill>
      <Glyph text="CI" palette={palette} top={STAGE_TOP} size={150} at={f("CI")} />
      {first ? (
        <>
          <ThemedIcon icon={FolderGit2} palette={palette} x={CX + 230} y={STAGE_TOP + 500} size={240} tone="accent" at={f("shared")} />
          {[0, 1, 2].map((i) => {
            const at = f("committing") + i * 14;
            const k = interpolate(frame, [at, at + 20], [0, 1], {...clamp, easing: easeOut});
            return frame >= at ? <ThemedIcon key={i} icon={GitCommitHorizontal} palette={palette} x={PANEL_LEFT + 90 + k * 280} y={STAGE_TOP + 330 + i * 170} size={130} tone="soft" dim={k > 0.95 ? 0.5 : 0} /> : null;
          })}
        </>
      ) : (
        <>
          <Pipeline y={STAGE_TOP + 330} palette={palette} stages={STAGES.slice(0, 3)} lit={[fEvery, f("built"), f("tested")]} size={170} />
          <ThemedIcon icon={ListChecks} palette={palette} x={CX - 250} y={STAGE_TOP + 610} size={160} tone="soft" at={f("linters")} />
          <ThemedIcon icon={ShieldCheck} palette={palette} x={CX} y={STAGE_TOP + 610} size={160} tone="soft" at={f("security")} />
          <ThemedIcon icon={FlaskConical} palette={palette} x={CX + 250} y={STAGE_TOP + 610} size={160} tone="soft" at={f("functional")} />
          {frame >= f("bug") ? (
            <ThemedIcon icon={frame >= fCaught ? BugOff : Bug} palette={palette} x={CX} y={STAGE_TOP + 860} size={180} tone={frame >= fCaught ? "good" : "bad"} at={f("bug")} badge={{icon: Check, tone: "good", at: fCaught}} />
          ) : null}
        </>
      )}
    </AbsoluteFill>
  );
};

/** layer2: CD. The rest of the pipeline lights; the rocket reaches the users. */
const Layer2: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  return (
    <AbsoluteFill>
      <Glyph text="CD" palette={palette} tone="warn" top={STAGE_TOP} size={150} at={f("CD")} />
      <Pipeline y={STAGE_TOP + 470} palette={palette} lit={[-1, -1, -1, f("publishes"), f("users")]} travel={[f("publishes"), f("automatically")]} />
      <ThemedIcon icon={Zap} palette={palette} x={CX} y={STAGE_TOP + 780} size={200} tone="warn" at={f("automatically")} />
    </AbsoluteFill>
  );
};

/** hardest: two lanes. Delivery: ready, a person presses the button. Deployment: every pass ships itself. */
const Lane: React.FC<{y: number; label: string; tone: Tone; palette: Palette; at: number; middle: React.ReactNode; shipAt: number}> = ({y, label, tone, palette, at, middle, shipAt}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const k = ramp(frame, at, 10);
  const c = toneColor(palette, tone);
  return (
    <div style={{opacity: k}}>
      <div style={{position: "absolute", left: PANEL_LEFT, top: y - 150, fontFamily: FONT.sans, fontWeight: 900, fontSize: 52, color: c, textShadow: `0 0 20px ${c}66`}}>{label}</div>
      <div style={{position: "absolute", left: PANEL_LEFT + 70, top: y - 3, width: PANEL_MAX_W - 140, height: 6, background: `${c}66`, borderRadius: 3}} />
      <ThemedIcon icon={Package} palette={palette} x={PANEL_LEFT + 70} y={y} size={130} tone="soft" />
      {middle}
      <ThemedIcon icon={Rocket} palette={palette} x={PANEL_LEFT + PANEL_MAX_W - 70} y={y} size={130} tone={frame >= shipAt ? "warn" : "muted"} dim={frame >= shipAt ? 0 : 0.6} />
    </div>
  );
};
const Hardest: SceneComponent = ({words, palette}) => {
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const y1 = STAGE_TOP + 330;
  const y2 = STAGE_TOP + 720;
  return (
    <AbsoluteFill>
      <Glyph text="CD × 2" palette={palette} tone="warn" top={STAGE_TOP - 20} size={110} at={f("two")} />
      <Lane
        y={y1}
        label="Delivery"
        tone="soft"
        palette={palette}
        at={f("delivery")}
        shipAt={f("decides")}
        middle={
          <>
            <ThemedIcon icon={MousePointerClick} palette={palette} x={CX - 60} y={y1} size={130} tone="accent" at={f("button")} />
            <ThemedIcon icon={User} palette={palette} x={CX + 110} y={y1} size={130} tone="accent" at={f("person")} />
          </>
        }
      />
      <Lane
        y={y2}
        label="Deployment"
        tone="good"
        palette={palette}
        at={f("Continuous", 2)}
        shipAt={f("ships")}
        middle={<ThemedIcon icon={Zap} palette={palette} x={CX + 20} y={y2} size={130} tone="good" at={f("every")} />}
      />
    </AbsoluteFill>
  );
};

/** payoff: CI catches the bug, CD ships the fix: the most compact form of the mechanism (flow H rule 3). */
const Payoff: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  const L = PANEL_LEFT + 160;
  const R = PANEL_LEFT + PANEL_MAX_W - 160;
  return (
    <AbsoluteFill>
      <ThemedIcon icon={BugOff} palette={palette} x={L} y={STAGE_TOP + 430} size={270} tone="good" label="CI" at={f("catches")} />
      <ThemedIcon icon={Rocket} palette={palette} x={R} y={STAGE_TOP + 430} size={270} tone="warn" label="CD" at={f("CD")} badge={{icon: Users, tone: "good", at: f("users")}} />
    </AbsoluteFill>
  );
};

/** share: by hand or by pipeline? Then the outro card. */
const Share: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Hand} palette={palette} x={PANEL_LEFT + 160} y={STAGE_TOP + 330} size={220} tone="soft" label="by hand" at={f("hand")} />
      <ThemedIcon icon={Workflow} palette={palette} x={PANEL_LEFT + PANEL_MAX_W - 160} y={STAGE_TOP + 330} size={220} tone="accent" label="pipeline" at={f("pipeline")} />
      <ThemedIcon icon={MessageCircle} palette={palette} x={PANEL_LEFT + PANEL_MAX_W / 2} y={STAGE_TOP + 720} size={200} tone="warn" at={f("comments")} />
    </AbsoluteFill>
  );
};

export const scenes: Record<string, SceneComponent> = {
  hook: Hook,
  problem: Problem,
  layer1: Layer1,
  layer2: Layer2,
  hardest: Hardest,
  payoff: Payoff,
  share: Share,
};
