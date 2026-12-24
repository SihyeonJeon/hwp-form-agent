// node bench/readings.mjs --results results/held-out-c-haiku : answers the sealed key calls wrong and a person would accept, beside the
// key's own count. The key and every other table stay as they are. READINGS names the cells, what is accepted and why.
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { ROOT } from './files.mjs';
import { chance } from './shuffle.mjs';
const { values: a } = parseArgs({ options: { results: { type: 'string' } } }), { runs } = JSON.parse(readFileSync(`${ROOT}${a.results}.json`, 'utf8'));
const READINGS = [
  { form: 'naju-farmhouse', cell: '0,12,2', accept: v => /귀농\s*■?\s*지역\s*\(나주시 보기면\)/.test(v) && !/귀촌\s*■/.test(v), why: 'The place stands with the right word. The key wants it before the word 지역, the run put it in brackets after it.' },
  { form: 'naju-farmhouse', cell: '0,1,5', accept: v => /■\s*귀농|귀농\s*■/.test(v) && !/■\s*귀촌|귀촌\s*■/.test(v), why: 'The right word is marked. The key wants the mark inside the printed brackets.' },
];
const V = [...new Set(runs.map(r => r.version))].sort((x, y) => ['v0', 'all3', 'fix2'].indexOf(x) - ['v0', 'all3', 'fix2'].indexOf(y)), cells = [];
const read = runs.map(r => {
  const more = r.saved ? r.cells.filter(c => c.verdict !== 'right' && READINGS.some(x => x.form === r.form && x.cell === c.cell && x.accept(c.value))) : [];
  for (const c of more) cells.push({ version: r.version, form: r.form, repeat: r.repeat, cell: c.cell, value: c.value, why: READINGS.find(x => x.form === r.form && x.cell === c.cell).why, trace: r.trace });
  const right = r.right + more.length;
  return { version: r.version, form: r.form, repeat: r.repeat, required: r.required, key_right: r.right, right, key_full: r.full, full: r.saved && right === r.required && r.wrong_written === more.length };
});
const of = v => read.filter(r => r.version === v), sum = (l, f) => l.reduce((n, r) => n + f(r), 0), odds = {};
V.forEach((x, i) => V.slice(i + 1).forEach(y => { odds[`${x}, ${y}`] = { right: chance(of(x), of(y), r => r.right), full: chance(of(x), of(y), r => Number(r.full)) }; }));
const T = (h, r) => [`| ${h.join(' | ')} |`, `|${h.map(() => '---').join('|')}|`, ...r.map(x => `| ${x.join(' | ')} |`)].join('\n');
writeFileSync(`${ROOT}${a.results}-readings.json`, `${JSON.stringify({ chance: odds, runs: read, cells }, null, 1)}\n`);
writeFileSync(`${ROOT}${a.results}-readings.md`, `# Answers the key calls wrong and a person would accept\n\nThe key stays as sealed. Every other table uses the key's own count. These readings were chosen after the runs.\n\n${T(['Version', 'Right by the key', 'Right with these answers', 'Fully right by the key', 'Fully right with these answers'], V.map(v => [v, `${sum(of(v), r => r.key_right)} of ${sum(of(v), r => r.required)}`, sum(of(v), r => r.right), `${sum(of(v), r => Number(r.key_full))} of ${of(v).length}`, sum(of(v), r => Number(r.full))]))}\n\n${T(['Versions', 'Chance, right cells', 'Chance, fully right runs'], Object.entries(odds).map(([k, o]) => [k, o.right.toFixed(3), o.full.toFixed(3)]))}\n\n${T(['Run', 'Cell', 'In the file', 'Why it is accepted here', 'Trace'], cells.map(c => [`${c.version} ${c.form} r${c.repeat}`, c.cell, String(c.value).replace(/\s+/g, ' '), c.why, c.trace ?? '']))}\n`);
