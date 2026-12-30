---
type: Skill
name: serving-llms-vllm
title: "vLLM Serving"
description: "Use when serving a language model with vLLM, diagnosing startup or memory failures, or comparing latency and throughput. Verify the requested model and measure changes against the same workload."
resource: "https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/mlops/inference/serving-llms-vllm/SKILL.md"
tags: ["vllm", "inference", "model-serving", "performance"]
timestamp: "2026-12-30T18:20:51Z"
okf_version: "0.1"
author: "Orchestra Research"
license: MIT
---

# vLLM Serving

Start with the user's workload. Identify the model, required context length, expected concurrency,
and the response time or throughput that matters. Label any proposed target as a proposal.

## Establish the baseline

1. Find the active launch command, service definition, or container image. Check the running version and its supported flags.
2. Record the model and tokenizer revisions, chat template, weight format, GPU memory, and parallelism.
3. Check available capacity and other workloads. Preserve the working configuration and the command that restores it.
4. Try one representative request against the existing endpoint before tuning. Record the response, timing, and any failure without exposing private inputs.

A review request permits inspection. Starting a new server, restarting a shared service,
or generating load requires a matching request and available capacity. Respect the existing
network boundary. Keep tokens out of command history, logs, and reports.

## Verify serving

Use the project's existing checks or the [isolated serving example](references/serving-checks.md).
Check the requested model ID in `/v1/models`. Send one bounded request through the route the client uses.
For chat, verify the template and inspect the assistant's output. For streaming, verify that the stream finishes.

Stop before load testing if the model is wrong, generation fails, or the stream ends unexpectedly.
Check the direct server and the client route separately when a gateway is involved.
A successful direct request only verifies the server.

## Choose the next experiment

| Observation | First check | Experiment if the evidence supports it |
| --- | --- | --- |
| Startup fails while loading weights | Compare free memory with the weight format and model size. | Test a supported smaller format or distribute the weights across available GPUs. |
| Startup fails while sizing the key and value cache | Check the requested context length and cache capacity in the startup log. | Test a shorter context only if it still fits the required input and output. |
| First output takes longer under load | Compare queue time and prompt processing time at the same input length. | Reduce concurrency for queue pressure. Test prefix caching separately for repeated prefixes. |
| Output quality changes | Compare tokenizer revisions, templates, sampling settings, and truncation. | Replay the same examples with the previous configuration. |

Avoid enabling remote model code as a generic fix. Review the code and revision before any authorized use.
If changing precision, repeat the quality check on representative examples.

## Decide whether to keep a change

Change one setting at a time. Keep the prompts, output limits, cache state, concurrency,
and measurement window comparable. Separate warm-up from measured requests.

Report completed and failed requests, time to first output token in milliseconds,
and generated tokens per second across the workload. Give the sample count for each percentile.
State whether the measurements include the gateway. Separate speed per request from total throughput.

If a required check fails, stop the experiment. Restore the previous settings for the service
you changed within scope. Repeat the original request and report any remaining failure.
For a proposal, provide the rollback steps and identify what remains untested.

## Sources and attribution

Check the [server options](https://docs.vllm.ai/en/stable/cli/serve/),
[API routes](https://docs.vllm.ai/en/stable/serving/online_serving/openai_compatible_server/),
and [production metrics](https://docs.vllm.ai/en/stable/usage/metrics/) for the installed release.

Adapted by dirtybits from [Orchestra Research](https://github.com/Orchestra-Research/AI-Research-SKILLs/blob/773a52944ba4747a18bd4ae9ade53fff041adcbc/12-inference-serving/vllm/SKILL.md) via the
[Hermes Agent version 1.0.1](https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/mlops/inference/serving-llms-vllm/SKILL.md). [MIT notices](LICENSE.txt).
