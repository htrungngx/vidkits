---
name: sk-interview
description: Interview the owner before a video is made and turn the answers into acceptance criteria in briefs/<id>.md, checked again at hand-off. First step of every video (Remotion or HyperFrames). Use for "new video", "next video", "make a video about X", or when the request leaves the goal, audience or angle open.
---

# sk-interview

Announce: "Using sk-interview for <id>." Goal: the finished video matches what the owner
wanted the first time. Ask before facts, script or scenes.

## Before asking

1. Read what is already decided, so nothing is asked twice: the request, `SOUL.md`
   defaults (length, voice, outro, palette, no history, icon style), memory, and the
   series plan row if there is one (`briefs/_series-*.md`).
2. Draft concrete options from that context: 2–3 angles, 2–3 hooks, the candidate
   points. Never ask an open "what do you want?".

## Ask (AskUserQuestion; at most 2 rounds of up to 4 questions)

Round 1, always:
1. **Viewer:** who it is for (beginner, working dev, mixed).
2. **Angle:** the one thing they should repeat after watching (your 2–3 drafts).
3. **Must include / must avoid** (multi-select of your candidate points).
4. **Engine and look**, only when not obvious: knowledge short → Remotion (icon style);
   own footage, talking head, remake, website launch, chart/map blocks → HyperFrames.

Round 2, only what is still open: the hook (your drafts), a length or tone that differs
from SOUL, the outro's NEXT teaser, references to match. For HyperFrames films, the
storyline pick its skill asks for goes here too.

Rules: lead with your recommended option; one question per decision; accept "you decide"
and record the default you chose. "No questions" or an autonomous run: skip asking,
write the defaults as criteria, and say so.

## Write the criteria

In `briefs/<id>.md`, a `## Criteria` section, each line checkable on the finished file:

| # | Criterion | How it is checked |
| --- | --- | --- |
| 1 | Length 45–55 s with outro | `bun run lint` / render duration |
| 2 | Viewer: … | script read against it |
| 3 | Takeaway: "…" (the angle, verbatim) | payoff line says it |
| 4 | Includes: … | each point on screen or in the voice |
| 5 | Avoids: … | absent from script and frames |
| 6 | Hook: "…" | first sentence |
| 7 | Outro NEXT: … | outro card |

Then continue the pipeline. At hand-off (`sk-handoff`) every row gets ✓ or ✗ with its
evidence; any ✗ is fixed or brought to the owner before delivery.
