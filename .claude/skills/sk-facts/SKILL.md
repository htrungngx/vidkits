---
name: sk-facts
description: Research, verify and record a short's claims and every asset licence in the fact ledger (docs/facts/). Use for "check this fact", "find a source", "research the topic", "can I use this image", or lint errors about facts.
---

# sk-facts

Announce: "Using sk-facts for <topic>." Rules: §9 (`docs/soul/07-facts.md`); schema:
`docs/facts/README.md`. Output is ledger records, never prose in a brief.

## Steps

1. **Search the ledger first:** `grep -i "<keyword>" docs/facts/facts.json`.
2. **Pin each claim:** subject, measure, where, when. Unpinnable → cut.
3. **Source in tiers:** 1 primary (docs, agency, paper) > 2 encyclopaedia (follow
   its citation) > 3 press (candidates only; never alone). Copies of one source
   count once.
4. **Read the original wording yourself;** write `claim`/`caveat` from it, keeping
   its hedges. Superlatives and dates need their definition or get dropped.
5. **Write a record whatever the answer:** `verified` (read in the original),
   `contested` (needs `caveat`), `unverified` (lint blocks it). Wrong popular
   claims get a record with a caveat.
6. **Every image, clip, font, music track** gets a source with the exact `licence`
   and verbatim `attribution`. Trademark logos: read the owner's terms; a refusal
   is recorded with `"role": "rejected"` and the reason.
7. **Link lines to facts** in `narration.json` (`"fact": "f-xxxx"`).
8. `bun run facts` → 0 errors, no new warnings.

## Verify

- [ ] every spoken or shown number has a `verified` (or `contested` + caveat) record
- [ ] no claim rests only on tier 3; every `url` was opened this session
- [ ] every asset has a licence; anything unverifiable was cut, not softened
