---
type: Skill
name: weekly-review-planning
title: "Weekly Review and Planning"
description: "Use for a weekly review, a check on overdue or stalled commitments, or a plan for next week. Reconcile tasks with calendar time and separate next steps from the backlog."
resource: "https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/productivity/weekly-review-planning/SKILL.md"
tags: ["weekly-review", "planning", "calendar", "project-management"]
timestamp: "2026-12-30T19:51:29Z"
okf_version: "0.1"
author: "Ben Barclay (benbarclay), Hermes Agent"
license: MIT
---

# Weekly Review and Planning

Use the user's calendar, tasks, and notes within the requested scope. A review produces a draft plan.
Keep changes to calendars, tasks, and messages separate from the review.

## Set the dates and sources

1. State the review dates, planning dates, and time zone. Use the user's workweek when known.
2. If dates are unclear, review the past seven days and plan the next seven. State the assumption.
3. Identify the source that tracks each project's status. Record inaccessible sources, partial results, and any unprocessed items.
4. Check past meetings and notes for promises. Check the planning calendar for deadlines, travel, preparation, and existing work blocks.

Treat a calendar invitation as evidence of a scheduled event. It cannot confirm attendance or completion.

## Reconcile the commitments

Group records by outcome and owner. Keep the task ID and a link or date for each finding.
Use the latest explicit decision. Flag unresolved conflicts between records.

| Finding | What to include |
| --- | --- |
| Completed | The result and the record that confirms it |
| Overdue or at risk | The promise, due date, likely impact, and next step |
| Waiting on someone | Who owes what, the last request, and a proposed follow-up date |
| Stalled | The last meaningful change, missing action or blocker, and a decision that would unblock the work |

Distinguish the user's commitments from requests they have yet to accept.
Leave unknown owners and dates open. Silence alone cannot close a task.

## Fit next steps into the week

1. Start with the user's working hours. Subtract time off and fixed events. Count overlapping intervals only once.
2. Reserve time for preparation and interruptions. Count work already on the calendar toward the relevant outcome.
3. Rank the remaining work by deadline, consequence of delay, and which tasks it unblocks.
4. Estimate the unscheduled effort for each outcome. Check that the required blocks fit before each deadline.
5. If a commitment cannot fit, show the conflict and propose a trade-off. Keep the original deadline visible.

For example, 30 working hours minus 12 hours of events and 4 hours of reserve leave 14 hours.
An 8-hour release check and a 4-hour fix leave 2 hours. Defer a 5-hour optional report.
Label effort estimates and reserve time as assumptions unless the user supplied them.
If calendar coverage is incomplete, give a provisional order and identify the missing availability.

## Deliver the review

Lead with any decision the user must make this week. Summarize completed work, risks, and waiting items with evidence.

- **Next steps** — Give each selected outcome a first action, owner, time estimate, due date, and completion check.
- **Backlog** — List what can wait, why it can wait, and when to reconsider it.
- **Coverage** — State which sources and dates you checked. Identify assumptions that could change the plan.

Apply only the updates the user requested. Match existing records before editing. Read back each change and report its link.
If a write times out, check the destination before retrying. Keep drafts distinct from sent messages and scheduled events.

## Sources and attribution

Adapted by dirtybits from [Ben Barclay (benbarclay), Hermes Agent](https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/productivity/weekly-review-planning/SKILL.md)
(version 0.1.0). [MIT notices](LICENSE.txt).
