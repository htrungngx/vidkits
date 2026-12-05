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

World (`src/videos/vertical-vs-horizontal-scaling/world.tsx`): the town, a road that forks;
left the tower (one server that grows), right the hub and a lane of servers, later the
shared store. Illustrative, no brands.

| Words | Shot | World |
| --- | --- | --- |
| intro "Day 7 of 20" | establishing wide | series card |
| hook "Your" / "bigger" / "more" | push in → whip left → whip right | queues at both single servers |
| thing1 "up" / "works" | low angle looking up → orbit | tower grows on "bigger", "processors", "memory"; queue drains |
| thing2 "out" / "balancer" / "fails" / "others" | whip high → push hub → hard cut close → pull back | hub and servers rise; one fails red, traffic skips it |
| ruler "But" / "restart" | side view of the tower top → hard cut close | tower hits the red ceiling; lights go dark on restart |
| closing "catch" / "Any" / "session" / "can't" / "sticky" / "Keep" | whip → follow the blue van → push on the session cube → cut → high → glide | session cube in server 1's memory; blue van lost at server 3 (red); all traffic stuck on server 1; shared store rises, cube moves there, cables to every server |
| payoff "add" / "remove" | dolly out to the widest | autoscale adds servers, then removes two |

## Facts

f-1001..f-1008. **Review needed:** the agent marked them `verified` itself.

## Voice

Edge, en-US-BrianNeural, tempo 1.15. Length 56.0 s.

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
