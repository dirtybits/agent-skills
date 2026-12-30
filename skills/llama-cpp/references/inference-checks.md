---
type: Reference
title: "Check local generation with llama.cpp"
description: "Run a short prompt against one GGUF file. Verify the model and completion through a loopback server when needed."
resource: "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md"
tags: [llama-cpp, gguf, inference, testing, reference]
timestamp: "2026-12-30T19:51:29Z"
okf_version: "0.1"
---

# Check local generation with llama.cpp

Use a trusted local text generation model. Set `MODEL_PATH` to its GGUF file.
Check the installed commands with `--version` and `--help` before running the examples.
Use the [installation guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md) if the required backend is missing.

## Choose one interface

These examples use a 512-token context and limit the response to 16 tokens.
Adjust the context if the model requires more space. Stop if the loader reports an error.

For a base model, use a plain text completion.

```bash
llama-completion --offline -m "${MODEL_PATH:?Set MODEL_PATH}" -c 512 -n 16 \
  -p "Once upon a time"
```

For a chat model, check its template and run a single turn.

```bash
llama-cli --offline -m "${MODEL_PATH:?Set MODEL_PATH}" -c 512 -n 16 \
  --single-turn -p "Once upon a time"
```

Check for generated text beyond the prompt. A short response verifies that generation works.
For a reasoning model, allow enough output tokens to reach the final answer before evaluating its quality.

For a requested Hub download, set `HF_REPO` to the repository ID in `owner/model` format.
Set `HF_FILE` to the exact path inside the repository, including any subdirectory.
The following command can download weights and run them. Use a verified local file when a specific revision is required.

```bash
llama-cli --hf-repo "${HF_REPO:?Set HF_REPO}" --hf-file "${HF_FILE:?Set HF_FILE}" \
  -c 512 -n 16 --single-turn -p "Once upon a time"
```

## Test a local API when requested

For an isolated test, set `PORT` to an unused port in both terminals. Use the same model as above.
Start the server in the foreground in the first terminal.

```bash
llama-server --offline -m "${MODEL_PATH:?Set MODEL_PATH}" -c 512 --parallel 1 \
  --host 127.0.0.1 --port "${PORT:?Set PORT}" --alias local-check
```

When the server starts listening, check readiness in the second terminal.
If the server returns HTTP 503 while loading, repeat the check every five seconds for up to one minute.
Continue only after HTTP 200 and status `ok`. Stop on another error or timeout.

```bash
curl --fail --silent --show-error --max-time 5 \
  "http://127.0.0.1:${PORT:?Set PORT}/health"
```

Check that the model list includes the alias `local-check`. Compare the loaded path in the server log with `MODEL_PATH`.
If either check fails, stop before sending the prompt.

```bash
curl --fail --silent --show-error --max-time 5 \
  "http://127.0.0.1:${PORT:?Set PORT}/v1/models"
```

Request a short completion.

```bash
curl --fail --silent --show-error --max-time 60 \
  "http://127.0.0.1:${PORT:?Set PORT}/v1/completions" \
  -H 'Content-Type: application/json' \
  -d '{"model":"local-check","prompt":"Once upon a time","max_tokens":16,"temperature":0}'
```

Check the response model, `choices[0].text`, and `finish_reason`. An empty completion fails this check.
If the response reached the token limit, record that limit. For chat clients, also test their message format at `/v1/chat/completions`.

After the test or a failure, stop only the test server with Ctrl+C. Verify that the process exited.
Keep private prompts and access tokens out of shared logs.

See the [command-line options](https://github.com/ggml-org/llama.cpp/blob/master/tools/cli/README.md)
and [server API](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) for details.
