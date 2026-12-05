---
name: sk-scene
description: Build and fix a short's Remotion scenes in src/videos/<id>/ from shared components, inside the safe zones, and review stills before calling it done. Use for "build the scenes", "text is cut off", "add motion", "change colours", "render a still", "check the layout".
---

# sk-scene

Announce: "Using sk-scene for <id>." Rules: §5 (`docs/soul/03-visuals.md`) and the
`docs/visuals/` file of each `visual`, §6 colour, §7 safe zones and on-frame text,
§12 motion (`docs/soul/09-motion.md`).

## Steps

1. **Storyboard:** `bun run storyboard <id> --init`, one shot per line, anchored to a
   word; the user approves shots before code (`docs/storyboard.md`). After any
   script or TTS change: `--sync`, re-approve what it reset.
2. **Timings:** `bun run words <id>`; anchor everything with `wordFrame(words, "word")`
   in scenes and `frameAtWord(VOICE, FPS, scene, word)` for SFX. Never type a frame.
3. **Reuse before writing:** `src/shared/` (frame, captions, `icons/ThemedIcon`,
   palettes, charts, marks, maps). Icons: Lucide through `ThemedIcon`, palette
   roles only (§5 "Icons and logos"). Something two videos need goes to `src/shared/`.
4. **Write `scenes.tsx`** with `useCurrentFrame` from `src/shared/motion/clock` (beats,
   60 fps videos) and the flat style (§6): solid colours from palette roles, no glow,
   gradient or text shadow, `FONT.display` in sentence case, `FONT.data` only for data.
    no still frame under speech, a visible change every
   `visualChangeMaxSeconds`, on-frame text only for what the ear can't catch
   (≤ `onFrameTextMaxSceneShare` of scenes, never a copy of the caption).
   Visual `3d-diorama`: one `Diorama` canvas as `ShortsTemplate`'s `background`, shots
   from words with `directed`/`orbit`/`drift`/`follow`, camera grammar in
   `docs/visuals/3d-diorama.md` (establish, named → framed, follow the flow, travel).
   2D layer: `diorama/Callout` (one dark box at a time), `diorama/Tags` (labels pinned to 3D points: "copy 2", "session"). Servers face their road and the camera; things that
   travel use the road's corner points; show load with a bar, not only with vans. A
   series video puts `SeriesCard` in its hook scene (`series` in video.json).
5. **SFX** in `Video.tsx` (`sfx={...}`): a whoosh per cut, accents on key beats,
   ≤ `sfxMaxPerVideo`, cards in `docs/shots/sfx/`.
6. **Cover** in `Cover.tsx`: kicker, one big number or word, ~3 words, no spoiler.
7. `bun run check`, then `bun run sheet <id>` and **open `out/<id>/sheet.png`**.
   Fix text over the caption band or the right-hand buttons, crowding, empty frames;
   re-check single frames with `bun run still <id> --frame=N`.
8. Mark shots `built` in the storyboard.

## Verify

- [ ] `bun run check` clean; `bun run lint <id>` adds no §7 warnings
- [ ] sheet opened: hook on frame 0, no clipped text, no empty or static shot
