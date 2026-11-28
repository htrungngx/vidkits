---
name: sk-style
description: Polish a short's script wording without changing its meaning: split long sentences, cut filler, name the subject, fix the closing turn. Use for "tighten the script", "sounds like AI", "make it punchier", or lint §3b warnings.
---

# sk-style

Announce: "Using sk-style for <id>." Rules: §3b (`docs/soul/01-voice-and-structure.md`);
numbers and phrase lists in `docs/soul/thresholds.json`.

Words only. A number, claim, scene order or flow change goes to `sk-facts` /
`sk-brief` first. Losing a number, caveat or fact is not a polish.

## Steps

1. `bun run lint <id>`: keep the output as the baseline.
2. Read the whole script once without editing.
3. One pass per fault, whole script each time:
   long sentences (split at a clause) → filler and banned phrases → scene openers
   (name the subject, no pronoun) → phrases reused from earlier videos → closing turn
   (negate the belief, give the reason) → contrast pairs (both named earlier, the
   relation is in the ledger) → read aloud for breath.
4. `bun run tts <id>`, then `bun run lint <id>` and diff with step 1: §3b warnings go
   down, nothing new appears. A new short-sentence warning means a split went too far.
5. The same fault in several videos is a rule: `sk-improve`.

Never polish a posted video.
