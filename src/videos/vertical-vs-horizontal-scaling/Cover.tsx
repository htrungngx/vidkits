import React from "react";
import {AbsoluteFill} from "remotion";
import {Backdrop} from "../../shared/frame/Backdrop";
import {COVER_BAND, PANEL_LEFT, PANEL_MAX_W} from "../../shared/frame/SafeZones";
import {SafeCheck} from "../../shared/frame/SafeCheck";
import {FONT} from "../../shared/theme";
import {PALETTE} from "./Video";

/**
 * The cover is its own composition, not a frame of the cut (§10). Keep text
 * inside COVER_BAND (the 1:1.29 grid crop), one big number, about three words,
 * no spoiler, no logo. Check it at 200 px wide (sk-handoff).
 */
const p = PALETTE;

export const Cover: React.FC<{safe: boolean}> = ({safe}) => (
  <SafeCheck safe={safe} cover>
    <AbsoluteFill>
      <Backdrop palette={p} />
      <div
        style={{
          position: "absolute",
          left: PANEL_LEFT,
          width: PANEL_MAX_W,
          top: COVER_BAND.top + 260,
          textAlign: "center",
          fontFamily: p.flat ? FONT.display : FONT.sans,
          color: p.text,
        }}
      >
        <div style={{fontSize: 52, fontWeight: 500, color: p.muted}}>Day 7 of 20: scaling</div>
        <div style={{fontSize: 230, fontWeight: 800, lineHeight: 1, letterSpacing: -10, color: p.text}}>Up or out?</div>
        <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -2, color: p.text}}>Bigger server, or more servers</div>
      </div>
    </AbsoluteFill>
  </SafeCheck>
);
