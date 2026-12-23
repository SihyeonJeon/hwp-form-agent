// node bench/pacetest.mjs : RATE_PER_DAY against a stand-in model server that always asks for one more tool call.
// With a limit of 3, exactly 3 requests may arrive, and a second run may not start. Writes runs/pacetest and removes it.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { ROOT } from './files.mjs';

let arrived = 0;
const server = createServer((req, res) => {
  req.resume().on('end', () => {
    arrived++; res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    const chunk = (delta, finish_reason = null) => res.write(`data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', created: 1, model: 'stand-in', choices: [{ index: 0, delta, finish_reason }] })}\n\n`);
    if (arrived > 8) { chunk({ role: 'assistant', content: 'done' }); chunk({}, 'stop'); } else { chunk({ role: 'assistant', tool_calls: [{ index: 0, id: `c${arrived}`, type: 'function', function: { name: 'mcp__rhwp__hwp_open', arguments: '{"path":"form.hwp"}' } }] }); chunk({}, 'tool_calls'); }
    res.end('data: [DONE]\n\n');
  });
}).listen(0, '127.0.0.1');
await new Promise(r => server.on('listening', r));
rmSync(`${ROOT}runs/pacetest`, { recursive: true, force: true }); // left by a test that was cut off
const log = `${ROOT}runs/requests.jsonl`, kept = existsSync(log); if (kept) renameSync(log, `${log}.kept`);
const env = { ...process.env, MODEL_URL: `http://127.0.0.1:${server.address().port}/v1`, MODEL_KEY: 'made-up', MODEL_ID: 'stand-in', RATE_PER_DAY: '3', TIME_LIMIT: '60', SENTRY_DSN: '' };
const run = repeat => new Promise(r => { let err = ''; const p = spawn('node', [`${ROOT}bench/run.mjs`, '--model', 'stand-in', '--form', 'moleg-law', '--batch', 'pacetest', '--repeat', repeat], { env, stdio: ['ignore', 'ignore', 'pipe'] }); p.stderr.on('data', d => (err += d)); p.on('close', code => r({ code, err })); });
const first = await run('1'), afterFirst = arrived, second = await run('2'), lines = readFileSync(log, 'utf8').trim().split('\n').map(l => JSON.parse(l).type);
const ok = afterFirst === 3 && arrived === 3 && second.code !== 0 && /RATE_PER_DAY reached/.test(second.err);
console.log(`limit 3: ${afterFirst} requests arrived in the first run (exit ${first.code}), ${arrived} after a second start (exit ${second.code}). Log: ${lines.filter(t => t === 'request').length} request, ${lines.filter(t => t === 'day_limit').length} day_limit. ${ok ? 'passed' : 'FAILED'}`);
rmSync(`${ROOT}runs/pacetest`, { recursive: true, force: true }); rmSync(log); if (kept) renameSync(`${log}.kept`, log); server.close(); process.exit(ok ? 0 : 1);
