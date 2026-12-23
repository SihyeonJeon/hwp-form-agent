// node bench/samerequests.mjs OTHER_CHECKOUT [VERSION] : does a version of the agent ask the model the same thing in both checkouts?
// A stand-in model server plays the same calls to this checkout and to the other one, through pi itself, and keeps every
// request body it gets. No model runs. Both need tracing/node_modules. Writes runs/samerequests-* and removes them.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { rmSync } from 'node:fs';
import { ROOT, json } from './files.mjs';
const [other, version = 'v0'] = process.argv.slice(2), roots = [ROOT, `${other.replace(/\/$/, '')}/`], T = (name, args) => [`mcp__rhwp__${name}`, args], doc = { docId: 'doc-1' };
const FORMS = { 'moleg-law': [3, 1], 'youth-region': [0, 0] };
const script = ext => ([row, col]) => [[T('hwp_open', { path: `form.${ext}` })], [T('hwp_doc_text', doc)], [T('hwp_doc_tables', doc)], [T('hwp_doc_set_cell', { ...doc, table: 0, row, col, text: '김예시' }), T('hwp_doc_set_cell', { ...doc, table: 99, row: 0, col: 0, text: 'x' })],
  [T('hwp_doc_replace_text', { ...doc, find: '없는말', replace: 'x' })], [T('hwp_doc_save', { ...doc, output: `filled.${ext}` })], [T('hwp_close', doc)]];
async function play(root, form) {
  const ext = json(`${root}forms/forms.json`)[form].file.split('.').pop(), calls = script(ext)(FORMS[form]), seen = []; let n = 0;
  const server = createServer((req, res) => { let body = ''; req.on('data', d => (body += d)).on('end', () => {
    seen.push(body); res.writeHead(200, { 'Content-Type': 'text/event-stream' }); const w = calls[n++];
    const chunk = (delta, finish_reason = null) => res.write(`data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', created: 1, model: 'stand-in', choices: [{ index: 0, delta, finish_reason }] })}\n\n`);
    if (w) { chunk({ role: 'assistant', tool_calls: w.map(([f, a], index) => ({ index, id: `c${n}_${index}`, type: 'function', function: { name: f, arguments: JSON.stringify(a) } })) }); chunk({}, 'tool_calls'); } else { chunk({ role: 'assistant', content: '다 했습니다.' }); chunk({}, 'stop'); }
    res.end('data: [DONE]\n\n');
  }); }).listen(0, '127.0.0.1');
  await new Promise(r => server.on('listening', r)); const batch = `samerequests-${form}`, out = `${root}runs/${batch}`; rmSync(out, { recursive: true, force: true });
  const env = { ...process.env, MODEL_URL: `http://127.0.0.1:${server.address().port}/v1`, MODEL_ID: 'stand-in', TIME_LIMIT: '60', SENTRY_DSN: '' }; delete env.MODEL_PROVIDER; delete env.MODEL_KEY;
  await new Promise(r => spawn('node', ['-e', `import('${root}bench/run.mjs').then(m => m.runOne({ version: '${version}', model: 'stand-in', form: '${form}', repeat: 1, batch: '${batch}' }))`], { env, stdio: ['ignore', 'ignore', 'inherit'] }).on('close', r));
  server.close(); rmSync(out, { recursive: true, force: true }); return seen.map(b => b.replaceAll(root, '<checkout>/'));
}
let bad = 0;
for (const form of Object.keys(FORMS)) {
  // One after the other: both runs have the same name, and pi's settings folder is named after the run.
  const a = await play(roots[0], form), b = await play(roots[1], form), same = a.length === b.length && a.every((x, i) => x === b[i]); if (!same || a.length < 8) bad++;
  const at = a.findIndex((x, i) => x !== b[i]), ch = at < 0 ? 0 : [...a[at]].findIndex((c, i) => c !== b[at]?.[i]);
  console.log(`${form}: ${a.length} and ${b.length} requests, ${a.join('').length} characters, ${same ? 'identical' : `first difference in request ${at + 1}: ${a[at]?.slice(ch - 40, ch + 120)} | ${b[at]?.slice(ch - 40, ch + 120)}`}`);
}
console.log(bad ? 'NOT the same' : `${version}: the same requests in both checkouts`); process.exit(bad ? 1 : 0);
