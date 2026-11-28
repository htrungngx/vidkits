# Recorded voice instead of TTS (§5j, `docs/visuals/talking-head.md`)

`bun run from <file|dir>...` does scaffold + ingest + cut in one go and prints what
to ask the speaker. By hand:

| Step | Command | Evidence |
|---|---|---|
| Scaffold | `bun run new <id> --flow <X> --visual talking-head` (or `--visual <type> --voice recorded`) | `voice.engine` is `recorded` |
| Ingest | `bun run ingest <id> <file> --lang <code> [--prompt "names"]` | `transcript.json`; review read |
| Cut | edit `cuts.json` (each cut has a reason; keep the last retake), then `bun run cut <id>` | `voice.mp3` listened to at every join |
| Facts | after the transcript: every claim said is verified, cut, or `"claim": false` | lint has no "cites no fact" |

- Ask the user the exact words wherever the review shows `?`, a number, a name or
  `⟪words missing?⟫`; fix with `spelling`. Never retype `text` or edit `transcript.json`.
- Regroup whole line objects into the flow's beats; declare `face` for talking-head.
- Style rules only warn here: the fix is a cut or a retake, not a rewrite.
