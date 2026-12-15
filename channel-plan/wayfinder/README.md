# Local-markdown tracker (wayfinder)

This map lives in files, not on GitHub: the vidkits repo is public and this plan is private.

## Wayfinding operations

- **The map:** `map.md` (label `wayfinder:map`).
- **A ticket:** one file in `tickets/`, `NN-slug.md`. Its id is `NN`; its name is the `title` in the frontmatter.
- **Frontmatter fields:**
  - `title`;
  - `labels` (one `wayfinder:<type>`);
  - `status` (`open` | `closed`);
  - `assignee` (empty = unclaimed);
  - `blocked_by` (list of ids).
- **Claim:** set `assignee` before any work.
- **Blocking:** the `blocked_by` field; a ticket is unblocked when every listed id has `status: closed`.
- **Frontier:** open tickets with an empty `assignee` whose `blocked_by` are all closed. To list them, read the
  frontmatter of `tickets/*.md`.
- **Resolve:**
  1. Append a `## Resolution` section to the ticket.
  2. Set `status: closed`.
  3. Add one line to the map's "Decisions so far": `[title](tickets/NN-slug.md): gist`.
- **New ticket:** the next free `NN`; wire `blocked_by` in a second pass.
