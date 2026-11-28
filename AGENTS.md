# shorts-kit

Narrated vertical shorts (TikTok, Shorts, Reels) made with a coding agent and Remotion.

**Any request to make, edit, render or hand off a video: invoke `sk-pipeline` first and
follow it; it starts with `sk-interview`. Ads, TVCs, landscape: `sk-promo`.** Two engines:
Remotion (`src/videos/<id>/`, knowledge shorts) and HyperFrames (`hf/<id>/`, footage,
remakes, launches, blocks; its skills are `hyperframes*`, `media-use`, `reverse-any-video`,
`style-sampling`). Without a Skill tool, read
`.claude/skills/<skill>/SKILL.md`.

Rules: `SOUL.md` (index, first rules, checklist) and one `docs/soul/` file per step.
Change a rule only through `sk-improve`. Commands per step: `docs/making-a-video.md`.

## First rules

1. Facts before words: no sentence before its claim is `verified` in `docs/facts/` (§9).
2. Visuals and licences before the script (§5).
3. End on the payoff, then a comment prompt and the outro card (§1, §5 Endings).

## Commands

```bash
bun run new <id> --flow <A..T>   # scaffold (picks the next palette)
bun run tts <id> [--force]       # voice + word timings
bun run words <id>               # word timings per scene, for anchoring shots
bun run lint <id>                # script, facts, on-frame text vs thresholds.json
bun run facts                    # validate the fact ledger
bun run storyboard <id> [--init|--sync]
bun run sheet <id> [frames…]     # stills → out/<id>/sheet.png (review in one image)
bun run still <id> --frame=N     # one still
bun run render|normalize|encode|cover <id>
bun run deliver <id> [--to dir]  # .srt + hand-off set check (+ copy)
bun run hf new|preview|check|render|cover <id>   # HyperFrames videos (hf/<id>/)
bun run check                    # boundaries + tsc
bun run from|ingest|cut ...      # recorded voice instead of TTS
```

## Never

- Upload or post: the pipeline ends at `video-out/<id>/`.
- Hand-edit `voice.json`: change `narration.json`, re-run `bun run tts`.
- Import one video from another: shared code goes in `src/shared/`.
- Call a scene or render done without opening the frame.
- Rewrite a posted video to fit a new rule.
