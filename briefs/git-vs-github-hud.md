# git-vs-github-hud: Git vs GitHub (night-hud remake of day 1)

> A remake of day 1 (`git-vs-github`) in the `night-hud` visual type (docs/visuals/night-hud.md).
> It is a new id and replaces nothing (§13). Rebuilt on 2026-12-15 after owner feedback, as a story with
> precise details and no moves to empty places. Voice: Brian at tempo 1.0, pauses 0.7/1.2 s,
> outro hold 1.5 s. Length 80.8 s.

## The idea in one sentence

After watching, the viewer can say: "Git saved Mai's work on her laptop with no internet; GitHub is where her team got it."

The question the hook asks (and the payoff answers): the café Wi-Fi is down the night before a demo, so can she still save her work?

## Flow

- **Chosen:** D, side by side, told as one example night. The HUD shows **CAFÉ WI-FI LIVE/DOWN**
  next to a **COMMITS** counter that keeps climbing while the Wi-Fi is down.
- **Rejected shape:** two definitions in a row (the first version). It had no moment and no stake, and
  the owner asked for a story.
- **What replaces spoken numbering:** the commit counter, the wall clocks (11 PM → 1 AM → 8 AM), and the panels.
- **The moment (illustrative example, said aloud as "Here's an example"):** Mai, a developer in a café at
  11 PM, a demo at 9, the café Wi-Fi down. Her teammate Leo is waiting.

## World (one street, every object is a place in the story)

- **Café (left):** the roof is cut away. Inside: a counter with an espresso machine, two empty tables, and Mai
  at her table (laptop, coffee, pendant lamp). A router sits on the side-wall shelf with a Wi-Fi link to
  her laptop. A wall clock shows the café time.
- **The street:** lamps, a cabinet, and a fibre line on poles that stays live all night. Only the café Wi-Fi fails.
- **GitHub servers (middle):** a glass front with four racks. A pushed commit lights its rack.
- **Leo's flat (right):** the roof is cut away. Inside: a desk, a laptop, a router, a bed, a shelf and a clock,
  plus a window that lights at 8 AM.
- **Data path, the only route data takes:** laptop → Wi-Fi dots → router → wall cable → cabinet →
  fibre → servers, then back out on the fibre → Leo's cable → router → Wi-Fi → Leo's laptop.
- **One data set everywhere (illustrative hashes):** a1f3c9e Fix login bug, b72d04a Fix signup email,
  3c1e9b2 Fix cart total, 7d4a8f0 Fix checkout. The bad commit, which is undone, is red.
- **Commands on screen, real ones only:** `git commit -m`, `git reset --hard 3c1e9b2`,
  `git log --oneline`, `git push` and `git pull`. Output is shown only as log rows, never as
  invented tool messages.

## Shots (each move rides the street or the fibre; no hard cut to a bare close-up)

| Words | Subject, and what it lands on | How the camera gets there |
| --- | --- | --- |
| Day 1 | front-on wide of the street, all three places | opens there |
| Here's an example → Mai | café interior → Mai, over her shoulder at the screen | glide in, then push in |
| Wi-Fi … down | router (LED turns red), Wi-Fi link greys | short pan inside the café |
| Her team | Leo at his desk, idle screen | ride along the fibre café → Leo |
| Can she | back to Mai | ride the fibre back |
| commit / snapshot | card 1 over the laptop; terminal; snapshot panel (8 files, all filled) | small orbit |
| Second, Third | cards 2 and 3 with their hash tags | new angle at "Third" |
| Still no internet | router, still red | pan inside the café |
| breaks | screen red, red card | close push-in |
| jumps back | red card dissolves, card 3 turns mint; terminal shows reset and the log | orbit on the cards |
| commits again | card 4 (7d4a8f0) | pull back to Mai |
| her team | Leo, 0 commits | ride the fibre |
| Right now | wide: Mai · 4 commits / GitHub · 0 / Leo · 0; panel 4 vs 1 | glide out to the front-on wide |
| GitHub | servers, racks light up | glide along the street |
| one in the morning | router turns green, "Wi-Fi back" | ride the fibre to the café |
| pushes | follow card 1 along the Wi-Fi, cable, cabinet and fibre into a rack | follow shot |
| receives | servers; panel shows the GitHub log | glide |
| eight | Leo's flat at dawn, clock 8:00 | ride the fibre |
| pulls | follow card 1 into Leo's laptop; terminal shows pull and the log | follow shot |
| demo runs | Leo's screen turns green | push in |
| So … / Git saves | front-on wide with place tags; payoff panel | glide out |
| Which one | ride the fibre to the GitHub servers | ride |

## Facts

| Fact id | Claim (short) | Scene |
| --- | --- | --- |
| f-0403 | Git works offline; the full history is on your disk | thing1, thing2, closing |
| f-1101 | each commit is a snapshot of all files | thing1 |
| f-1103 | `git reset --hard <commit>` returns the files to that commit (git-scm docs) | thing1 |
| f-0402 | GitHub hosts Git projects for collaboration | thing2, payoff |
| f-1102 | you push to a remote; others pull | thing2, ruler |

The story itself (Mai, Leo, the café, the times) is an illustrative example and makes no claim. Logos: the
GitHub mark is not usable (s-0405), so GitHub appears by name only.
