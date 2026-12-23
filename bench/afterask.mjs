// node bench/afterask.mjs --runs runs/hhb [--version all3] [--out results/NAME] : where the wrong extra cells of a version come from.
// For each cell outside the answers that is written wrongly in a saved file: the role the agent's own rule gave it (docs/roles.md),
// whether the check before finishing (switch F3) had named it, and whether its last write came before or after that check.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { ROOT, json, originalTables } from './files.mjs';
import { readEvents } from './score.mjs';
import { runDirs, writesOf } from './writes.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
const { values: a } = parseArgs({ options: { runs: { type: 'string' }, version: { type: 'string', default: 'all3' }, out: { type: 'string' } } }), roles = {}, rows = []; let runs = 0, asked = 0;
for (const dir of runDirs(a.runs)) {
  const m = json(`${dir}/run.json`), s = json(`${dir}/score.json`); if (m.version !== a.version || !s.saved) continue; runs++; roles[m.form] ??= cellRoles(originalTables(m.form));
  let ask, order = {}, i = 0; for (const e of readEvents(dir)) { i++; if (e.type === 'tool_execution_start') order[e.toolCallId] = i; if (!ask && e.type === 'entry_appended' && e.entry?.customType === 'form-check') ask = { at: i, text: JSON.stringify(e.entry.content) }; }
  if (ask) asked++; const key = json(`${ROOT}keys/${m.form}.key.json`), last = {}; for (const w of writesOf(dir).writes) if (w.done) for (const c of w.changed) last[c.cell] = w.call;
  for (const c of s.cells) if (c.changed && c.verdict !== 'right' && c.role !== 'answer') { const [t, r, k] = c.cell.split(','), x = roles[m.form][c.cell]; rows.push({ form: m.form, repeat: m.repeat, cell: c.cell, verdict: c.verdict, agent_role: x ? (x.hint ? 'answer with a hint' : x.role) : 'none', named: Boolean(ask?.text.includes(`표 ${t} (행 ${r}, 열 ${k})`)), written: !ask ? 'no question asked' : order[last[c.cell]] > ask.at ? 'after the question' : 'before the question' }); }
}
const count = (l, f) => Object.entries(l.reduce((o, x) => ({ ...o, [f(x)]: (o[f(x)] ?? 0) + 1 }), {})).map(([k, v]) => `${k} ${v}`).join(', ');
const cells = Object.values(Object.groupBy(rows, r => `${r.form} ${r.cell}`)), md = [`# Wrong extra cells of ${a.version}`, '', `Runs: ${a.runs}, ${runs} with a file. The check before finishing asked in ${asked} of them. Extra cells written wrongly: ${rows.length}. Last written: ${count(rows, r => r.written) || 'none'}. Named by the check: ${rows.filter(r => r.named).length}.`, '', '| Form | Cell | Runs | Verdict | Role in the agent\'s rule | Named by the check | Written after it |', '|---|---|---|---|---|---|---|', ...cells.map(l => `| ${l[0].form} | ${l[0].cell} | ${l.map(r => r.repeat).join(', ')} | ${count(l, r => r.verdict).replace(/ \d+$/, l.length === 1 ? '' : '$&').replaceAll('_', ' ')} | ${l[0].agent_role} | ${l.filter(r => r.named).length} | ${l.filter(r => r.written === 'after the question').length} |`), ''].join('\n');
console.log(md); if (a.out) { writeFileSync(`${a.out}.md`, md); writeFileSync(`${a.out}.json`, JSON.stringify(rows, null, 1) + '\n'); }
