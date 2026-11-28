import {
  AppWindow,
  Box,
  BrickWallShield,
  CircleHelp,
  Cloud,
  Cpu,
  Hourglass,
  Laptop,
  Layers,
  MessageCircle,
  MonitorCog,
  Server,
  Shield,
  Timer,
  X,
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
 * Containers vs VMs, flow D, palette ocean. The picture is the architecture
 * itself, drawn as stacks in the channel's icon style (§5): each VM = app + its
 * own OS and kernel, on a hypervisor; containers = app boxes on ONE shared kernel
 * (f-0601, f-0602). Same hardware bar under both, so the difference is structure.
 * Source for every claim: Docker docs "What is a container?" (s-0302).
 */
const CX = PANEL_LEFT + PANEL_MAX_W / 2;

/** A horizontal layer bar: icon, name, in a palette role. Grows in from the left on `at`. */
const Bar: React.FC<{x: number; y: number; w: number; icon: LucideIcon; label: string; tone: Tone; palette: Palette; at?: number; glow?: number}> = ({x, y, w, icon: Icon, label, tone, palette, at = -1, glow = 0}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 10], [0, 1], {...clamp, easing: easeOut});
  const c = toneColor(palette, tone);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - 40,
        width: w * k,
        height: 80,
        overflow: "hidden",
        borderRadius: 20,
        background: `linear-gradient(155deg, ${palette.surface}, ${palette.deep})`,
        border: `3px solid ${c}AA`,
        boxShadow: `0 0 ${18 + glow * 30}px ${c}${glow > 0 ? "AA" : "44"}`,
        display: "flex",
        alignItems: "center",
        gap: 16,
        paddingLeft: 22,
        boxSizing: "border-box",
      }}
    >
      <Icon size={44} color={c} strokeWidth={2.25} />
      <div style={{fontFamily: FONT.sans, fontWeight: 800, fontSize: 36, color: palette.text, whiteSpace: "nowrap"}}>{label}</div>
    </div>
  );
};

/** A spinning arc = "booting". */
const Boot: React.FC<{x: number; y: number; r: number; palette: Palette; until?: number; from?: number}> = ({x, y, r, palette, until = Infinity, from = -1}) => {
  const frame = useCurrentFrame();
  if (frame >= until || frame < from) return null;
  return (
    <div style={{position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, border: `6px solid ${palette.warn}33`, borderTopColor: palette.warn, transform: `rotate(${frame * 14}deg)`}} />
  );
};

/** Three VMs: app on top of its own OS+kernel, on a hypervisor, on hardware. */
const VmStack: React.FC<{x: number; w: number; base: number; palette: Palette; appsAt?: number; osAt?: number; kernelAt?: number; hyperAt?: number; hwAt?: number; booting?: number; tile?: number; hwGlow?: number}> = ({
  x,
  w,
  base,
  palette,
  appsAt = -1,
  osAt = -1,
  kernelAt = -1,
  hyperAt = -1,
  hwAt = -1,
  booting = -1,
  tile = 120,
  hwGlow = 0,
}) => {
  const gap = (w - tile) / 2;
  const cols = [0, 1, 2].map((i) => x + tile / 2 + i * gap);
  return (
    <>
      <Bar x={x} y={base} w={w} icon={Server} label="Hardware" tone="muted" palette={palette} at={hwAt} glow={hwGlow} />
      <Bar x={x} y={base - 100} w={w} icon={Layers} label="Hypervisor" tone="soft" palette={palette} at={hyperAt} />
      {cols.map((cx, i) => (
        <React.Fragment key={i}>
          <ThemedIcon icon={MonitorCog} palette={palette} x={cx} y={base - 100 - tile * 0.9} size={tile} tone="warn" at={osAt < 0 ? -1 : osAt + i * 4} badge={kernelAt >= 0 ? {icon: Cpu, tone: "warn", at: kernelAt + i * 3} : undefined} />
          {booting >= 0 ? <Boot x={cx} y={base - 100 - tile * 0.9} r={tile * 0.62} palette={palette} until={booting} from={osAt < 0 ? -1 : osAt + i * 4} /> : null}
          <ThemedIcon icon={AppWindow} palette={palette} x={cx} y={base - 100 - tile * 2.05} size={tile} tone="accent" at={appsAt < 0 ? -1 : appsAt + i * 4} />
        </React.Fragment>
      ))}
    </>
  );
};

