import {
  Check,
  CircleHelp,
  Cloud,
  CloudUpload,
  FileX,
  Folder,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  History,
  Laptop,
  MessageCircle,
  Users,
  Wifi,
  WifiOff,
} from "lucide-react";
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Chip} from "../../shared/caption/Chip";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "../../shared/frame/SafeZones";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {ThemedIcon, toneColor, type Tone} from "../../shared/icons/ThemedIcon";
import {clamp, easeOut, ramp} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";
import {wordFrame} from "../../shared/timings";

/**
 * Git vs GitHub, flow D, rebuilt 2026-11-27 in the channel's one icon style (§5
 * "Icons and logos: one style"): every picture is a Lucide icon through
 * ThemedIcon, in this video's palette (lime). Git = a branch (its job), GitHub =
 * a cloud holding repos (its job). No logos (GitHub's may not be used, s-0405).
 * Story: problem (copied folders, f-0405) → what Git does (f-0406) → team problem
 * → GitHub (f-0402) → the offline test (f-0403). On-frame text: ruler only (§7c).
 */
const CX = PANEL_LEFT + PANEL_MAX_W / 2;
const L = PANEL_LEFT + 150;
const R = PANEL_LEFT + PANEL_MAX_W - 150;

/** A slow push so no frame stands still (§12). */
const Push: React.FC<{duration: number; children: React.ReactNode; to?: number}> = ({duration, children, to = 1.05}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, duration], [1, to], clamp);
  return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: "50% 40%"}}>{children}</AbsoluteFill>;
};

/** A glowing connector between two points in a palette role; `cut` makes it a broken red dash. */
const Link: React.FC<{x1: number; x2: number; y: number; palette: Palette; tone?: Tone; at?: number; cut?: boolean}> = ({x1, x2, y, palette, tone = "good", at = -1, cut = false}) => {
  const frame = useCurrentFrame();
  const k = at < 0 ? 1 : ramp(frame, at, 10);
  const c = toneColor(palette, cut ? "bad" : tone);
  return (
    <div
      style={{
        position: "absolute",
        left: x1,
        top: y - 4,
        width: (x2 - x1) * k,
        height: 8,
        borderRadius: 4,
        background: cut ? `repeating-linear-gradient(90deg, ${c} 0 22px, transparent 22px 40px)` : c,
        boxShadow: cut ? "none" : `0 0 16px ${c}`,
      }}
    />
  );
};

