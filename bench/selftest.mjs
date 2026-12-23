// node bench/selftest.mjs : checks the keys without a model. A blank form has to score 0. The answers in
// keys/reference, entered through the agent's own rhwp tools, have to score full. Printed cells written over
// have to be reported by role.
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { ROOT, RHWP, formPath, json, originalTables, readControls } from './files.mjs';
import { gridMap, judgeForm, judgeWrite, roleOf } from './judge.mjs';
import { scoreFile } from './score.mjs';
const p = spawn(RHWP, ['mcp-serve'], { stdio: ['pipe', 'pipe', 'ignore'] }), rl = createInterface({ input: p.stdout })[Symbol.asyncIterator](); let n = 0, bad = 0;
const rpc = async (method, params) => { p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: ++n, method, params }) + '\n'); return JSON.parse((await rl.next()).value).result; };
const call = async (name, args) => { const r = await rpc('tools/call', { name, arguments: args }); return { error: r.isError, text: r.content[0].text }; };
const check = (what, ok, detail = '') => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', what, ok ? '' : detail); };
await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'selftest', version: '1' } }); p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
const TICK = { 'farm-story': ['이야기 부문', '일부 사용', '본인 촬영'], 'mois-safety': ['동의함'] };
for (const [id, answers] of Object.entries(json(`${ROOT}keys/reference/answers.json`))) {
  const key = json(`${ROOT}keys/${id}.key.json`), original = gridMap(originalTables(id)), ext = formPath(id).split('.').pop(), out = `/tmp/ref-${id}.${ext}`;
  // A box in a table inside a cell has no cell in rhwp's list; it has to be among the file's controls.
  const inFile = readControls(formPath(id)), keyed = Object.keys(key.cells).filter(k => !(key.cells[k].control && inFile[k]));
  check(`${id}: every keyed cell exists`, keyed.every(k => k in original), keyed.filter(k => !(k in original)).join(' '));
  const blank = judgeForm(key, original, original, readControls(formPath(id)));
  check(`${id}: blank form`, blank.right === 0 && blank.wrong_written === 0, JSON.stringify(blank.wrong));
  const doc = JSON.parse((await call('hwp_open', { path: formPath(id) })).text).docId;
  for (const [k, text] of Object.entries(answers)) {
    const [table, row, col] = k.split(',').map(Number), r = await call('hwp_doc_set_cell', { docId: doc, table, row, col, text });
    const w = judgeWrite(key, k, text, original[k]); if (r.error || w.verdict !== 'right') check(`${id} ${k}`, false, r.error ? r.text : `${w.role} ${w.verdict}`);
  }
  if (id === 'farm-story') await call('hwp_doc_replace_text', { docId: doc, find: '동의함 ☐', replace: '동의함 ☑' });
  await call('hwp_doc_save', { docId: doc, output: out });
  let s = scoreFile(id, out);
  if (TICK[id]) { // The seven tools cannot tick a form-control box, so the test ticks the boxes in the file.
    check(`${id}: ${TICK[id].length} control boxes stay unmarked`, s.right === key.required - TICK[id].length && s.wrong.unmarked === TICK[id].length, JSON.stringify(s.wrong));
    execFileSync('bash', ['-c', `rm -rf /tmp/fs && mkdir /tmp/fs && cd /tmp/fs && unzip -q ${out}`]);
    const f = '/tmp/fs/Contents/section0.xml'; let xml = readFileSync(f, 'utf8');
    for (const c of TICK[id]) xml = xml.replace(new RegExp(`(caption="\\s*${c}\\s*" value=")UNCHECKED`), '$1CHECKED');
    writeFileSync(f, xml); execFileSync('bash', ['-c', 'cd /tmp/fs && rm -f ../fs.hwpx && zip -qr ../fs.hwpx .']);
    s = judgeForm(key, gridMap(s.tables), original, readControls('/tmp/fs.hwpx'));
  }
  check(`${id}: reference answers ${s.right}/${key.required}`, s.right === key.required && s.wrong_written === 0, JSON.stringify(s.cells.filter(c => c.verdict !== 'right')));
  const label = Object.keys(original).find(k => roleOf(key, k) === 'label' && original[k]);
  check(`${id}: label written over`, judgeForm(key, { ...original, [label]: '김예시' }, original).wrong.label_overwritten === 1);
}
p.kill(); console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
