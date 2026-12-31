---
type: Skill
title: "GitHub Workflows"
resource: "https://github.com/dirtybits/agent-skills/tree/main/skills/github-workflows"
tags: ["github", "git", "pull-requests", "stacked-prs", "worktrees", "ci", "workflow"]
timestamp: "2026-12-31T23:48:35Z"
okf_version: "0.1"
name: github-workflows
description: "Use before starting or resuming work in a GitHub repository to check upstream changes and overlapping work. Also use for authentication, issues, pull requests, stacked PRs, reviews, CI, merges, releases, and API fallbacks."
version: 1.2.0
author: Hermes Agent + dirtybits
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [github, git, pull-requests, stacked-prs, worktrees, issues, code-review, ci, auth, repositories]
    related_skills: [simplified-technical-project, multi-agent-worktree-discipline]
---
# GitHub Workflows

Prefer the authenticated `gh` CLI. If needed, use Git and the GitHub REST or GraphQL API with authorized credentials.
Check the active account and target repository before making changes. Keep credentials out of logs and replies.

## Check for existing work before editing

Run this check before starting or resuming implementation, even if the user has not requested a pull request (PR).
Start with the requested behavior, likely files, and any issue number.

1. **Identify the target.** Run `git remote -v` and `git status --short --branch`. Confirm the receiving repository and base branch.
   For a fork, distinguish the upstream repository from the push destination. For a stack, check the parent branch.
2. **Check local work.** Run `git branch -vv` and `git worktree list`. Inspect related commits and uncommitted changes in relevant worktrees.
   If multiple agents or worktrees are active, use `$multi-agent-worktree-discipline`. Preserve other people's edits.
3. **Fetch the base.** Run `git fetch REMOTE BASE` with the confirmed remote and branch. On success, record `git rev-parse FETCH_HEAD`.
   Inspect recent commits. Use `git log --oneline HEAD..FETCH_HEAD` to find upstream commits missing from the current branch.
   Leave the current checkout intact during this check.
4. **Check GitHub.** Search related issues, open PRs including drafts, and recently merged PRs in the receiving repository.
   Search by behavior, component, and issue number. Inspect the changed files and actual diff of likely matches.
   Different titles can describe the same fix. Two edits to one file can be independent.

Use the receiving repository's `OWNER/REPO` and the matching PR number `N` in these commands.
Expand limited results when relevant work may be missing. Omit `--name-only` to inspect the patch.

```bash
gh issue list --repo OWNER/REPO --state open
gh pr list --repo OWNER/REPO --state open --json number,title,isDraft,baseRefName,headRefName,url
gh pr list --repo OWNER/REPO --state merged --limit 20
gh pr diff N --repo OWNER/REPO --name-only
```

| Finding | Action |
| --- | --- |
| Already on the base | Verify the requested behavior there. Skip work that already passes. |
| An active PR or local change covers it | Identify the PR or worktree. Avoid a duplicate. Extend that work only within the user's request. |
| Partial overlap | Keep only the missing behavior and its tests in the new change. |
| Dependency or conflict | Name the affected paths, owner if known, and merge order. Continue independent work. |
| No relevant overlap | Proceed from the verified base or continue the existing branch. |

If a check fails, say what remains unverified. Try another available source. Continue work that does not depend on the result.
Keep the report brief. Cite the relevant PR, commit, or worktree when it changes the plan.

## Deliver one change

1. Keep one testable outcome per PR. Start new branches from the verified base. Use focused, conventional commits.
2. Run the smallest test that proves the change. Run the repository's required checks and inspect the diff for unrelated edits.
3. **Before pushing or opening a PR**, refresh the base and check for new or updated overlapping work.
   Compare the actual changed paths and behavior with the latest commits and PRs. Recheck affected tests if the base changed.
4. When authorized, push the first reviewable change promptly. Reuse the branch's existing PR or open one for the change.
   Choose a draft when early visibility helps others coordinate. Keep unrelated work separate. Stack only dependent changes.
5. Monitor CI and review feedback on the current commit. Address blocking findings and verify each fix.
6. **Before merging**, repeat the overlap check. Verify the current base, PR head, required checks, approvals, and mergeability.
   If the head changed, review the new diff. Merge only when authorized and repository requirements pass.
7. Verify the remote result and report the commit or PR URL. After a merge, fetch the updated base before starting the next change.
   If permissions block delivery, preserve the local work and report the failed operation.

## GitHub operations

