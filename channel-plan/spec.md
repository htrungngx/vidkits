# Spec: DevOps in 30 days, a TikTok channel made with shorts-kit

> Status: draft for review. Private: this file lives outside the vidkits repo (public) on purpose.
> Vocabulary follows shorts-kit: **episode** (one video of the series), **brief**, **gate**,
> **hand-off**, **ledger** (facts), **lesson**, **night-hud** (the visual type), and the sk-* skills.

## Problem Statement

The owner is starting a TikTok channel that teaches DevOps in short videos. Day 1 (`git-vs-github-hud`) set the
bar the owner wants:
- a story with one character and a stake;
- a dark night-hud world where every object is a place in the story;
- precise details (real commands, one data set, data moving only along drawn links);
- a slow, calm voice;
- 60–90 s.

Reaching that bar took three rounds of feedback and a lot of manual checking.

Today:
- **Quality is not repeatable.** The rules that made Day 1 good live in many files (SOUL.md, the night-hud
  visual doc, thresholds, memory, the brief). Nothing checks a new episode against all of them at once, so
  the next episode can silently miss the bar.
- **An episode has no statement of what it must achieve for the viewer.** The brief says what the video is
  about, not who it is for and how to tell it worked.
- **The output is cluttered.** Each episode leaves three mp4 files (render, loud, upload). The owner wants
  exactly one video per episode, delivered to Google Drive.
- **The channel itself does not exist yet.** There is no profile, bio, cadence or naming. Claude helps with
  none of it.
- **Nothing learns from results.** Views and watch time are not recorded. Lessons reach the rules only when
  the owner remembers to say something. The owner wants every episode to be measurably informed by the ones
  before it.

## Solution

Three loops, each with one clear finish line.

1. **Production loop: one episode, from plan row to one mp4 in Drive.**
   - Every episode starts from a row in the 30-episode series plan.
   - The row gets a **viewer story** ("As a junior developer who…, I want…, so that…") and **acceptance
     criteria**.
   - The episode goes through the sk-* skills in order. It is done only when one **gate** passes: a single
     command plus a fresh-eyes reviewer agent that checks everything Day 1 needed.
   - Then exactly one mp4 is uploaded to the series folder in Google Drive, with its post notes (caption,
     hashtags, pinned comment with sources and credits). Claude never posts to TikTok; the owner does.
2. **Channel loop: the page itself.**
   - Claude drafts the profile, bio, pinned intro, posting cadence and the series naming.
   - The owner applies them by hand.
   - Claude reads public trend sources to suggest hooks and angles for upcoming episodes.
3. **Learning loop: results become rules.**
   - At fixed checkpoints after posting, each episode's results land in a private metrics record: views,
     average watch time, % watched in full, likes, comments, shares, follows.
   - A short retro turns them into one-sentence **lessons**.
   - A lesson that changes a rule goes through sk-improve (data + prose + changelog).
   - The next episode's brief must name the lessons it applies, so improvement is visible episode by episode.

The first 30 episodes are DevOps topics, numbered "Day N of 30".

## User Stories

### Owner: planning
1. As the owner, I want a single series plan of 30 DevOps episodes in learning order, so that I always know what comes next and each outro can tease the next one.
2. As the owner, I want each plan row to carry a viewer story and acceptance criteria before production starts, so that every episode is built for a specific viewer and a checkable outcome.
3. As the owner, I want the series counted as "Day N of 30", so that the intro, series card and plan match my channel promise.
4. As the owner, I want Day 1 to say "of 30" like the rest, so that the series reads as one thing from the first video.
5. As the owner, I want to reorder or swap topics in the plan without breaking the outro chain, so that I can follow trends without manual fix-ups.
6. As the owner, I want each episode's angle chosen with the latest lessons in hand, so that later episodes are better than earlier ones.

