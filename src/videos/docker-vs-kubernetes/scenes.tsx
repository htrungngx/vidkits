import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {Chip} from "../../shared/caption/Chip";
import {StrikeReplace} from "../../shared/caption/StrikeReplace";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "../../shared/frame/SafeZones";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {CrossOut} from "../../shared/marks/CrossOut";
import {Stamp} from "../../shared/marks/Stamp";
import {clamp, easeOut, ramp} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";
import {wordFrame} from "../../shared/timings";

/**
 * Docker vs Kubernetes, flow D. The two real things are the official logos,
 * unaltered, on light cards (s-0304, s-0305; Docker's mark is near-black and may
 * not be recoloured). Containers are drawn as boxes. Retention kit (§3): a
 * change at least every 2 s, a punch-in on the 3 a.m. crash, SFX cued in Video.tsx.
 * On-frame text: hook, thing2 (K·8·s), ruler (3:00 AM), closing.
 */
const CX = PANEL_LEFT + PANEL_MAX_W / 2;
const LOGO = {
  docker: {src: "images/docker-vs-kubernetes/docker-mark-ether.svg", ratio: 1251.74 / 754.67, name: "Docker"},
  k8s: {src: "images/docker-vs-kubernetes/kubernetes-icon-color.svg", ratio: 230.1 / 223.35, name: "Kubernetes"},
};

/** Pops in on `at` (scale overshoot), then stays. */
const usePop = (at: number) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + 7, at + 11], [0, 1.12, 1], {...clamp, easing: easeOut});
  return {k, show: frame >= at};
};

/** A logo on a light card with its name: the real thing, never recoloured. */
const LogoCard: React.FC<{logo: keyof typeof LOGO; x: number; y: number; w: number; at?: number; shake?: number; dim?: number}> = ({logo, x, y, w, at = -1, shake = 0, dim = 0}) => {
  const {k, show} = usePop(at);
  const frame = useCurrentFrame();
  if (!show && at >= 0) return null;
  const s = at < 0 ? 1 : k;
  const L = LOGO[logo];
  const imgH = w * 0.55;
  const imgW = Math.min(w * 0.82, imgH * L.ratio);
  const dx = shake ? Math.sin(frame * 2.4) * shake : 0;
  return (
    <div style={{position: "absolute", left: x + dx, top: y, width: w, padding: "26px 0 18px", background: "#F4F1EA", borderRadius: 28, textAlign: "center", transform: `scale(${s})`, boxShadow: "0 18px 50px rgba(0,0,0,0.55)", opacity: 1 - dim * 0.6}}>
      <Img src={staticFile(L.src)} style={{width: imgW, height: imgH, objectFit: "contain"}} />
      <div style={{fontFamily: FONT.sans, fontWeight: 900, fontSize: w * 0.13, color: "#141414", marginTop: 6}}>{L.name}</div>
    </div>
  );
};

/** A container drawn as a box. */
const Box: React.FC<{x: number; y: number; size?: number; at?: number; color: string; label?: string; state?: "ok" | "dead"}> = ({x, y, size = 110, at = -1, color, label, state = "ok"}) => {
  const {k, show} = usePop(at);
  if (!show && at >= 0) return null;
  const s = at < 0 ? 1 : k;
  const c = state === "dead" ? "#FF4D6D" : color;
  return (
    <div style={{position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${s})`}}>
      <div style={{position: "absolute", inset: 0, borderRadius: 16, background: `${c}33`, border: `5px solid ${c}`, boxShadow: `0 0 26px ${c}66`}} />
      <div style={{position: "absolute", left: 0, right: 0, top: size * 0.3, height: 5, background: c, opacity: 0.8}} />
      {label ? (
        <div style={{position: "absolute", left: -40, right: -40, top: size + 8, textAlign: "center", fontFamily: FONT.sans, fontWeight: 800, fontSize: 30, color: "#FFFFFF"}}>{label}</div>
      ) : null}
    </div>
  );
};

/** A machine (laptop, server or node) as a labelled panel with an optional verdict mark. */
const Machine: React.FC<{x: number; y: number; w: number; h: number; label: string; at?: number; palette: Palette; mark?: {at: number; ok: boolean}}> = ({x, y, w, h, label, at = -1, palette, mark}) => {
  const {k, show} = usePop(at);
  const frame = useCurrentFrame();
  if (!show && at >= 0) return null;
  const m = mark ? interpolate(frame, [mark.at, mark.at + 8], [0, 1], clamp) : 0;
  return (
    <div style={{position: "absolute", left: x, top: y, width: w, height: h, transform: `scale(${at < 0 ? 1 : k})`}}>
      <div style={{position: "absolute", inset: 0, borderRadius: 22, background: palette.surface, border: `4px solid ${palette.muted}66`}} />
      <div style={{position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", fontFamily: FONT.sans, fontWeight: 800, fontSize: 34, color: palette.text}}>{label}</div>
      {mark && m > 0 ? (
        <div style={{position: "absolute", right: -18, top: -24, width: 84, height: 84, borderRadius: 42, background: mark.ok ? palette.good : palette.bad, color: "#111", fontSize: 58, fontWeight: 900, fontFamily: FONT.sans, textAlign: "center", lineHeight: "84px", transform: `scale(${m})`}}>
          {mark.ok ? "✓" : "✕"}
        </div>
      ) : null}
    </div>
  );
};

/** Camera punch: zoom to `zoom` around (x, y) on `at`, hold, ease back. */
const Punch: React.FC<{at: number; x: number; y: number; zoom?: number; hold?: number; children: React.ReactNode}> = ({at, x, y, zoom = 1.25, hold = 30, children}) => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [at - 4, at + 6, at + hold, at + hold + 12], [1, zoom, zoom, 1], {...clamp, easing: easeOut});
  return <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${x}px ${y}px`}}>{children}</AbsoluteFill>;
};

