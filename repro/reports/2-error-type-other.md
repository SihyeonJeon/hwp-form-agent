# pi: error.type is _OTHER for every failure a tool or an extension words itself

Filed as [getsentry/sentry-harness-tracing#7](https://github.com/getsentry/sentry-harness-tracing/issues/7)

### Environment

- `@sentry/pi` 0.1.0 (the latest on npm on 2026-12-25)
- pi 1.11.0, Node 24, Linux
- sentry.io, US region

### Steps to Reproduce

A tool from an extension throws `Row 99 is outside the table`.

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

Open the `execute_tool fill_cell` span of the conversation `repro-…`.

### Expected Result

A value of `error.type` that separates this failure from other kinds, or a documented way for the tool to set one.

### Actual Result

The span has status `error`, the message is kept, and `error.type` is `_OTHER`.

In our project pi works with an MCP server and an extension that blocks some calls. Of 2,165 failed tool spans, 2,158 have `_OTHER`, 5 `truncated_arguments` and 2 `tool_not_found`. Three different things share the one value: a line break in a cell value, a cell outside the table, and a call our extension blocked. A Tool Errors view grouped by `error.type` shows them as one row.

### Where it comes from

[`ERROR_TYPES`](https://github.com/getsentry/sentry-harness-tracing/blob/0.1.0/packages/pi/src/recorder.ts#L367) lists the fixed messages of pi's own failures, and [`toolCallEnd`](https://github.com/getsentry/sentry-harness-tracing/blob/0.1.0/packages/core/src/tracer.ts#L347) falls back to `_OTHER`.

Blocked calls are matched by the text `Tool execution was blocked`. An extension that returns `{ block: true, reason: "…" }`, as pi's documentation shows, replaces that text with its reason, so the call gets `_OTHER` and not `blocked`.

### Possible change

- **Let a tool name its own type.** pi keeps `details` on a result returned with `isError: true`, so a documented field such as `details.errorType` could become `error.type`.
- **Recognise a call that never ran.** In pi 1.11.0 `tool_execution_end` has `durationMs`, documented as "absent when the tool did not run". In 60 of our runs (the 40 of batch `hqb` and the 20 `v0` runs of `hqa`, saved in `runs/`) it was there for all 221 failures of a tool that ran and missing for all 90 calls our extension blocked. A failed call with no `durationMs` and no match in `ERROR_TYPES` could be `blocked`.
  <details><summary>Recount from the saved logs</summary>

  The extension starts every refusal with `거부` ("refused"). One more failed call is neither: pi did not run it, because the response was cut off.

  ```bash
  zcat runs/hqb/*/events.jsonl.gz runs/hqa/hqa-v0-*/events.jsonl.gz | jq -r 'select(.type=="tool_execution_end" and .isError) | "durationMs \(has("durationMs")), blocked \(.result.content[0].text | startswith("거부"))"' | sort | uniq -c
  ```

  </details>
- **Or document it:** `error.type` covers pi's own failures, and the message is in the span status.

Would either of the first two fit?
