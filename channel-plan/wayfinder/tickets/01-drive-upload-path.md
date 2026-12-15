---
title: How does one mp4 reach the owner's Google Drive?
labels: [wayfinder:research]
status: open
assignee:
blocked_by: []
---

## Question

Which upload path can put a 30–40 MB mp4 and a text file into a named Google Drive folder reliably, and
replace an older file with the same name, from this Mac?

Compare three paths:
- the claude.ai Google Drive connector available in Claude Code (`create_file` / `update_file`);
- Google Drive for desktop (a synced local folder; not installed today);
- the Drive API with the owner's own OAuth client.

For each path, report:
- file-size limits;
- how binary content is passed;
- whether a file can be replaced in place;
- what setup the owner must do;
- what could leak, given that the connector only changes files it created.