const Title: React.FC<{text: string; color: string; top?: number; at?: number}> = ({text, color, top = STAGE_TOP + 20, at = -1}) => {
  const {k, show} = usePop(at);
  if (!show && at >= 0) return null;
  return (
    <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top, textAlign: "center", fontFamily: FONT.sans, fontWeight: 900, fontSize: 88, color, transform: `scale(${at < 0 ? 1 : k})`, textShadow: "0 6px 24px rgba(0,0,0,0.6)"}}>
      {text}
    </div>
  );
};

/** hook: frame 0 already has both logos and the question; VS crossed out on "wrong"; K8s shakes on "build". */
const Hook: SceneComponent = ({words, palette}) => {
  const fWrong = wordFrame(words, "wrong");
  const fBuild = wordFrame(words, "build");
  const frame = useCurrentFrame();
  const shake = interpolate(frame, [fBuild, fBuild + 14], [12, 0], clamp);
  return (
    <AbsoluteFill>
      <Title text="Which one wins?" color={palette.text} />
      <LogoCard logo="docker" x={PANEL_LEFT} y={STAGE_TOP + 200} w={290} />
      <LogoCard logo="k8s" x={PANEL_LEFT + PANEL_MAX_W - 290} y={STAGE_TOP + 200} w={290} shake={frame >= fBuild ? shake : 0} />
      <div style={{position: "absolute", left: CX - 70, top: STAGE_TOP + 300, width: 140, textAlign: "center", fontFamily: FONT.sans, fontWeight: 900, fontSize: 96, color: palette.accent}}>VS</div>
      <CrossOut x={CX - 80} y={STAGE_TOP + 290} w={160} h={130} color={palette.bad} at={fWrong} />
      <Chip label="Wrong fight" palette={palette} color={palette.bad} at={fWrong} style={{left: CX - 130, top: STAGE_TOP + 640}} />
      <Chip label="Doesn't build what it runs" palette={palette} color={palette.warn} at={fBuild} style={{left: PANEL_LEFT + 90, top: STAGE_TOP + 750}} />
    </AbsoluteFill>
  );
};

