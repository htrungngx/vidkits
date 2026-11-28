---
name: sk-improve
description: Change the channel's rules (SOUL.md, docs/soul/, thresholds.json, flows, lint) rather than one video: owner feedback, posted-video stats, a new or retired rule or flow, first-time setup. Use for "here are my stats", "change this rule", "I don't want X in videos", "set up the kit".
---

# sk-improve

Announce: "Using sk-improve for <change>." Rules live in `SOUL.md`, `docs/soul/`,
`docs/flows/`; distribution lessons in `docs/lessons/`. Empty change log (`docs/soul/changelog.md`) or "set up
the kit" → `first-run.md`.

## A rule has two halves; change both

| Half | Where |
|---|---|
| reasoning: the why, traps already hit | the § in `docs/soul/` or `docs/flows/<flow>.md` |
| the number, list or switch | `docs/soul/thresholds.json` (`value`, `rule`, `why`), read by `bun run lint` |

## Feedback or stats → lesson

1. Stats: the user brings them (never fetch or scrape). Restate the figures first.
   Near-zero views: read `docs/lessons/for-you-distribution.md` before anything else.
2. Write the lesson in one sentence; one video is one data point, say so.
3. Record it: a row in the flow's "Cases run" table and the brief's "Posted".
4. If it changes a rule, continue below.

## Changing, adding or deleting a rule

1. Find every place it lives: `grep -rn "<keyword>" SOUL.md docs .claude/skills scripts`.
2. Data first (`thresholds.json`), then the § prose (quote the owner's words as the
   why; never invent the reasoning). Point at keys instead of copying numbers.
3. Machine-checkable → a lint check that reads the number from `thresholds.json`.
   Shared visual behaviour → a component in `src/shared/` and the template.
4. Preferences that new videos must start with go in the template
   (`src/videos/_template/`) or `bun run new`.
5. `bun run check` and `bun run lint <recent id>`; read every changed line.
6. One line in `docs/soul/changelog.md`: date, rule, old, new, why.
7. Pipeline step added or removed: edit `docs/pipeline.json` and the `sk-pipeline` table.

Never rewrite a posted video; new rules apply to the next one (remake = new id).
Never copy a rule into a skill: skills order steps, the § holds the rule.
