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
## 2026-12-16

- Synced the full local Hermes Agent skill set into this repository: 83 new skill packages added, 3 existing skills refreshed from their local copies.
- New skills carry provenance metadata: `hermes-bundled` for packages shipped with the Hermes Agent distribution, `authored` for Hermes Agent + dirtybits-created skills. All new entries are `candidate` for AgentVouch publication until provenance and license are reviewed.
