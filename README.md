# vidkits

![vidkits: a topic in, a narrated, fact-checked short out](docs/assets/intro.gif)

Make narrated vertical videos (TikTok, YouTube Shorts, Reels) with a coding agent.
You give it a topic; it checks the facts, writes the script, records the voice,
animates the scenes and hands you an mp4 ready to upload. Everything runs on your
computer, and you upload by hand.

## How a video gets made

```
interview → facts → brief → script → voice → scenes → render → criteria check → upload-ready files
```

First the agent interviews you (who it's for, the one takeaway, what to include or avoid,
the hook) and writes your answers as acceptance criteria; the finished video is checked
against each one before hand-off.

Two engines, chosen per video:

| Video | Engine |
| --- | --- |
| Knowledge shorts: explainers, A vs B | [Remotion](https://www.remotion.dev) (`src/videos/<id>/`) |
| Your own footage, talking head, captions, remakes, website-to-launch, chart/map blocks | [HyperFrames](https://github.com/heygen-com/hyperframes) (`hf/<id>/`, see `hf/README.md`) |

| Step | What happens | Where it ends up |
| --- | --- | --- |
| Facts | every claim gets a source you can check | `docs/facts/facts.json`, `sources.json` |
| Brief | the one-sentence idea, the story shape, what is on screen | `briefs/<id>.md` |
| Script | what the voice says, each line tied to a fact | `src/videos/<id>/narration.json` |
| Voice | text-to-speech with word timings | `public/audio/<id>/voice.mp3` |
| Scenes | animated pictures timed to the words (Remotion) | `src/videos/<id>/scenes.tsx` |
| Render | mp4 → loudness fixed → platform encode → cover | `out/<id>/` |
| Hand-off | caption, pinned comment with sources and credits | `out/<id>/` |

## Setup (once)

With [Flox](https://flox.dev) (recommended), one command:

```bash
flox activate      # in this folder
```

It puts Bun, ffmpeg, Python 3.12 and Node 22 on your `PATH` and, the first time, runs
`bun install` and creates `.venv-edge` with the English voice (`edge-tts`). Later
activations skip what is already done. The environment is defined in
`.flox/env/manifest.toml`, with exact versions pinned in `manifest.lock` (keep both
when you share the folder). Activating needs no FloxHub account; only changing the
packages (`flox install`, `flox upgrade`) asks you to log in. You also need a coding agent such as
[Claude Code](https://claude.com/claude-code).

Without Flox: install [Bun](https://bun.sh) 1.3+, [ffmpeg](https://ffmpeg.org) and
Python 3.10+, then in this folder:

```bash
bun install
python3 -m venv .venv-edge && .venv-edge/bin/pip install "edge-tts==7.3.1"
```

Optional extras:

| You want | Do this |
| --- | --- |
| ElevenLabs voices (paid) | copy `.env.example` to `.env`, set `ELEVENLABS_API_KEY` |
| Vietnamese voices (free, offline) | install [uv](https://docs.astral.sh/uv/), then `uv venv --python 3.12 .venv-vieneu && uv pip install --python .venv-vieneu/bin/python vieneu` |
| Your own recorded voice | `brew install whisper-cpp`, then download the model into `.cache/whisper/` (`bun run ingest` prints the command) |

Check everything works by building the example video:

```bash
bun run tts example && bun run render example
```

## Make a video

**With your agent (recommended).** Open the agent in this folder and say what you want:

> make a video about what DNS is

The agent follows the `sk-pipeline` skill: it researches the facts, writes the brief and
script, records the voice, builds and checks the scenes, renders, and stops with the
files in `out/<id>/`. Then look at the video and tell it what to change.

**By hand.** The same steps as commands:

```bash
bun run new my-video --flow H           # scaffold src/videos/my-video/ (flows: docs/flows/)
# write narration.json, record facts in docs/facts/
bun run tts my-video                    # voice + word timings
bun run lint my-video                   # checks the script against the rules
bun run dev my-video                    # Remotion Studio, to build scenes.tsx
bun run still my-video --frame=120      # one frame as a png, to check the layout
bun run render my-video                 # out/my-video/my-video.mp4
bun run normalize my-video              # loudness
bun run encode my-video                 # out/my-video/my-video-upload.mp4
bun run cover my-video                  # out/my-video/my-video-cover.png
```

## What goes in each video (the channel defaults)

These live in `SOUL.md`, `docs/soul/` and `docs/soul/thresholds.json`, and `bun run lint`
checks the parts it can measure:

- **45–55 seconds**, outro included: the feed rewards videos people finish
  (`docs/lessons/feed-signals.md`).
- **Hook in the first sentence**, answered only at the end; something on screen changes
  at least every 2 seconds; a progress bar at the top.
- **What it does, how, and the problem it solves.** No history (no launch years, no inventors).
- **Every claim sourced** in the fact ledger before it is spoken.
- **One icon style**: Lucide icons through `ThemedIcon`, coloured by the video's palette.
  Real photos only for physical products, with their licence checked.
- **The colour palette rotates** with each new video (`bun run new` picks the next one).
- **Outro card**: FOLLOW plus "NEXT: <the next video>", set in `src/videos/<id>/video.json`.
- **Voice**: Edge `en-US-BrianNeural` at tempo 1.15.

To change a rule, ask the agent (skill `sk-improve`); it edits the rule, its number and the
change log in `SOUL.md` together. The series plan is `briefs/_series-devops-cloud.md`.

## Where things are

```
SOUL.md                  the channel's rules, and their change log
briefs/                  one brief per video, plus the series plan
docs/facts/              the fact ledger (facts.json, sources.json)
docs/soul/               the rules, one file per topic; thresholds.json holds the numbers
docs/flows/              story shapes (A..T): side by side, explain it, …
docs/lessons/            what the feed rewards, why videos get zero views
src/videos/<id>/         one folder per video: narration, scenes, cover, voice timings
src/shared/              shared pieces: frame, captions, icons, palettes, charts, maps
public/                  audio, images, sound effects
out/<id>/                rendered files for upload
scripts/                 the bun run commands
.claude/skills/          the agent skills (sk-pipeline, sk-facts, sk-style, sk-scene, …)
```

## All commands

| Command | Does |
| --- | --- |
| `bun run new <id> --flow <X>` | scaffold a video |
| `bun run tts <id> [--force]` | voice and word timings |
| `bun run words <id>` | word timings per scene, for anchoring shots |
| `bun run lint <id>` | check script, facts and on-screen text against the rules |
| `bun run facts` | check the fact ledger |
| `bun run storyboard <id> [--init\|--sync]` | the shot list |
| `bun run dev <id>` | Remotion Studio |
| `bun run still <id> --frame=N` | render one frame |
| `bun run sheet <id> [frames…]` | stills tiled into `out/<id>/sheet.png` for review |
| `bun run render <id>` | render the mp4 |
| `bun run normalize <id>` / `encode <id>` / `cover <id>` | loudness, upload file, cover |
| `bun run deliver <id> [--to dir]` | write the `.srt`, check the hand-off set, optionally copy it |
| `bun run export <id>` | layers and a timeline for DaVinci Resolve or Final Cut |
| `bun run preview` | local dashboard of every video's progress |
| `bun run hf <new\|preview\|check\|render\|cover> <id>` | HyperFrames videos (`hf/<id>/`) |
| `bun run hf skills` | update the pinned HyperFrames skills (kept in this project) |
| `bun run check` | type-check and code boundaries |
| `bun run intro` | re-render the README animation (`src/brand/` → `docs/assets/intro.gif`) |
| `bun run ingest <id> <file>` / `cut <id>` | use your own recording instead of TTS |

## When something goes wrong

| Problem | Fix |
| --- | --- |
| `edge` voice times out or returns 403 | make sure `.venv-edge` exists with `edge-tts` 7.3 or newer (Microsoft changed its handshake in Oct 2026) |
| `lint` says the length is outside 45–55 s | cut a sentence; do not speed the voice up |
| a render exits but the file is missing or short | run `bun run still <id> --frame=0` to see the real error |
| text cut off or under the app's buttons | `bun run still` draws the safe zones; keep text inside them |

## Licences
- Code: MIT, see [`LICENSE`](LICENSE).
- HyperFrames (Apache 2.0) and its skills in `.claude/skills/` (`hyperframes*`, `media-use`,
  `reverse-any-video`, `style-sampling`); its telemetry is off here (`DO_NOT_TRACK=1`).
- Icons: Lucide (ISC). Dashboard components: Knowns UI (MIT), in `scripts/preview/kn/`.
- GSAP is used under Webflow's free [Standard "No Charge" licence](https://gsap.com/community/standard-license/).
- Sound effects: CC0. Fonts: Google Fonts (SIL Open Font License).
- Map data: EOX Sentinel-2 cloudless (CC BY 4.0, attribution required), Natural Earth and
  NASA Blue Marble (public domain).
- No music is included: read `public/music/README.md` before adding any.
- Every image or logo used in a video is recorded with its licence in `docs/facts/sources.json`.
