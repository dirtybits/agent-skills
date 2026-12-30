---
type: Skill
name: llama-cpp
title: "llama.cpp Inference"
description: "Use when selecting a GGUF file on Hugging Face, running local inference with llama.cpp, testing llama-server, or diagnosing model, memory, and GPU offload issues."
resource: "https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/mlops/inference/llama-cpp/SKILL.md"
tags: ["llama-cpp", "gguf", "inference", "quantization"]
timestamp: "2026-12-30T19:51:29Z"
okf_version: "0.1"
author: "Orchestra Research"
license: MIT
---

# llama.cpp Inference

Identify the task first. Model selection needs evidence about the files and the machine.
A working deployment also needs a generation check through the interface the user will use.

## Select the model

1. Record the model family, task, required context length, and number of simultaneous requests.
2. Check the installed llama.cpp build, compute backend, available memory, and free disk space.
3. Prefer a suitable local file. For a Hub search, inspect the [GGUF models](https://huggingface.co/models?library=gguf) and the candidate's model card.
4. Check the repository owner, revision, intended use, license, architecture, and chat template. Verify that the installed build supports the architecture.
5. Inspect the files at that revision. Record the exact path, quantization label, and byte size of each candidate.

A file named `mmproj-*.gguf` usually contains a multimodal projector. Look for the matching language model weights.
For a split model, verify every numbered shard of one variant. Sum the shard sizes once and load the first shard.
Keep the original filenames together. Do not combine different quantizations or revisions.

## Check memory and quality

Use file size for an initial estimate. Allow additional memory for the key and value cache, compute buffers, and other workloads.
On a machine with unified memory, count the shared pool once. On a discrete GPU, check host and device limits separately.

Compare two available quantizations of the same model when quality matters. Try the smaller file if memory is tight.
Verify the required context and quality with representative prompts before recommending a change.
Report the sizes you observed and the memory you estimated separately.

## Verify the selected file

Use the [local generation and server checks](references/inference-checks.md) for a requested run.
For a recommendation alone, give the commands and mark them untested.
Keep the model license separate from this skill's license. Confirm access terms and download size before fetching weights.

| Symptom | Check first | Next step |
| --- | --- | --- |
| The loader rejects the file | File size, checksum, shard list, architecture, and build version | Replace an incomplete file or select a compatible build. |
| Memory runs out during loading | Free device memory and the layers assigned to the GPU | Reduce GPU offload if host memory permits. Otherwise test a smaller file. |
| Memory runs out as context grows | Context length, parallel slots, and cache allocation | Reduce one setting while keeping the required workload in view. |
| Output is empty or incoherent | Task, template, stop conditions, and output limit | Compare a short prompt with the model card's example. |

Change one setting per run. Keep the input, output limit, and sampling settings comparable.
Record the actual backend, offloaded layers, context, peak memory if measured, and generated tokens per second.
Separate prompt processing from generation. Flag any requirement the test did not cover.

## Sources and attribution

Check the installed release against the [llama.cpp guide](https://github.com/ggml-org/llama.cpp)
and [Hugging Face GGUF instructions](https://huggingface.co/docs/hub/gguf-llamacpp).

Adapted by dirtybits from [Orchestra Research](https://github.com/Orchestra-Research/AI-Research-SKILLs/blob/773a52944ba4747a18bd4ae9ade53fff041adcbc/12-inference-serving/llama-cpp/SKILL.md) via the
[Hermes Agent version 2.1.2](https://github.com/NousResearch/hermes-agent/blob/f84ecd36071a83f3a56927b16643507079b74683/skills/mlops/inference/llama-cpp/SKILL.md). [MIT notices](LICENSE.txt).
