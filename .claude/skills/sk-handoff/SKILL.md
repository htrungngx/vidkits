---
name: sk-handoff
description: Prepare a finished short's upload set in out/<id>/: cover checked at grid size, caption, pinned comment with sources and credits, subtitles. Never uploads. Use for "make the cover", "write the caption", "credits", "get it ready to post".
---

# sk-handoff

Announce: "Using sk-handoff for <id>." Rules: §10 cover, §11 caption template and
hand-off (`docs/soul/08-cover-and-handoff.md`), §9 credits. Never upload or post.

1. **Cover:** `bun run cover <id>`, then check it at profile-grid size and open it:
   `ffmpeg -v error -i out/<id>/<id>-cover.png -vf "crop=iw:iw*1.29,scale=200:-1" -y out/<id>/thumbtest.png`
   The number and ~3 words must read instantly; no spoiler; no claim the ledger
   lacks. Delete `thumbtest.png`.
2. **`out/<id>/caption.txt`:** first line invites an argument (it is the only one
   shown); search words early; every `contested` fact's caveat; a few specific hashtags.
3. **`out/<id>/pinned-comment.txt`:** sources from `docs/facts/sources.json`, every
   asset's attribution **verbatim** with its licence (CC BY requires it), trademark
   notices for any logo.
4. **Criteria check:** every row of `## Criteria` in `briefs/<id>.md` gets ✓ or ✗ with
   its evidence (a line, a frame time, a lint number). Fix any ✗ or bring it to the owner.
5. `bun run deliver <id> [--to <dir>]`: writes the `.srt`, reports anything missing,
   copies the set.
6. Tell the user: the criteria table, the files and what each is for; upload from desktop web, pin the
   comment at once, decide visibility once; record the link in the brief's "Posted".

## Verify

- [ ] every criterion ✓ (or the owner accepted the ✗)
- [ ] encode passed; thumbtest readable; no spoiler
- [ ] every required attribution present; `SOUL.md` checklist walked; nothing uploaded
