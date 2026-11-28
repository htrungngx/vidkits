import {BookOpen, Brain, Check, Database, Globe, History, Laptop, MessageCircle, RefreshCw, Server, ServerCog, Timer, X} from "lucide-react";
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {PANEL_LEFT, PANEL_MAX_W, STAGE_TOP} from "../../shared/frame/SafeZones";
import type {SceneComponent} from "../../shared/frame/ShortsTemplate";
import {ThemedIcon, toneColor, type Tone} from "../../shared/icons/ThemedIcon";
import {clamp, easeOut, ramp} from "../../shared/motion/anim";
import {FONT, type Palette} from "../../shared/theme";
import {wordFrame} from "../../shared/timings";

/**
 * What is DNS?, flow H, palette ember. The picture is the lookup itself: a name
 * pill (mozilla.org) travels from the laptop to the cache, then to a DNS server,
 * and comes back as an IP pill (192.0.2.172, MDN's documentation example, s-0701).
 * Facts: f-0701..f-0705 (MDN). Icons only, through ThemedIcon (§5).
 */
const CX = PANEL_LEFT + PANEL_MAX_W / 2;
const L = PANEL_LEFT + 150;
const R = PANEL_LEFT + PANEL_MAX_W - 150;
const NAME = "mozilla.org";
const IP = "192.0.2.172";

