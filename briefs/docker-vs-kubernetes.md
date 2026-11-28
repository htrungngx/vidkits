# docker-vs-kubernetes: the wrong fight

> Numbers and URLs live in `docs/facts/`, cited here by id only. Palette: violet
> (rotation 3/5). Outro teaser: "Git vs GitHub".

## The idea in one sentence

After watching, the viewer can say: "Docker packs an app into an image that runs the
same everywhere; Kubernetes runs and repairs lots of those containers across many
machines. They're partners, not rivals, and Docker images still run on Kubernetes."

The question the hook asks (and the payoff answers): Docker or Kubernetes, which one?
(Answer: wrong question; one builds the box, the other steers the fleet.)

## Flow

- **Chosen:** D, side by side. Two real tools, both logos on screen, and one decisive
  measurement: what each one does with a container (build vs run and repair, f-0302,
  f-0307, f-0308).
- **Rejected shape:** K, the argument ("Docker vs Kubernetes" as a sentence with
  named holes). It suits a debate, but the viewer needs to see both tools working
  first, so D wins; the "wrong fight" framing stays as the hook.
- What replaces spoken numbering: the container's journey (built → shipped → run →
  crashes → restarted).
- The moment (§3c rule 6): a time and an action, a container crashing at 3 a.m. and
  Kubernetes restarting it (f-0307).

## Visuals per scene

`visual` in `narration.json`: [illustrated-scene]. The two real things are the
official logos, unaltered, each on a light card (Docker's 2026 mark is near-black and
may not be recoloured). Containers are drawn as boxes.

| Scene | What the voice says (gist) | On screen | Visual type | On-frame text | Answers which question |
| --- | --- | --- | --- | --- | --- |
| hook | wrong fight; one doesn't build what it runs | both logo cards, VS crossed out | illustrated-scene | "the wrong fight?" | what is this |
| thing1 | laptop works, server breaks; Docker packs an image | laptop ✓ / server ✗, items drop into an IMAGE box, copies on 3 machines | illustrated-scene | labels | what Docker does |
| thing2 | K8s = helmsman; builds nothing; places containers | K8s card, K·8·s chip, boxes dropping into nodes | illustrated-scene | "K + 8 + s" | what Kubernetes does |
| ruler | 3 a.m. crash; restart, replace, health check | node grid, one box turns red, respawns green | illustrated-scene | 3:00 AM | the decisive difference |
| closing | twist: no Docker runtime, images still run | link between cards breaks; image box travels to K8s ✓ | illustrated-scene | "still runs" | are they rivals |
| payoff | Docker packs the box, K8s steers the fleet | box under Docker, fleet under K8s | illustrated-scene | none | which one |
| share + outro | send to a friend; FOLLOW, NEXT: Git vs GitHub | both cards, outro card | illustrated-scene | outro | |

## Facts

| Fact id | Claim (short) | Status | Scene | Caveat / must pre-empt |
| --- | --- | --- | --- | --- |
| f-0308 | K8s doesn't build your app | verified | hook, thing2 | |
| f-0301 | containers run the same on every machine with Docker | verified | thing1 | |
| f-0302 | image = everything a container needs to start | verified | thing1 | |
| f-0304 | Kubernetes = Greek for helmsman | verified | thing2 | |
| f-0305 | K8s = 8 letters between K and s | verified | thing2 (on frame) | |
| f-0310 | K8s fits containers onto nodes | verified | thing2 | |
| f-0307 | K8s restarts/replaces failing containers | verified | ruler | |
| f-0309 | dockershim removed; Docker images still run | verified | closing | runtime removed, images unaffected |
| f-0303 | K8s manages containerized workloads | verified | payoff | |

Facts considered and cut: f-0306 (open sourced by Google in 2014): a date that adds
no step to the story.

## Images, footage, music

| Asset | Source id | Licence | Attribution required? | On-frame provenance | Status |
| --- | --- | --- | --- | --- | --- |
| Docker mark (`public/images/docker-vs-kubernetes/docker-mark-ether.svg`) | s-0305 | Docker Trademark Guidelines, fair use to refer | trademark notice in the pinned comment | none | checked |
| Kubernetes icon (`kubernetes-icon-color.svg`) | s-0304 | Linux Foundation trademark guidelines | trademark notice in the pinned comment | none | checked |

Logos are trademarks, not CC works: used only to name the products, unaltered, no
endorsement implied. Check that's acceptable for your account before posting.

## Voice

Edge, en-US-BrianNeural, tempo 1.15. `pronounce`: K8s → "Kates". Strong words: 0.

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