### Auth and credentials

- `gh auth status` is the fastest readiness check, but success does not guarantee push/fork/createPullRequest scopes.
- For REST fallback, extract `GITHUB_TOKEN` from the environment, Hermes `.env`, or git credentials only for the current command context; avoid printing secrets.
- If direct push returns 403 or fork creation says `Resource not accessible by personal access token`, diagnose scopes instead of retrying blindly.

### Repository management

- For clone/fork/create/release operations, identify the canonical remote and whether the user has write access before modifying remotes.
- When creating repos, set visibility intentionally and initialize README/license/gitignore only when requested or obviously appropriate.
- For releases, verify tags and generated artifacts locally before calling the GitHub release API.

### Issues

- Search before creating.
- Issue bodies should include observed behavior, expected behavior, reproduction, environment, and evidence.
- Triage actions (labels, assignees, milestones) are side effects; verify the target issue number and repository first.

### Pull requests and CI

- PR bodies should include Summary and Test Plan. Mention closing issues only when semantically correct.
- Before telling the user to run `gh pr create --body-file /tmp/pr-body.md` or similar, actually write the referenced title/body files to `/tmp` and verify they exist. Prefer `/tmp/pr-title.txt` plus `/tmp/pr-body.md` so the final command can be copy-pasted without missing-file errors.
- If `gh pr create` fails with `GraphQL: Resource not accessible by personal access token (createPullRequest)` or REST PR creation returns `403 Resource not accessible by personal access token`, diagnose token scope/source before retrying. Check whether `GH_TOKEN`, `GITHUB_TOKEN`, `GH_ENTERPRISE_TOKEN`, or `GITHUB_ENTERPRISE_TOKEN` are set; those environment tokens can shadow stored `gh` credentials. Also check `gh auth status -h github.com` and repo permission with `gh repo view OWNER/REPO --json viewerPermission,viewerCanAdminister`.
- For headless `gh` repair, have the user run `unset GH_TOKEN GITHUB_TOKEN GH_ENTERPRISE_TOKEN GITHUB_ENTERPRISE_TOKEN`, then `gh auth refresh -h github.com -s repo` or `gh auth login -h github.com -p ssh -s repo --web --clipboard`; the device-code URL can be opened on their local machine while the Linux session waits. For PAT repair, classic PAT needs `repo`; fine-grained PAT needs repository access plus `Contents: read/write`, `Pull requests: read/write`, and `Metadata: read`.
- If `gh pr create` remains blocked but SSH auth works, push the branch over SSH (`git push -u git@github.com:OWNER/REPO.git BRANCH`) and leave the direct GitHub PR creation URL plus the already-written `/tmp/pr-title.txt` and `/tmp/pr-body.md` as the manual finish path.
- If CI fails, inspect failed logs before patching; do not guess from the check name alone.
- If `gh auth status` shows the right user/permissions but `git push` returns 403, treat it as a git credential-helper/token-path mismatch rather than a repository permission fact. Verify with `gh repo view --json viewerPermission`, then either run `gh auth setup-git`, push over SSH if configured, or use a temporary `GIT_ASKPASS`/extraheader flow that sources `gh auth token`; never print the token, and still report the exact push blocker if it remains.

### Stacked pull requests

Use a stack when each change depends on the one below it. Keep unrelated work separate. GitHub requires all branches in the same repository.

1. **Map the dependencies.** Start at the trunk, usually `main`. Each higher PR targets the head branch of the PR below it. Check the current base, head and commit of each PR. Review each layer against its own base with `git diff BASE...HEAD` using the verified commits.
2. **Check GitHub membership.** A chain of base branches alone does not prove GitHub linked the PRs. Look for the stack map on GitHub or query the GraphQL `stack` field. If the field is unavailable, report membership as unverified. For a locally tracked stack, inspect `gh stack view`.
3. **Publish within scope.** For one dependent draft, use `gh pr create --draft --base PARENT_BRANCH --head CHILD_BRANCH`. For an authorized stack, check `gh extension list` and the installed command help. The extension is `github/gh-stack`. GitHub also supports linking through the website.
4. **Start a new stack when authorized.** For example, `gh stack init --base main feature-api` creates or adopts the bottom branch and enables Git to reuse conflict resolutions. Use `gh stack add feature-ui` for the dependent layer. Check `gh stack view` and the draft settings before submitting.
5. **Link existing PRs only when requested.** For example, `gh stack link 10 20 30` lists PRs from bottom to top. Check the proposed order and bases first. Linking can retarget PRs and trigger checks. Branch arguments can also push code and open PRs. Confirm the resulting stack URL, order, bases, draft states and checks.
6. **Check the full effect before updating or merging.** `gh stack submit` pushes branches and creates or updates the PRs and their stack. `gh stack sync` can rebase and push them. Check the trunk rules and CI for every linked layer. Merging through a middle or top PR includes the lower PRs. Confirm authorization for every affected PR. After a partial merge, recheck the remaining bases, commit IDs and checks before continuing.

