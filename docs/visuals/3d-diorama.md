# 3D diorama (§5): `3d-diorama`

**Use when** the topic is a system that can be pictured as a little world: things
travelling (requests, packets, parcels, cars), places that do a job (servers, hubs,
warehouses, data centres), and a change you can watch happen (a queue builds, a server
fails, traffic reroutes). Owner's choice (2026-12-05): "3D-style videos are quite
intuitive for viewers"; style reference: an isometric city reel by @luatrucgiac
(Instagram, `DgkOrAIhuH9`), studied for its look and grammar, never copied.

Components: `src/shared/diorama/` (`Diorama` stage, `camera.ts` direction, `props.tsx`).
Look test: `src/lab/diorama/` (`bunx remotion render src/lab/diorama/entry.tsx Look`).
The older dark low-poly kit (`src/shared/three/`, `docs/visuals/3d-explainer.md`) stays
for night or serious subjects.

## What the reference does (cover frame and genre)

- **A miniature, not a model.** Bright daylight, low-poly, flat-shaded, soft sun shadows,
  pastel buildings packed with small true details (rooftop water tanks, balconies, power
  lines, parcels on the pavement). The details make it feel real; nothing is photoreal.
- **Isometric-ish view.** A camera far away with a narrow lens (fov 24–30), looking down
  30–40°, so the world reads as a map you could touch.
- **One data callout at a time.** A solid dark box with one big number and one short line
  ("11 triệu gói mỗi ngày"), top of the frame, appearing on the word that says it.
- **Captions plain at the bottom;** the picture carries the meaning, the callout carries the number.

## Camera grammar (what keeps viewers watching)

These are the rules for direction. They come from the owner's brief ("video flow, angle,
change transitions, zoom in and follow object flow when we talk about it specifically")
and the reference's genre.

1. **Establish, then go in.** Each chapter opens wide (the whole little world, 1–2 s),
   then the camera moves to the thing being explained. A viewer who just scrolled in sees
   where they are before the detail.
2. **Named → framed.** When the narration names something, the camera is on it within a
   beat: a push-in on a place, a chase shot (`follow`) on a moving thing. The voice and
   the frame never talk about different things.
3. **Follow the flow.** When the story is a journey (a request, a parcel), ride along with
   it: the camera follows the traveller from source to destination, then lifts off at the
   arrival.
4. **New idea, new angle.** Every new idea gets a new azimuth or height (at least 25° or
   a clear change of distance). Never more than ~4 s on one framing, and the camera never
   stands still (`drift` adds a slow orbit and push to every held shot).
5. **Travel, don't jump.** Between shots the camera moves (`move` in beats): a glide
   (24–40 beats) between related things, a whip (6–10 beats) for a turn in the story, a
   hard cut (`move: 0`) only for a shock (something breaks). No crossfades.
6. **The turn gets a reaction.** When something fails or flips (a server goes down),
   cut close, then pull back to show the consequence ripple through the world.
7. **End wide.** The payoff pulls out to the widest shot of the video: the whole system
   working. Then the outro card.
8. **One accent.** The accent colour (`DAY.accent`) marks the subject of the moment; the
   world stays pastel and calm. Red only for a failure.

## How to build one

1. **Brief:** list the world's places and travellers, and a shot table: for each line,
   the word that triggers the shot, the subject, the shot type (wide / push / follow /
   whip / cut) and the angle.
2. **One world, one canvas.** Pass `<Diorama camera={directed(shots)}>…world…</Diorama>`
   as `background` to `ShortsTemplate`: a single canvas for the whole video, so the camera
   travels across scene boundaries. Scenes only draw the 2D layer (callouts).
3. **Shots from words:** `at` = the beat of the naming word (`frameAtWord(VOICE, 30, scene,
   word)` gives beats). Build each `pose` with `orbit`, `drift` or `follow`.
4. **World state from beats:** what exists and where things are is a pure function of the
   beat (a server's state, a van's position along a route with `along`). No `useFrame`,
   no clocks, no `Math.random` (scatter with `hash`).
5. **Check with `bun run sheet <id>`** at every shot's start and mid point: subject in
   frame, nothing clipped, captions readable over the scene.

## Pitfalls already hit

- **Far-plane clipping:** the default canvas camera clips at ~1000 units, leaving holes
  and floating shapes. `Diorama` sets `far: 9000`; keep the camera within it.
- **Upside-down holes under HTML:** without ANGLE, the WebGL canvas is read back flipped
  where an HTML element overlaps it. `remotion.config.ts` sets ANGLE; keep it.
- **Wide frames need the route vertical.** In 9:16 a left-to-right route loses its ends;
  turn the camera so the route climbs the frame (from behind the start, looking up the path).
- **Too high = only roofs.** Elevation above ~45° shows roofs only; 30–38° shows fronts.

- **Travellers off the road.** A route must use the road's own corner points (build roads
  and routes from the same constants; lanes meet at right angles like real streets).
  `along` moves at constant speed by arc length.
- **The chase camera snaps** when its subject disappears. Follow a position that holds
  at the start before departure and at the destination after arrival.

- **Servers turned away from the camera** read as blank boxes (and as "rotated wrong").
  Every server faces the road it is fed from and the main camera side (-x); lay out
  lanes so vans arrive at the front.
- **"Spread the load" needs a picture of load.** A load bar beside each server (full and
  red on one server, a slice each on the copies) explains scaling out better than vans
  alone. Name things in the world with `Tags` (`src/shared/diorama/Tags.tsx`): "copy 2",
  "session", "down".

## Licences

Procedural geometry needs none. A downloaded model follows `docs/visuals/3d-explainer.md`
rule 12 (CC0 committed, CC BY credited).
