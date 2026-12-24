// node bench/figures.mjs [--check] : every figure the write-up quotes, in results/figures.json, each with the command that gives it.
// bench/figures.list.json names a figure, the result file it stands in, the jq expression that reads it and the script that
// made that file. A figure over several files names them in `files`, and jq reads them as one list. This script runs the expressions. With --check it compares them with the saved file and changes nothing.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { ROOT, json } from './files.mjs';
const list = json(`${ROOT}bench/figures.list.json`), at = `${ROOT}results/figures.json`, quote = s => `'${s.replaceAll("'", `'\\''`)}'`;
const out = list.map(f => ({ name: f.name, value: JSON.parse(execFileSync('jq', [f.files ? '-sc' : '-c', f.jq, ...(f.files ?? [f.file]).map(x => `${ROOT}${x}`)], { encoding: 'utf8' })), command: `jq ${f.files ? '-s ' : ''}${quote(f.jq)} ${(f.files ?? [f.file]).join(' ')}`, file_made_by: f.made_by })), text = `${JSON.stringify(out, null, 1)}\n`;
for (const f of out) console.log(f.name, JSON.stringify(f.value));
if (process.argv.includes('--check')) { const same = readFileSync(at, 'utf8') === text; console.log(same ? 'all figures as saved' : 'DIFFERENT from results/figures.json'); process.exit(same ? 0 : 1); } writeFileSync(at, text);