/** Containers: app boxes on ONE shared kernel, on hardware. */
const ContainerStack: React.FC<{x: number; w: number; base: number; palette: Palette; boxesAt?: number; kernelAt?: number; kernelGlow?: number; hwAt?: number; count?: number; tile?: number}> = ({
  x,
  w,
  base,
  palette,
  boxesAt = -1,
  kernelAt = -1,
  kernelGlow = 0,
  hwAt = -1,
  count = 3,
  tile = 120,
}) => {
  const perRow = 3;
  const gap = (w - tile) / (perRow - 1);
  return (
    <>
      <Bar x={x} y={base} w={w} icon={Server} label="Hardware" tone="muted" palette={palette} at={hwAt} />
      <Bar x={x} y={base - 100} w={w} icon={Cpu} label="Shared kernel" tone="accent" palette={palette} at={kernelAt} glow={kernelGlow} />
      {Array.from({length: count}).map((_, i) => {
        const row = Math.floor(i / perRow);
        const col = i % perRow;
        const s = count > 3 ? tile * 0.78 : tile;
        return <ThemedIcon key={i} icon={Box} palette={palette} x={x + tile / 2 + col * gap} y={base - 100 - s * 0.95 - row * s * 1.1} size={s} tone="good" at={boxesAt < 0 ? -1 : boxesAt + (i % perRow) * 4 + row * 6} />;
      })}
    </>
  );
};

const Glyph: React.FC<{text: string; palette: Palette; tone?: Tone; x: number; y: number; size?: number; at?: number}> = ({text, palette, tone = "good", x, y, size = 90, at = -1}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 7, at + 11], [0, 1.1, 1], {...clamp, easing: easeOut});
  const c = toneColor(palette, tone);
  return (
    <div style={{position: "absolute", left: x - 380, width: 760, top: y, textAlign: "center", fontFamily: FONT.sans, fontWeight: 900, fontSize: size, color: c, transform: `scale(${k})`, textShadow: `0 0 26px ${c}88`}}>
      {text}
    </div>
  );
};

/** hook: frame 0, a container (~1 s) next to a VM still booting; the cloud question on "cloud". */
const Hook: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  const L = PANEL_LEFT + 170;
  const R = PANEL_LEFT + PANEL_MAX_W - 170;
  const y = STAGE_TOP + 330;
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Box} palette={palette} x={L} y={y} size={240} tone="good" label="Container" badge={{icon: Timer, tone: "good", at: f("second")}} />
      <Glyph text="~1 s" palette={palette} x={L} y={y + 190} at={f("second")} />
      <ThemedIcon icon={MonitorCog} palette={palette} x={R} y={y} size={240} tone="warn" label="VM" badge={{icon: Hourglass, tone: "warn", at: f("boots")}} />
      <Boot x={R} y={y} r={160} palette={palette} />
      <ThemedIcon icon={Cloud} palette={palette} x={CX} y={STAGE_TOP + 760} size={200} tone="soft" at={f("cloud")} badge={{icon: CircleHelp, tone: "warn", at: f("VMs")}} />
    </AbsoluteFill>
  );
};

/** thing1: build a VM host bottom-up: hardware, hypervisor, apps, each with its own booting OS and kernel. */
const Thing1: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  return (
    <AbsoluteFill>
      <Glyph text="Virtual machines" palette={palette} tone="warn" x={CX} y={STAGE_TOP} size={72} />
      <VmStack x={PANEL_LEFT} w={PANEL_MAX_W} base={STAGE_TOP + 900} palette={palette} tile={170} hwAt={0} hyperAt={f("isolates")} appsAt={f("app")} osAt={f("boots")} kernelAt={f("kernel")} booting={f("hardware") + 20} hwGlow={frame >= f("hardware") ? 1 : 0} />
    </AbsoluteFill>
  );
};

/** thing2: the same hardware, but one shared kernel and light boxes: the guest OS is crossed out. */
const Thing2: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fSkip = f("skips");
  const ghost = interpolate(frame, [fSkip, fSkip + 8, f("process") - 4, f("process")], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Glyph text="Containers" palette={palette} tone="good" x={CX} y={STAGE_TOP} size={72} />
      <div style={{opacity: ghost}}>
        <ThemedIcon icon={MonitorCog} palette={palette} x={CX} y={STAGE_TOP + 400} size={200} tone="muted" badge={{icon: X, tone: "bad", at: fSkip + 4}} />
      </div>
      <ContainerStack x={PANEL_LEFT} w={PANEL_MAX_W} base={STAGE_TOP + 900} palette={palette} tile={170} hwAt={0} kernelAt={f("container", 2)} boxesAt={f("process")} kernelGlow={frame >= f("shares") ? 1 : 0} />
    </AbsoluteFill>
  );
};

