---
type: Skill
name: evaluating-llms-harness
title: "Language Model Evaluation Harness"
description: "Use EleutherAI’s LM Evaluation Harness to benchmark language model quality, compare models or checkpoints, and investigate score changes. Check the task, model interface, and scoring settings before comparing runs."
resource: "https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/mlops/evaluation/evaluating-llms-harness/SKILL.md"
tags: ["evaluation", "benchmarking", "lm-eval", "model-quality"]
timestamp: "2026-12-30T18:20:51Z"
okf_version: "0.1"
author: "Orchestra Research"
license: MIT
---

# Language Model Evaluation Harness

Start with the decision the scores should inform. Name the tasks and the metric for each task.
State which direction indicates improvement. Measure serving speed separately from task quality.

## Define comparable runs

1. Record the harness version, model and tokenizer revisions, dataset revision, task configuration, and split.
2. Keep the prompt format, chat template, examples per prompt, random seeds, decoding settings, and output filters constant.
3. Check the task's requested operation. Match it to the model interface before allocating hardware.
4. Record the adapter, precision, batch size, context limit, and device allocation. Change only the factor under study.
5. Estimate the examples, token use, time, and cost when possible. Respect the user's limits on remote data, downloads, and compute.

| Task operation | Required capability |
| --- | --- |
| `generate_until` | Generate text and honor the stop conditions. |
| `loglikelihood` | Score a supplied continuation given a prompt. |
| `loglikelihood_rolling` | Score a sequence across successive context windows. |

A chat response alone cannot establish that a provider can score continuations.
For multiple-choice tasks, check how the task ranks the answer choices.
If the interface lacks a required operation, report the mismatch before running the task.

## Test the setup before measuring quality

Use the [example commands](references/evaluation-runs.md) with the installed command-line interface.
Validate the task and run a small sample. Inspect one rendered prompt, target, model output or score,
and the value that the metric consumes. Check for truncation and an unintended second chat template.

Keep sample results separate from full results. Stop if examples are missing, the answer parser
rejects valid answers, or the evaluator exceeds the approved budget. Do not enable arbitrary code
execution to get past a task warning. Use an approved isolated environment for tasks that run generated code.

## Compare the evidence

- Match task versions, splits, example counts, prompt settings, and metric names before calculating a difference.
  Compare raw accuracy and length-normalized accuracy separately.
- For each task, report the baseline, candidate, difference, number of examples scored, and any reported uncertainty.
  Name missing or failed tasks. Never replace a missing score with zero.
- For example, a change from 72% to 75% adds 3 percentage points. Check the paired examples or repeated runs
  before treating a small difference as reliable.
- If an overall score is needed, state how the tasks are weighted. Explain any excluded results.

Keep the run configuration, sanitized command, result location, and exit status together.
Save individual prompts or outputs only when the user permits retaining that data.
Conclude with the supported decision and the largest remaining uncertainty.

## Sources and attribution

See EleutherAI's [command reference](https://github.com/EleutherAI/lm-evaluation-harness/blob/main/docs/interface.md),
[model operations](https://github.com/EleutherAI/lm-evaluation-harness/blob/main/docs/model_guide.md),
and [API adapters](https://github.com/EleutherAI/lm-evaluation-harness/blob/main/docs/API_guide.md).

Adapted by dirtybits from [Orchestra Research](https://github.com/Orchestra-Research/AI-Research-SKILLs/blob/773a52944ba4747a18bd4ae9ade53fff041adcbc/11-evaluation/lm-evaluation-harness/SKILL.md) via the
[Hermes Agent version 1.0.1](https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/mlops/evaluation/evaluating-llms-harness/SKILL.md). [MIT notices](LICENSE.txt).