/** thing1: works on the laptop, breaks on the server; runtime, code, settings drop into one IMAGE; it runs on three machines. */
const Thing1: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fPacks = f("packs");
  const fRuns = f("runs");
  const before = frame < fPacks;
  const after = frame >= fRuns;
  const imgY = STAGE_TOP + 430;
  return (
    <AbsoluteFill>
      <LogoCard logo="docker" x={PANEL_LEFT} y={STAGE_TOP} w={210} />
      <Chip label="the oldest bug in tech" palette={palette} color={palette.warn} at={f("bug")} style={{left: PANEL_LEFT + 240, top: STAGE_TOP + 70}} />
      {before ? (
        <>
          <Machine x={PANEL_LEFT + 20} y={STAGE_TOP + 320} w={330} h={240} label="Laptop" at={f("works")} palette={palette} mark={{at: f("works") + 6, ok: true}} />
          <Machine x={PANEL_LEFT + PANEL_MAX_W - 350} y={STAGE_TOP + 320} w={330} h={240} label="Server" at={f("breaks")} palette={palette} mark={{at: f("breaks") + 4, ok: false}} />
        </>
      ) : null}
      {!before && !after ? (
        <>
          <Box x={CX} y={imgY} size={230} color={palette.accent} label="IMAGE" at={fPacks} />
          <Chip label="runtime" palette={palette} color={palette.accentSoft} at={f("runtime")} style={{left: PANEL_LEFT, top: STAGE_TOP + 640}} />
          <Chip label="code" palette={palette} color={palette.accentSoft} at={f("code")} style={{left: PANEL_LEFT + 260, top: STAGE_TOP + 640}} />
          <Chip label="settings" palette={palette} color={palette.accentSoft} at={f("settings")} style={{left: PANEL_LEFT + 450, top: STAGE_TOP + 640}} />
        </>
      ) : null}
      {after
        ? [0, 1, 2].map((i) => (
            <React.Fragment key={i}>
              <Machine x={PANEL_LEFT + i * 262} y={STAGE_TOP + 330} w={240} h={300} label={["Laptop", "Server", "Cloud"][i]} at={fRuns + i * 6} palette={palette} mark={{at: f("machine") + i * 4, ok: true}} />
              <Box x={PANEL_LEFT + i * 262 + 120} y={STAGE_TOP + 440} size={100} color={palette.accent} at={fRuns + i * 6 + 4} />
            </React.Fragment>
          ))
        : null}
    </AbsoluteFill>
  );
};

/** thing2: K8s card, K·8·s explained, helmsman, builds nothing, boxes dropped into the best-fitting node. */
const Thing2: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fRuns = f("runs");
  const nodes = frame >= fRuns;
  return (
    <AbsoluteFill>
      <LogoCard logo="k8s" x={PANEL_LEFT} y={STAGE_TOP} w={230} />
      {!nodes ? (
        <>
          <div style={{position: "absolute", left: PANEL_LEFT + 260, top: STAGE_TOP + 40, fontFamily: FONT.sans, fontWeight: 900, fontSize: 64, color: palette.text, opacity: ramp(frame, f("K8s") - 4, 8)}}>
            K<span style={{color: palette.warn, fontSize: 40}}>ubernete</span>s
          </div>
          <div style={{position: "absolute", left: PANEL_LEFT + 260, top: STAGE_TOP + 130, fontFamily: FONT.sans, fontWeight: 800, fontSize: 40, color: palette.warn, opacity: ramp(frame, f("K8s") + 6, 8)}}>
            8 letters → K8s
          </div>
          <Chip label="Greek: helmsman" palette={palette} color={palette.accent} at={f("helmsman")} style={{left: PANEL_LEFT, top: STAGE_TOP + 380}} />
          <Stamp text="BUILDS NOTHING" x={CX} y={STAGE_TOP + 600} color={palette.bad} at={f("builds")} size={84} />
        </>
      ) : (
        [0, 1, 2].map((i) => (
          <React.Fragment key={i}>
            <Machine x={PANEL_LEFT + i * 262} y={STAGE_TOP + 330} w={240} h={420} label={`Node ${i + 1}`} at={fRuns + i * 5} palette={palette} />
            <Box x={PANEL_LEFT + i * 262 + 120} y={STAGE_TOP + 420} size={90} color={palette.accent} at={f("machines") + i * 5} />
            {i !== 1 ? <Box x={PANEL_LEFT + i * 262 + 120} y={STAGE_TOP + 560} size={90} color={palette.accentSoft} at={f("fits") - 6 + i * 3} /> : null}
          </React.Fragment>
        ))
      )}
      {nodes ? <Chip label="decides where each fits" palette={palette} color={palette.good} at={f("decides")} style={{left: PANEL_LEFT + 260, top: STAGE_TOP + 70}} /> : null}
    </AbsoluteFill>
  );
};

