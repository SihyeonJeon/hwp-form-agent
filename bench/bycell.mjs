// node bench/bycell.mjs --results results/held-out-b-qwen4 : in how many saved runs each cell went wrong, the versions side by side.
// Reads the output of bench/heldout.mjs and writes RESULTS-by-cell.md and .json. A cell right in every run is not listed.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { json } from './files.mjs';
const { values: a } = parseArgs({ options: { results: { type: 'string' } } }), { runs } = json(resolve(`${a.results}.json`)), V = ['v0', 'all3', 'fix2'].filter(v => runs.some(r => r.version === v)), g = {};
for (const r of runs) for (const c of r.saved ? r.cells : []) { const e = (g[`${r.form} ${c.cell}`] ??= { form: r.form, cell: c.cell, what: c.field ?? null, required: !['optional', 'choice_off', 'label', 'instruction', 'reserved', 'notice', 'spacer'].includes(c.role), ...Object.fromEntries(V.map(v => [v, []])) }); e[r.version]?.push({ run: `r${r.repeat}`, verdict: c.verdict }); }
const rows = Object.values(g).sort((x, y) => x.form.localeCompare(y.form) || y.required - x.required || x.cell.localeCompare(y.cell, 'en', { numeric: true })), saved = (v, f) => runs.filter(r => r.version === v && r.form === f && r.saved).length;
const show = (e, v) => `${e[v].length} of ${saved(v, e.form)}${e[v].length ? ` (${[...new Set(e[v].map(x => x.verdict.replaceAll('_', ' ')))].join(', ')}: ${e[v].map(x => x.run).join(' ')})` : ''}`;
const md = [`# Cells that went wrong, by cell: ${runs[0].model}`, '', `From ${a.results}.json. Counted in saved files only.`, '', `| Form | Cell | What it is | Required | ${V.map(v => `${v}: runs wrong`).join(' | ')} |`, `|---|---|---|---|${V.map(() => '---|').join('')}`, ...rows.map(e => `| ${e.form} | ${e.cell} | ${e.what || 'printed or empty cell, no answer expected'} | ${e.required ? 'yes' : 'no'} | ${V.map(v => show(e, v)).join(' | ')} |`), ''].join('\n');
writeFileSync(`${a.results}-by-cell.md`, md); writeFileSync(`${a.results}-by-cell.json`, JSON.stringify(rows, null, 1) + '\n'); console.log(`${rows.length} cells`);
