# what-is-dns: the internet's phone book

> Series row 4 (`briefs/_series-devops-cloud.md`). Palette: ember (rotation 2/5).
> Outro NEXT: "What is a CDN?" (row 5). Sources: MDN (s-0701, s-0702).

## The idea in one sentence

After watching, the viewer can say: "DNS turns the name I type into the IP address my
computer needs: it checks its cache, then asks a DNS server, and servers keep answers
for a while, which is why a moved site can still resolve to the old address."

Hook (open loop): you never type an IP, yet every site needs one; what finds it?

## Flow

- **Chosen:** H, explain it (problem → what → how → the catch → compact payoff).
- **Rejected:** D, side by side (DNS vs IP address): an IP is not a rival of DNS but its
  output; a contest would mislead.
- No history (§3d rule 0).

## Visuals

`visual`: [illustrated-scene]; ThemedIcon icons (ember), monospace pills for the name
(`mozilla.org`) and address (`192.0.2.172`, MDN's documentation example; the "new"
address `198.51.100.7` is from the same reserved documentation range, illustrative).

| Scene | Voice (gist) | On screen |
| --- | --- | --- |
| hook | no one types IPs; DNS finds it | laptop ⋯ website gap; IP pill; DNS book closes the gap |
| problem | IPs hard to remember, can change | two servers linked; IP pill; brain ✕; address changes |
| layer1 | DNS = phone book, name → IP | DNS book; name pill → IP pill |
| layer2 | cache first, then a DNS server answers | laptop, cache ✕, request to DNS server, answer back as IP |
| hardest | answers expire and refresh; moved site, old answers | timer draining, refresh from authoritative; three servers, two still stale |
| payoff | name → number, kept close for next time | laptop → DNS → website, cache badge, ✓ |
| share + outro | changed your DNS server? | DNS server + comment; FOLLOW, NEXT: What is a CDN? |

## Facts

f-0701 (name → IP), f-0702 (IPs hard to remember, change), f-0703 (local cache first),
f-0704 (ask a DNS server), f-0705 (stored for a while, refreshed from the authoritative
server). **Review needed:** the agent marked them `verified` itself.

## Voice

Edge, en-US-BrianNeural, tempo 1.15; `pronounce` DNS, IP as letters. Length 54.2 s.

## Posted

| Platform | Date | Link | Visibility | Title used |
| --- | --- | --- | --- | --- |