/** A monospace pill for a name or an address: data the ear can't hold (§7c). */
const Pill: React.FC<{text: string; x: number; y: number; palette: Palette; tone?: Tone; at?: number; strike?: boolean; size?: number}> = ({text, x, y, palette, tone = "warn", at = -1, strike = false, size = 46}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 7, at + 11], [0, 1.1, 1], {...clamp, easing: easeOut});
  const c = toneColor(palette, tone);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${k})`,
        padding: "14px 30px",
        borderRadius: 999,
        background: palette.deep,
        border: `3px solid ${c}`,
        boxShadow: `0 0 22px ${c}66`,
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        fontWeight: 700,
        fontSize: size,
        color: c,
        whiteSpace: "nowrap",
        textDecoration: strike ? "line-through" : "none",
      }}
    >
      {text}
    </div>
  );
};

/** A dot that travels from a to b between two frames (a request or an answer). */
const Packet: React.FC<{from: [number, number]; to: [number, number]; at: number; dur?: number; palette: Palette; tone?: Tone}> = ({from, to, at, dur = 14, palette, tone = "accent"}) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + dur], [0, 1], {...clamp, easing: easeOut});
  if (frame < at || k >= 1) return null;
  const c = toneColor(palette, tone);
  const x = from[0] + (to[0] - from[0]) * k;
  const y = from[1] + (to[1] - from[1]) * k;
  return <div style={{position: "absolute", left: x - 20, top: y - 20, width: 40, height: 40, borderRadius: 20, background: c, boxShadow: `0 0 24px ${c}`}} />;
};

const Line: React.FC<{x1: number; y1: number; x2: number; y2: number; palette: Palette; tone?: Tone; at?: number; dashed?: boolean}> = ({x1, y1, x2, y2, palette, tone = "muted", at = -1, dashed = false}) => {
  const frame = useCurrentFrame();
  const k = at < 0 ? 1 : ramp(frame, at, 10);
  const c = toneColor(palette, tone);
  return (
    <svg width={1080} height={1920} style={{position: "absolute", left: 0, top: 0}}>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={c} strokeWidth={6} strokeLinecap="round" strokeDasharray={dashed ? "18 16" : undefined} opacity={0.8} />
    </svg>
  );
};

const Title: React.FC<{text: string; palette: Palette; tone?: Tone; top?: number; at?: number; size?: number}> = ({text, palette, tone = "accent", top = STAGE_TOP, at = -1, size = 110}) => {
  const frame = useCurrentFrame();
  if (at >= 0 && frame < at) return null;
  const k = at < 0 ? 1 : interpolate(frame, [at, at + 7, at + 11], [0, 1.1, 1], {...clamp, easing: easeOut});
  const c = toneColor(palette, tone);
  return <div style={{position: "absolute", left: PANEL_LEFT, width: PANEL_MAX_W, top, textAlign: "center", fontFamily: FONT.sans, fontWeight: 900, fontSize: size, color: c, transform: `scale(${k})`, textShadow: `0 0 30px ${c}88`}}>{text}</div>;
};

/** hook: frame 0, laptop and website with a gap between; the IP pill on "IP"; DNS closes the gap on "DNS". */
const Hook: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  const y = STAGE_TOP + 330;
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Laptop} palette={palette} x={L} y={y} size={230} tone="soft" label="you" />
      <ThemedIcon icon={Globe} palette={palette} x={R} y={y} size={230} tone="accent" label="website" />
      <Line x1={L + 130} y1={y} x2={R - 130} y2={y} palette={palette} dashed />
      <Pill text={IP} x={CX} y={STAGE_TOP + 640} palette={palette} at={f("IP")} />
      <ThemedIcon icon={BookOpen} palette={palette} x={CX} y={y} size={170} tone="warn" label="DNS" at={f("DNS")} />
    </AbsoluteFill>
  );
};

/** problem: computers talk by number; the number is hard to remember and can change. */
const Problem: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string) => wordFrame(words, w);
  const y = STAGE_TOP + 260;
  const fChange = f("change");
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Server} palette={palette} x={L} y={y} size={200} tone="soft" />
      <ThemedIcon icon={Server} palette={palette} x={R} y={y} size={200} tone="soft" />
      <Line x1={L + 110} y1={y} x2={R - 110} y2={y} palette={palette} tone="accent" at={f("find")} />
      <Pill text={frame >= fChange + 8 ? "198.51.100.7" : IP} x={CX} y={STAGE_TOP + 560} palette={palette} at={f("numbers")} size={58} />
      <ThemedIcon icon={Brain} palette={palette} x={CX - 160} y={STAGE_TOP + 820} size={150} tone="muted" at={f("remember")} badge={{icon: X, tone: "bad", at: f("remember") + 4}} />
      <ThemedIcon icon={RefreshCw} palette={palette} x={CX + 160} y={STAGE_TOP + 820} size={150} tone="warn" at={fChange} />
    </AbsoluteFill>
  );
};

/** layer1: the phone book. The name goes in, the address comes out. */
const Layer1: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  return (
    <AbsoluteFill>
      <ThemedIcon icon={BookOpen} palette={palette} x={CX} y={STAGE_TOP + 250} size={260} tone="warn" label="DNS" />
      <Pill text={NAME} x={CX} y={STAGE_TOP + 620} palette={palette} tone="soft" at={f("mozilla.org")} />
      <Line x1={CX} y1={STAGE_TOP + 670} x2={CX} y2={STAGE_TOP + 780} palette={palette} tone="accent" at={f("into")} />
      <Pill text={IP} x={CX} y={STAGE_TOP + 840} palette={palette} at={f("IP")} />
    </AbsoluteFill>
  );
};

/** layer2: cache first (a miss), then ask the DNS server, which answers with the IP. */
const Layer2: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const y = STAGE_TOP + 280;
  const fAsk = f("asks");
  const fMatch = f("matching");
  return (
    <AbsoluteFill>
      <ThemedIcon icon={Laptop} palette={palette} x={L} y={y} size={210} tone="soft" label="you" />
      <ThemedIcon icon={History} palette={palette} x={L} y={STAGE_TOP + 620} size={160} tone="soft" label="cache" at={f("cache")} badge={{icon: X, tone: "bad", at: f("not")}} />
      <ThemedIcon icon={Database} palette={palette} x={R} y={y} size={210} tone="warn" label="DNS server" at={f("DNS")} />
      <Line x1={L + 120} y1={y} x2={R - 120} y2={y} palette={palette} at={fAsk} />
      <Packet from={[L + 120, y]} to={[R - 120, y]} at={fAsk} dur={12} palette={palette} tone="soft" />
      <Packet from={[R - 120, y]} to={[L + 120, y]} at={fMatch} dur={14} palette={palette} tone="warn" />
      <Pill text={frame >= fMatch + 14 ? IP : NAME} x={CX} y={y - 150} palette={palette} tone={frame >= fMatch + 14 ? "warn" : "soft"} at={fAsk} size={40} />
    </AbsoluteFill>
  );
};

/** hardest: answers expire; the server refreshes from the authoritative one; some still hand out the old address. */
const Hardest: SceneComponent = ({words, palette}) => {
  const frame = useCurrentFrame();
  const f = (w: string, n = 1) => wordFrame(words, w, n);
  const fFresh = f("fresh");
  const fMoves = f("moves");
  const fOld = f("old");
  const drain = 1 - ramp(frame, f("keep"), Math.max(10, fFresh - f("keep")));
  const servers = [PANEL_LEFT + 130, CX, PANEL_LEFT + PANEL_MAX_W - 130];
  const moved = frame >= fMoves;
  return (
    <AbsoluteFill>
      {!moved ? (
        <>
          <ThemedIcon icon={ServerCog} palette={palette} x={CX} y={STAGE_TOP + 170} size={180} tone="accent" label="authority" at={f("authoritative") - 8} />
          <ThemedIcon icon={Database} palette={palette} x={CX} y={STAGE_TOP + 560} size={220} tone="warn" label="DNS server" badge={{icon: Timer, tone: "warn", at: f("while")}} />
          <div style={{position: "absolute", left: CX - 160, top: STAGE_TOP + 800, width: 320, height: 16, borderRadius: 8, background: `${palette.muted}44`}}>
            <div style={{width: `${drain * 100}%`, height: 16, borderRadius: 8, background: palette.warn}} />
          </div>
          {frame >= fFresh ? <Packet from={[CX, STAGE_TOP + 270]} to={[CX, STAGE_TOP + 450]} at={fFresh} dur={16} palette={palette} tone="good" /> : null}
          <ThemedIcon icon={RefreshCw} palette={palette} x={CX + 230} y={STAGE_TOP + 360} size={110} tone="good" at={fFresh} />
        </>
      ) : (
        <>
          <ThemedIcon icon={Globe} palette={palette} x={CX} y={STAGE_TOP + 170} size={180} tone="accent" label="site moved" />
          {servers.map((x, i) => {
            const stale = i !== 1;
            return (
              <React.Fragment key={i}>
                <ThemedIcon icon={Database} palette={palette} x={x} y={STAGE_TOP + 560} size={170} tone={stale && frame >= fOld ? "bad" : "warn"} at={f("servers", 2) + i * 4} />
                <Pill text={stale ? IP : "198.51.100.7"} x={x} y={STAGE_TOP + 760} palette={palette} tone={stale ? (frame >= fOld ? "bad" : "muted") : "good"} at={f("hand") + i * 3} size={30} strike={stale && frame >= fOld} />
              </React.Fragment>
            );
          })}
        </>
      )}
    </AbsoluteFill>
  );
};

/** payoff: the whole mechanism in one row; the answer kept in the cache for next time. */
const Payoff: SceneComponent = ({words, palette}) => {
  const f = (w: string) => wordFrame(words, w);
  const y = STAGE_TOP + 330;
  return (
    <AbsoluteFill>
      <Title text="DNS" palette={palette} tone="warn" top={STAGE_TOP} size={120} />
      <ThemedIcon icon={Laptop} palette={palette} x={L} y={y} size={200} tone="soft" badge={{icon: History, tone: "good", at: f("keeps")}} />
      <ThemedIcon icon={BookOpen} palette={palette} x={CX} y={y} size={200} tone="warn" />
      <ThemedIcon icon={Globe} palette={palette} x={R} y={y} size={200} tone="accent" />
      <Line x1={L + 110} y1={y} x2={CX - 110} y2={y} palette={palette} tone="accent" at={f("name")} />
      <Line x1={CX + 110} y1={y} x2={R - 110} y2={y} palette={palette} tone="accent" at={f("number")} />
      <Pill text={NAME} x={L + 60} y={STAGE_TOP + 600} palette={palette} tone="soft" at={f("name")} size={38} />
      <Pill text={IP} x={R - 60} y={STAGE_TOP + 600} palette={palette} at={f("number")} size={38} />
      <ThemedIcon icon={Check} palette={palette} x={CX} y={STAGE_TOP + 800} size={130} tone="good" at={f("skip")} />
    </AbsoluteFill>
  );
};

/** share: your own DNS server? then the outro. */
const Share: SceneComponent = ({words, palette}) => (
  <AbsoluteFill>
    <ThemedIcon icon={Database} palette={palette} x={CX} y={STAGE_TOP + 330} size={250} tone="warn" label="your DNS server" badge={{icon: RefreshCw, tone: "accent", at: wordFrame(words, "changed")}} />
    <ThemedIcon icon={MessageCircle} palette={palette} x={CX} y={STAGE_TOP + 720} size={190} tone="accent" at={wordFrame(words, "comments")} />
  </AbsoluteFill>
);

export const scenes: Record<string, SceneComponent> = {
  hook: Hook,
  problem: Problem,
  layer1: Layer1,
  layer2: Layer2,
  hardest: Hardest,
  payoff: Payoff,
  share: Share,
};
