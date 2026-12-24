// node bench/lookcells.mjs --runs runs/hhc [--out results/NAME] : does form.check.look point at a cell that is wrong?
// form.check.look marks a run. Its reasons come from cells: a printed hint left, a signature line empty, a sent text that isn't in the file.
// For every marked run this lists those cells beside the cells the key calls wrong, and says whether at least one is in both.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { json, originalTables } from './files.mjs';
import { gridMap } from './judge.mjs';
import { runDirs } from './writes.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
import { checkFile } from '../agent/form/checks.mjs';
import { needsLook } from '../tracing/look.mjs';
const { values: a } = parseArgs({ options: { runs: { type: 'string' }, out: { type: 'string' } } });
const rows = runDirs(a.runs).map(d => {
  const m = json(`${d}/run.json`), s = json(`${d}/score.json`), tables = originalTables(m.form), blank = gridMap(tables), sent = {};
  for (const c of readFileSync(`${d}/calls.jsonl`, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l))) if (c.tool === 'hwp_doc_set_cell') sent[`${c.args.table},${c.args.row},${c.args.col}`] = c.args.text;
  const grid = existsSync(`${d}/filled.tables.json`) ? gridMap(json(`${d}/filled.tables.json`)) : undefined, file = checkFile({ roles: cellRoles(tables, { notes: m.fixes?.includes('A') }), blank, grid });
  const stop = m.exit === 124 ? 'time_limit' : s.last_stop === 'length' ? 'output_limit' : 'finished', r = needsLook({ blank, grid, file, stop, sent }), points = [...new Set([...file.hints, ...file.signs, ...r.missing])], wrong = s.saved ? s.cells.filter(c => c.verdict !== 'right').map(c => c.cell) : [];
  return { run: m.id, version: m.version, form: m.form, right_run: s.saved && s.right === s.required && !s.wrong_written, saved: s.saved, reasons: r.reasons, points, wrong, both: points.filter(c => wrong.includes(c)) };
}), marked = rows.filter(r => r.reasons.length), n = (l, f) => l.filter(f).length, V = [...new Set(rows.map(r => r.version))].sort((x, y) => ['v0', 'all3', 'fix2'].indexOf(x) - ['v0', 'all3', 'fix2'].indexOf(y));
const line = (name, l) => `| ${name} | ${n(l, r => !r.right_run)} | ${n(l, r => !r.right_run && !r.saved)} | ${n(l, r => !r.right_run && r.both.length)} | ${n(l, r => !r.right_run && r.saved && !r.both.length)} | ${l.flatMap(r => r.points).length} | ${l.flatMap(r => r.both).length} | ${l.flatMap(r => r.wrong).length} |`;
const md = `# Does the second alert point at a wrong cell?\n\nRuns: ${a.runs}. Only runs that \`form.check.look\` marks. The cells it points at are those behind its reasons.\n\n| Version | Wrong runs marked | no file | points at a wrong cell | points only at cells that are right by the key | Cells it points at, all marked runs | of these, wrong | Wrong cells in the marked runs |\n|---|---|---|---|---|---|---|---|\n${[...V.map(v => line(v, marked.filter(r => r.version === v))), line('All', marked)].join('\n')}\n\n| Marked wrong run that points only at right cells | Reasons | Cells it points at | Cells that are wrong |\n|---|---|---|---|\n${marked.filter(r => !r.right_run && r.saved && !r.both.length).map(r => `| ${r.run} | ${r.reasons.join(', ')} | ${r.points.join('; ')} | ${r.wrong.join('; ')} |`).join('\n')}\n`;
console.log(md); if (a.out) { writeFileSync(`${a.out}.md`, md); writeFileSync(`${a.out}.json`, `${JSON.stringify(rows, null, 1)}\n`); }
