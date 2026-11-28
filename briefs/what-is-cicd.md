# what-is-cicd: the pipeline nobody presses

> Series row 2 (`briefs/_series-devops-cloud.md`). Palette: rose (rotation 5/5).
> Outro NEXT: "Containers vs VMs" (row 3). Numbers and URLs live in `docs/facts/`.

## The idea in one sentence

After watching, the viewer can say: "CI means committing small changes often and
testing every commit automatically, so bugs get caught early; CD ships what passes,
and 'delivery' waits for a person while 'deployment' ships on its own."

Hook question (answered in `hardest`, open loop): what actually happens between a push
and users getting the code, with nobody pressing a button?

## Flow

- **Chosen:** H, explain it (problem → layer → layer → the hard part → compact payoff).
  The value is understanding a mechanism; no reversal needed.
- **Rejected:** D, side by side (CI vs CD). CI and CD are two halves of one pipeline,
  not rivals; a "vs" frame would invent a contest. The one real contrast (delivery vs
  deployment) is the `hardest` beat instead.
- No history (§3d rule 0): problem (huge merges hide bugs, f-0501) → what (CI, CD) →
  how (every commit built and tested, f-0502; automated publish, f-0504).

## Visuals per scene

`visual`: [illustrated-scene]. One recurring picture: a pipeline of `ThemedIcon`s
(code → build → test → ship → users), rose palette.

| Scene | Voice (gist) | On screen | Answers which question |
| --- | --- | --- | --- |
| hook | push → tested → shipped, no button | "CI/CD", the pipeline lights as a commit runs through; click icon ✕ | what is this |
| problem | huge merges, a bug hides in a mountain | code tiles pile into a mountain; a bug fades into it | why does it exist |
| layer1 | CI: small commits often; every commit built and tested; bug caught | commits into the repo; build → test lights; linters, security, functional tests; bug → bug-off ✓ | what is CI, how |
| layer2 | CD: what passes is published automatically | ship and users stages light; zap | what is CD |
| hardest | CD has two meanings | two lanes: Delivery (button + person) vs Deployment (zap) | which CD |
| payoff | CI catches, CD ships the fix | bug-off "CI", rocket "CD" with users | the whole mechanism |
| share + outro | by hand or by pipeline? | hand vs workflow, comment icon; FOLLOW, NEXT | |

## Facts

| Fact id | Claim (short) | Scene |
| --- | --- | --- |
| f-0504 | CD = automated publish/deploy | hook, layer2, payoff |
| f-0501 | CI = commit often; errors sooner, less to debug | problem, layer1 |
| f-0502 | each commit built and tested (linters, security, functional) | layer1 |
| f-0505 | delivery (ready, a person decides) vs deployment (every change ships) | hardest |

**Review needed:** the agent marked the records `verified` itself.

## Images

Icons only: lucide-react (ISC). No logos, no photos.

## Voice

Edge, en-US-BrianNeural, tempo 1.15, outroHold 2.5 s; `pronounce` CI/CD, CI, CD as
letters. Strong words: 0. Length 53.9 s.

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
