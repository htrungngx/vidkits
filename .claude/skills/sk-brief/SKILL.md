---
name: sk-brief
description: Start a short: the one-sentence idea, the story flow, the visual types and their licences, scaffold the folder, write briefs/<id>.md. Use for "new video about X", "write a brief", "which flow fits", "scaffold a video".
---

# sk-brief

Announce: "Using sk-brief for <id>." Rules: `SOUL.md` first rules, §1–§2
(`docs/soul/01-voice-and-structure.md`), §5 (`docs/soul/03-visuals.md`), §13.

## Steps (in order)

1. **One sentence the viewer can repeat after watching:** the interview's angle
   (`sk-interview`); keep its `## Criteria` section in the brief.
2. **Facts:** every planned claim has a `verified` record (`sk-facts`).
3. **Flow:** read `docs/flows/README.md`, then the candidates' "When to use" and
   "Traps". Weigh two shapes; record why the loser lost.
4. **Visuals:** pick types from `docs/visuals/README.md`, read each file. Licence
   every image now (`sk-facts` step 6); unlicensable → another visual or cut.
5. **Scaffold:** `bun run new <id> --flow <X> --visual <types>` (prints the palette);
   set `outro.next` in `src/videos/<id>/video.json` to the next video's topic.
6. **Write `briefs/<id>.md`** from `briefs/_template.md`: idea and hook question,
   flow + rejected shape, per-scene table (voice gist, on screen, question it
   answers), fact **ids** (never copied numbers), image licences, empty "Posted".

## Verify

- [ ] `flow`/`visual` in `narration.json` match the brief; visual ids exist
- [ ] every fact id in the brief exists; every image has a licence
