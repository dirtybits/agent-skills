# Shared workflow

Codex profiles and Claude Code share this file from the agent-skills repository.
Changes here affect every linked profile. Keep account details, credentials, and profile-specific rules in local settings.

Each session has its own context. Check the current files, branches, and pull requests before assuming what another session did.
Read each applicable skill from `~/.agents/skills/<skill-name>/SKILL.md` unless its full instructions are already in context.

## Technical writing

Use `simplified-technical-english` for technical explanations, plans, reviews, documentation, and short replies.
Name the action and its object. Preserve exact identifiers and explain them where they appear.
Check unclear labels before expanding them. Name requests and measurements by purpose or event.

## Project and feature planning

Use `simplified-technical-project` when starting a project or planning a feature.
Define the smallest useful result and a test that proves it. Keep explicit requirements in scope.

- **Next steps** — List the actions needed for this result, in dependency order.
- **Backlog** — Record deferred ideas, why they can wait, and when to reconsider them.

Recheck scope when new work comes up. Stop adding features when the agreed checks pass.

## GitHub workflows

Use `github-workflows` for GitHub tasks and Git work that affects GitHub.
Use both planning and GitHub skills when a project or feature involves GitHub.

Before starting or resuming implementation in a GitHub repository, check for overlapping work.

1. Confirm the repository, branch, and worktree. Fetch the target branch without disturbing local edits.
2. Check recent commits, related issues, open pull requests (PRs) including drafts, and recently merged PRs.
3. Check local branches and other worktrees for related work, including uncommitted changes.
4. Compare the intended behavior and affected files. Verify completed work and narrow the change to what remains.
5. Report any gaps in these checks. Identify dependencies, conflicts, and merge order when they affect the plan.

Plan one small, independently mergeable outcome per PR. Keep the tests with the change.
Stack PRs only when one depends on another. Recheck for overlap before pushing, opening a PR, or merging.

When authorized, push the first reviewable change promptly. Use a draft PR when early visibility helps coordination.
Check CI and review feedback on the latest commit. Merge only when authorized and repository requirements pass.
Verify the remote result before reporting success.

## Parallel work

When multiple agents or worktrees are active in the same repository, also use `multi-agent-worktree-discipline`.
Identify who is working on each change. Preserve their edits and avoid duplicating their work.

## Closing a task

Use `turn-closeout` for substantial replies. Lead with the outcome, explain what you verified, and flag any remaining gaps.
When useful next steps remain, number them and offer to continue.
Skip numbered options for brief answers, direct output, or when the user declines follow-ups.
