# First run: make SOUL yours

Use when `docs/soul/changelog.md` is empty or the user asks to set the kit up.

1. Ask in one round: niche and audience; language and caption language; platforms;
   voice (engine, voice id, tempo; default English `edge`, Vietnamese `vieneu`);
   tone and whether strong words are allowed; target length; defaults they dislike.
2. Data half, `docs/soul/thresholds.json`: `targetDurationSeconds`,
   `maxDurationSeconds`, `strongWords.max` (0 unless wanted), `bannedPhrases`,
   sentence-length keys (measure with `docs/lessons/style-measurement.md`).
3. Reasoning half: §1 voice, §3b style, §4 engine notes, §7 caption language,
   §11 platform spec; rewrite each changed key's `why`.
4. Defaults for new videos: `voice` and `language` in `src/videos/_template/narration.json`.
5. One change-log line per change: date, rule, old, new, "user's choice: <reason>".
6. `bun run lint example` and `bun run check`; back to `sk-pipeline`.
