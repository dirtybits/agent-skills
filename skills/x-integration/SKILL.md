---
type: Skill
title: "X Integration"
resource: "https://github.com/dirtybits/agent-skills/tree/main/skills/x-integration"
timestamp: "2026-12-16T10:13:49Z"
okf_version: "0.1"
tags: ["twitter", "x", "social-media", "playwright"]
name: x-integration
description: "Post tweets, like, reply, quote via user's Chrome session."
version: 1.0.0
author: nanoclaw (nanocoai/nanoclaw-skills), adapted for Hermes
license: MIT
platforms: [linux]
prerequisites:
  commands: [node, google-chrome]
metadata:
  hermes:
    tags: [twitter, x, social-media, playwright]
---
# X (Twitter) Integration

Browser automation for X: posts through the user's real Chrome profile (real fingerprint, persistent login session) instead of the paid X API. Upstream: nanocoai/nanoclaw-skills → plugins/nanoclaw-skills/skills/x-integration.

## Multi-Account

Each X account = its own `NANOCLAW_ROOT` (its own Chrome profile + login). Never share profiles between accounts.

| Account | NANOCLAW_ROOT | Status |
| --- | --- | --- |
| @andresustic | `~/.x-integration` | authenticated (2026-09-16) |
| (second account) | `~/.x-integration-<handle>` | pending owner login |

To add an account:
```bash
NANOCLAW_ROOT=~/.x-integration-<handle> CHROME_PATH=/usr/bin/google-chrome DISPLAY=:0 npx tsx scripts/setup.ts
```
The **owner of that account** performs the login in the Chrome window (agent never types credentials). Verify `~/.x-integration-<handle>/data/x-auth.json` shows `authenticated: true`.

To post to a specific account, set `NANOCLAW_ROOT` to that account's root in the env block. One browser at a time — never run two accounts' scripts concurrently (profile locks + X will notice two sessions from one fingerprint posting at once).

## Environment (this machine)

| Item | Value |
| --- | --- |
| Chrome | `/usr/bin/google-chrome` (env `CHROME_PATH`) |
| X display | `:0` (env `DISPLAY=:0`) — **headful only**, user's desktop session |
| Data root | `~/.x-integration` (env `NANOCLAW_ROOT`) — holds `data/x-browser-profile/` (session cookies, sensitive) and `data/x-auth.json` (auth marker) |
| Runtime | `npx tsx scripts/<name>.ts` from the skill dir |

## One-Time Setup (agent-run, user logs in)

1. `cd ~/.hermes/skills/social-media/x-integration && npm install` (playwright, tsx). System Chrome is used via `executablePath` — do NOT `npx playwright install`.
2. Launch setup in a background PTY:
   ```bash
   NANOCLAW_ROOT=~/.x-integration CHROME_PATH=/usr/bin/google-chrome DISPLAY=:0 npx tsx scripts/setup.ts
   ```
   A Chrome window opens on the user's desktop at x.com/login. Tell the user to log in, and when they confirm, send Enter: `process submit "\n"` on the session.
3. Verify: `cat ~/.x-integration/data/x-auth.json` shows `{"authenticated": true}`.

## Usage (all scripts read JSON on stdin, print one JSON line)

```bash
export NANOCLAW_ROOT=~/.x-integration CHROME_PATH=/usr/bin/google-chrome DISPLAY=:0
cd ~/.hermes/skills/social-media/x-integration

# Post
echo '{"content":"Hello world!"}' | npx tsx scripts/post.ts
# Like
echo '{"tweetUrl":"https://x.com/user/status/123"}' | npx tsx scripts/like.ts
# Reply
echo '{"tweetUrl":"...","content":"Nice"}' | npx tsx scripts/reply.ts
# Retweet (no comment)
echo '{"tweetUrl":"..."}' | npx tsx scripts/retweet.ts
# Quote
echo '{"tweetUrl":"...","content":"take"}' | npx tsx scripts/quote.ts
```

Success: `{"success":true,"message":"Tweet posted: ..."}`. Any `success:false` message (login expired, 280-char overflow, button disabled) is final — fix the cause, don't blindly retry.

## Hard Rules

- **Never post without explicit per-post user approval** (draft → approve → post).
- Login is the user's action only: never type credentials; setup.ts waits for manual login in the window.
- One script at a time (shared browser profile + lock files).
- 280-char max enforced by `validateContent`; threads = multiple sequential posts (no native thread API here).

## Pitfalls

- **Login expired** (`X login expired` or `Could not verify`): re-run setup (step 2).
- **Chrome won't launch**: remove `~/.x-integration/data/x-browser-profile/Singleton{Lock,Socket,Cookie}` (scripts do this automatically, but a zombie Chrome process holding the profile must be killed first: `pkill -f x-browser-profile`).
- **No display**: `DISPLAY` unset → launch fails. Always set `DISPLAY=:0`.
- **Selector drift**: X changes `data-testid`s; if a script fails on a missing element, check selectors in `lib/browser.ts` / `scripts/*.ts` against the live page and patch the skill.
- **Detection risk**: this drives a real account; keep volume human-plausible (a few posts + replies/day), keep delays (scripts already wait between actions).

## Files

```
SKILL.md
scripts/setup.ts      # interactive login (pty, user presses Enter)
scripts/post.ts       # post a tweet
scripts/like.ts       # like
scripts/reply.ts      # reply
scripts/retweet.ts    # retweet
scripts/quote.ts      # quote-tweet
scripts/lib/browser.ts  # shared: context, navigation, validation
scripts/lib/config.ts   # chromePath, data dirs, timeouts, chromeArgs
```
