---
name: sk-pipeline
description: Make one narrated vertical short (TikTok, Shorts, Reels) from idea to upload-ready files, in order. Use for "make a video about X", "next video", "what's the next step", "where was I", or a video/audio file to edit.
---

# sk-pipeline

Announce: "Using sk-pipeline for <id>." Ads, TVCs, launch films or 16:9 → `sk-promo` instead.

Rules live in `SOUL.md` and `docs/soul/` (the § wins over any skill). Read `SOUL.md`
once per session; open only the § of the step you are on.

If `docs/soul/changelog.md` has no entries, offer `sk-improve` first-run setup first.

## Engine (decided in the interview)

| The video | Engine | Where |
|---|---|---|
| Knowledge short: explainer, A vs B (the default) | Remotion | `src/videos/<id>/`, steps below |
| Own footage, talking head, captions, UGC, podcast | HyperFrames | `hf/<id>/`, see "HyperFrames path" |
| Remake a video, website → launch video, chart/map blocks, deck | HyperFrames | same |

## Steps (each is done when its evidence is on disk)

| # | Step | Skill | Evidence |
|---|---|---|---|
| 0 | Interview: angle, viewer, includes, engine → criteria | `sk-interview` | `## Criteria` in `briefs/<id>.md` |
| 1 | Facts: every claim sourced | `sk-facts` | `bun run facts` 0 errors |
| 2 | Idea, flow, visuals, licences, scaffold, brief | `sk-brief` | `briefs/<id>.md`, `src/videos/<id>/` |
| 3 | Script, TTS, lint | `sk-narration` (+ `sk-style` pass) | `bun run lint <id>` 0 errors, length in target |
| 4 | Storyboard, scenes, still review | `sk-scene` | `bun run check` clean, `bun run sheet <id>` opened |
| 5 | Render, normalize, encode | `sk-render` | `encode` prints all `ok` |
| 6 | Cover, caption, pinned comment, criteria check, `bun run deliver` | `sk-handoff` | every criterion ✓ |

Recorded voice instead of TTS: `sk-narration` → `recorded-voice.md`.

## HyperFrames path

Interview (0) and facts (1) as above, then `bun run hf new <id>` (portrait, next palette,
`assets/vidkits-palette.css`) and follow the `hyperframes` skill for the build, with these
vidkits rules on top: 45–55 s with the outro (FOLLOW + NEXT from `hf/<id>/vidkits.json`),
colours only from `var(--vk-*)`, Lucide-style icons, no history, every claim in the ledger,
captions on. Its storyline pick happens in the interview. Telemetry stays off: answer "no"
to its usage note. Finish: `bun run hf check|render <id>`, a cover in
`compositions/cover.html` → `bun run hf cover <id>`, then `normalize`, `encode` and
`sk-handoff` exactly as for Remotion.

## Orderings that are rules

1. Facts before words: no sentence before its claim is `verified`.
2. Visuals and licences before words: a script built on an unusable image is rewritten.
3. Script final before TTS, TTS before scenes: timing comes from `voice.json` only.

## Hard limits

- Never upload or post; the pipeline ends at `out/<id>/`.
- Never hand-edit `voice.json`; re-run `bun run tts <id>`.
- A video never imports another video; shared code goes to `src/shared/`.
- Exit 0 is not done: open the frame, read the check output, listen.

## Resuming

The first missing item in the table is the next step. `narration.json` newer than
`voice.json` means TTS is stale. Finish by walking the checklist in `SOUL.md`.