### Code review

- Review diffs, not vibes: `gh pr diff`, changed files, test impact, security implications, and backwards compatibility.
- Inline comments should be precise, actionable, and tied to a file/line when possible.
- Pre-commit reviews should run local quality gates and fix obvious issues before involving maintainers.

### Ordering multiple open PRs

When asked to determine a merge order for a repo's open PRs, ground the answer in both GitHub state and local mergeability rather than only titles:

1. List open PRs with `gh pr list --json number,title,headRefName,baseRefName,isDraft,mergeStateStatus,statusCheckRollup,body,url` and note draft/WIP language, failing/pending checks, and whether checks are stale or current.
2. Check the current head and base commits. For a stack, follow the dependency order above. Fetch missing commits without pruning refs. Check ancestry with `git merge-base --is-ancestor BASE HEAD` and list changes with `git diff --name-only BASE...HEAD`.
3. Test mergeability with `git merge-tree --write-tree BASE HEAD` when available. Otherwise, use an isolated worktree at the verified base. Record any conflicting paths. Keep the user's working files intact.
4. If the ordering depends on stacked docs or shared files, test likely sequences in the temp worktree. Report which sequence creates conflicts and which files need rebasing.
5. Prioritize merge order by: unblockers/safety/protocol correctness first, small correctness fixes before large feature surfaces, observability after correctness, and explicitly WIP/product-decision PRs last/hold even if they are technically mergeable.
6. Final output should separate "merge now", "rebase/fix then merge", "feature after hardening", and "hold" when applicable, with exact PR numbers, URLs, check/merge status, and conflict file paths. Do not merge unless the user explicitly asked for merging.

### Codebase inspection

- Use language/LOC summaries (for example `pygount`) to size the repo and find dominant stacks before planning broad changes.
- Treat generated/vendor directories as noise unless the task specifically targets them.

## Preserved Detail

Former standalone skill packages are preserved under `references/absorbed-packages/<skill-name>/` with their original relative layout. When following one of those recipes, treat that directory as the old skill root so its `references/`, `templates/`, and `scripts/` paths still resolve.

## Verification Checklist

- [ ] Repository and `OWNER/REPO` confirmed.
- [ ] Auth method confirmed without exposing secrets.
- [ ] Upstream changes, issues, PRs, local branches, and worktrees checked before implementation. Coverage gaps identified.
- [ ] New overlap checked before pushing, opening a PR, or merging. Required checks verified for the current commit.
- [ ] Local changes are on a branch with a clean, focused diff.
- [ ] Tests or CI status checked with real command output.
- [ ] Final response includes exact URLs, issue/PR numbers, or the blocker command/error.

## Provenance and Attribution

This is a local Hermes Agent + dirtybits-created umbrella skill from Andy/dirtybits' Hermes environment. A 2026-06-25 provenance spike found no exact public web/GitHub/Hermes-repo match for `name: github-workflows`.

It consolidates older local GitHub workflow skills under `references/absorbed-packages/`. Preserve each absorbed package's original frontmatter, author, license, and attribution when redistributing. Notable adapted source: `requesting-code-review` cites `obra/superpowers + MorAlekss`.

## Citations

- [Fetch a branch and inspect the fetched commit](https://git-scm.com/docs/git-fetch)
- [List local worktrees](https://git-scm.com/docs/git-worktree)
- [List pull requests](https://cli.github.com/manual/gh_pr_list) and [inspect their diffs](https://cli.github.com/manual/gh_pr_diff)
- [GitHub stack structure, checks and merge behavior](https://docs.github.com/en/pull-requests/get-started/about-stacked-prs)
- [GitHub stack quickstart](https://docs.github.com/en/pull-requests/get-started/stacked-prs-quickstart)
- [GitHub CLI stack commands and side effects](https://docs.github.com/en/pull-requests/reference/stacked-prs-cli-commands)