### Owner: production and quality
7. As the owner, I want every episode made through the same sk-* steps in the same order, so that quality doesn't depend on which session made it.
8. As the owner, I want every episode told as a story with one character, a goal and a stake, framed as an example, so that viewers follow it like Day 1.
9. As the owner, I want every object on screen to be a place in the story and every camera move to travel along a path the story uses, so that nothing looks like a dummy place.
10. As the owner, I want small details to be precise (real commands only, one consistent data set, data moving only along drawn links, spoken counts equal to shown counts), so that engineers who watch don't catch mistakes.
11. As the owner, I want every claim spoken or shown to have a verified ledger record before it is written, so that the channel is trustworthy.
12. As the owner, I want the voice calm and unhurried (the channel voice, tempo and pauses from the rules), so that viewers are not rushed.
13. As the owner, I want each episode between the target length bounds with a short outro, so that it fits the channel's pacing.
14. As the owner, I want one command to tell me whether an episode meets every machine-checkable rule, so that I don't have to remember them all.
15. As the owner, I want a reviewer agent that has not seen the production session to review each episode against its acceptance criteria, so that self-confirmation doesn't pass a weak video.
16. As the owner, I want the reviewer to look at frames in the middle of every camera move, not only at anchor words, so that transitions are checked.
17. As the owner, I want the gate to fail loudly with the exact rule and frame or line that broke, so that fixes are quick.
18. As the owner, I want episodes to stop and show me the result before upload when the gate raises a judgement call, so that taste decisions stay mine.

### Owner: output and delivery
19. As the owner, I want exactly one mp4 per episode as the output, so that I never pick the wrong file.
20. As the owner, I want the mp4 named by day and topic, so that I can find and post them in order.
21. As the owner, I want the mp4 uploaded to one Google Drive series folder, so that I can post from my phone.
22. As the owner, I want the post notes (caption, hashtags, pinned comment with sources and licence credits, suggested cover frame time) delivered next to the video, so that posting takes one minute.
23. As the owner, I want the upload to replace an older version of the same episode instead of piling up duplicates, so that Drive stays clean.
24. As the owner, I want Claude to never post to TikTok or log into my accounts, so that I stay in control of what goes public.
25. As the owner, I want video sources to stay private and out of the public vidkits repo, so that only the kit is shared.

### Owner: channel building
26. As the owner, I want Claude to draft the channel name, handle options, bio, link text and avatar brief, so that the page looks intentional from day one.
27. As the owner, I want a pinned "start here" plan (which episodes to pin and why), so that new visitors binge the series.
28. As the owner, I want a posting cadence and time window based on evidence, so that episodes go out when my audience is active.
29. As the owner, I want hashtag sets per episode drawn from the topic's search words, so that the For You feed can place the video.
30. As the owner, I want Claude to suggest trending hooks, formats or sounds that fit an upcoming episode, so that the series rides what is working now.
31. As the owner, I want trend suggestions to cite where they came from, so that I can judge them.

### Owner: monitoring and learning
32. As the owner, I want each episode's results recorded at fixed checkpoints after posting, so that episodes can be compared fairly.
33. As the owner, I want to hand Claude my TikTok Studio numbers in whatever form is easiest (screenshot, export, typed), so that recording takes seconds.
34. As the owner, I want Claude to fetch stats itself only through a method I approved, so that my account stays safe and within platform terms.
35. As the owner, I want a short retro per episode that says what worked, what didn't, and one lesson, so that each video teaches the next.
36. As the owner, I want a lesson that changes a rule applied through sk-improve with the evidence attached, so that the rules evolve on data, not mood.
37. As the owner, I want each new brief to list which lessons it applies, so that I can see the loop working.
38. As the owner, I want a running dashboard of the series (views, watch-through, follows per episode), so that I can see the trend at a glance.
39. As the owner, I want a lesson drawn from one video marked as one data point, so that a single outlier doesn't rewrite the channel.

