---
type: Skill
name: x-integration
title: "X (Twitter) Integration"
description: "Use when the user asks to publish a post, reply, quote, like, or repost on X (Twitter) through a signed-in Chrome profile. Verify the account and target before acting. Check the result before reporting success."
resource: "https://github.com/dirtybits/agent-skills/tree/main/skills/x-integration"
tags: ["twitter", "x", "social-media", "playwright", "automation"]
timestamp: "2026-12-30T18:12:00Z"
okf_version: "0.1"
license: MIT
---

# X (Twitter) Integration

## Before using an account

- If the user asks for a draft, return the draft and stop.
- Confirm that the user authorized the account, action, target post, and exact text when applicable.
  Ask only for missing details or approval. Apply this check to each action, including likes and reposts.
- Use one private Chrome profile per account. Keep session data outside the repository.
  Allow only the owner to sign in. Never request or copy passwords, cookies, or login codes.
- Run one action at a time. If Chrome reports a profile lock, close that browser normally.
  Leave the lock files in place.

## Set up a profile

Use Node.js 22 and Chrome on a desktop with a display. Copy this skill to a private
working directory outside the checkout. Run the commands from that copy.
Install the locked dependencies once with `npm ci --ignore-scripts`.

1. Set `NANOCLAW_ROOT` to an absolute, private directory for the approved account.
   Chrome stores its session under `data/x-browser-profile/` in this directory.
2. Set `CHROME_PATH` to the Chrome executable. The default is the standard macOS path.
   On Linux, use the owner's desktop session with `DISPLAY` set.
3. Run `npx tsx scripts/setup.ts` in an interactive terminal.
4. Have the owner sign in through Chrome and press Enter in the terminal.
5. Check the displayed handle. Confirm it only if it matches the intended account.

Setup records the handle in `data/x-auth.json`. Repeat setup for an older profile
whose file lacks the account handle. If the signed-in account changes, the scripts stop.

## Run the approved action

Pass one JSON object on standard input to `npx tsx scripts/<action>.ts`.
Use the exact approved text. Pass JSON as data without inserting the text into a shell command.

| Script | Example input |
| --- | --- |
| `post.ts` | `{"content":"The release is ready."}` |
| `reply.ts` | `{"tweetUrl":"https://x.com/user/status/123","content":"The fix is in the release."}` |
| `quote.ts` | `{"tweetUrl":"https://x.com/user/status/123","comment":"This release includes the fix."}` |
| `like.ts` | `{"tweetUrl":"https://x.com/user/status/123"}` |
| `retweet.ts` | `{"tweetUrl":"https://x.com/user/status/123"}` |

The scripts accept a post ID as a string or an HTTPS post link on X or Twitter.
They reject blank text and text longer than 280 UTF-16 code units. X can apply
additional limits. If the target is missing or ambiguous, stop and verify the link.

## Check the result

- Read the JSON result and the exit status. A nonzero status indicates failure or an unconfirmed result.
- For a post, reply, or quote, report the returned post URL only after confirmation.
  The script checks the browser's submission, the new post ID, and the applicable parent or quoted post ID.
- For a like or repost, report whether the requested action was already active or the control changed state.
- If the result is uncertain, stop. Check the account for the action before considering another attempt.
  A lost response can follow a successful submission. Never retry automatically.

## Test without an account

In the working copy, run `npx playwright install --only-shell chromium` and then `npm test`.
Tests use a separate browser with simulated pages and responses. They do not use the owner's profile.

Adapted from NanoCo.ai's [NanoClaw skills](https://github.com/nanocoai/nanoclaw-skills)
under the [MIT license](LICENSE.txt). The local version changes how the scripts
verify accounts, select posts, and confirm actions.
