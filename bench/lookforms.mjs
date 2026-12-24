// node bench/lookforms.mjs --runs runs/hhc --fills bench/correct-fills [--out results/NAME] : why form.check.look marks whole forms.
// First, the rule on one correct fill of each form: made by a script from the same brief, right in every cell by the key.
// bench/correct-fills holds the cell text of those files, as rhwp export-tables gives it. No model wrote them.
// Then every cell that sets hint_left or sign_empty in the runs: in how many of them, and whether it does so in the correct fill.
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { ROOT, json, originalTables } from './files.mjs';
import { gridMap, judgeForm } from './judge.mjs';
import { runDirs } from './writes.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
import { checkFile, hintLeft } from '../agent/form/checks.mjs';
import { needsLook } from '../tracing/look.mjs';
const { values: a } = parseArgs({ options: { runs: { type: 'string' }, fills: { type: 'string' }, out: { type: 'string' } } });
const file = (form, grid, notes) => { const t = originalTables(form), blank = gridMap(t); return { blank, ...checkFile({ roles: cellRoles(t, { notes }), blank, grid }) }; };
const runs = runDirs(a.runs).map(d => ({ d, ...json(`${d}/run.json`) }));
const forms = readdirSync(a.fills).filter(f => f.endsWith('.tables.json')).sort().map(f => {
  const form = f.replace('.tables.json', ''), grid = gridMap(json(`${a.fills}/${f}`)), saved = runs.filter(r => r.form === form && existsSync(`${r.d}/filled.tables.json`));
  // Fix 2 reads notes in cells differently; the correct fill is judged with both readings of the form.
  const both = [false, true].map(n => file(form, grid, n)), look = both.map(x => needsLook({ blank: x.blank, grid, file: x, stop: 'finished', sent: {} }).reasons), points = x => [...x.hints, ...x.signs], score = judgeForm(json(`${ROOT}keys/${form}.key.json`), gridMap(json(`${a.fills}/${f}`)), both[0].blank, {});
  const cells = {}; for (const r of saved) for (const c of points(file(form, gridMap(json(`${r.d}/filled.tables.json`)), r.fixes?.includes('A')))) cells[c] = (cells[c] ?? 0) + 1;
  const text = c => { const l = both[0].blank[c].split('\n'); return (l.find(x => hintLeft(x, x)) ?? l.find(x => x.trim()) ?? '').replace(/\s+/g, ' ').trim(); };
  return { form, correct_fill: { required: score.required, right: score.right, wrong_written: score.wrong_written, marked: look.some(l => l.length > 0), same_in_both_readings: String(look[0]) === String(look[1]), reasons: look[0], cells: points(both[0]) }, runs_with_file: saved.length, cells: Object.entries(cells).map(([cell, n]) => ({ cell, runs: n, text: text(cell), in_correct_fill: points(both[0]).includes(cell) })).sort((x, y) => y.runs - x.runs) };
});
const md = `# Why the second alert marks whole forms\n\n## The rule on a correct fill of each form\n\nOne file per form, filled by a script from the same brief and right in every cell by the key.\n\n| Form | Right by the key | Marked | Reason | Cells behind it |\n|---|---|---|---|---|\n${forms.map(f => `| \`${f.form}\` | ${f.correct_fill.right} of ${f.correct_fill.required} | ${f.correct_fill.marked ? 'yes' : 'no'} | ${f.correct_fill.reasons.join(', ').replaceAll('_', ' ') || 'none'} | ${f.correct_fill.cells.join(' ') || 'none'} |`).join('\n')}\n\n## Cells behind \`hint_left\` and \`sign_empty\` in the runs\n\nRuns: ${a.runs}. The text is the printed line the rule reads.\n\n| Form | Cell | Printed text | Runs, of those that saved a file | Also in the correct fill |\n|---|---|---|---|---|\n${forms.flatMap(f => f.cells.map(c => `| \`${f.form}\` | ${c.cell} | ${(c.text.length > 60 ? `${c.text.slice(0, 60)}…` : c.text).replaceAll('|', '\\|')} | ${c.runs} of ${f.runs_with_file} | ${c.in_correct_fill ? 'yes' : 'no'} |`)).join('\n')}\n`;
console.log(md); if (a.out) { writeFileSync(`${a.out}.md`, md); writeFileSync(`${a.out}.json`, `${JSON.stringify(forms, null, 1)}\n`); }
