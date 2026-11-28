# Visual rules: general, plus the index of visual types

> Part of [`SOUL.md`](../../SOUL.md). This file holds **§5**, the rules for every
> visual type. Rules specific to one visual type live in
> [`docs/visuals/`](../visuals/README.md), one file each. Truth-in-pictures and
> licence rules are **[hard]**; the rest is **[craft]**.

---

## 5. Visual rules

**Flow and visual type are two independent axes.** Flow is how the story is told
(one per video); visual type is how it reaches the screen (a combination per video).
The same flow ran on four different visual combinations in the source pipeline, and
the same visual combination appeared under five flows. Each video declares its
combination in `narration.json` → `visual`.

| id | § | One line |
| --- | --- | --- |
| [`text-as-image`](../visuals/text-as-image.md) | §5a | one sentence fills the frame; the camera moves inside the sentence |
| [`timeline`](../visuals/timeline.md) | §5b | the stage is YEARS, not a place; the axis is true to scale |
| [`archive-plate`](../visuals/archive-plate.md) | §5c | a real artefact is the subject: still, hard cut, provenance on frame |
| [`news-photo`](../visuals/news-photo.md) | §5d | photos of the event itself, credit on the frame |
| [`gif`](../visuals/gif.md) | §5e | no coordinates, no artefact: a looping clip carries rhythm, text carries facts |
| [`b-roll`](../visuals/b-roll.md) | §5f | real footage under the narration, anchored to sentences |
| [`illustrated-scene`](../visuals/illustrated-scene.md) | §5g | no usable photos or footage: build one world from simple drawn layers and stay in it |
| [`satellite-map`](../visuals/satellite-map.md) | §5h | the claim lives on the ground: fly over real imagery and draw the facts on it |
| [`globe`](../visuals/globe.md) | §5i | the claim spans the planet: lines on a sphere, true distances, the pull-out reveal |
| [`talking-head`](../visuals/talking-head.md) | §5j | a filmed take is the voice: words as said, cut by reason, effects off the face |
| [`3d-explainer`](../visuals/3d-explainer.md) | §5k | a mechanism with no footage: one low-poly 3D world, a moving camera, chapter HUD, labels pinned to objects |

The kit ships no map or globe types. If your niche needs one, add it as a visual
type (see the README); the general rules below still apply.

### Rule zero: decide the visual language BEFORE the script

A whole family of claims does not live on any stock image: a word, a year, a name, a
behaviour, a ratio. The first video that met this in the source pipeline spent 49% of
its length on three scenes where the background proved nothing, so the screen was
text on wallpaper. For every claim, decide at the brief which visual type carries
it, **and check the licence then**. If no claim fits any visual type you have, the
topic is not buildable yet; do not write the script first.

### The thing being said must be on screen

- **Graphics are drawn ONTO the subject, not floated as cards.** Lines, arrows with
  measurements, a red X at the exact spot, a filled region, a dot with a real name.
  A stats card floating mid-screen is a different mood and proves nothing.
- **Do not let an available asset drive the edit.** One video ran its last two
  blocks on the only licensed image the topic allowed; the closing line was about a
  boundary, and there was no boundary on screen. The image also turned out unusable
  at every zoom: sixteen seconds of empty frame, and the one viewer comment was
  "broken picture, nothing there". Sign: **if you change the framing a third time,
  the shot has nothing in it.** Drop it. The question is always "is the thing being
  said on screen?" A beautiful image that is not the subject is an **insert**, not a
  stage.
- **No empty shots.** A shot whose content is too small, too blurry or too uniform
  to read is a broken shot, even if every check passes. Check stills, and check the
  *darkest* and *blandest* background in the video, not the prettiest.
- **Resolution must hold along the whole move**, not just at the ends. A layer that
  only becomes sharp at the final frame means 19 seconds of a 4×-upscaled image
  before it, not an error, just blur, and nobody reports blur. Measure source pixels
  per screen pixel along the move.

- **A comparison of real things shows the real things** `[default]` (for software, see "Icons and logos: one style" below). When the
  title says "A vs B" and A and B are real products, objects or places, the viewer
  must see A and B as they really look: a licensed photo (licence order below) or,
  where none is licensable, a recognisable rendering of the actual shape, clearly
  labelled. A generic drawing standing in for both is not the thing being said. The
  owner on duo-vs-fold8 (flat outlines for two phones): "when I said compare between
  A and B but the actual image does not in the video, the phone image is not the
  same". Decide and licence these images at the brief, before the script (§5 rule zero).

### Truth in pictures

