# HyperFrames videos

One folder per video (`hf/<id>/`), made with [HyperFrames](https://github.com/heygen-com/hyperframes)
(Apache 2.0): HTML, CSS and GSAP rendered to MP4. vidkits uses it for footage edits, captions
on a talking head, remakes, website-to-launch videos, and chart or map blocks; knowledge shorts
stay on Remotion (`src/videos/`). Routing: `sk-pipeline`.

```bash
bun run hf new <id> [--video clip.mp4] [--audio voice.mp3] [--landscape]
bun run hf preview <id>     # live preview
bun run hf check <id>       # HyperFrames lint
bun run hf render <id>      # → out/<id>/<id>.mp4
bun run hf cover <id>       # compositions/cover.html → out/<id>/<id>-cover.png
bun run normalize <id> && bun run encode <id> && bun run deliver <id>
```

Each project gets `vidkits.json` (palette, outro) and `assets/vidkits-palette.css` (palette roles
as `var(--vk-accent)` …). The CLI is pinned in `scripts/hf.ts`; telemetry is off (`DO_NOT_TRACK=1`).
