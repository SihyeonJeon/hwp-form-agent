// node bench/look.mjs --runs runs/hqb,runs/hqa,... [--out results/NAME] : which runs the rule of tracing/look.mjs marks, against the key.
// The marks are computed again from the saved calls and files with the same function that sets form.check.look on the agent span.
// Beside it, the first alert rule (form.check.alert), from the same files.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { json, originalTables } from './files.mjs';
import { gridMap } from './judge.mjs';
import { runDirs } from './writes.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
import { checkFile } from '../agent/form/checks.mjs';
import { needsLook } from '../tracing/look.mjs';
const { values: a } = parseArgs({ options: { runs: { type: 'string' }, out: { type: 'string' }, fitted: { type: 'boolean' } } });
const rows = runDirs(a.runs).filter(d => existsSync(`${d}/score.json`)).map(d => {
  const m = json(`${d}/run.json`), s = json(`${d}/score.json`), tables = originalTables(m.form), blank = gridMap(tables), calls = existsSync(`${d}/calls.jsonl`) ? readFileSync(`${d}/calls.jsonl`, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
  const grid = existsSync(`${d}/filled.tables.json`) ? gridMap(json(`${d}/filled.tables.json`)) : undefined, sent = {}; for (const c of calls) if (c.tool === 'hwp_doc_set_cell') sent[`${c.args.table},${c.args.row},${c.args.col}`] = c.args.text;
  const file = checkFile({ roles: cellRoles(tables, { notes: m.fixes?.includes('A') }), blank, grid }), stop = m.exit === 124 ? 'time_limit' : s.last_stop === 'length' ? 'output_limit' : 'finished', r = needsLook({ blank, grid, file, stop, sent });
  const over = calls.some(c => c['form.check.printed_over'] === 'yes');
  return { run: m.id, set: m.split, model: m.model, version: m.version, form: m.form, wrong: !(s.saved && s.right === s.required && !s.wrong_written), look: r.reasons, first: Boolean(file.no_file || file.same_as_blank || stop !== 'finished' || over) };
});
const SETS = { 'held-out-b': 'B', 'held-out': 'A', 'held-out-c': 'C', dev: 'development' }, groups = [...new Set(rows.map(r => `${r.set}|${r.model}|${r.version}`))], n = (l, f) => l.filter(f).length;
const line = (name, l) => `| ${name} | ${n(l, r => r.wrong && r.look.length)} of ${n(l, r => r.wrong)} | ${n(l, r => r.wrong && !r.look.length)} | ${n(l, r => !r.wrong && r.look.length)} of ${n(l, r => !r.wrong)} | ${n(l, r => r.wrong && r.first)} of ${n(l, r => r.wrong)} | ${n(l, r => !r.wrong && r.first)} of ${n(l, r => !r.wrong)} |`;
const why = l => Object.entries(l.flatMap(r => r.look).reduce((o, k) => ({ ...o, [k]: (o[k] ?? 0) + 1 }), {})).map(([k, v]) => `${k.replaceAll('_', ' ')} ${v}`).join(', ') || 'none';
// By form: a rule that reads the printed text of a form can mark every run on it, right or wrong.
const byForm = `| Form | Runs | Wrong runs marked | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |\n|---|---|---|---|---|---|\n${[...new Set(rows.map(r => r.form))].sort().map(f => { const l = rows.filter(r => r.form === f), of = (x, y) => (n(l, y) ? `${n(l, r => x(r) && y(r))} of ${n(l, y)}` : 'no such run'), bad = r => r.wrong, good = r => !r.wrong; return `| \`${f}\` | ${l.length} | ${of(r => r.look.length, bad)} | ${of(r => r.look.length, good)} | ${of(r => r.first, bad)} | ${of(r => r.first, good)} |`; }).join('\n')}`;
const versions = [...new Set(rows.map(r => r.version))], md = `# Runs that need a look, against the key\n\nRuns: ${a.runs}. Rule: \`tracing/look.mjs\`.${a.fitted ? ' The rule was written from these runs, so its figures here are fitted.' : ''}\nA wrong run is one that isn't fully right by the key. The last two columns are the first alert rule, \`form.check.alert\`.\n\n| Set, model, version | Wrong runs marked | Wrong runs missed | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |\n|---|---|---|---|---|---|\n${[...groups.map(g => { const [s, m, v] = g.split('|'); return line(`${SETS[s] ?? s}, ${m}, ${v}`, rows.filter(r => `${r.set}|${r.model}|${r.version}` === g)); }), ...versions.map(v => line(`All, ${v}`, rows.filter(r => r.version === v)))].join('\n')}\n\nReasons, one run can have several. On wrong runs: ${why(rows.filter(r => r.wrong))}. On right runs: ${why(rows.filter(r => !r.wrong))}.\n\n## By form, all versions together\n\n${byForm}\n`;
console.log(md); if (a.out) { writeFileSync(`${a.out}.md`, md); writeFileSync(`${a.out}.json`, JSON.stringify(rows, null, 1) + '\n'); }
