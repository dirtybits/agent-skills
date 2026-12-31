# Directory Update Log

## 2026-06-22
* **Update**: Adopted OKF-inspired knowledge bundle conventions for skill and reference metadata.
* **Update**: Added generated bundle and skill indexes for progressive disclosure.
* **Update**: Extended validation to check concept frontmatter, reserved files, internal links, and registry consistency.
## 2026-06-24

- Standardized authored skill licensing to MIT at the repository and per-skill package level.
- Added a full skill review report and targeted improvements for token-efficient operations, trust-first skill installation, and implementation-sized planning.
- Removed builtin/preloaded `hermes-agent` and `obsidian`; retained three local Hermes Agent + dirtybits-created umbrella skills with explicit provenance/attribution notes: `github-workflows`, `software-development-workflows`, and `research-intelligence-workflows`.
## 2026-06-30

- Added `npm-publish`, a release workflow skill for npm workspace publishing, dist-tags, 2FA, tarball smoke tests, security-guarded verification, and common npm publish/install failure modes.
## 2026-09-16

- Added `x-integration`, a Playwright-based X (Twitter) posting skill adapted from the MIT-licensed nanoclaw x-integration plugin (nanocoai/nanoclaw-skills): post, like, reply, retweet, and quote via the user's real Chrome session, with multi-account isolation and headful setup.

## 2026-12-30

- Adapted `dogfood`, `meeting-action-items`, `serving-llms-vllm`, and `evaluating-llms-harness` from the [four selected skills in PR 7](https://github.com/dirtybits/agent-skills/pull/7).
- Matched the four source packages to the [Hermes snapshot](https://github.com/NousResearch/hermes-agent/tree/f84ecd36071a83f3a56927b16643507079b74683/skills). Preserved the [Nous Research notice](https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/LICENSE) in each package and the [Orchestra Research project notice](https://github.com/Orchestra-Research/AI-Research-SKILLs/blob/773a52944ba4747a18bd4ae9ade53fff041adcbc/LICENSE) in both model skills.
- Set all four entries to `candidate-with-attribution`. The AgentVouch publishing script skips them.
- Adapted `weekly-review-planning`, `architecture-diagram`, and `llama-cpp` from the same Hermes snapshot. Set all three entries to `candidate-with-attribution`.
- Preserved the Nous Research notice in all three packages. Included the [Cocoon AI notice](https://github.com/Cocoon-AI/architecture-diagram-generator/blob/4b9087d55268c79a935105439dbcd37b630fc3f3/LICENSE) in the diagram package and the Orchestra Research project notice in `llama-cpp`.

## 2026-12-31

- Updated `github-workflows` to check upstream changes, issues, PRs, and local work before starting or resuming implementation. Recheck for overlap before pushing, opening a PR, or merging.
- Updated `simplified-technical-project` to plan one testable outcome per PR and identify dependencies and merge order.
