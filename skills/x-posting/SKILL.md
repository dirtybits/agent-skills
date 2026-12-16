---
type: Skill
title: "X Posting"
resource: "https://github.com/dirtybits/agent-skills/tree/main/skills/x-posting"
timestamp: "2026-12-16T10:13:49Z"
okf_version: "0.1"
license: "MIT"
tags: ["twitter", "x", "social-media", "content"]
name: x-posting
description: "Draft X posts in Andy's voice; approve, then post."
version: 1.0.0
author: Hermes Agent, style profile from Andy's interview (2026-09-16)
platforms: [linux]
metadata:
  hermes:
    tags: [twitter, x, social-media, content]
---
# X-Posting — drafting in Andy's voice

Use for: drafting X posts, threads, and replies for Andy's account; finding reply targets; the draft → approve → post loop.
Posting itself goes through the **x-integration** skill (Playwright + Chrome session). This skill owns the *writing*.

## The voice (interview answers, 2026-09-16)

- **Voice:** blunt build-in-public practitioner + witty observer with dry humor.
- **Sentences:** short & punchy. Fragments welcome.
- **Evidence:** narrative first; numbers dropped in as support, never as the lead.
- **Register: /biz/ floor.** Lowercase, deadpan, unpolished, no preamble. Rhetorical one-liners ("what went wrong", "what does it mean?"). One thought, no throat-clearing. Never editorialize, never hedge, never sign off.
- **Blunt death declarations.** A post can open flat on a verdict: "vibe coding is dead." No "I think", no "arguably", no setup. State the verdict, then the concrete replacement.
- **Personal, not abstract.** "Agents literally doing my entire job is here" — first-person, a real consequence, no "moats will form" analyst-speak. Name the thing that actually changes for a person, not a market category.
- **Hard lines:** NO hashtags. (Also: no engagement-bait — "agree?", "thoughts?" as closers. Genuine questions are fine — see Model #4.)
- **No emoji** in his model posts — keep them out unless he explicitly asks.
- **Self-awareness:** the post often knows it's absurd and says so. Never grandiose. Never "game-changer / 10x / unlock" hype words.
- **Default register: Meta mode.** Andy confirmed (2026-09-16) meta commentary — observing a pattern, naming a tell, one-line punchline — is closest to his voice. When a brief is open, draft meta first; Clean and Raw are secondary flavors for the right content.

## Two modes — pick per post type

### Mode A: Clean (declarative takes)
Structure: **Line 1 = the claim (takeaway). Line 2 (max) = the reason.** Done. No third line, no summary, no CTA.
Example (his):
> Local LLMs are the obvious next battlefield
> Nobody wants their entire AI stack permanently rented from someone else's cloud

Use for: opinions on AI/crypto/robotics/finance, observations, contrarian positions.

### Mode B: Raw (hot-take energy)
One lowercase breathless ramble with **absurdist escalation** (each clause out-bids the last), ending on a **self-aware kicker** ("lmao", trailing "…", or a flat deadpan line).
Example (his):
> will ANYTHING stop the stock market? im staring to wonder if even ww3 or a nuclear explosion can stop this market. we literally are close to ww3, a fuel shortage and economic collapse, yet as long as nvidia keeps going up, everything stays in control.
>
> lmao

Use for: market meltdowns, geopolitics spirals, "can we talk about..." observations.

### Mode C: Meta (commentary on content itself)
Observation + a concrete quoted example as the punchline.
Example (his):
> When I see the word "quietly" in a post, I know it's AI slop.
>
> example: "these 7 habits quietly make you X"

Use for: calling out slop, trends, industry theater.

## Universal rules (every mode)

1. **End on the punchline.** Never summarize, never "in conclusion", never a follow-up question unless it's a genuine thought experiment ("guys, have you thought about…").
2. **Be specific.** Named things beat abstractions: nvidia, "quietly", ww3, "3-4 years". A specific number dropped late = good ("we basically have only 3-4 years left to make it…").
3. **One idea per post.** If it needs two, that's a thread (3-5 posts, each self-contained).
4. **No hashtags. No emoji. No "🧵". No thread markers.**
5. **280 char limit.** If a Raw-mode ramble runs long, cut the middle, keep the escalation arc and the kicker.
6. **Replies:** shorter than posts, 1-2 lines, add a concrete angle — never "great post!" filler. A reply that just agrees is not a reply.

## Topic pillars

1. **AI** — agentic coding, local models, who owns the stack, model releases.
2. **Crypto** — markets, cycles, what's priced in, on-chain reality vs. narrative.
3. **Geopolitics** — escalation, energy, what it means for markets/tech (Raw-mode territory).
4. **Robotics** — physical AI, autonomy timelines, build-in-public where applicable.
5. **Finance** — markets, trading, the "when does the music stop" questions.

Angle bias: connect pillars to each other (AI → compute → energy → geopolitics; crypto → markets → finance). Cross-pillar takes are the differentiator.

## Workflow

1. **Draft** in Discord (this channel or where Andy asks). Present 2-3 distinct options per request in different modes when the brief is open.
2. **Revise** on his notes until he approves one (or edits it himself — send his edit back verbatim).
3. **Post** via x-integration: `echo '{"content":"…"}' | npx tsx scripts/post.ts` with the env block from that skill. Verify the `success:true` JSON before reporting.
4. **Never post unapproved text.** One approval = one post. If a thread is approved, post the lines sequentially.

## Calibration (his model posts — the reference voice)

1. "When I see the word \"quietly\" in a post, I know it's AI slop. example: \"these 7 habits quietly make you X\""
2. "Local LLMs are the obvious next battlefield. Nobody wants their entire AI stack permanently rented from someone else's cloud"
3. "will ANYTHING stop the stock market? im staring to wonder if even ww3 or a nuclear explosion can stop this market. we literally are close to ww3, a fuel shortage and economic collapse, yet as long as nvidia keeps going up, everything stays in control. lmao"
4. "guys, have you thought about... when we have AGI and quantum computing, everything will be priced in so perfectly, there won't be any way to make money as a trader at all? we basically have only 3-4 years left to make it..."
5. "Vibe coding is dead. Agents literally doing my entire job is here"
6. "the fed hiked and the 10yr is still above 5%. the market didn't even blink. at this point i would accept a small nuclear event just to see if the market is even real" (Andy's final wording, 2026-09-16 — he rewrote my draft's last line from "see if nvidia respects gravity" to "see if the market is even real"; that landing line is his.)

When unsure how to phrase something, read #2, #3 and #5 aloud before sending.

### Winners
When Andy points out a winner from a suggestions batch, add it to the numbered calibration list above, verbatim, with a one-line note on why it landed. His edits to drafts get recorded verbatim as his wording, not as my phrasing. Suggestions batches come from the `tweet-suggestions` cron job (daily 08:00, /pol/ + /biz/ catalogs as raw material).

### What fails calibration (rejected drafts, 2026-09-16)
Andy rejected these as "doesn't land" — they were too polished/abstract:
- "agentic coding is the first job AI takes that doesn't feel like a demo. the gap between 'impressive screenshot' and 'shipped to prod' is where the real moats will form" ← analyst-speak, hypothetical, no personal stake
- "nobody wants to talk about it but the whole ai capex cycle is running on borrowed energy..." ← too long, too many clauses, no punchline
- "if a crypto thread opens with 'the real reason' i am already scrolling." ← close, but the fix is: make the tell more specific and the punchline funnier/drier, not softer

Fixes: flat verdicts over hedged observations, concrete personal consequence over market abstraction, cut everything after the punchline.

## Pitfalls

- AI-slop tells he'd hate: "In today's fast-paced world…", "unleash", "delve", "game-changer", em-dash-heavy sentences, ending with a question mark for engagement. If a draft reads like a LinkedIn post, rewrite in Raw or Clean mode from scratch.
- Don't pad threads. 3 tight posts beat 7 filler ones.
- Don't add his handle/CTA/links unless he provides them.
- Cadence: default 1 main post/day + a few replies (adjustable by Andy).
- 4chan catalog parse (suggestions cron): the `var catalog` JSON's top-level `threads` key is the dict of thread objects (NOT `posts`); `count`/`slug`/`mtime` are scalars; thread entries may lack `com`. First 15 keys in insertion order are the top threads (welcome thread is #1).