/** A big glyph or word drawn in the palette (not a caption copy). */
const Glyph: React.FC<{text: string; palette: Palette; tone?: Tone; top: number; size?: number; at?: number}> = ({text, palette, tone = "warn", top, size = 150, at = -1}) => {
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

/** hook: frame 0 already shows both and "≠"; both pulse on "only"; no-internet lands on "internet". */
const Hook: SceneComponent = ({words, duration, palette}) => {
  const frame = useCurrentFrame();
  const fOnly = wordFrame(words, "only");
  const pulse = 1 + 0.08 * Math.max(0, 1 - Math.abs(frame - fOnly - 4) / 6);
  return (
    <Push duration={duration}>
      <AbsoluteFill style={{transform: `scale(${pulse})`, transformOrigin: `${CX}px ${STAGE_TOP + 300}px`}}>
        <ThemedIcon icon={GitBranch} palette={palette} x={L} y={STAGE_TOP + 300} size={250} label="Git" />
        <ThemedIcon icon={Cloud} palette={palette} x={R} y={STAGE_TOP + 300} size={250} tone="soft" label="GitHub" />
        <Glyph text="≠" palette={palette} top={STAGE_TOP + 205} size={170} />
      </AbsoluteFill>
      <ThemedIcon icon={WifiOff} palette={palette} x={CX} y={STAGE_TOP + 700} size={200} tone="bad" at={wordFrame(words, "internet")} badge={{icon: CircleHelp, tone: "warn", at: wordFrame(words, "all")}} />
    </Push>
  );
};

/** thing1: the problem (copied folders, one overwritten), then Git records each change and jumps back. */
const Thing1: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fGit = f("Git");
  const fOver = f("overwrite");
  const problem = frame < fGit;
  const shake = frame >= fOver && frame < fOver + 14 ? Math.sin(frame * 2.5) * 10 : 0;
  const commits = [f("recording"), f("every"), f("change"), f("make")];
  const fBack = f("back");
  const back = interpolate(frame, [fBack, fBack + 14], [0, 1], {...clamp, easing: easeOut});
  const rowY = STAGE_TOP + 560;
  const gap = 170;
  const x0 = CX - (gap * (commits.length - 1)) / 2;
  return (
    <AbsoluteFill>
      {problem ? (
        <AbsoluteFill style={{transform: `translateX(${shake}px)`}}>
          <ThemedIcon icon={Folder} palette={palette} x={CX - 250} y={STAGE_TOP + 360} size={200} tone="muted" label="project" at={f("copy")} />
          <ThemedIcon icon={Folder} palette={palette} x={CX} y={STAGE_TOP + 360} size={200} tone="soft" label="final" at={f("final")} />
          <ThemedIcon
            icon={Folder}
            palette={palette}
            x={CX + 250}
            y={STAGE_TOP + 360}
            size={200}
            tone={frame >= fOver ? "bad" : "soft"}
            label="final 2"
            at={f("two")}
            badge={{icon: FileX, tone: "bad", at: fOver}}
          />
        </AbsoluteFill>
      ) : (
        <>
          <ThemedIcon icon={GitBranch} palette={palette} x={CX} y={STAGE_TOP + 250} size={240} label="Git" at={fGit} />
          <div style={{position: "absolute", left: x0, top: rowY - 4, width: gap * (commits.filter((t) => frame >= t).length - 1 || 0), height: 8, background: palette.accent, borderRadius: 4, boxShadow: `0 0 14px ${palette.accent}`}} />
          {commits.map((t, i) => (
            <ThemedIcon key={i} icon={GitCommitHorizontal} palette={palette} x={x0 + i * gap} y={rowY} size={120} tone={back > 0.5 && i === 0 ? "good" : "accent"} at={t} />
          ))}
          <ThemedIcon icon={History} palette={palette} x={x0 + (gap * 3) * (1 - back)} y={rowY + 200} size={140} tone="good" at={fBack} />
        </>
      )}
    </AbsoluteFill>
  );
};

