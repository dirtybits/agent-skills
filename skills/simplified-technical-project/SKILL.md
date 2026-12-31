---
type: Skill
name: simplified-technical-project
title: "Simplified Technical Project"
description: "Use when starting a project, planning a feature, or controlling scope. Define a minimum viable product (MVP), plan small pull requests with completion tests, and separate next steps from the backlog."
resource: "https://github.com/dirtybits/agent-skills/tree/main/skills/simplified-technical-project"
tags: ["planning", "mvp", "scope", "backlog", "pull-requests", "project-management"]
timestamp: "2026-12-31T23:48:35Z"
okf_version: "0.1"
license: MIT
---

# Simplified Technical Project

Start with one task a person needs to finish. A minimum viable product (MVP)
lets that person complete the task so you can test whether the solution helps.

## Define the first release

1. Check the request, existing work, and project decisions. Separate requirements from
   suggestions. Label assumptions that could change the scope.
2. Describe who has the problem, what starts the task, and what result the person needs.
3. Write a test for that result. Give a realistic input, the action to take, and the
   expected outcome. Identify what to observe when someone tries the product.
4. Choose the simplest way to complete the task from start to finish. Consider existing tools.
   A manual step can replace automation if it still tests the idea.
5. For each feature, ask **What fails if we leave this out?** Keep explicit requirements
   and the work needed to deliver and verify the result safely. Defer the rest.

If the requirements exceed the available time or budget, explain the conflict.
Recommend a specific cut and describe its effect. Keep the requirement until the user changes it.

## Plan one testable change at a time

For a GitHub project, use `$github-workflows` to check upstream changes, open pull requests (PRs), and local work.
Plan only the work that remains. If the current version passes the completion test, report the result and stop.

1. Start with the smallest change that delivers a useful result. Keep the implementation and its tests together.
2. For each proposed PR, name the outcome, what stays out, and a check that proves the outcome.
3. Ask whether the change can merge safely on its own. Keep one PR if splitting it would leave broken behavior.
4. Give independent outcomes separate PRs. If one change needs another, name the dependency and merge order.
   Use a stack only when reviewing the dependent change early helps.
5. When the check passes, prepare the change for review without waiting for unrelated work. Leave deferred ideas in the backlog.

For a small change, one sentence and a test can be enough. Use the project's existing delivery process.
Planning a PR does not authorize pushing code, opening the PR, or merging it.

## Keep two lists

Show the MVP and its completion test above the lists. Use the existing project plan
when available. For a discussion, keep the lists in the reply.

- **Next steps** — List the next few actions needed for this release. Put prerequisites
  first. Test the assumption most likely to change the plan as early as possible.
  Give each action an observable result. If a required step is blocked, name what
  will unblock it.
- **Backlog** — Record each deferred idea once. Explain why it can wait and what
  evidence would justify reconsidering it. Leave the list empty if nothing was deferred.

## Control changes during the build

- Apply the same scope test to new work. Fix failures that prevent the agreed result.
  A question about a feature does not add it to the release.
- Move an idea out of the backlog only when it becomes necessary or the user requests it
  for this release. When scope changes, update the completion test and both lists.
  Explain what moved and why.
- After each check, record the result and update the remaining steps. Keep failed
  or untested work open.
- When the agreed checks pass, stop adding features. Report what works and what
  you still need to learn from users. Leave the backlog for a separate decision.

## Example — Check guests in at an event

**MVP** — One volunteer uses the existing guest list on one laptop to record arrivals.

**Completion test** — Start with no arrivals. Check in one guest. Reload the list.
Try to check in the same guest again. The guest still appears as present and the count stays at one.

**Next steps**

1. Add a check-in button beside each name. Verify that only the selected guest appears as present.
2. Save attendance by guest ID. Run the completion test to verify the count after a reload.
3. Observe a volunteer using a sample list. Record where the volunteer needs help.

**First PR** — Keep the button, saved attendance, and duplicate check together. Run the completion test above.
A button that loses attendance on reload would fail the test. The volunteer trial can follow the PR.

**Backlog**

- Scan tickets. The volunteer can look up guests by name. Revisit scanning if manual lookup delays entry.

**Change during the trial** — Two guests have the same name. The volunteer cannot tell
which guest to select. Add a next step to show the existing ticket number beside each
name. Verify that the volunteer can select the right guest. Leave scanning in the backlog.
