# vertical-vs-horizontal-scaling: one line, then three

> Series row 7 (day 7 of 20). `3d-diorama`, 60 fps, palette concrete. Outro NEXT:
> "Monolith vs micro" (row 8). Sources: Microsoft Learn (s-1001 Well-Architected scaling,
> s-1002 Design to scale out, s-1003 Resize a VM).

## The idea in one sentence

After watching, the viewer can say: "Scaling up makes one server bigger, simple but capped
and it restarts; scaling out adds servers behind a load balancer, which keeps going when
one fails, but only if any server can handle any request."

Hook (open loop): your app slows down as traffic grows: a bigger server, or more servers?

## Flow

- **Chosen:** D, side by side: the same town feeds two sites, so both answers are on
  screen at once and in the final wide. The decisive measurement (ruler) is the ceiling.
- Rejected: H (explain each in turn): loses the side-by-side.

## Visuals: one diorama, a directed camera

World (`src/videos/vertical-vs-horizontal-scaling/world.tsx`; labels via `src/shared/diorama/Tags.tsx`): the town, a road that forks;
left the tower (one server that grows), right the hub and a lane of servers, later the
shared store. Illustrative, no brands.

| Words | Shot | World |
| --- | --- | --- |
| intro "Day 7 of 20" | establishing wide | series card |
| hook "Your" / "bigger" / "more" | push in → whip left → whip right | queues at both single servers |
| thing1 "up" / "works" | low angle looking up → orbit | tower grows on "bigger", "processors", "memory"; queue drains |
| thing2 "out" / "copies" / "same" | front view of the right site | copies 2 and 3 rise beside copy 1, each tagged "copy N"; every server faces the road |
| thing2 "balancer" / "spreads" / "slice" | push on the hub → wide front view of the copies | hub rises; vans spread; load bars drop from full (red) to "⅓ of the load" each |
| thing2 "Add" / "fails" / "others" | pull back → hard cut close → pull back | copy 4 rises; copy 2 fails ("down"), the others take its share |
| ruler "But" / "restart" | side view of the tower top → hard cut close | tower hits the red ceiling; lights go dark on restart |
| closing "catch" / "Any" / "session" / "can't" / "Keep" | whip → follow the blue van → push on the session cube → cut → glide | "session" cube in copy 1's memory; blue van at copy 3: "no session here" (red); shared store rises, cube moves there, cables to every copy |
| payoff "add" / "drops" | over the copies → dolly out to the widest | traffic rises, two copies "auto-added"; traffic drops, they are removed |

## Facts

f-1001..f-1009. **Review needed:** the agent marked them `verified` itself.

## Voice

Edge, en-US-BrianNeural, tempo 1.15. Length 58.9 s (v2 2026-12-05: servers face the road, load bars, 3D labels, scale-out explained in three lines).

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
