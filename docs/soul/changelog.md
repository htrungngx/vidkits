# SOUL change log

`sk-improve` appends one line per rule change: date, rule (§ or key), old, new, why.
An empty table means SOUL has not been adapted to this channel yet.

| date | rule (§) | old | new | why |
| --- | --- | --- | --- | --- |
| 2026-11-26 | §4 voice default (`_template/narration.json`) | say / Samantha / tempo 1 | edge / en-US-BrianNeural / tempo 1.15 | owner after duo-vs-fold8: "voice is bad, easy to lose user's focus", too slow |
| 2026-11-26 | §4 `say` | test-only, do not publish | never render a full video with it; stop and ask when the chosen engine fails | same feedback; the agent had fallen back to `say` when edge failed |
| 2026-11-26 | §5 comparisons | (none) | a comparison of real things shows the real things (licensed photo or recognisable rendering) | owner after duo-vs-fold8: "the phone image is not the same" |
| 2026-11-26 | §4 `edge` engine | JS `edge-tts-universal` 1.4.0 | Python `edge-tts` 7.3.1 bridge in `.venv-edge` | Microsoft's Sec-MS-GEC v2 change (Oct 2026) made the JS client get 403 / time out; owner pointed at rany2/edge-tts#490 |
| 2026-11-26 | three first rules #3, §5 Endings, §2 | silent hold, no outro | outro card (FOLLOW + NEXT teaser) in the hold, `OutroCard` via `video.json` `outro` | owner after ram-vs-rom: "I want it has outro too" |
| 2026-11-26 | `targetDurationSeconds` §3 | 60–90 s | 40–60 s | owner: more catchy, keep focus |
| 2026-11-26 | §3 retention kit, `visualChangeMaxSeconds` §12 | (none) | progress bar, change every 2 s, hook on frame 0, punch-in on the decisive number | owner: "keep them focus on the content more" |
| 2026-11-26 | `sfxMaxPerVideo` §8 | 5 | 10 | owner: catchier edit (whoosh on cuts, pop on numbers) |
| 2026-11-26 | §6 colour, `paletteRotation` | one palette per channel | rotating palettes (ocean, ember, violet, lime, rose), picked by `bun run new` | owner: "rotate the color for every video" |
| 2026-11-27 | `targetDurationSeconds` §3 | 40–60 s | 45–55 s incl. outro | owner: "keep it around 45-55s… 60s is a bit too much"; TikTok weighs finishing a video (docs/lessons/feed-signals.md) |
| 2026-11-27 | `outroHoldSeconds` §2 | 3–4 s | 2.5–3 s | shorter finish line for completion; the outro card still reads |
| 2026-11-27 | §3 open loop + comment invite, `docs/lessons/feed-signals.md` | (none) | hook answered only in the payoff; one-word comment prompt; search words spoken in the first sentence | owner: "analyze platform algorithm to keep them… watching" |
| 2026-11-27 | §3d rule 0, `maxDatesPerScene`/`maxDatesPerVideo` | 2 / 8 dates | 0 / 0; no birth years, launches or inventors; problem → what → how | owner after git-vs-github: no historical things, focus on what it does, how, and why it was introduced |
| 2026-11-27 | §5 Icons and logos: one style | logos on light cards, hand-drawn shapes | Lucide icons via `ThemedIcon` in palette roles; logos only if they can be recoloured | owner after git-vs-github: "the icon … not match the video theme/style" |
| 2026-11-28 | pipeline step 0 `sk-interview`, `## Criteria` in briefs, criteria check at hand-off | (none) | interview the owner first; answers become acceptance criteria checked ✓/✗ before delivery | owner: "interview user before making videos to ensure the outcome are matched criteria" |
| 2026-11-28 | second engine: HyperFrames (`hf/<id>/`, `bun run hf`) | Remotion only | HyperFrames for footage, talking head, remakes, website launches, chart/map blocks; Remotion for knowledge shorts; same rules and hand-off; telemetry off | owner: integrate heygen-com/hyperframes, "second engine, per video", opt out of telemetry |
| 2026-11-28 | pipeline step 0 `sk-interview` | interview + criteria check | removed | owner: "let's remove interview" |
| 2026-11-28 | §12 frame rate, `src/shared/motion/clock` | 30 fps | 60 fps for new videos, animations in 30 fps beats (old videos unchanged, verified byte-identical) | owner: "make video default to 60fps" |
| 2026-11-28 | §6 flat design, `paletteRotation`, fonts | dark glow palettes, Inter, uppercase captions with a coloured word | flat poster palettes (cobalt, vermilion, pine, ochre, concrete), Rethink Sans + JetBrains Mono, sentence-case captions, flat icons/outro/progress | owner: unique, minimal, clean, not AI-common; learned from Hallmark |
| 2026-12-05 | §5 visual type `3d-diorama`, `src/shared/diorama/` | (none) | bright isometric 3D miniature with directed camera (establish, named → framed, follow, travel between shots) | owner: "3D-style videos are quite intuitive"; "zoom in and follow object flow when we talk about it" |
| 2026-12-05 | series intro, `src/shared/frame/SeriesCard.tsx`, video.json `series` | (none) | a series video opens with "Day N of M days of <series>." over the establishing shot and a card with one square per episode | owner: "I want to have a intro, smth like 30 days 30 …" (the plan has 20 topics, so "of 20") |
| 2026-12-05 | `targetDurationSeconds` §3 | 45–55 s | 50–60 s incl. outro | owner: "currently it's a bit short"; 56.3 s and 58.9 s versions accepted |
| 2026-12-05 | `docs/visuals/3d-diorama.md` pitfalls, `src/shared/diorama/` (`along` by arc length, `Tags`, `Callout`, `Server` h/wide/r) | vans cut across grass; servers turned to a side lane; "spread the load" shown only by vans | travellers follow the road's own corner points; every server faces its road and the camera; load bars and pinned labels explain sharing | owner: "the car does not go directly to the road"; "the object server rotate wrong direction and scaling out part describe is not intuitive" |
