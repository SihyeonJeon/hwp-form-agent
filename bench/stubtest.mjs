// node bench/stubtest.mjs [VERSION] : ways a run can go wrong, played through pi itself with a stand-in model server.
// No model runs. The scripts are those of the independent checks of commits dfafefa and f8057e0; the form is a development form.
//   together   opens the form and writes over a printed label in one message
//   wrongname  saves the form under another name than the task gives
//   stale      writes again after the last save
//   repeat     repeats one failing call eight times and never saves
//   never opened           asks thirty times for a file that isn't there
//   opened again           writes, then opens the form again and again
//   opened again, stuck    writes, opens the form a second time, then repeats one failing call
//   two copies             writes in the first copy, then in the second, then repeats one failing call
// Each stand-in stops when its script is over, also when the agent asks for something. Writes runs/stubtest-* and removes them.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { ROOT, json, originalTables } from './files.mjs';
import { gridMap } from './judge.mjs';
const version = process.argv[2] ?? 'all3', FORM = 'moleg-law', T = (name, args) => [`mcp__rhwp__${name}`, args], doc = { docId: 'doc-1' };
const open = T('hwp_open', { path: 'form.hwp' }), set = (row, col, text) => T('hwp_doc_set_cell', { ...doc, table: 0, row, col, text }), save = output => T('hwp_doc_save', { ...doc, output }), miss = T('hwp_doc_replace_text', { ...doc, find: '없는말', replace: 'x' });
const SCRIPTS = {
  together: [[open, set(3, 0, '이름을 덮어씀')], [save('filled.hwp')]],
  wrongname: [[open], [set(3, 1, '김예시')], [save('result.hwp')]],
  stale: [[open], [set(3, 1, '김예시')], [save('filled.hwp')], [set(4, 1, '나중에 쓴 답')]],
  repeat: [[open], [set(3, 1, '김예시')], ...Array(8).fill([miss])],
  'repeat, nothing written': [[open], ...Array(8).fill([miss])],
  'never opened': Array(30).fill([T('hwp_open', { path: 'missing.hwp' })]),
  'opened again': [[open], [set(3, 1, '김예시')], ...Array(8).fill([open])],
  'opened again, stuck': [[open], [set(3, 1, '김예시')], [open], ...Array(8).fill([miss])],
  'two copies': [[open], [set(3, 1, '김예시')], [open], [T('hwp_doc_set_cell', { docId: 'doc-2', table: 0, row: 4, col: 1, text: '둘째' })], ...Array(8).fill([miss])],
};
async function play(name) {
  let n = 0; const seen = [], script = SCRIPTS[name];
  const server = createServer((req, res) => { let body = ''; req.on('data', d => (body += d)).on('end', () => {
    seen.push(body); res.writeHead(200, { 'Content-Type': 'text/event-stream' }); const w = script[n++];
    const chunk = (delta, finish_reason = null) => res.write(`data: ${JSON.stringify({ id: 'x', object: 'chat.completion.chunk', created: 1, model: 'stand-in', choices: [{ index: 0, delta, finish_reason }] })}\n\n`);
    if (w) { chunk({ role: 'assistant', tool_calls: w.map(([f, a], index) => ({ index, id: `c${n}_${index}`, type: 'function', function: { name: f, arguments: JSON.stringify(a) } })) }); chunk({}, 'tool_calls'); } else { chunk({ role: 'assistant', content: '다 했습니다.' }); chunk({}, 'stop'); }
    res.end('data: [DONE]\n\n');
  }); }).listen(0, '127.0.0.1');
  await new Promise(r => server.on('listening', r)); const batch = `stubtest-${name.replace(/\W+/g, '-')}`, out = `${ROOT}runs/${batch}`; rmSync(out, { recursive: true, force: true });
  const env = { ...process.env, MODEL_URL: `http://127.0.0.1:${server.address().port}/v1`, MODEL_ID: 'stand-in', TIME_LIMIT: '60', SENTRY_DSN: '' }; delete env.MODEL_PROVIDER; delete env.MODEL_KEY;
  const code = `import('${ROOT}bench/run.mjs').then(m => m.runOne({ version: '${version}', model: 'stand-in', form: '${FORM}', repeat: 1, batch: '${batch}' }))`;
  await new Promise(r => spawn('node', ['-e', code], { env, stdio: ['ignore', 'ignore', 'inherit'] }).on('close', r)); server.close();
  const dir = `${out}/${readdirSync(out)[0]}`, calls = readFileSync(`${dir}/calls.jsonl`, 'utf8').trim().split('\n').map(l => JSON.parse(l)), kept = `${dir}/filled.tables.json`;
  const said = (JSON.parse(seen.at(-1)).messages ?? []).map(m => (typeof m.content === 'string' ? m.content : (m.content ?? []).map(c => c.text ?? '').join('\n'))).join('\n');
  const result = { calls, requests: seen.length, said, note: said.split('\n').filter(l => l.startsWith('- ')).filter(l => /저장/.test(l)).join(' '), file: existsSync(`${dir}/filled.hwp`), grid: existsSync(kept) ? gridMap(json(kept)) : undefined, mirror: existsSync(`${dir}/mirror.txt`), error: existsSync(`${dir}/trace-error.txt`) }; rmSync(out, { recursive: true, force: true }); return result;
}
const blank = gridMap(originalTables(FORM)); let bad = 0; const check = (what, ok, got = '') => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', what, ok ? '' : got); };
const r = Object.fromEntries(await Promise.all(Object.keys(SCRIPTS).map(async n => [n, await play(n)])));
check('together: the write over the label is refused', r.together.calls.some(c => c.tool === 'hwp_doc_set_cell' && c.error && c['form.call.refused_by'] === 'agent_check')); check('together: the label is unchanged in the file', r.together.grid?.['0,3,0'] === blank['0,3,0'], r.together.grid?.['0,3,0']);
check('wrongname: the agent is told the name it saved and the name the task gives', /result\.hwp/.test(r.wrongname.note) && /filled\.hwp/.test(r.wrongname.note), r.wrongname.note);
check('stale: the agent is told that its last change is not in the file', /마지막으로 저장한 뒤/.test(r.stale.note), r.stale.note); check('stale: the file it saved is still there', r.stale.file);
const w = r.repeat, e = r['repeat, nothing written']; check('repeat: the run ends with a file', w.file); check('repeat: the file holds what was written before', w.grid?.['0,3,1'] === '김예시', w.grid?.['0,3,1']); check('repeat: the sixth call ends the run once', w.calls.filter(c => c.args.find === '없는말').length === 8 && /여기서 멈춥니다/.test(w.said), w.calls.length); check('repeat, nothing written: the run ends with a file too', e.file);
const never = r['never opened']; check('never opened: the run ends by the seventh request, without a file', never.requests <= 7 && !never.file, `${never.requests} requests`);
for (const n of ['opened again', 'opened again, stuck']) check(`${n}: the file holds what was written`, r[n].grid?.['0,3,1'] === '김예시', JSON.stringify(r[n].grid?.['0,3,1']));
check('two copies: the file is the copy with the last change', r['two copies'].grid?.['0,4,1'] === '둘째', JSON.stringify(r['two copies'].grid?.['0,4,1']));
for (const [n, x] of Object.entries(r)) { check(`${n}: the tracing's copy of the document agrees`, !x.mirror && !x.error); if (process.argv.includes('--show')) console.log(`--- ${n}: ${x.requests} requests, ${x.calls.map(c => `${c.tool}${c.error ? ' refused' : ''}`).join(', ')}\n    ${x.note}`); }
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
