// node bench/refusals.mjs --runs runs/d6[,...] [--version all3] [--out results/NAME] : the harm of the agent's own rule for printed cells.
// For every write the agent refused because it took the cell for a printed one (switch F1), what the key calls that cell.
// "answer" means the rule stopped a write to a cell a person fills in; "text right" means the refused text was the right one.
// A replacement is judged by the first printed cell that holds the searched text, as the agent does. Only this script reads the key.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { ROOT, json, originalTables } from './files.mjs';
import { gridMap, judgeWrite, roleOf } from './judge.mjs';
import { runDirs } from './writes.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
import { isPrinted } from '../agent/form/checks.mjs';
const { values: a } = parseArgs({ options: { runs: { type: 'string' }, version: { type: 'string' }, out: { type: 'string' } } });
const form = {}, at = f => (form[f] ??= (() => { const d = originalTables(f); return { blank: gridMap(d), roles: cellRoles(d), key: json(`${ROOT}keys/${f}.key.json`) }; })());
const rows = [], runs = {}, edits = {};
for (const dir of runDirs(a.runs)) {
  const m = json(`${dir}/run.json`); if (a.version && m.version !== a.version) continue;
  const { blank, roles, key } = at(m.form), score = json(`${dir}/score.json`), calls = existsSync(`${dir}/calls.jsonl`) ? readFileSync(`${dir}/calls.jsonl`, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
  runs[m.form] = (runs[m.form] ?? 0) + 1; edits[m.form] = (edits[m.form] ?? 0) + calls.filter(c => ['hwp_doc_set_cell', 'hwp_doc_replace_text'].includes(c.tool)).length;
  for (const c of calls) if (c['form.call.refusal'] === 'printed_cell' && c['form.call.refused_by'] === 'agent_check') {
    const set = c.tool === 'hwp_doc_set_cell', find = String(c.args.find ?? ''), has = t => (c.args.caseSensitive === false ? t.toLowerCase().includes(find.toLowerCase()) : t.includes(find));
    const cell = set ? `${c.args.table},${c.args.row},${c.args.col}` : Object.keys(blank).find(k => isPrinted(roles[k]?.role) && has(blank[k])), truth = cell && roleOf(key, cell);
    const verdict = set && truth === 'answer' ? judgeWrite(key, cell, c.args.text, blank[cell]) : undefined, end = score.cells?.find(x => x.cell === cell)?.verdict;
    rows.push({ form: m.form, run: `${m.batch} ${m.version} r${m.repeat}`, tool: c.tool, cell: cell ?? 'not found', printed: (blank[cell] ?? '').replace(/\s+/g, ' ').trim().slice(0, 40), key_role: truth ?? 'not found', text: String(set ? c.args.text : c.args.replace).slice(0, 80), text_right: (verdict?.verdict ?? verdict) === 'right', cell_at_the_end: end ?? (score.saved ? 'unchanged' : 'no file') });
  }
}
const forms = Object.keys(runs), n = f => rows.filter(f).length, line = (name, of) => { const is = r => of.includes(r.form), ans = r => is(r) && r.key_role === 'answer'; return `| ${name} | ${of.reduce((s, f) => s + runs[f], 0)} | ${of.reduce((s, f) => s + edits[f], 0)} | ${n(is)} | ${n(ans)} | ${n(r => ans(r) && r.text_right)} | ${new Set(rows.filter(ans).map(r => `${r.form} ${r.cell}`)).size} |`; };
const md = `# Writes refused as printed cells, against the key\n\nRuns: ${a.runs}${a.version ? `, version ${a.version}` : ''}. Rule: docs/roles.md.\n\n| Form | Runs | Writes tried | Refused as a printed cell | of these, the key calls the cell an answer | of these, the refused text was right | Different answer cells refused |\n|---|---|---|---|---|---|---|\n${[...forms.map(f => line(f, [f])), line('All', forms)].join('\n')}\n\nWhat the key calls the refused cells: ${Object.entries(rows.reduce((o, r) => ({ ...o, [r.key_role]: (o[r.key_role] ?? 0) + 1 }), {})).map(([k, v]) => `${k} ${v}`).join(', ') || 'none refused'}.\n${rows.filter(r => r.key_role === 'answer').map(r => `\n- ${r.form} ${r.run}, cell ${r.cell} (printed: ${r.printed}), text: ${r.text.replace(/\s+/g, ' ')}; at the end: ${r.cell_at_the_end}`).join('')}\n`;
console.log(md); if (a.out) { writeFileSync(`${a.out}.md`, md); writeFileSync(`${a.out}.json`, JSON.stringify(rows, null, 1) + '\n'); }
