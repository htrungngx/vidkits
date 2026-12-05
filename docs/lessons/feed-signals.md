# What the feed rewards, and what this channel does about it

> Source read 2026-11-27: TikTok Newsroom, "How TikTok recommends videos #ForYou"
> (https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you), tier 1.
> Everything under "What we do" is a **hypothesis** until this channel's own stats
> confirm it (`sk-improve`, "After the user posts"). Read
> [`for-you-distribution.md`](for-you-distribution.md) first: a video that never
> enters For You is an account-state problem, and no edit below fixes it.

## What TikTok says, in its own words

- Recommendations weigh **user interactions** ("the videos you like or share, accounts
  you follow, comments you post"), **video information** ("captions, sounds, and
  hashtags") and, at lower weight, device and account settings.
- "A strong indicator of interest, such as **whether a user finishes watching a longer
  video from beginning to end**, would receive greater weight than a weak indicator."
- "Neither **follower count** nor whether the account has had previous high-performing
  videos are direct factors in the recommendation system."

## What we do about it (owner's choice, 2026-11-27)

The owner: "shorten video, keep it around 45-55s … 60s is a bit too much, we need to
keep audience focus on video and analyze platform algorithm to keep them scroll and
keep watching our video".

| Signal TikTok names | What the video does | Where the rule lives |
| --- | --- | --- |
| finishing the video | 50–60 s total (45–55 s until 2026-12-05, when 45 s felt short) including the outro (`targetDurationSeconds`); the outro is short (`outroHoldSeconds`) so the finish line is close | §3, §2 |
| finishing the video | hook in the first sentence, ≤ ~2.5 s to the question; frame 0 already shows both things | §2, §3 retention kit |
| finishing the video | a visible change every `visualChangeMaxSeconds`; progress bar | §3, §12 |
| finishing the video | an open loop: the hook's question is only answered in the payoff, so leaving early leaves it unanswered | §3c rule 1 |
| comments | the payoff or share line invites a one-word answer ("Which one do you use?") | §2 share line |
| shares | the share line names who to send it to | §2 |
| follows | outro: FOLLOW + NEXT teaser of the next video in the series | §5 Endings, `briefs/_series-devops-cloud.md` |
| video information: captions | the topic's search words are spoken in the first sentence (auto-captions) and in the caption's first line | §11 |
| video information: hashtags | 3–6 specific hashtags, not generic ones only | §11 |
| video information: sounds | optional: add a TikTok Commercial Music Library sound in the app at low volume (the render has no music bed) | §8 |

Not claimed: any specific completion-rate threshold, "3-second rule", or posting time.
TikTok does not publish these; record our own numbers instead.
