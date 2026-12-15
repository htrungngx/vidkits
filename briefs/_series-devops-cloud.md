# Series: DevOps, infrastructure and cloud (20 videos)

> A plan, not a brief. Each row becomes `briefs/<id>.md` when its video is made
> (sk-brief → sk-facts → narration → render). Hooks and angles here are **drafts**:
> no claim in this file is in the ledger yet, and every number must be verified
> (sk-facts) before it is spoken.
>
> **Chain rule:** each video's outro (`outro.next` in `video.json`) teases the next
> row, so a viewer who finishes one is pointed at the next. Teasers stay short
> (≤ 18 characters) to fit the outro card's NEXT line.
>
> **Remade 2026-12-05 as `3d-diorama` with the "Day N of 20" intro, 60 fps:** day 1 `git-vs-github` 57.5 s ochre; day 2 `what-is-cicd` 58.8 s vermilion; day 3 `containers-vs-vms` 58.7 s concrete; day 4 `what-is-dns` 57.0 s cobalt; day 5 `what-is-a-cdn` 59.6 s pine. The lengths and palettes below are the first versions.
>
> Already made: `docker-vs-kubernetes` (outro → "Git vs GitHub", row 1); row 1 `git-vs-github` made 2026-11-27 (47.2 s, lime, outro → "What is CI/CD?"); row 2 `what-is-cicd` made 2026-11-27 (53.9 s, rose, outro → "Containers vs VMs"); row 3 `containers-vs-vms` made 2026-11-27 (49.1 s, ocean, outro → "What is DNS?"); row 4 `what-is-dns` made 2026-11-28 (54.2 s, ember, outro → "What is a CDN?"); row 5 `what-is-a-cdn` made 2026-11-28 (54.5 s, flat pine, 60 fps, outro → "Load balancers"); row 6 `what-is-a-load-balancer` made 2026-12-05 (56.3 s, ochre, 60 fps, first 3d-diorama, outro → "Scale up vs out"). Row 7 `vertical-vs-horizontal-scaling` made 2026-12-05 (58.9 s, concrete, 60 fps, 3d-diorama, outro → "Monolith vs micro").
> Palette rotation continues: lime → rose → ocean → ember → violet → …

Type: **VS** = A vs B comparison (flow D, side by side) · **WHAT** = one-topic
explainer (flow H, explain it, or another flow chosen at the brief).

