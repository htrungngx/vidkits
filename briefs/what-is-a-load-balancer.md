# what-is-a-load-balancer: one line, then three

> Series row 6. First `3d-diorama` video (docs/visuals/3d-diorama.md), 60 fps, palette
> ochre (captions and outro). Outro NEXT: "Scale up vs out" (row 7).
> Sources: AWS ELB docs (s-0901), nginx docs (s-0902).

## The idea in one sentence

After watching, the viewer can say: "A load balancer sits in front of several servers and
spreads requests across them, in turn or to the least busy one; it checks their health,
skips a broken one, and lets you add servers without stopping traffic."

Hook (open loop): one server's line keeps growing; how do big sites stay fast?

## Flow

- **Chosen:** H, explain it. Rejected: D (one server vs a load-balanced pool): the
  before/after is the first half of the same world, not a split screen.
- No history (§3d rule 0).

## Visuals: one diorama, a directed camera

World (`src/videos/what-is-a-load-balancer/world.tsx`): a neighbourhood (requests start
there as vans with parcels), one server, then the hub (load balancer) and its servers.
Illustrative, no brands.

| Words | Shot | World |
| --- | --- | --- |
| intro "Day 6 of 20 days of DevOps" | establishing wide | series card (shared `SeriesCard`, `series` in video.json) |
| hook "When" → "server" | wide → glide in | the queue grows at one busy server |
| hook "load balancer" | whip up high | |
| problem "single" / "breaks" / "whole" | low new angle → hard cut close → pull back | server goes red |
| layer1 "balancer" / "several" | glide wide → push on hub → wide | hub rises, two servers rise, vans spread |
| layer1 "Every" | lifted view from the neighbourhood | vans enter the hub (f-0908) |
| layer2 "round robin" | follow one van | vans go to each server in turn |
| layer2 "smarter" | whip to a side view | parcel stacks = connections; van takes the emptiest |
| layer2 "stick" | high view of the server street | every third van (blue) always goes to server 3 (f-0907) |
| hardest "checking" / "fails" / "healthy" | push on hub → hard cut close → pull back | health pulses; one server red; traffic skips it |
| payoff "add" | dolly out to the widest | two new servers rise |

## Facts

f-0906 (why), f-0903 (availability), f-0901 (spreads traffic), f-0905 (round robin, least
connected), f-0902 (health checks), f-0904 (add servers live), f-0907 (sticky sessions), f-0908 (every request goes to the load balancer). **Review needed:** the agent
marked them `verified` itself.

## Voice

Edge, en-US-BrianNeural, tempo 1.15. Length 56.3 s (v2: series intro, "front door" and sticky-session lines; vans drive on the roads).

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
