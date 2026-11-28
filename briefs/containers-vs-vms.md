# containers-vs-vms: one second vs a whole OS

> Series row 3 (`briefs/_series-devops-cloud.md`). Palette: ocean (rotation 1/5).
> Outro NEXT: "What is DNS?" (row 4). Every claim: Docker docs "What is a container?" (s-0302).

## The idea in one sentence

After watching, the viewer can say: "A VM pretends to be a whole computer and boots its
own OS and kernel; a container is an isolated process sharing the machine's kernel, so
it starts in about a second, but the VM isolates better, and clouds run containers
inside VMs."

Hook question (answered in the payoff, open loop): if containers start in a second, why
does the cloud still run on VMs?

## Flow

- **Chosen:** D, side by side. Two real things whose difference is structural; the
  decisive measurement is start time (~1 s, f-0603), and the turn is isolation (f-0604).
- **Rejected:** H, explain it (how a hypervisor works). Too deep for 45–55 s, and it
  would lose the comparison the title promises.
- No history (§3d rule 0): problem (isolate apps) → what each does → how (own OS vs
  shared kernel).

## Visuals

`visual`: [illustrated-scene]. Stack diagrams in `ThemedIcon` style: each VM = app +
OS/kernel on a hypervisor; containers = boxes on one shared kernel; same hardware bar.

| Scene | Voice (gist) | On screen |
| --- | --- | --- |
| hook | container ~1 s vs VM boots an OS; why VMs? | container tile "~1 s" vs VM tile booting; cloud "?" |
| thing1 | VM = whole computer, own OS + kernel | hardware → hypervisor → apps → booting OS tiles with kernel badges |
| thing2 | container = isolated process, shared kernel | guest OS crossed out; boxes on a shared kernel bar that glows |
| ruler | ~1 s, many per machine | both stacks side by side; containers up in ~1 s and multiply to 9; VMs still boot |
| closing | VM wins on isolation | hardware-wall shield over VMs vs a dim shield over the shared kernel |
| payoff | use both: cloud servers = VMs running containers | cloud server → hypervisor → two VMs, each full of containers |
| share + outro | containers on your laptop? | laptop + box badge, comment icon; FOLLOW, NEXT: What is DNS? |

## Facts

f-0601 (VM), f-0602 (container), f-0603 (~1 s, many per machine), f-0604 (VM isolation
stronger), f-0605 (clouds run VMs with containers). **Review needed:** the agent
marked them `verified` itself.

## Images

Icons only: lucide-react (ISC).

## Voice

Edge, en-US-BrianNeural, tempo 1.15, outroHold 2.5 s; `pronounce` VM/VMs as letters.
Length 49.1 s. Strong words: 0.

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