| # | id | Type | Title | Hook (draft) | The turn / decisive point | Outro NEXT |
|---|---|---|---|---|---|---|
| 1 | `git-vs-github` | VS | Git vs GitHub | "Git and GitHub are not the same thing, and one of them works with no internet at all." | Git is the tool on your machine; GitHub is a website that hosts Git repos. You can use Git with no GitHub. | What is CI/CD? |
| 2 | `what-is-cicd` | WHAT | What is CI/CD? | "Every time you push code, a robot can test it and ship it before you finish your coffee." | CI = merge and test often; CD = deliver or deploy automatically. The two Ds mean different things. | Containers vs VMs |
| 3 | `containers-vs-vms` | VS | Containers vs Virtual Machines | "Why does a container start in about a second while a VM boots a whole OS?" | A VM carries its own OS kernel; containers share the host's kernel. | What is DNS? |
| 4 | `what-is-dns` | WHAT | What is DNS? | "You never type an IP address, yet every website you open needs one." | DNS is the internet's phone book: a name goes in, an address comes out, often cached. | What is a CDN? |
| 5 | `what-is-a-cdn` | WHAT | What is a CDN? | "The video you are watching probably did not come from TikTok's headquarters." | A CDN keeps copies close to the viewer, so distance (latency) shrinks. | Load balancer |
| 6 | `what-is-a-load-balancer` | WHAT | What is a load balancer? | "One server for a million users is a queue. A load balancer is the person splitting it." | Spreads traffic and skips servers that fail their health check. | Scale up vs out |
| 7 | `vertical-vs-horizontal-scaling` | VS | Scale up vs scale out | "Your app is slow. Do you buy a bigger server, or more servers?" | Vertical has a ceiling (the biggest machine); horizontal needs the app to share load. | Monolith vs micro |
| 8 | `monolith-vs-microservices` | VS | Monolith vs Microservices | "Microservices are not always better, and some big teams moved back." | Trade-off: independent deploys vs network calls and operational cost. | What is serverless? |
| 9 | `what-is-serverless` | WHAT | What is serverless? | "Serverless still runs on servers. So what does the name actually mean?" | You stop managing the servers, and pay per request instead of per hour. | IaaS vs PaaS vs SaaS |
| 10 | `iaas-paas-saas` | VS | IaaS vs PaaS vs SaaS | "Pizza as a service: make it, take and bake, delivery, or eat out." | Each layer hands more of the stack to the provider. Three things side by side. | Infra as Code |
| 11 | `what-is-iac` | WHAT | What is Infrastructure as Code? | "What if building a data center were a text file you could undo?" | Infra described in files: reviewed, versioned, repeatable. | Terraform vs Ansible |
| 12 | `terraform-vs-ansible` | VS | Terraform vs Ansible | "Both are 'infrastructure as code'. They answer different questions." | Terraform declares what should exist (provisioning); Ansible runs steps on machines (configuration). | Regions vs AZs |
| 13 | `regions-vs-availability-zones` | VS | Cloud regions vs Availability Zones | "When a cloud 'goes down', usually only one building did." | Region = a geographic area; AZ = isolated data centers inside it. Spread across AZs to survive one failing. | What is a VPC? |
| 14 | `what-is-a-vpc` | WHAT | What is a VPC? | "Your cloud servers live in a private neighborhood with its own walls and gates." | Private network in a public cloud: subnets, route tables, security groups. | Blue-green vs canary |
| 15 | `blue-green-vs-canary` | VS | Blue-green vs Canary deploys | "How do you ship a new version to millions of people without anyone noticing a crash?" | Blue-green switches all traffic at once with instant rollback; canary sends a small slice first. | Logs, metrics, traces |
| 16 | `logs-metrics-traces` | VS | Logs vs Metrics vs Traces | "Your app is broken at 3 a.m. Which of these three tells you why?" | Metrics say something is wrong, traces say where, logs say what happened. | DevOps vs SRE |
| 17 | `devops-vs-sre` | VS | DevOps vs SRE | "Google says SRE is what happens when you ask a software engineer to design operations." | DevOps is a culture; SRE is one concrete way to do it, with error budgets. | What is an SLO? |
| 18 | `what-is-an-slo` | WHAT | SLA vs SLO vs SLI | "'99.9% uptime' sounds perfect, until you count the minutes of downtime it allows." | 99.9% a month ≈ 43 minutes of allowed downtime (compute and verify). Indicator → objective → agreement. | Backup vs replica |
| 19 | `backup-vs-replication` | VS | Backup vs Replication | "A replica copies your data perfectly, including the mistake that deleted it." | Replication protects against a dead machine; only a backup protects against a bad delete. | Chaos engineering |
| 20 | `what-is-chaos-engineering` | WHAT | What is Chaos Engineering? | "Netflix built a tool whose whole job was to break its own servers on purpose." | Break things on purpose, in a controlled way, so real outages hold no surprises. | Cloud vs on-prem |

After row 20 the chain can loop back to a new season (row 20's teaser points at the
first topic of the next list), or end with a "start from the beginning" teaser that
points at `docker-vs-kubernetes`.

## Mix

- 12 comparisons (VS) and 8 one-topic explainers (WHAT), alternating so no three
  of the same type run in a row (rows 6–8 and 15–16 are the closest).
- Order follows a learning path: code (Git, CI/CD) → packaging (containers) →
  networking (DNS, CDN, load balancer) → architecture (scaling, microservices,
  serverless, service models) → infrastructure as code → cloud layout (regions,
  VPC) → shipping safely (deploys) → running it (observability, SRE, SLOs,
  backups, chaos).

## What each topic will need (for planning, checked at its brief)

| Rows | Likely real things on screen (§5) | Licence note |
|---|---|---|
| 1 (Git, GitHub), 12 (Terraform, Ansible) | official logos | trademarks: fair use to name the product, unaltered, notice in the pinned comment (as in docker-vs-kubernetes) |
| 3, 6, 13, 19 | server and data-centre photos | Wikimedia Commons, PD/CC0/CC BY first |
| 4, 5, 14 | diagrams (illustrated-scene); a world map for CDN | Natural Earth (PD) via `bun run geo` |
| 17, 20 | Google SRE book, Netflix tech blog as sources; no third-party photos | quotes verbatim from the source |
| 18 | a computed number (minutes of downtime) | `derivedFrom` in the ledger, the arithmetic in the caption |

## Facts to verify first (sk-facts, tier 1 sources)

- Row 3: container start time vs VM boot. Pick a source that gives a range, or
  drop the number and keep "seconds vs minutes" only if a tier-1 source says so.
- Row 5: whether TikTok uses a CDN (or make the hook general, about "this video").
- Row 8: "some big teams moved back" needs a named, sourced case, or cut.
- Row 17: the SRE quote: Google's SRE book, verbatim.
- Row 18: 99.9% of a 30-day month = 43.2 minutes (compute; state the month length).
- Row 20: Netflix Chaos Monkey: Netflix tech blog, original post.
