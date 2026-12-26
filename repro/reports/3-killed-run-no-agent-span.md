# pi: a run that is killed has chat and tool spans but no invoke_agent span

Filed as [getsentry/sentry-harness-tracing#8](https://github.com/getsentry/sentry-harness-tracing/issues/8)

### Environment

- `@sentry/pi` 0.1.0 (the latest on npm on 2026-12-25)
- pi 1.11.0, Node 24, Linux
- sentry.io, US region

### Steps to Reproduce

pi gets SIGKILL while it waits for the model's second answer.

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
bash run.sh      # runs to the end
bash run.sh 8    # the second answer is held back; pi gets SIGKILL after 8 seconds
```

Compare the spans of the two conversations, `repro-…` and `repro-…-killed`.

### Expected Result

Something in Sentry that says the second run started and did not finish.

### Actual Result

| Spans | `run.sh` | `run.sh 8` |
|---|---|---|
| `invoke_agent` | 1 | 0 |
| `chat` | 2 | 1 |
| `execute_tool` | 1 | 1 |

The killed run is missing from every count of agent runs, and from any monitor that counts agent spans. Nothing in its trace says it was cut off.

In our batches `hqa` and `hqb`, 6 of 85 traces have model and tool spans and no agent span (`sentry/exports/`). None of these runs ended by itself: one was stopped by our 900-second limit, and five were cut off when their sandbox stopped.

<details><summary>Recount from the saved spans</summary>

```bash
zcat sentry/exports/hqa.json.gz sentry/exports/hqb.json.gz | jq '.spans | [.[][] | .trace] - [.invoke_agent[].trace] | unique | length'
```

It prints 1 for `hqa` and 5 for `hqb`. `runs/excluded.json` lists the five that were cut off, and `runs/hqb/hqb-all3-q4-uiwang-sns-r1/run.json` is the one stopped at the limit.

</details>

### Where it comes from

[`turnStart`](https://github.com/getsentry/sentry-harness-tracing/blob/0.1.0/packages/core/src/tracer.ts#L199) opens the `invoke_agent` span and `turnEnd` ends it, and a span is sent once it has ended. The model and tool spans that ended before the kill have been sent; the agent span has not.

### Possible change

A process that gets SIGKILL can't send anything more, so the record has to leave earlier:

- **Send something small when a run starts**, such as a log line with `gen_ai.conversation.id`, so that a started run can be counted.
- **Or document it:** a killed run has no agent span, and conversations with `chat` spans and no `invoke_agent` span are the ones to look for.

Is there already a way in Sentry to list those conversations?
