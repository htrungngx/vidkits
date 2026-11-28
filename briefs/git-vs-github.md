# git-vs-github: only one works offline

> Series row 1 (`briefs/_series-devops-cloud.md`). Palette: lime (rotation 4/5).
> Outro NEXT: "What is CI/CD?" (row 2). Numbers and URLs live in `docs/facts/`.

## Revision 2026-11-27 (before posting)

Owner feedback on the first render: icons did not match the theme; no history. Rebuilt with `ThemedIcon` (Lucide, lime palette) and no logos; the 2005 / Linus line (f-0404, now cut) became the problem → what → how beat (f-0405, f-0406). Length 50.8 s.

## The idea in one sentence

After watching, the viewer can say: "Git is the version-control tool on my own
computer, and it works offline; GitHub is a website that hosts Git projects in the
cloud so a team can share them."

The question the hook asks (and the closing answers): which of the two works with no
internet? (Git, f-0403.) Open loop: the answer is held until the closing.

## Flow

- **Chosen:** D, side by side. Two named things and one decisive test: unplug the
  internet (f-0403).
- **Rejected shape:** H, explain it (how Git stores history). Too much mechanism for
  45–55 s; the offline test makes the difference visible in one beat.
- What replaces spoken numbering: the offline test itself.
- The moment (§3c rule 6): an action and a person, unplugging the internet; Linus
  Torvalds building Git in 2005 (f-0404).

## Visuals per scene

`visual` in `narration.json`: [illustrated-scene].

| Scene | Voice (gist) | On screen | On-frame text |
| --- | --- | --- | --- |
| hook | not the same; one works offline | Git logo card ≠ GitHub cloud, NO INTERNET chip | "≠", "No internet?" |
| thing1 | Git records every change; 2005, Linus Torvalds | Git card, commit dots appearing, 2005 | 2005 |
| thing2 | GitHub hosts Git projects in the cloud for a team | cloud with repo boxes, three team members linking | none |
| ruler | unplug; Git keeps working; upload when back | laptop and cloud, the link cut, Git ✓ keeps committing, upload arrow on "back" | OFFLINE |
| closing | the offline one is Git; GitHub is built on top | GitHub block stacked on the Git block | none |
| payoff | tool vs place to share | Git card "the tool", cloud "the place to share" | labels |
| share + outro | comment prompt; FOLLOW, NEXT: What is CI/CD? | comment bubble, outro card | outro |

## Facts

| Fact id | Claim (short) | Scene |
| --- | --- | --- |
| f-0403 | Git works offline, full history local | hook, ruler |
| f-0401 | Git = version control, records changes | thing1 |
| f-0404 | 2005, Linus Torvalds, Linux kernel | thing1 |
| f-0402 | GitHub hosts Git repos in the cloud, built on Git | thing2, closing, payoff |

Cut: GitHub's founding year (no tier-1 page opened). **Review needed:** the agent
marked the records `verified` itself.

## Images

| Asset | Source id | Licence | Credit | Status |
| --- | --- | --- | --- | --- |
| Git logo | s-0404 | CC BY 3.0 | n/a | **not used since the revision** (one icon style, §5); file kept |
| Icons | lucide-react | ISC | no (licence notice ships in node_modules) | used |
| GitHub logo | s-0405 | **rejected**: GitHub forbids use without prior written permission | n/a | not used; GitHub shown as its name in plain type and a drawn cloud |

## Voice

Edge, en-US-BrianNeural, tempo 1.15, outroHold 2.5 s. Strong words: 0.

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