### Viewer (the person the episodes serve)
40. As a beginner developer scrolling TikTok, I want the first seconds to show a real moment with a problem, so that I stop scrolling.
41. As a beginner, I want each term said in plain words the first time, so that I can follow without background.
42. As a beginner, I want the screen to show the same thing the voice says, so that I understand on the first watch.
43. As a viewer watching without sound, I want readable captions inside the safe area, so that I get the story silently.
44. As a viewer, I want the ending to give me one sentence to remember, so that I learned something concrete.
45. As a viewer, I want to know which episode comes next, so that I follow the series.
46. As a working engineer, I want the commands and details shown to be real and correct, so that I trust and share the channel.

### Claude: the production agent
47. As the production agent, I want the series plan row, its viewer story and the applicable lessons as my starting brief, so that I don't guess the goal.
48. As the production agent, I want one ordered checklist (the sk-pipeline table plus the gate) with a clear finish line per step, so that I don't finish early.
49. As the production agent, I want shared night-hud parts (stage, HUD, panels, terminal, tags, pill captions) to build from, so that each episode reuses proven pieces.
50. As the production agent, I want a fact or licence that can't be verified to stop the line it supports, so that I rewrite rather than invent.
51. As the production agent, I want to hand the finished episode to the reviewer agent and act on its findings before upload, so that review is part of done.

### Claude: the reviewer agent
52. As the reviewer agent, I want the episode's brief, acceptance criteria, gate output, a frame sheet at 2 fps and safe-zone stills, so that I can judge without the production context.
53. As the reviewer agent, I want a fixed rubric (story, no dummy places, precision, facts on screen, voice pace, length, safe zones, one output), so that every episode is judged the same way.
54. As the reviewer agent, I want to return pass, or a list of blocking findings each tied to a frame or line, so that the fix loop is short.

### Claude: the growth agent
55. As the growth agent, I want the metrics record, the retros and the series plan, so that I can propose the next episode's angle, hook and posting time.
56. As the growth agent, I want to see which hooks and lengths kept viewers longest, so that I recommend with evidence.

## Implementation Decisions

- **Series plan becomes 30 episodes.**
  - The existing DevOps series plan grows from 20 to 30 rows. Every row gains a viewer story and acceptance
    criteria.
  - The series count changes to 30 everywhere the "Day N of M" intro and series card read it.
  - Proposed, see the ticket "Series length, numbering and posting cadence": Day 1 is re-voiced with "of 30"
    (`narration.json` change, then TTS, then re-render). It is not posted yet, so this is allowed.
- **The brief is the episode's spec.**
  - The brief template gains: viewer story, acceptance criteria (each one checkable and owned by the gate,
    the reviewer or the owner), the lessons applied, and the night-hud world plan (places, data path, one data
    set).
  - The Day 1 brief is the reference example.
- **One gate per episode, at the highest seam.**
  - A single gate command takes an episode id and runs every machine check that exists today:
    - facts clean;
    - lint 0 errors;
    - length within `targetDurationSeconds`;
    - outro hold within `outroHoldSeconds`;
    - encode checks all ok;
    - SFX count within its limit.
  - It adds the checks the Day 1 rebuild did by hand:
    - safe-zone stills for every scene (lint only checks literal JSX positions; projected 3D tags need a new
      check or a reviewer rubric item, decided in the gate ticket);
    - frame sheets: several sheets, or 2 fps only across camera moves (one sheet at 2 fps for 80 s is about
      160 cells and unreadable);
    - exactly one final mp4 present;
    - brief sections filled.
  - It prints a pass/fail list naming the broken rule and where. It aggregates; it does not duplicate the
    existing checkers.
- **Reviewer agent is part of the gate.**
  - A fresh agent (no production transcript) gets the brief, the gate output, the frame sheet and the stills,
    and judges the rubric in story 53.
  - Its findings are fixed before upload. The owner sees anything marked as taste.
- **Single output contract** (proposed, see the ticket "What exactly is \"one output\" per episode?").
  - Render and normalise intermediates are temporary and removed once the upload file passes encode checks.
  - The episode's output folder ends with one mp4 plus text post notes. Stills and sheets for review live in a
    scratch or review location, not the output folder.
