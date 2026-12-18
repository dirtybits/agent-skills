---
type: Skill
title: "Research Intelligence Workflows"
resource: "https://github.com/dirtybits/agent-skills/tree/main/skills/research-intelligence-workflows"
tags: ["research", "papers", "markets", "feeds", "workflow", "benchmarks"]
timestamp: "2026-12-09T22:22:58Z"
okf_version: "0.1"
name: research-intelligence-workflows
description: "Use for research that checks papers or benchmark claims, tracks RSS/Atom feeds, maintains a Markdown knowledge base, analyzes Polymarket data, or prepares a research manuscript."
version: 1.1.0
author: Hermes Agent + dirtybits
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [research, arxiv, rss, papers, knowledge-base, markets, polymarket, literature, benchmarks]
    related_skills: []
---
# Research Intelligence Workflows

## Verify a finding

- Define the question, intended use, requested output and relevant date range. For changing claims, distinguish the date of the event, the source revision and the time you retrieved it.
- Follow announcements and search results to the paper, release, dataset, market rule or source document. Read the passage or table that supports the claim. Check version history and corrections when they could change the answer. If only an abstract or excerpt is available, identify what it supports.
- Record a stable identifier and a precise location, such as a versioned arXiv ID and table, a DOI and section, a dataset commit and file, or a note path and heading. Identify which findings the authors reported, which you recalculated from their data, and which have independent evidence. Trace secondary accounts to their origin before treating them as corroboration.
- Cite the evidence alongside the finding. Identify material disagreements, gaps and uncertainty. Label your inference or recommendation. For work someone will revisit, keep the query, revision, filters and calculation needed to reproduce the result. Give the reader a path or link to any saved evidence. Check published file hashes when using them to establish which release you analyzed. [Versioned dataset downloads](https://huggingface.co/docs/huggingface_hub/guides/download)

## Find and review papers

Search arXiv by title (`ti:`), author (`au:`), abstract (`abs:`) or category (`cat:`). For an exact revision, use `id_list` with the version suffix and cite that version’s abstract page. Read the arXiv submission history for revisions or withdrawal. Follow the journal DOI or proceedings record for publication status, corrections or retractions. A preprint and its journal article may describe the same study. For repeated legacy arXiv API requests, use one connection and leave at least three seconds between requests. [arXiv API manual](https://info.arxiv.org/help/api/user-manual.html) · [API terms](https://info.arxiv.org/help/api/tou.html) · [Crossref update records](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)

Organize a review around the methods, populations or tasks that answer its question. For a systematic search, preserve databases, dates, exact queries, eligibility criteria, duplicate handling and exclusion counts. A quick literature scan can report just its scope and gaps. [PRISMA-S](https://www.prisma-statement.org/prisma-search) · [PRISMA study flow](https://www.prisma-statement.org/prisma-2020-flow-diagram)

## Check benchmark and cost claims

- Read the evaluation method before comparing headlines. Match the dataset revision, split, unit of analysis, number of tasks and attempts, and resource limits. Identify tasks used to choose the checkpoint and the held-out tasks. For repeated attempts, report uncertainty at the task level and preserve pairing across systems. For efficiency claims, say whether the result covers all attempts, successful attempts, or only tasks both systems solved. [Example of corrected runs and paired subsets](https://huggingface.co/harness-hub/Qwen3.8-27B-pi-adapted)
- When public data is available and the number matters, reproduce a reported row. Check join keys, duplicate or missing records and the denominator. For cost per success, divide spend on all measured attempts, including failures, by successes in that same cohort. Report coverage for partial billing data and an undefined ratio for zero successes.
- For agent harnesses, record the model revision, harness version, provider route, tool and reasoning settings, and cache policy. Count model requests and tool executions separately. Split input into the provider’s uncached and cache categories, counting each token once per request. Distinguish reused context, output, normalized list-price cost and actual charges. For claims about serving margins, measure reserved compute and delivery costs. [HarnessTax methods and released data](https://arxiv.org/html/2612.05657v1) · [Example provider usage fields](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)

## Monitor RSS, Atom and blogs

Store the feed URL and last successful checkpoint. Identify Atom entries by `atom:id` and RSS items by their GUID when supplied. Preserve opaque GUIDs as strings. If the feed supplies neither, use a stable permalink or document the fallback. Detect edits under an existing ID from the update time or a change in substantive content. [Atom](https://www.rfc-editor.org/rfc/rfc4287.html) · [RSS 2.0](https://www.rssboard.org/rss-specification)

For feeds that return validators, send the saved ETag with `If-None-Match`, or the modification date with `If-Modified-Since` when an ETag is unavailable. On `304`, reuse the stored feed. After a changed response, save the new checkpoint once the entries have been processed successfully. Preserve the earlier checkpoint on failure so the next poll can retry. Report new or revised items and why they matter. [HTTP conditional requests](https://www.rfc-editor.org/rfc/rfc9110.html#section-13)

## Maintain a Markdown knowledge base

Keep stable note paths, link derived summaries to their sources and cite the relevant note heading when answering. When evidence changes, update or supersede the affected claim and keep the earlier source traceable. Flag a broken link or sparse evidence where it affects the answer. [LLM Wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

Follow the target bundle’s declared schema. This repository uses an OKF 0.1-inspired profile with `timestamp` and CI checks for metadata, internal links, reserved filenames and registry consistency. Upstream OKF 0.3 uses a nonempty `type` for concepts and supports `sources`, `generated`, and `verified` for distinct provenance events. Record a verification event when someone or a process checks the claim. Preserve unfamiliar fields on read. Use `index.md` for navigation and `log.md` for dated changes where the bundle uses them. [Repository conventions](https://github.com/dirtybits/agent-skills/blob/main/KB_CONVENTIONS.md) · [Upstream OKF specification](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md)

## Research Polymarket markets

Resolve the event and specific market, read its resolution rules and status, and identify the named outcome. Keep the market condition ID and the outcome’s trading identifier separately. Use the identifier supplied for the market’s protocol version, a CTF token ID for v1 or a position ID for v2. [Market details](https://docs.polymarket.com/market-data/market-details) · [Resolution rules](https://docs.polymarket.com/concepts/resolution)

Use the CLOB order book for current bids and asks. For history, query `GET https://data-api.polymarket.com/v2/prices-history` with `token_id` and one window, such as `interval=1d`. Record the bucket width and follow the returned cursor when more pages are needed. The archived helper uses the older CLOB history route and passes a condition ID. For quotes, label best bid, best ask, midpoint or last trade, UTC observation time, source and available depth. Preserve missing sides and empty history. Describe the market-implied likelihood in light of the spread, liquidity and resolution terms. Check the resolution source for the event outcome. [Prices and order books](https://docs.polymarket.com/market-data/prices-order-books) · [API migration](https://docs.polymarket.com/changelog/predictions)

## Write a research manuscript

Tie each contribution to an experiment, table or source. Record baselines, ablations, evaluation splits, uncertainty and limitations where they support the claim. Label planned work and unverified results. Open each cited work and confirm its bibliographic record and the passage supporting the statement. Attribute reviewer comments only to an available review. Check the current venue, year and track for template, anonymity, artifact and AI-disclosure rules. [NeurIPS paper checklist](https://neurips.cc/public/guides/PaperChecklist) · [Example of year-specific author rules](https://neurips.cc/Conferences/2026/CallForPapers)

# Citations

Hermes Agent and dirtybits consolidated five former skills. Their entrypoints are preserved as `references/absorbed-packages/<name>/SKILL.original.md`, alongside their bundled resources. Resolve archived paths from the corresponding package directory. Use the current sources above for operational examples and venue requirements. [Attribution commit](https://github.com/dirtybits/agent-skills/commit/fcccab6b29f2b55606137dcbff38578ba97bb41d)

Retain each component’s attribution and license notices when reusing it. The archive credits Hermes Agent for arXiv and the LLM Wiki adaptation of Andrej Karpathy’s pattern, JulienTant and Hyaxia for the blog reader, Hermes Agent and Teknium for Polymarket, and Orchestra Research for the paper-writing material. [Archived packages](references/absorbed-packages/) · [Umbrella license](LICENSE.txt)
