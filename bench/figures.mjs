// node bench/figures.mjs [--check] : every figure the write-up quotes, in results/figures.json, each with the command that gives it.
// bench/figures.list.json names a figure, the result file it stands in, the jq expression that reads it and the script that
// made that file. This script runs the expressions. With --check it compares them with the saved file and changes nothing.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { ROOT, json } from './files.mjs';
const list = json(`${ROOT}bench/figures.list.json`), at = `${ROOT}results/figures.json`, quote = s => `'${s.replaceAll("'", `'\\''`)}'`;
const out = list.map(f => ({ name: f.name, value: JSON.parse(execFileSync('jq', ['-c', f.jq, `${ROOT}${f.file}`], { encoding: 'utf8' })), command: `jq ${quote(f.jq)} ${f.file}`, file_made_by: f.made_by })), text = `${JSON.stringify(out, null, 1)}\n`;
for (const f of out) console.log(f.name, JSON.stringify(f.value));
if (process.argv.includes('--check')) { const same = readFileSync(at, 'utf8') === text; console.log(same ? 'all figures as saved' : 'DIFFERENT from results/figures.json'); process.exit(same ? 0 : 1); } writeFileSync(at, text);
