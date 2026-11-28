---
name: sk-narration
description: Write or edit a short's script (src/videos/<id>/narration.json), generate the voice with bun run tts, and lint. Use for "write the script", "change this line", "fix pronunciation", "re-run TTS", "change the voice", or a recording to use as the voice.
---

# sk-narration

Announce: "Using sk-narration for <id>." Rules: §1–§3d
(`docs/soul/01-voice-and-structure.md`), §4 (`docs/soul/02-narration-engine.md`),
the video's flow file, numbers in `docs/soul/thresholds.json`.

Edit only `narration.json`. A recording as the voice: follow `recorded-voice.md`.

## Steps

1. **Read the flow file:** its beats are the scenes; its "Traps" happened before.
2. **Write scene by scene,** one idea per line, `"fact"` on every claim
   (`"claim": false` for framing lines). Hook: the question plus a concrete detail
   in the first sentence, with the topic's search words; answer it only at the
   end. Each scene ends with a pull. End: payoff, then a one-word comment prompt.
   No history; problem → what → how.
3. **Write for the engine (§4):** a breath needs a full stop; numbers as spoken;
   `spelling` = caption-only display form, `pronounce` = spoken-only respelling.
4. **Engine:** keep the video's; default English `edge`, Vietnamese `vieneu`.
5. `bun run tts <id>` (`--force` to re-read). Changed text always means TTS again.
6. **Check the track:** `bun run words <id>` (no doubled words, every word timed);
   listen to it when you can.
7. `bun run lint <id>`: 0 errors, every warning read, length inside the target.
   Over target → cut words, never speed the voice.

## Verify

- [ ] every fact id resolves; `voice.json` newer than `narration.json`
- [ ] `bun run lint <id>` 0 errors, length in `targetDurationSeconds`

Next: `sk-style` pass, then `sk-scene`.
