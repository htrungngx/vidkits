---
title: What does the gate check, and who checks what?
labels: [wayfinder:grilling]
status: open
assignee:
blocked_by: []
---

## Question

Split every Day-1 quality rule into three groups:
- **Machine:** the gate command.
- **Reviewer agent:** fresh eyes on the frame sheet and stills.
- **Owner:** taste, and listening to the voice.

Inputs for the split:
- SOUL's pre-hand-off checklist;
- night-hud rules 1–10;
- the owner's feedback lines from 2026-12-05 and 2026-12-15.

Projected 3D tags and HUD positions have no machine safe-zone check today (lint only reads literal JSX
`top={}`): decide whether to add one or leave it to the reviewer.

Decide what fails the gate and what only warns. Also decide whether the owner's listen-through is required
before every upload or only when the reviewer flags the voice.
