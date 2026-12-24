// node bench/live.mjs --version fix2 --model claude-haiku-5-5 --form uiwang-sns [--batch NAME] : the same run as
// bench/run.mjs, printed while it happens. It starts run.mjs, reads the event log pi is writing, and prints each model
// call and each tool call when it ends, then the score run.mjs saved. It changes nothing in the run.
import { spawn } from 'node:child_process';
import { existsSync, openSync, readSync, readdirSync } from 'node:fs';
import { StringDecoder } from 'node:string_decoder';
import { parseArgs } from 'node:util';
import { ROOT, json } from './files.mjs';

const { values: a } = parseArgs({ options: Object.fromEntries(['version', 'model', 'form', 'repeat', 'batch'].map(k => [k, { type: 'string' }])) });
const batch = a.batch ?? `live${Date.now().toString(36)}`, W = Math.min(process.stdout.columns ?? 110, 130);
const gloss = `${ROOT}docs/replay/${a.form}.json`, names = existsSync(gloss) ? json(gloss) : {};
const paint = (n, t) => `\x1b[${n}m${t}\x1b[0m`, num = x => (x ?? 0).toLocaleString('en-US');
const wide = c => (/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]/.test(c) ? 2 : 1);
// Cut or pad to n terminal columns. Korean letters take two.
const fit = (t, n) => {
  let s = '', w = 0;
  for (const c of String(t ?? '').replace(/\s+/g, ' ').trim()) { if (w + wide(c) > n - 1) { s += '…'; w++; break; } s += c; w += wide(c); }
  return s + ' '.repeat(Math.max(0, n - w));
};
const t0 = Date.now(), at = () => { const s = Math.round((Date.now() - t0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
let chats = 0, cost = 0; const args = new Map();

const target = (tool, x) => {
  if (tool === 'set_cell') { const c = `${x.table},${x.row},${x.col}`; return [names[c] ?? `cell ${c}`, x.text]; }
  if (tool === 'replace_text') return ['', `${x.find} → ${x.replace}`];
  if (tool === 'form_tick_box') return ['', x.caption];
  return ['', String(x.path ?? x.out ?? '').split('/').pop()];
};

function show(e) {
  if (e.type === 'tool_execution_start') args.set(e.toolCallId, e.args ?? {});
  if (e.type === 'message_end' && e.message.role === 'assistant') {
    const u = e.message.usage ?? {}, say = e.message.content.filter(c => c.type === 'text').map(c => c.text).join(' ').trim();
    cost += u.cost?.total ?? 0;
    console.log(paint(36, `${at()}  model call ${++chats}`) + `  ${num((u.input ?? 0) + (u.cacheRead ?? 0) + (u.cacheWrite ?? 0))} tokens in, ${num(u.output)} out`);
    if (say) console.log(`      ${fit(say, W - 6).trimEnd()}`);
  }
  if (e.type === 'tool_execution_end') {
    const tool = e.toolName.replace(/^mcp__rhwp__(hwp_(doc_)?)?/, ''), [cell, text] = target(tool, args.get(e.toolCallId) ?? {});
    const out = (e.result?.content ?? []).map(c => c.text ?? '').join(' ');
    // The guard's own refusals start with this word; anything else that failed is rhwp's error.
    const state = !e.isError ? paint(32, 'ok     ') : paint(31, out.startsWith('거부') ? 'refused' : 'error  ');
    console.log(`${at()}  ${state}  ${fit(tool, 15)}${fit(cell, 29)}${fit(text, W - 60).trimEnd()}`);
  }
}

console.log(`${a.form}: ${a.version ?? 'v0'}, ${a.model}`);
const child = spawn(process.execPath, [`${ROOT}bench/run.mjs`, ...Object.entries({ ...a, batch }).flatMap(([k, v]) => [`--${k}`, v])], { stdio: ['ignore', 'ignore', 'inherit'] });
let code = null; child.on('exit', c => { code = c ?? 1; });
const root = `${ROOT}runs/${batch}`, dec = new StringDecoder('utf8'), buf = Buffer.alloc(1 << 20);
let dir, fd, rest = '';
for (;;) {
  const over = code !== null;
  dir ??= existsSync(root) ? readdirSync(root).find(d => d.includes(`-${a.version ?? 'v0'}-`) && d.endsWith(`-${a.form}-r${a.repeat ?? 1}`)) : undefined;
  if (fd === undefined && dir && existsSync(`${root}/${dir}/events.jsonl`)) fd = openSync(`${root}/${dir}/events.jsonl`);
  for (let k; fd !== undefined && (k = readSync(fd, buf)) > 0;) {
    rest += dec.write(buf.subarray(0, k)); const lines = rest.split('\n'); rest = lines.pop();
    for (const l of lines) if (/^\{"type":"(message_end|tool_execution)/.test(l)) show(JSON.parse(l));
  }
  if (over) break;
  await new Promise(r => setTimeout(r, 50));
}
if (code || !dir) { console.log(`run.mjs ended with code ${code}`); process.exit(1); }
const s = json(`${root}/${dir}/score.json`), m = json(`${root}/${dir}/run.json`);
console.log(`\n${paint(1, s.saved ? `${s.right} of ${s.required} required cells right` : 'No file saved')}${s.saved ? `, ${s.wrong_written} written wrongly` : ''}, by the answer key`);
console.log(`${Math.round(m.seconds)} s, ${chats} model calls, ${s.tool_calls} tool calls, ${s.refused} refused or failed${cost ? `, US$${cost.toFixed(4)}` : ''}`);
console.log(`Run ${dir}`);