/** ruler: both side by side on one hardware line; containers are up in ~1 s and multiply, the VMs still boot. */
const Ruler: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string) => wordFrame(words, w);
  const half = (PANEL_MAX_W - 40) / 2;
  const fMany = f("many");
  return (
    <AbsoluteFill>
      <VmStack x={PANEL_LEFT} w={half} base={STAGE_TOP + 860} palette={palette} tile={100} booting={Infinity} />
      <ContainerStack x={PANEL_LEFT + half + 40} w={half} base={STAGE_TOP + 860} palette={palette} tile={100} boxesAt={f("starts")} count={frame >= fMany ? 9 : 3} />
      <Glyph text="~1 s" palette={palette} x={PANEL_LEFT + half + 40 + half / 2} y={STAGE_TOP + 120} at={f("second")} size={110} />
      <ThemedIcon icon={Hourglass} palette={palette} x={PANEL_LEFT + half / 2} y={STAGE_TOP + 180} size={130} tone="warn" />
    </AbsoluteFill>
  );
};

/** closing: the turn. VM isolation is stronger: a wall per VM vs one shared kernel. */
const Closing: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string) => wordFrame(words, w);
  const half = (PANEL_MAX_W - 40) / 2;
  const fShare = f("share");
  return (
    <AbsoluteFill>
      <VmStack x={PANEL_LEFT} w={half} base={STAGE_TOP + 860} palette={palette} tile={100} />
      <ContainerStack x={PANEL_LEFT + half + 40} w={half} base={STAGE_TOP + 860} palette={palette} tile={100} kernelGlow={frame >= fShare ? 1 : 0} />
      <ThemedIcon icon={BrickWallShield} palette={palette} x={PANEL_LEFT + half / 2} y={STAGE_TOP + 170} size={200} tone="good" label="hardware wall" at={f("isolation")} />
      <ThemedIcon icon={Shield} palette={palette} x={PANEL_LEFT + half + 40 + half / 2} y={STAGE_TOP + 170} size={150} tone="muted" label="one kernel" at={fShare} dim={0.3} />
    </AbsoluteFill>
  );
};

/** payoff: both at once, the cloud server is a VM host whose VMs each run many containers. */
const Payoff: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string) => wordFrame(words, w);
  const base = STAGE_TOP + 880;
  const fVms = f("VMs");
  const fC = f("containers");
  const vmW = (PANEL_MAX_W - 40) / 2;
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Cloud} palette={palette} x={CX} y={STAGE_TOP + 110} size={170} tone="soft" at={f("cloud")} />
      <Bar x={PANEL_LEFT} y={base} w={PANEL_MAX_W} icon={Server} label="Server" tone="muted" palette={palette} />
      <Bar x={PANEL_LEFT} y={base - 100} w={PANEL_MAX_W} icon={Layers} label="Hypervisor" tone="soft" palette={palette} at={f("both")} />
      {[0, 1].map((v) => {
        const x = PANEL_LEFT + v * (vmW + 40);
        const k = ramp(frame, fVms + v * 4, 10);
        return (
          <div key={v} style={{position: "absolute", left: x, top: base - 160 - 420, width: vmW, height: 420, borderRadius: 26, border: `4px solid ${palette.warn}`, background: `${palette.warn}10`, opacity: k}}>
            <div style={{position: "absolute", left: 18, top: 10, fontFamily: FONT.sans, fontWeight: 900, fontSize: 40, color: palette.warn}}>VM</div>
          </div>
        );
      })}
      {[0, 1].map((v) =>
        [0, 1, 2, 3].map((i) => (
          <ThemedIcon key={`${v}-${i}`} icon={Box} palette={palette} x={PANEL_LEFT + v * (vmW + 40) + 95 + (i % 2) * 170} y={base - 160 - 420 + 160 + Math.floor(i / 2) * 150} size={110} tone="good" at={fC + v * 4 + i * 2} />
        )),
      )}
    </AbsoluteFill>
  );
};

/** share: your laptop, containers on it? then the outro. */
const Share: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <ThemedIcon icon={Laptop} palette={palette} x={CX} y={STAGE_TOP + 330} size={260} tone="accent" badge={{icon: Box, tone: "good", at: wordFrame(words, "containers")}} />
    <ThemedIcon icon={MessageCircle} palette={palette} x={CX} y={STAGE_TOP + 700} size={190} tone="warn" at={wordFrame(words, "comments")} />
  </AbsoluteFill>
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