- **Scale is an ethical question.** A timeline or comparison is either true to scale
  or labelled "not to scale" on frame. No third option. Squeezing marks to even
  spacing is lying with a picture: the exact thing flow E makes into a topic.
- **Every artefact carries its date.** An undated artefact is being borrowed to say
  something it does not say. A 13th-century textile behind a story set in 552 must
  show the seven-century gap; shown, it is still evidence; hidden, it is a trick.
- **Portraits: date the painting, not the person.** Portraits from before ~1500 are
  mostly imagined later. Caption "painting, 19th century", never just the sitter's
  life dates. No contemporary likeness? Do not build a face; show something truly
  tied to the person (a signature, a decree, a ship, a grave).
- **Editing evidence: crop, and brighten evenly. Nothing more.** No local contrast,
  no saturation or hue changes around the point you are making: that manufactures
  evidence. Log every edit in the video's credits.
- **No fake headlines, documents or interfaces** standing in for a point. A press
  headline component is only for a headline that exists.
- **"Phrased after" is said aloud.** A drawn path or curve that is a sketch of a
  published model, not measured data, says so on frame and in the caption.

### Icons and logos: one style `[default]`

Owner (2026-11-27, after git-vs-github): "the icon in video is shit, e.g icon for git and github. they're not match the video theme/style".
The git-vs-github render pasted a brand-coloured logo on a cream card next to a
hand-drawn cloud: three styles in one frame, none of them the video's.

- **Every icon is a Lucide line icon** (`lucide-react`, ISC licence) drawn through
  `ThemedIcon` (`src/shared/icons/ThemedIcon.tsx`): one stroke weight, coloured by a
  palette role, on a solid flat tile (flat palettes; legacy ones kept a glass tile). It
  rotates with the palette (§6), so it always matches the video.
- **Show what the thing does, not its brand.** Software is an icon of its job
  (a branch for Git, a cloud with a repo for GitHub, a box for a container) plus its
  name in the channel font. That is the "real thing" for software (§5 rule above).
- **Brand logos only when they can wear the theme**: a licence that allows changes
  (e.g. CC BY: recolour to the palette, say "modified" in the credit). A trademark
  logo that may not be altered, or that needs a light card to be seen, is not used.
- **Physical products still get licensed photos** (ram-vs-rom), framed in the
  palette (dark card, accent ring), never on a cream card.

### UI components: Knowns UI first, not built from scratch

When a video needs **interface-quality components** (cards, tags, code blocks, counters, a chat
input, an agent thinking, a cited answer, a plan, an onboarding or setup flow, a background
field), take them from **Knowns UI** (https://ui.knowns.dev, registry at `/r/<name>.json`) instead
of drawing new ones. The kit's pieces are already designed, consistent with each other and tested;
a component drawn for one video looks drawn for one video. Draw only what the kit does not have
(big type, a one-off diagram), and draw it **in the kit's tokens** (its dark palette, its type,
its accent), never in a palette invented for the video. A video about another product uses that
product's own kit if it has one. Recipe, determinism and traps: [`docs/promo/real-ui.md`](../promo/real-ui.md).
Check the licence of each component before copying it (the free registry is MIT).

### Licence order (applies to every visual type)

**PD / CC0 → CC BY → (ask first) CC BY-SA → never CC BY-NC.** A scan with no stated
licence is not usable. The work being out of copyright and the *scan* being free are
separate questions; a photo of an old painting or of a statue carries the
photographer's licence. Open-access museums (CC0) are the best source: check the
licence via the museum's API, not by guessing from the page. Items rejected for
licence are recorded with the reason, like cut facts, or someone searches for them
again in six months.

### Title and caption say two halves

The caption follows the voice word by word, so a headline that copies the sentence
being spoken shows the same sentence twice on one frame. In one audit, **six of eight
scenes** did this: writing the headline by copying the line is the default reflex,
and it is wrong every time. On-frame text rules are in §7.

### Endings

End on the turn of the script, then the **outro card** in the hold `[default]`:
`OutroCard` (`src/shared/frame/OutroCard.tsx`), drawn by `ShortsTemplate` from
`outro` in `video.json`. A FOLLOW pill, one line of promise ("for more tech in 60
seconds"), and **NEXT: <the next video's topic>**, which turns the end into an open
loop instead of an exit. Still **no** logo and no @handle: the platform shows the
account already. Owner's choice (2026-11-26, after ram-vs-rom): "I want it has outro too. I want it more catchy, attract audience and keep them focus on the content more, rotate the color for every video".
Earlier default (source channel): a silent hold with no outro. Free trick still
valid: **the last scene can be the opening scene run backwards** under the card.
