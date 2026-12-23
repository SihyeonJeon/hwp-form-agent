// node bench/checks.mjs --runs runs/b2,runs/b3,runs/c1,runs/c2 --out results/checks-v0 [--version v0]
// What the key-free checks (agent/form/checks.mjs) say about saved runs, against the scorer's truth. Replayed from
// calls.jsonl and the kept cell text, so it needs no model and no Sentry (rhwp only for the blank forms). The checks see the blank form and the
// calls; only the two truth columns come from a key.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { gridMap, judgeWrite, norm } from './judge.mjs';
import { ROOT, json, originalBoxes, originalTables } from './files.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
import { WRITE_CHECKS, checkCall, checkFile, hintLeft, isPrinted } from '../agent/form/checks.mjs';
const { values: a } = parseArgs({ options: { runs: { type: 'string' }, out: { type: 'string' }, version: { type: 'string' } } });
const LEFT_OUT = ['partial', 'no_cell_changed', 'not_scored'], EDITS = ['hwp_doc_set_cell', 'hwp_doc_replace_text'], forms = {};
const form = f => (forms[f] ??= (() => { const d = originalTables(f); return { blank: gridMap(d), roles: cellRoles(d), boxes: originalBoxes(f), key: json(`${ROOT}keys/${f}.key.json`) }; })());
const lines = p => (existsSync(p) ? readFileSync(p, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : []);
const calls = [], cells = [], runs = [], moved = [];
for (const dir of a.runs.split(',').flatMap(b => readdirSync(b).map(r => `${b}/${r}`)).filter(d => existsSync(`${d}/score.json`))) {
  const meta = json(`${dir}/run.json`), s = json(`${dir}/score.json`); if (a.version && meta.version !== a.version) continue;
  const { blank, roles, boxes, key } = form(meta.form), current = { ...blank }, at = { run: meta.id, model: meta.model, form: meta.form };
  let over = 0; const docs = {}, opened = [];
  // Each document the agent opened starts from the file it was opened from: the blank form, or what was saved last.
  const cellsOf = id => (docs[id] ??= /form\.hwpx?$/.test(opened[Object.keys(docs).length] ?? 'form.hwp') ? { ...blank } : { ...(Object.values(docs).at(-1) ?? blank) });
  for (const c of lines(`${dir}/calls.jsonl`)) {
    if (c.tool === 'hwp_open' && !c.error) opened.push(c.args.path);
    if (!EDITS.includes(c.tool) || (c.error && c['form.call.refused_by'] !== 'agent_check') || c['form.call.refusal'] === 'printed_cell' || c['form.call.refusal'] === 'box_cell' || c['form.call.refusal'] === 'repeated_call') continue;
    const current = cellsOf(c.args.docId), k = c.tool === 'hwp_doc_set_cell' ? `${c.args.table},${c.args.row},${c.args.col}` : undefined;
    // v0's log could list a neighbouring call's cells under a replacement; only cells that held the searched text are its own.
    const own = (c.cells ?? []).filter(x => norm(x.before).includes(norm(c.args.find)));
    const changed = k ? [{ cell: k, before: current[k], after: String(c.args.text ?? '') }] : own;
    const x = checkCall({ tool: c.tool, roles, blank, changed, boxes, count: c['form.replace.count'] }); for (const y of changed) current[y.cell] = y.after;
    const worst = own.find(y => !['right', 'partial'].includes(y.verdict)) ?? own.find(y => y.verdict === 'partial');
    const verdict = k ? judgeWrite(key, k, c.args.text, blank[k]).verdict : !own.length ? 'no_cell_changed' : worst?.verdict ?? 'right';
    if (!k && verdict !== c['form.write.verdict']) moved.push([meta.id, c['form.write.verdict'], verdict]);
    calls.push({ ...at, tool: c.tool, cell: changed[0]?.cell, verdict, flags: WRITE_CHECKS.filter(n => x[n]) }); if (x.printed_over) over++;
  }
  const kept = `${dir}/filled.tables.json`, d = s.saved && existsSync(kept) ? json(kept) : undefined, f = checkFile({ roles, blank, grid: d && gridMap(d), controls: d?.controls });
  if (s.saved) for (const c of s.cells.filter(c => c.changed)) cells.push({ ...at, cell: c.cell, verdict: c.verdict, flags: [['printed_over', isPrinted(roles[c.cell]?.role)], ['hint_left', roles[c.cell]?.role === 'answer' && hintLeft(blank[c.cell], c.value)], ['over_limit', roles[c.cell]?.limit && c.value.trim().length > roles[c.cell].limit], ['beside_box', boxes.some(b => b.cell === c.cell)]].filter(x => x[1]).map(x => x[0]) });
  runs.push({ ...at, right: s.saved && s.right === s.required && !s.wrong_written, no_file: f.no_file, same_as_blank: f.same_as_blank, output_limit: s.last_stop === 'length', printed_write: over > 0, printed_cells: f.printed_cells.length, hints: f.hints.length, signs: f.signs.length });
}
const NAMES = { printed_over: 'Wrote over a printed label or instruction', no_match: 'Replacement matched nothing', no_change: 'Call changed no cell', hint_left: 'A printed hint is still in the cell', over_limit: 'Longer than the limit printed in the cell', beside_box: 'Typed text into a cell whose answer is a check-box control' };
const RUN = [['No file saved', r => r.no_file], ['Saved file equals the blank form', r => r.same_as_blank], ['Run ended on the output limit', r => r.output_limit], ['1 write or more over a label or instruction', r => r.printed_write], ['Saved file: a label or instruction is changed', r => r.printed_cells], ['Saved file: a printed hint is left', r => r.hints], ['Saved file: a signature line is empty', r => r.signs]];
RUN.push(['Alert rule: any of the first four', r => RUN.slice(0, 4).some(([, f]) => f(r))]);
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.join(' | ')} |`)].join('\n'), n = (l, f) => l.filter(f).length;
const HEAD = ['Key-free check', 'Wrong, flagged', 'Wrong, missed', 'Right, flagged', 'Right, all', 'N'], wrong = x => x.verdict !== 'right';
const rowsOf = (l, extra) => [...WRITE_CHECKS.map(k => [NAMES[k], x => x.flags.includes(k)]), ['Any of these', x => x.flags.length > 0]].map(([t, f]) => [t, n(l, x => wrong(x) && f(x)), n(l, x => wrong(x) && !f(x)), n(l, x => !wrong(x) && f(x)), n(l, x => !wrong(x)), l.length, ...(extra ? [n(extra, f)] : [])]);
function section(title, C, K, R) {
  const judged = C.filter(c => !LEFT_OUT.includes(c.verdict)), out = C.filter(c => LEFT_OUT.includes(c.verdict)), kinds = {};
  for (const c of judged.filter(wrong)) { const k = (kinds[c.verdict] ??= [0, 0]); k[0]++; if (c.flags.length) k[1]++; }
  return [`## ${title}`, '', '### By call', '', `${C.length} accepted write calls: ${judged.length} judged, ${out.length} left out of right and wrong (${LEFT_OUT.map(v => `${v.replaceAll('_', ' ')} ${n(out, c => c.verdict === v)}`).join(', ')}).`, '', table([...HEAD, `Left out, flagged (of ${out.length})`], rowsOf(judged, out)), '',
    'Wrong calls by kind, and how many of each a key-free check marks:', '', table(['Kind (from the key)', 'Wrong calls', 'Marked without a key', 'Only the key shows it'], Object.entries(kinds).sort((x, y) => y[1][0] - x[1][0]).map(([k, [t, f]]) => [k.replaceAll('_', ' '), t, f, t - f])), '',
    '### By cell', '', 'Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.', '', table(HEAD, rowsOf(K)), '',
    '### By run', '', 'Right means every required cell is right and nothing else was written.', '', table(['Key-free check', 'Wrong, flagged', 'Wrong, missed', 'Right, flagged', 'Right, all', 'N'], RUN.map(([t, f]) => [t, n(R, r => !r.right && f(r)), n(R, r => !r.right && !f(r)), n(R, r => r.right && f(r)), n(R, r => r.right), R.length])), ''].join('\n');
}
const models = [...new Set(runs.map(r => r.model))].sort(), pick = m => [calls, cells, runs].map(l => l.filter(x => x.model === m));
const md = ['# Key-free checks against the key', '', `Runs: ${a.runs}${a.version ? `, version ${a.version}` : ''}. Replayed from the logs with bench/checks.mjs; no run was repeated.`, '', section('All models', calls, cells, runs), ...(models.length > 1 ? models.map(m => section(m, ...pick(m))) : [])].join('\n');
writeFileSync(`${a.out}.md`, md + '\n'); writeFileSync(`${a.out}.json`, JSON.stringify({ runs, calls, cells }, null, 1) + '\n');
const w = calls.filter(c => !LEFT_OUT.includes(c.verdict) && wrong(c)); console.log(`${runs.length} runs, ${w.length} wrong calls, ${n(w, c => c.flags.length)} marked without a key`); if (moved.length) console.log(`${moved.length} replacements judged again: ${moved.map(m => `${m[1]} -> ${m[2]}`).join(', ')}`);
