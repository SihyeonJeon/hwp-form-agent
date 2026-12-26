# pi: a local model is shown with a 1M context window and a cost instead of the configured values

Filed as [getsentry/sentry-harness-tracing#6](https://github.com/getsentry/sentry-harness-tracing/issues/6)

### Environment

- `@sentry/pi` 0.1.0 (the latest on npm on 2026-12-25)
- pi 1.11.0, Node 24, Linux
- sentry.io, US region

### Steps to Reproduce

pi has a model on a local server, configured with `contextWindow: 32768` and every price 0. Its id is `qwen4-35b-a3b`.

Three files in one folder. `server.mjs` stands in for the model server, so no model is needed.

<details><summary><code>run.sh</code>: starts the server and one pi run</summary>

```bash
#!/bin/bash
# bash run.sh [KILL_AFTER_SECONDS] : needs pi 1.11.0, @sentry/pi 0.1.0 at $SENTRY_PI (its dist/index.mjs) and SENTRY_PI_DSN
cd "$(dirname "$0")"; export PI_CODING_AGENT_DIR=$(mktemp -d) SENTRY_PI_ENVIRONMENT=${SENTRY_PI_ENVIRONMENT:-repro}
cat > "$PI_CODING_AGENT_DIR/models.json" <<J
{"providers":{"local":{"baseUrl":"http://127.0.0.1:8099/v1","api":"openai-completions","apiKey":"none","models":[{"id":"qwen4-35b-a3b","contextWindow":32768,"maxTokens":8192,"cost":{"input":0,"output":0,"cacheRead":0,"cacheWrite":0}}]}}}
J
DELAY=${1:+60000} node server.mjs & S=$!; sleep 1
${1:+timeout -s KILL $1} pi --mode json --no-builtin-tools -e ./tool.mjs -e "$SENTRY_PI" --session-id "repro-$(date +%s)${1:+-killed}" --session-dir "$PI_CODING_AGENT_DIR/s" --model local/qwen4-35b-a3b --approve "Fill in row 99." | grep -o '"type":"[a-z_]*end"' | sort | uniq -c
kill $S
```

</details>

<details><summary><code>server.mjs</code>: an OpenAI-compatible endpoint with two fixed answers</summary>

```js
// A stand-in for a local model server: an OpenAI-compatible endpoint with two fixed answers.
// First request: call the tool fill_cell. Second request: say "done". DELAY (ms) holds back the second answer.
import { createServer } from 'node:http';
createServer((req, res) => {
  let body = ''; req.on('data', d => (body += d)).on('end', async () => {
    const { messages, model } = JSON.parse(body), second = messages.some(m => m.role === 'tool');
    if (second) await new Promise(r => setTimeout(r, +(process.env.DELAY ?? 0)));
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    const send = (delta, finish_reason = null, usage) => res.write(`data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', created: 1, model, choices: [{ index: 0, delta, finish_reason }], ...(usage ? { usage } : {}) })}\n\n`);
    if (second) { send({ role: 'assistant', content: 'done' }); send({}, 'stop', { prompt_tokens: 28000, completion_tokens: 100, total_tokens: 28100, prompt_tokens_details: { cached_tokens: 27000 } }); }
    else { send({ role: 'assistant', tool_calls: [{ index: 0, id: 'call_1', type: 'function', function: { name: 'fill_cell', arguments: '{"row":99}' } }] }); send({}, 'tool_calls', { prompt_tokens: 27000, completion_tokens: 20, total_tokens: 27020, prompt_tokens_details: { cached_tokens: 0 } }); }
    res.end('data: [DONE]\n\n');
  });
}).listen(8099, '127.0.0.1', () => console.log('listening on 8099'));
```

</details>

<details><summary><code>tool.mjs</code>: one tool that always throws</summary>

```js
// One tool that always fails with its own message.
export default pi => pi.registerTool({
  name: 'fill_cell', label: 'fill_cell', description: 'Write to a table cell', parameters: { type: 'object', properties: { row: { type: 'integer' } }, required: ['row'] },
  async execute(_id, { row }) { throw new Error(`Row ${row} is outside the table`); },
});
```

</details>

```bash
npm install -g @earendil-works/pi-coding-agent@1.11.0
npm install @sentry/pi@0.1.0
export SENTRY_PI="$PWD/node_modules/@sentry/pi/dist/index.mjs"
export SENTRY_PI_DSN=...   # a test project
bash run.sh
```

Open the second `chat` span of the conversation `repro-…`.

### Expected Result

The window and the cost configured in pi: 32,768 tokens and $0.

### Actual Result

| | Configured in pi | Shown by Sentry |
|---|---|---|
| Context window | 32,768 | `gen_ai.context.window_size` 1048576 |
| Context utilization, second call (28,000 input and 100 output tokens) | 86% | 3% (28K / 1M) |
| Cost of the first call (27,000 input tokens, none cached; 20 output) | $0 | $0.000543 |
| Cost of the second call (28,000 input tokens, 27,000 cached; 100 output) | $0 | $0.000035 |

This hid a real failure in our project. A Qwen4 35B run on llama.cpp stopped after one output token because its 32,768-token window was full: the last call had 31,322 input tokens. Its span reads "3% (31K / 1M)".

### Where it comes from

**Window.** [`requestModel`](https://github.com/getsentry/sentry-harness-tracing/blob/0.1.0/packages/pi/src/index.ts#L23) passes on the model's `provider` and `id` only. The extension sends no window, so the 1,048,576 is added after the span leaves pi. pi has the configured value as `ctx.model.contextWindow`, and `gen_ai.context.window_size` is already in `@sentry/conventions`.

**Cost.** [`usageAndCost`](https://github.com/getsentry/sentry-harness-tracing/blob/0.1.0/packages/pi/src/recorder.ts#L421) sends a cost only when `usage.cost.total > 0`. The comment there gives the reason: "Pi reports 0 for models it has no price for; Relay then prices the call itself." A model configured as free takes the same path.

### Possible change

- Send `gen_ai.context.window_size` from `ctx.model.contextWindow`.
- For the cost, two questions. Would Relay keep a reported total of 0, as the comment on [`costAttributes`](https://github.com/getsentry/sentry-harness-tracing/blob/0.1.0/packages/core/src/tracer.ts#L498) says it keeps a reported total? And how would you like to tell "free" from "no price known", since pi reports 0 for both: an option in the extension's config, or a rule such as a `baseUrl` on localhost?