/** thing2: Git on one laptop, the team can't reach it; GitHub's cloud joins them on "share". */
const Thing2: SceneComponent = ({words, palette}) => {
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fCloud = f("GitHub");
  const fShare = f("share");
  const teamY = STAGE_TOP + 700;
  const team = [CX - 240, CX, CX + 240];
  const frame = useCurrentFrame();
  const shared = frame >= fShare;
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Laptop} palette={palette} x={L - 30} y={STAGE_TOP + 170} size={200} tone="accent" label="your Git" badge={{icon: GitBranch, tone: "accent"}} />
      {team.map((x, i) => (
        <ThemedIcon
          key={i}
          icon={Users}
          palette={palette}
          x={x}
          y={teamY}
          size={150}
          tone={shared ? "good" : "muted"}
          at={f("team") + i * 3}
          badge={{icon: shared ? Check : CircleHelp, tone: shared ? "good" : "warn", at: shared ? fShare + i * 3 : f("changes")}}
        />
      ))}
      {frame >= fCloud ? (
        <>
          <ThemedIcon icon={Cloud} palette={palette} x={R} y={STAGE_TOP + 170} size={210} tone="soft" label="GitHub" at={fCloud} />
          {[-1, 1].map((d, i) => (
            <ThemedIcon key={i} icon={FolderGit2} palette={palette} x={R + d * 70} y={STAGE_TOP + 390} size={100} tone="soft" at={f("projects") + i * 4} />
          ))}
        </>
      ) : null}
      {shared ? (
        <svg width={1080} height={1920} style={{position: "absolute", left: 0, top: 0}}>
          {team.map((x, i) => {
            const k = ramp(frame, fShare + i * 3, 10);
            const y1 = STAGE_TOP + 450;
            const y2 = teamY - 80;
            return <line key={i} x1={R} y1={y1} x2={R + (x - R) * k} y2={y1 + (y2 - y1) * k} stroke={palette.good} strokeWidth={7} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${palette.good})`}} />;
          })}
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

/** ruler: unplug. The link breaks, Git keeps committing with its full history, the upload goes when the wifi is back. */
const Ruler: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fUnplug = f("unplug");
  const fBack = f("back");
  const offline = frame >= fUnplug + 3 && frame < fBack;
  const y = STAGE_TOP + 300;
  const fUp = f("upload");
  const up = interpolate(frame, [fUp, fBack + 6], [0, 1], {...clamp, easing: easeOut});
  const commits = [f("committing") - 8, f("committing"), f("committing") + 8, f("committing") + 16];
  return (
    <AbsoluteFill>
      <Glyph text={offline ? "OFFLINE" : "ONLINE"} palette={palette} tone={offline ? "bad" : "good"} top={STAGE_TOP - 10} size={90} />
      <ThemedIcon icon={Laptop} palette={palette} x={L} y={y} size={220} label="Git" badge={{icon: Check, tone: "good", at: f("keeps")}} />
      <ThemedIcon icon={Cloud} palette={palette} x={R} y={y} size={220} tone="soft" label="GitHub" dim={offline ? 1 : 0} />
      <Link x1={L + 120} x2={R - 120} y={y} palette={palette} cut={offline} />
      {offline ? <ThemedIcon icon={WifiOff} palette={palette} x={CX} y={y} size={110} tone="bad" tile={false} /> : null}
      {frame >= fBack ? <ThemedIcon icon={Wifi} palette={palette} x={CX} y={y - 90} size={90} tone="good" tile={false} at={fBack} /> : null}
      {up > 0 && up < 1 ? <ThemedIcon icon={CloudUpload} palette={palette} x={L + 120 + (R - L - 240) * up} y={y} size={110} tone="accent" /> : null}
      <ThemedIcon icon={History} palette={palette} x={L} y={STAGE_TOP + 640} size={130} tone="good" at={f("history")} />
      <Chip label="full history, on disk" palette={palette} color={palette.good} at={f("history")} style={{left: L + 90, top: STAGE_TOP + 610}} />
      {commits.map((t, i) => (
        <ThemedIcon key={i} icon={GitCommitHorizontal} palette={palette} x={PANEL_LEFT + 90 + i * 150} y={STAGE_TOP + 850} size={110} tone="good" at={t} />
      ))}
    </AbsoluteFill>
  );
};

/** closing: the answer. Git ✓ offline; the GitHub cloud drops onto Git on "top". */
const Closing: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const fTop = wordFrame(words, "top");
  const drop = interpolate(frame, [fTop - 10, fTop + 3], [-300, 0], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <ThemedIcon icon={GitBranch} palette={palette} x={CX} y={STAGE_TOP + 620} size={260} label="Git" badge={{icon: Check, tone: "good", at: wordFrame(words, "offline")}} />
      {frame >= fTop - 10 ? <ThemedIcon icon={Cloud} palette={palette} x={CX} y={STAGE_TOP + 250 + drop} size={200} tone="soft" label="GitHub" /> : null}
    </AbsoluteFill>
  );
};

/** payoff: both, each with the icon of its job: Git tracks (commits), GitHub shares (team). */
const Payoff: SceneComponent = ({words, duration, palette}) => (
  <Push duration={duration}>
    <ThemedIcon icon={GitBranch} palette={palette} x={L} y={STAGE_TOP + 260} size={240} label="Git" />
    <ThemedIcon icon={Cloud} palette={palette} x={R} y={STAGE_TOP + 260} size={240} tone="soft" label="GitHub" />
    <ThemedIcon icon={GitCommitHorizontal} palette={palette} x={L} y={STAGE_TOP + 620} size={150} at={wordFrame(words, "tracks")} />
    <ThemedIcon icon={Users} palette={palette} x={R} y={STAGE_TOP + 620} size={150} tone="soft" at={wordFrame(words, "share")} />
  </Push>
);

/** share: the comment prompt as an icon, both still on screen; then the outro card. */
const Share: SceneComponent = ({words, duration, palette}) => (
  <Push duration={duration}>
    <ThemedIcon icon={GitBranch} palette={palette} x={L} y={STAGE_TOP + 260} size={220} label="Git" />
    <ThemedIcon icon={Cloud} palette={palette} x={R} y={STAGE_TOP + 260} size={220} tone="soft" label="GitHub" />
    <ThemedIcon icon={MessageCircle} palette={palette} x={CX} y={STAGE_TOP + 640} size={210} tone="warn" label="which first?" at={wordFrame(words, "comments")} />
  </Push>
);

export const scenes: Record<string, SceneComponent> = {
  hook: Hook,
  thing1: Thing1,
  thing2: Thing2,
  ruler: Ruler,
  closing: Closing,
  payoff: Payoff,
  share: Share,
};
