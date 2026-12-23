// node bench/nametest.mjs : the tick tool under both of its names, through pi itself. A stand-in model server asks for the
// calls below; no model runs. With version all2 both names must be known to pi. Writes runs/nametest and removes it.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, rmSync } from 'node:fs';
import { ROOT } from './files.mjs';
const want = [['mcp__rhwp__hwp_open', { path: 'form.hwpx' }], ['mcp__rhwp__form_tick_box', { table: 0, row: 0, col: 1, caption: '이야기 부문' }], ['form_tick_box', { table: 0, row: 4, col: 1, caption: '일부 사용' }], ['mcp__rhwp__form_tick_box', { table: '0', row: '5', col: '1', caption: '본인 촬영' }], ['mcp__rhwp__hwp_doc_save', { docId: 'doc-1', output: 'filled.hwpx' }]];
let n = 0, listed = [];
const server = createServer((req, res) => {
  let body = ''; req.on('data', d => (body += d)).on('end', () => {
    listed = (JSON.parse(body).tools ?? []).map(t => t.function.name); res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    const chunk = (delta, finish_reason = null) => res.write(`data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', created: 1, model: 'stand-in', choices: [{ index: 0, delta, finish_reason }] })}\n\n`), w = want[n++];
    if (w) { chunk({ role: 'assistant', tool_calls: [{ index: 0, id: `c${n}`, type: 'function', function: { name: w[0], arguments: JSON.stringify(w[1]) } }] }); chunk({}, 'tool_calls'); } else { chunk({ role: 'assistant', content: 'done' }); chunk({}, 'stop'); }
    res.end('data: [DONE]\n\n');
  });
}).listen(0, '127.0.0.1');
await new Promise(r => server.on('listening', r)); const dir = `${ROOT}runs/nametest`; rmSync(dir, { recursive: true, force: true });
const env = { ...process.env, MODEL_URL: `http://127.0.0.1:${server.address().port}/v1`, MODEL_ID: 'stand-in', TIME_LIMIT: '60', SENTRY_DSN: '' };
await new Promise(r => spawn('node', [`${ROOT}bench/run.mjs`, '--version', 'all2', '--model', 'stand-in', '--form', 'farm-story', '--batch', 'nametest'], { env, stdio: 'inherit' }).on('close', r));
const calls = readFileSync(`${dir}/nametest-all2-stand-in-farm-story-r1/calls.jsonl`, 'utf8').trim().split('\n').map(l => JSON.parse(l)); let bad = 0;
for (const c of calls) console.log(c.error ? 'refused' : 'ok     ', c.tool, JSON.stringify(c.args), c['form.write.verdict'] ?? '');
console.log('tools shown to the model:', listed.join(', '));
const ticks = calls.filter(c => c.tool === 'form_tick_box'); if (ticks.length !== 3 || ticks.some(c => c.error)) bad = 1; console.log(bad ? 'FAILED' : 'passed'); rmSync(dir, { recursive: true, force: true }); server.close(); process.exit(bad);
