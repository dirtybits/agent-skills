---
type: Reference
title: "Run and compare evaluations"
description: "Use separate output directories for a setup check and a full benchmark with the LM Evaluation Harness."
resource: "https://github.com/EleutherAI/lm-evaluation-harness/blob/main/docs/interface.md"
tags: [evaluation, benchmarking, lm-eval, reference]
timestamp: "2026-12-30T18:20:51Z"
okf_version: "0.1"
---

# Run and compare evaluations

Check `lm-eval --help` and `lm-eval run --help` in the project environment.
These examples use the interface with the `run`, `ls`, and `validate` commands.
Use the matching release documentation if the installed commands differ.

## Select the adapter

| Model source | Adapter | Check before running |
| --- | --- | --- |
| Local Transformers checkpoint | `hf` | The model and tokenizer load from the intended revision. |
| Model loaded by the vLLM engine | `vllm` | Enough GPU memory is available to load the weights in the evaluation process. |
| Existing compatible endpoint | `local-completions` or `local-chat-completions` | The endpoint supports the task operation, request format, and scoring method. |

The `vllm` adapter can load a second copy of a model already being served.
For a remote endpoint, check where examples will go and how requests are charged.
Do not put credentials in recorded arguments.

## Check a single task

The example uses `arc_easy` and a local checkpoint. Task validation and evaluation
can download dataset files. Confirm the source and available resources first.

```bash
lm-eval ls tasks
lm-eval validate --tasks arc_easy
```

Stop if the task is missing or validation fails. Set `MODEL_DIR` to the checkpoint directory.
Set `RUN_DIR` to a new private directory for this model and configuration.

```bash
lm-eval run --model hf --model_args "pretrained=${MODEL_DIR:?Set MODEL_DIR}" \
  --tasks arc_easy --num_fewshot 0 --seed 42 --batch_size 1 \
  --limit 5 --output_path "${RUN_DIR:?Set RUN_DIR}/sample"
```

Check that five examples were scored. Inspect the resolved task and metric names.
If the user permits sample logging, use `--log_samples` for the small run and protect its output.
Do not report the five-example score as a benchmark.

## Measure the full task

Run the full split only when it fits the approved scope and budget.

```bash
lm-eval run --model hf --model_args "pretrained=${MODEL_DIR:?Set MODEL_DIR}" \
  --tasks arc_easy --num_fewshot 0 --seed 42 --batch_size 1 \
  --output_path "${RUN_DIR:?Set RUN_DIR}/full"
```

For a second model, select a different checkpoint and a fresh output directory.
Keep the task and scoring settings fixed. Compare counts with the expected split size
and investigate missing examples before ranking either model.

See the [LM Evaluation Harness interface](https://github.com/EleutherAI/lm-evaluation-harness/blob/main/docs/interface.md).
