# what-is-a-cdn: far away, still fast

> Series row 5 (`briefs/_series-devops-cloud.md`). First video in the flat design (palette
> pine) at 60 fps. Outro NEXT: "Load balancers" (row 6). Sources: MDN (s-0801, s-0803);
> map: Natural Earth (s-0802, public domain).

## The idea in one sentence

After watching, the viewer can say: "A CDN keeps copies of a site on servers spread
around the world, so the closest copy answers; the trip is shorter, pages are faster,
and a traffic spike is shared instead of burying the site's own server."

Hook (open loop): the server is on another continent, so why is the page fast?

## Flow

- **Chosen:** H, explain it (problem → what → how → bonus → compact payoff).
- **Rejected:** D (CDN vs no CDN): the comparison lives inside layer2 as two trip bars.
- No history (§3d rule 0).

## Visuals

`visual`: [illustrated-scene]. One flat world map (`src/shared/map/data/world-land.ts`):
you (accent dot, Southeast Asia), the site's own server (ink dot, North America), the
CDN's copies as unlabeled dots (illustrative positions, no provider named).

| Scene | Voice (gist) | On screen |
| --- | --- | --- |
| hook | far server, still fast, a CDN | "Far away. Still fast.", the long route; copies pop on "CDN" |
| problem | the trip there and back; farther is longer | a packet runs the long route and back; "the trip" bar |
| layer1 | servers in many places holding copies | copies appear worldwide, each with a file mark |
| layer2 | the closest copy answers | short route + two bars to scale (far server vs closest copy) |
| hardest | a crowd shares the copies; own server spared | viewers linked to nearby copies; load bar rises then drops |
| payoff | faster pages, spikes survived | "Closer is faster." → two icons |
| share + outro | which site feels slow? | snail + comment; Follow, Next: Load balancers |

## Facts

f-0804 (distance affects latency), f-0801 (copies near users), f-0802 (fast under
traffic), f-0803 (less load on the origin), f-0805 (latency = delay). **Review needed:**
the agent marked them `verified` itself.

## Images

Natural Earth land (public domain; "Made with Natural Earth." in the pinned comment);
icons: Lucide (ISC).

## Voice

Edge, en-US-BrianNeural, tempo 1.15; `pronounce` CDN. Length 54.5 s at 60 fps (latency and static-files lines added, f-0805, f-0806).

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