/** ruler: 3:00 AM, one box turns red on "crashing" (punch-in), restarted green on "restarts", replaced on "replaces". */
const Ruler: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fCrash = f("crashing");
  const fRestart = f("restarts");
  const fReplace = f("replaces");
  const dead = frame >= fCrash && frame < fRestart;
  const dead2 = frame >= f("stop") && frame < fReplace + 18;
  const target = {x: PANEL_LEFT + 262 + 120, y: STAGE_TOP + 440};
  return (
    <AbsoluteFill>
    <Title text="3:00 AM" color={palette.warn} at={f("three")} top={STAGE_TOP} />
    <Punch at={fCrash} x={target.x} y={target.y} zoom={1.2} hold={Math.max(20, fRestart - fCrash)}>
      {[0, 1, 2].map((i) => (
        <Machine key={i} x={PANEL_LEFT + i * 262} y={STAGE_TOP + 330} w={240} h={420} label={`Node ${i + 1}`} palette={palette} />
      ))}
      <Box x={PANEL_LEFT + 120} y={STAGE_TOP + 440} size={90} color={palette.accent} />
      <Box x={target.x} y={target.y} size={90} color={palette.accent} state={dead ? "dead" : "ok"} at={frame >= fRestart ? fRestart : -1} />
      <Box x={PANEL_LEFT + 524 + 120} y={STAGE_TOP + 580} size={90} color={palette.accentSoft} state={dead2 ? "dead" : "ok"} at={frame >= fReplace + 18 ? fReplace + 18 : -1} />
      <Chip label="restarted" palette={palette} color={palette.good} at={fRestart} style={{left: PANEL_LEFT + 250, top: STAGE_TOP + 790}} />
      <Chip label="health check ♥" palette={palette} color={palette.accent} at={f("health")} style={{left: PANEL_LEFT + 230, top: STAGE_TOP + 880}} />
    </Punch>
    </AbsoluteFill>
  );
};

/** closing: the twist. "Docker runtime" struck on "stopped"; then a Docker-built image travels to Kubernetes and still runs. */
const Closing: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fImages = f("images");
  const travel = interpolate(frame, [f("built"), f("Kubernetes", 2)], [0, 1], {...clamp, easing: easeOut});
  const second = frame >= fImages;
  return (
    <AbsoluteFill>
      {!second ? (
        <StrikeReplace from="Docker runtime" to="other runtimes" palette={palette} kicker="Inside Kubernetes" at={f("stopped")} swap={f("containers")} top={STAGE_TOP + 120} size={96} />
      ) : (
        <>
          <LogoCard logo="docker" x={PANEL_LEFT} y={STAGE_TOP + 100} w={250} />
          <LogoCard logo="k8s" x={PANEL_LEFT + PANEL_MAX_W - 250} y={STAGE_TOP + 100} w={250} />
          <Box x={PANEL_LEFT + 125 + (PANEL_MAX_W - 250) * travel} y={STAGE_TOP + 520} size={120} color={palette.accent} label="Docker image" at={fImages} />
          <Chip label="still runs ✓" palette={palette} color={palette.good} at={f("exactly")} style={{left: CX - 120, top: STAGE_TOP + 700}} />
        </>
      )}
    </AbsoluteFill>
  );
};

/** payoff: Docker packs ONE box; Kubernetes steers the FLEET. Both logos on screen (flow D trap). */
const Payoff: SceneComponent = ({words, palette}) => {
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fSteers = f("steers");
  return (
    <AbsoluteFill>
      <LogoCard logo="docker" x={PANEL_LEFT} y={STAGE_TOP + 40} w={300} />
      <LogoCard logo="k8s" x={PANEL_LEFT + PANEL_MAX_W - 300} y={STAGE_TOP + 40} w={300} />
      <Box x={PANEL_LEFT + 150} y={STAGE_TOP + 520} size={150} color={palette.accent} label="packs the box" at={f("packs")} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Box key={i} x={PANEL_LEFT + PANEL_MAX_W - 300 + 50 + (i % 3) * 100} y={STAGE_TOP + 470 + Math.floor(i / 3) * 100} size={76} color={palette.accentSoft} at={fSteers + i * 2} />
      ))}
      <div style={{position: "absolute", left: PANEL_LEFT + PANEL_MAX_W - 300, width: 300, top: STAGE_TOP + 700, textAlign: "center", fontFamily: FONT.sans, fontWeight: 800, fontSize: 30, color: "#FFFFFF", opacity: ramp(useCurrentFrame(), f("fleet") - 4, 8)}}>
        steers the fleet
      </div>
    </AbsoluteFill>
  );
};

/** share: both logos together, the outro card follows in the hold. */
const Share: SceneComponent = ({palette}) => (
  <AbsoluteFill>
    <Title text="Better together" color={palette.accent} />
    <LogoCard logo="docker" x={PANEL_LEFT} y={STAGE_TOP + 200} w={330} />
    <LogoCard logo="k8s" x={PANEL_LEFT + PANEL_MAX_W - 330} y={STAGE_TOP + 200} w={330} />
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
