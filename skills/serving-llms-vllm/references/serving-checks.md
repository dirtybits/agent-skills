---
type: Reference
title: "Check a vLLM server with a small workload"
description: "Verify model selection and generation before comparing two serving configurations."
resource: "https://docs.vllm.ai/en/stable/cli/bench/serve/"
tags: [vllm, inference, testing, reference]
timestamp: "2026-12-30T18:20:51Z"
okf_version: "0.1"
---

# Check a vLLM server with a small workload

Use an existing authorized test server when possible. Follow its authentication and routing rules.
The example below uses a dedicated loopback port and a local text generation model that supports completions.
Check the installed flags with `vllm serve --help` and `vllm bench serve --help`.

## Start an isolated server only when needed

Set `MODEL_DIR` to the approved local model directory and `PORT` to an unused port.
Use the same values in both terminals. Run the server in the foreground in the first terminal.

```bash
vllm serve "${MODEL_DIR:?Set MODEL_DIR}" \
  --host 127.0.0.1 --port "${PORT:?Set PORT}" --served-model-name test-model
```

Wait for startup to finish within the project's time limit. If startup fails, keep the first
relevant error and stop. Avoid starting another copy on the same GPU.

## Verify one completion

In the second terminal, inspect the model list. Continue only if the list includes `test-model`.

```bash
curl --fail --silent --show-error --max-time 10 \
  "http://127.0.0.1:${PORT:?Set PORT}/v1/models"
```

Send one short request. The example timeout limits the client wait to 60 seconds.

```bash
curl --fail --silent --show-error --max-time 60 \
  "http://127.0.0.1:${PORT:?Set PORT}/v1/completions" \
  -H 'Content-Type: application/json' \
  -d '{"model":"test-model","prompt":"The capital of France is","max_tokens":16,"temperature":0}'
```

Check the response model, generated text, and finish reason. An HTTP success with empty text
does not pass this check. For a chat application, also test its normal message format
at `/v1/chat/completions` before drawing conclusions about chat.

## Run an authorized performance check

This example requests eight synthetic prompts with one request in flight.
Allow for any extra readiness or warm-up requests the installed benchmark sends.

```bash
vllm bench serve --backend openai --model test-model \
  --base-url "http://127.0.0.1:${PORT:?Set PORT}" \
  --tokenizer "${MODEL_DIR:?Set MODEL_DIR}" --dataset-name random \
  --random-input-len 128 --random-output-len 32 \
  --num-prompts 8 --max-concurrency 1 --seed 42
```

Check the actual token counts and failures. This small run checks the setup.
For a performance decision, repeat a representative workload under both configurations.
Include the same long prompts, concurrency, and cache conditions in each run.
Stop only the test server you started and verify that it released the port.

See the [vLLM benchmark options](https://docs.vllm.ai/en/stable/cli/bench/serve/).