- **Drive delivery.**
  - One Drive folder for the series. One mp4 per episode, named by day and topic, plus its post notes.
  - Re-delivery replaces the previous file for that day.
  - The upload method (Drive connector, Drive desktop sync, or the Drive API) is an open decision; see the
    plan.
- **Posting stays manual.** Claude never posts to TikTok. Whether Claude may upload to Drive is open: the kit
  rule today is "never upload or post" (AGENTS.md, sk-pipeline, sk-handoff). See the ticket "Do we change the
  upload rule for Drive?". The rules also disagree on the output folder (`video-out/<id>/` in AGENTS.md,
  `out/<id>/` in the skills and scripts); the single-output contract names one.
- **Metrics record.**
  - A private per-episode record at fixed checkpoints (proposed: 24 h, 72 h, 7 days) with the fields in the
    Solution.
  - Input is owner-provided by default (the current rule). Any automated fetch needs a rule change through
    sk-improve after the access question is answered.
- **Acceptance criteria, second attempt.** On 2026-11-28 the owner added an interview step plus a `## Criteria`
  check, then removed the interview the same day ("let's remove interview"). This plan brings back only the
  criteria, written by Claude from the plan row with no interview, and checked by the gate and reviewer.
- **Affected scripts and skills.** The single-output contract touches `deliver` (expects upload mp4, cover,
  srt, caption, pinned comment), `encode` (reads the loud mp4), `sheet` and `still` (write into the output
  folder) and sk-handoff (requires a cover).
- **Learning loop.**
  - After the 7-day checkpoint, a retro produces at most one lesson per episode. The lesson is tagged with its
    evidence and "one data point".
  - Rule changes go through sk-improve only.
  - The feed-signals lesson doc stays the home of distribution lessons.
- **Channel kit.** Profile copy, handle options, avatar brief, pinned plan, cadence and hashtag sets live in
  one private channel document that Claude drafts and the owner approves.
- **Privacy (open question).** The owner wants only the kit shared. But shorts-kit's remote is the public
  vidkits repo, and 119 brief and video-source files are already on its main branch. Where episode sources,
  briefs and the fact ledger live from now on is decided in the ticket "Where do episode sources live?".
  Until then, plans and metrics stay in this private folder, and nothing new is pushed.

## Testing Decisions

- **The seam is the gate on an episode id.** A good test feeds the gate an episode and asserts on its verdict
  and the reasons it prints, never on how each sub-check is implemented.
- **Cases:**
  - Day 1 must pass.
  - Copies of Day 1 with one defect each must fail with the matching reason:
    - stale voice;
    - a fact id that is not verified;
    - length out of bounds;
    - two mp4s in the output;
    - a missing brief section;
    - a tag outside the safe zone.
- **Prior art:**
  - the lint command, which reads thresholds and reports per rule;
  - encode's ok/fail lines;
  - the boundaries and SFX checks in `bun run check`.

  The repo has no unit-test suite today; the gate tests are its first.
- **Fixtures:** defect copies reuse Day 1's rendered files where the defect is not in the render; render-level
  checks (length, encode) are tested on a short clip, not a full re-render.
- **Reviewer agent:** it is checked by giving it a known-bad frame sheet (an empty-ground transition, an
  uppercase hash) and confirming it blocks.

## Out of Scope

- Posting to TikTok, logging into TikTok, or any automated action on the TikTok account.
- Scraping TikTok or any site against its terms.
- Paid promotion, ads, and cross-posting to YouTube Shorts or Reels (possible later; not in this effort).
- Publishing video sources, briefs, metrics or this plan to the public vidkits repo.
- Episodes after Day 30 and non-DevOps series.

## Further Notes

- **The quality bar is Day 1**, `git-vs-github-hud`, together with the owner's feedback that shaped it (see
  the night-hud visual doc, rules 7–10, and the 2026-12-15 changelog lines).
- **Two hard rules need a deliberate decision before automation:**
  - "the user brings stats, never fetch or scrape";
  - "never upload or post".

  The plan treats both as open decisions, not assumptions.
- **The wayfinder map** in `wayfinder/` charts the open decisions between this draft and a locked plan.
