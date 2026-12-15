# Night HUD (§5): `night-hud`

**Use when** the story has a live state that flips at the turn: a connection drops, a
server goes down, latency falls, traffic reroutes. The flip is shown twice at once: in the
3D world (a line turns from cyan to red) and on a status bar that stays on screen all video.

Owner's choice (2026-12-15): "remake the 30d series follow this video template". The style
reference is a 66 s engineering explainer by @app.engineering (Instagram, `DfYdn-mSWSg`):
Japan's bullet trains braking before an earthquake. It was studied for its look and
grammar and never copied: no assets, audio or wording from the post.

Components:
- `Diorama look="night"` from `src/shared/diorama/`, with the directed camera from
  `camera.ts` (all the 3d-diorama camera grammar still applies);
- `src/shared/hud/` (`Hud`, `StatPanel`, `Chip`);
- `Tags look="night"`;
- `ShortsTemplate captionLook="pill"`.

## What the reference does (measured 2026-12-15)

- **Dark navy world, almost no colour.** The ground, blocks and coast are blue-grey
  (#121A23 to #1E2A36) with a faint grid. Colour is reserved for signal:
  - **cyan**: our system, live or OK (the track, the sensor, the "LIVE" dot);
  - **red**: the threat (seismic waves, the fault line);
  - **amber**: numbers that matter (speed, the ~10 s head start);
  - **mint green**: the good outcome (0 derailed).

  Glow only on light sources: the sensor beacon and the train's headlight.
- **A status bar that never leaves.** It is a dark rounded panel at the top with two live
  metrics:
  - `POWER ● LIVE` flips to `○ CUT` at the turn;
  - `SPEED ~270 km/h`, an amber number that counts down to ~100.

  A small scope chip under it changes with the place: "TOHOKU LINE · 2011", "KINKASAN
  ISLAND · 2011". A late viewer reads the state of the story from the bar alone.
- **One data panel at a time** on the word that says it:
  - a state bar pair (CUT vs SHAKING) with a big "~10 s";
  - a distance ruler ("≈160 km");
  - a grid of 26 train cells that fill amber, then turn green;
  - a closing tally of big mint zeros.
- **Labels are chips:** a dark translucent pill with a coloured dot and tracked caps
  ("● S-WAVE · SLOW, STRONG"). Caps are allowed here because they are instrument
  labels, data, not prose.
- **A cutaway block** shows what you cannot see (waves inside the ground).
- **Real things as insets:** a licensed photo card with its credit line, and the
  operator's logo card. Both are small, never full-frame.
- **Captions:** a dark rounded pill low in the frame, 2–4 words. Words already spoken are
  white and upcoming words are dim, so the line fills in as it is said.
- **Narration:** one real moment first (who, where, what happened), then the mechanism,
  then the numbers, ending on the result tally. About 66 s at −14 LUFS, no music
  audible over the voice.

## Rules for this channel

1. **The HUD state is the story.** Pick two metrics before writing the script. One is a
   state (LIVE/CUT, UP/DOWN) and one is a number. Tie each change to the word that causes
   it, and never change the HUD on a word that does not.
2. **The scope chip says where we are**, not when: "YOUR LAPTOP", "GITHUB · CLOUD". No years
   (the no-history rule, §3d, still holds) unless the claim is a dated real incident with
   a verified record.
3. **Signal colours keep one meaning for the whole video:**
   - cyan for live, ours, OK;
   - red for broken or threat;
   - amber for a counted number;
   - mint for the result.

   The palette rotation (§6) applies to the outro and series card only; the night world
   does not rotate.
4. **Glow is light, not decoration.** Only emitters glow: a beacon, a headlight, a lit
   line. Panels and chips are flat. This scopes the flat-design rule (§6, Hallmark) to
   panels; it is not a licence to glow everything.
5. **End on a tally panel:** the result in one or two big numbers, then the outro.
6. Everything in 3d-diorama.md about the camera (establish, named → framed, follow, new
   idea new angle, travel don't jump) applies unchanged.
7. **A story, not a lecture** (owner 2026-12-15: "let's make a story for video"). One
   character with a goal and a deadline. Say clearly that this is an example, and never
   present it as a real incident. The facts ride on what the character does; the
   character never replaces a fact.
8. **No dummy places** ("you can not transition to a dummy place, it looks unnatural").
   Every object on screen is a place in the story; no filler blocks. The camera reaches
   each subject by travelling along the path the story uses (a cable, a street), and every
   frame of a move shows that path, never empty ground. No hard cuts to a bare close-up.
   Check the frames in the middle of every move, not only the frames on anchor words.
9. **Precise small details** ("all small details need to be precises"). Data moves only
   along visible cables or a drawn wireless link, from end to end. A panel finishes its
   own claim before it leaves (every cell filled). A count that is spoken is the count
   shown ("all four" = four things leave). People are people at desks with their own
   screens, not houses.
10. **One set of data everywhere.** The same commit messages and short hashes appear on
    the laptop, on GitHub and on the teammate's screen. The hashes are illustrative, and
    the screens show only real commands. Logos only with a licence in the ledger;
    the GitHub mark is not usable (s-0405), so GitHub appears by name.

## Change log

| Date | Change | Why |
| --- | --- | --- |
| 2026-12-15 | created from the reference study | owner: "remake the 30d series follow this video template" |
| 2026-12-15 | rules 7–10: story, no dummy places, precise details, one data set | owner feedback on the first night-hud day 1 |
