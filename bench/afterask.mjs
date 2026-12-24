// node bench/afterask.mjs --runs runs/hhb [--version all3] [--out results/NAME] : where the wrong extra cells of a version come from.
// Beside it, the same cells under v0: in how many of its runs they are written wrongly, and whether the table listing v0 reads shows them.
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
  const m = json(`${dir}/run.json`), s = json(`${dir}/score.json`); if (m.version !== a.version || !s.saved) continue; runs++; roles[m.form] ??= cellRoles(originalTables(m.form), { notes: m.fixes?.includes('A') });
  let ask, order = {}, i = 0; for (const e of readEvents(dir)) { i++; if (e.type === 'tool_execution_start') order[e.toolCallId] = i; if (!ask && e.type === 'entry_appended' && e.entry?.customType === 'form-check') ask = { at: i, text: JSON.stringify(e.entry.content) }; }
  if (ask) asked++; const key = json(`${ROOT}keys/${m.form}.key.json`), last = {}; for (const w of writesOf(dir).writes) if (w.done) for (const c of w.changed) last[c.cell] = w.call;
  for (const c of s.cells) if (c.changed && c.verdict !== 'right' && c.role !== 'answer') { const [t, r, k] = c.cell.split(','), x = roles[m.form][c.cell]; rows.push({ form: m.form, repeat: m.repeat, cell: c.cell, verdict: c.verdict, agent_role: x ? (x.hint ? 'answer with a hint' : x.role) : 'none', named: Boolean(ask?.text.includes(`표 ${t} (행 ${r}, 열 ${k})`)), written: !ask ? 'no question asked' : order[last[c.cell]] > ask.at ? 'after the question' : 'before the question' }); }
}
// v0 on the same cells: rhwp's own listing, as the model read it.
const v0 = {}; for (const dir of runDirs(a.runs)) {
  const m = json(`${dir}/run.json`), s = json(`${dir}/score.json`); if (m.version !== 'v0') continue; const seen = new Set(); let listed = false;
  for (const e of readEvents(dir)) if (e.type === 'tool_execution_end' && e.toolName.endsWith('hwp_doc_tables') && !e.isError) try { listed = true; JSON.parse(e.result.content.map(c => c.text).join('')).tables.forEach((t, i) => t.cells.forEach(c => seen.add(`${t.index ?? i},${c.row},${c.col}`))); } catch {}
  (v0[m.form] ??= []).push({ listed, seen, wrong: new Set(s.saved ? s.cells.filter(c => c.changed && c.verdict !== 'right').map(c => c.cell) : []) });
}
const base = (f, c) => { const l = v0[f] ?? []; return { runs: l.length, wrong: l.filter(x => x.wrong.has(c)).length, listed: l.filter(x => x.listed).length, shown: l.filter(x => x.seen.has(c)).length }; };
const blank = {}, printed = (f, c) => { blank[f] ??= Object.fromEntries(originalTables(f).tables.flatMap((t, i) => t.cells.map(x => [`${t.index ?? i},${x.row},${x.col}`, x.text]))); const t = String(blank[f][c] ?? '').replace(/\s+/g, ' ').trim().replaceAll('|', '/'); return t.length > 45 ? `${t.slice(0, 45)}…` : t || '(blank)'; };
const count = (l, f) => Object.entries(l.reduce((o, x) => ({ ...o, [f(x)]: (o[f(x)] ?? 0) + 1 }), {})).map(([k, v]) => `${k} ${v}`).join(', ');
const cells = Object.values(Object.groupBy(rows, r => `${r.form} ${r.cell}`)), md = [`# Wrong extra cells of ${a.version}`, '', `Runs: ${a.runs}, ${runs} with a file. The check before finishing asked in ${asked} of them. Extra cells written wrongly: ${rows.length}. Last written: ${count(rows, r => r.written) || 'none'}. Named by the check: ${rows.filter(r => r.named).length}. The same cells under v0: ${cells.reduce((n, l) => n + base(l[0].form, l[0].cell).wrong, 0)}.`, '', `| Form | Cell | Printed in it | Runs of ${a.version} | Runs of v0 | v0's listing shows the cell | Verdict | Role in the agent's rule | Named by the check | Written after it |`, '|---|---|---|---|---|---|---|---|---|---|', ...cells.map(l => `| ${l[0].form} | ${l[0].cell} | ${printed(l[0].form, l[0].cell)} | ${l.length} (${l.map(r => `r${r.repeat}`).join(' ')}) | ${(b => `${b.wrong} of ${b.runs}`)(base(l[0].form, l[0].cell))} | ${(b => `in ${b.shown} of ${b.listed} runs that read it`)(base(l[0].form, l[0].cell))} | ${[...new Set(l.map(r => r.verdict))].join(', ').replaceAll('_', ' ')} | ${l[0].agent_role} | ${l.filter(r => r.named).length} | ${l.filter(r => r.written === 'after the question').length} |`), ''].join('\n');
console.log(md); if (a.out) { writeFileSync(`${a.out}.md`, md); writeFileSync(`${a.out}.json`, JSON.stringify(rows.map(r => ({ ...r, v0: base(r.form, r.cell) })), null, 1) + '\n'); }
