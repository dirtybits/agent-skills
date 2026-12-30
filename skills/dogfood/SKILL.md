---
type: Skill
name: dogfood
title: "Web Application QA"
description: "Use for exploratory testing of a web application in a browser. Follow a user task, reproduce defects, and report their impact with steps, expected behavior, and redacted evidence."
resource: "https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/software-development/dogfood/SKILL.md"
tags: ["qa", "testing", "browser", "web", "dogfood"]
timestamp: "2026-12-30T18:20:51Z"
okf_version: "0.1"
author: "Teknium (teknium1), Hermes Agent"
license: MIT
---

# Web Application QA

Start with a task the user needs to complete. Define the starting state and the visible result
that proves completion. Use a project test, requirement, or user instruction for the expected result.

## Set the scope

- Identify the site, environment, build if known, user role, and requested flows.
  Record the browser and viewport for layout issues.
- Use available browser tools and synthetic test data. Keep credentials and personal data out of screenshots and logs.
- Before a purchase, deletion, public post, invitation, or other lasting change, check the user's authorization.
  If the action exceeds it, stop that flow before submission. Continue independent checks.

## Exercise each flow

1. Complete the normal path first. Verify the final state, including persistence after reload when the task requires it.
2. Change one condition at a time. Choose relevant cases such as an empty list, invalid input, or a narrow viewport.
3. Try to recover from an error. Check whether the user can correct the input without losing valid work.
4. Reproduce a failure from a known starting state when safe. Record how often it occurs and which condition triggers it.
5. Capture the smallest useful evidence. Associate any console error with the action that produced it.
   A warning alone does not establish user impact.

If a retry could duplicate a transaction, inspect the existing result first.
If you cannot verify the result, report it as unknown. Avoid repeating the transaction.

## Rank and report findings

Group repeated symptoms of one defect. Rank by the effect on the user.
Keep observed behavior separate from a suspected cause or design preference.

| Severity | User impact |
| --- | --- |
| Critical | The action causes data loss or makes the application unusable. |
| High | A core task fails and the user has no practical alternative. |
| Medium | The task requires a workaround or loses part of its functionality. |
| Low | A presentation or wording issue leaves the task usable. |

For example, a clipped label is a minor issue if the action remains clear.
If the same layout hides the only Save button on mobile, report the blocked save as the defect.

Use the [report template](assets/report.md) for a written report. For a short review,
give the same evidence in the reply. Separate passed, failed, blocked, and untested flows.
If no defect appeared, state what you tested and which conditions remain unverified.

## Sources and attribution

Adapted by dirtybits from [Teknium (teknium1), Hermes Agent](https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/software-development/dogfood/SKILL.md)
(version 1.0.0). [MIT notices](LICENSE.txt).
