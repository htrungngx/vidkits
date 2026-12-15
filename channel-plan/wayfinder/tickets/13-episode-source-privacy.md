---
title: Where do episode sources live?
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: []
---

## Question

The owner wants only the kit shared, but shorts-kit's remote is the public vidkits repo. 119 files under
`briefs/` and `src/videos/` are already on its main branch (ids up to `git-vs-github`, `what-is-cicd`,
`what-is-dns`). Choose one:
- a private repo (or submodule) for `briefs/`, `src/videos/` and `docs/facts/`, with the kit staying public;
- gitignore them and keep them local only, with a backup plan;
- accept that episode sources are public.

Also decide what to do with the files already public (leave, or remove going forward knowing history keeps
them).
