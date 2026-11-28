---
name: sk-render
description: Render a short to mp4, normalise loudness and encode to the upload spec, reading each command's own checks. Use for "render it", "export", "final mp4", "too quiet", "colours look washed out", or a broken or short output.
---

# sk-render

Announce: "Using sk-render for <id>." Rules: §8 audio, §11 encode spec, §13 files.

Before: `bun run lint <id>` 0 errors, `bun run check` clean, sheet reviewed,
`voice.json` newer than `narration.json`.

```bash
bun run render <id>      # out/<id>/<id>.mp4; warns if duration ≠ voice + outro
bun run normalize <id>   # out/<id>/<id>-loud.mp4 at loudnessLUFS
bun run encode <id>      # out/<id>/<id>-upload.mp4; prints ok/! for pixel format,
                         # range, BT.709, 48 kHz, faststart, loudness, voice spread
```

- Read every `!` line; fix a failing `ok`, explain a warning.
- Pull 3–5 frames from the upload file and look:
  `ffmpeg -v error -ss <s> -i out/<id>/<id>-upload.mp4 -frames:v 1 out/<id>/check-<s>.png`
  (delete `check-*.png` after).
- A render that "succeeds" with no or a short file: run `bun run still <id> --frame=0`
  to see the real error. Remotion bundles at start: edits during a render are not in it.
- Never pipe ffmpeg into `head` (truncated mp4, exit 0). Outputs stay in `out/<id>/`.
