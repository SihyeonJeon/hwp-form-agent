// node bench/wrong-cells.mjs --runs runs/c1,runs/c2 --out results/wrong-cells-claude-haiku-5-5.md
// Every cell the scorer doesn't call right, by run: what the saved file holds, what was printed there, what the key asks for.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { parseArgs } from 'node:util';
import { gridMap, norm } from './judge.mjs';
import { ROOT, json, originalTables } from './files.mjs';
const { values: a } = parseArgs({ options: { runs: { type: 'string' }, out: { type: 'string' } } });
const show = (s, n = 140) => { const t = norm(s).replaceAll('|', '\\|'); return t ? `“${t.length > n ? t.slice(0, n) + '…' : t}”` : 'empty'; };
function asks(key, c, printed) {
  const spec = key.cells[c.cell], [t, r, col] = c.cell.split(',').map(Number), group = key.groups.find(g => g.table === t && g.rows.includes(r));
  if (c.verdict === 'over_limit') return `at most ${c.limit} characters, it has ${c.chars}`;
  if (spec?.control) return `box ticked: ${spec.control.on.join(', ')}`;
  if (c.role === 'answer' && c.verdict !== 'extra') { const facts = spec?.must ?? (group ? group.records.map(x => x[col]).filter(Boolean) : c.field ? [c.field] : []); return `${group ? 'one of' : 'all of'}: ${facts.map(f => `\`${f.replaceAll('|', '\\|')}\``).join(', ')}${spec?.mustNot?.length ? `; none of: ${spec.mustNot.map(f => `\`${f.replaceAll('|', '\\|')}\``).join(', ')}` : ''}${spec?.hints?.length ? '; printed hint removed' : ''}`; }
  return c.verdict === 'extra' ? 'nothing: the brief has no answer for this cell' : `the printed ${c.role} unchanged: ${show(printed)}`;
}
const rows = [], tally = {}; let runs = 0, unsaved = [];
for (const dir of a.runs.split(',').flatMap(b => readdirSync(b).map(r => `${b}/${r}`)).filter(d => existsSync(`${d}/score.json`)).sort()) {
  const s = json(`${dir}/score.json`), { form, id } = json(`${dir}/run.json`), key = json(`${ROOT}keys/${form}.key.json`), original = gridMap(originalTables(form)); runs++;
  if (!s.saved) { unsaved.push(id); continue; }
  for (const c of s.cells.filter(c => c.verdict !== 'right')) { rows.push(`| ${id} | ${c.cell} | ${c.verdict.replaceAll('_', ' ')} | ${c.changed ? show(c.value) : 'not written: ' + show(c.value)} | ${asks(key, c, original[c.cell])} |`); const k = `${form} ${c.cell} ${c.verdict.replaceAll('_', ' ')}`; tally[k] = (tally[k] ?? 0) + 1; }
}
const md = ['# Cells the scorer does not call right', '', `${rows.length} cells in ${runs - unsaved.length} saved runs. Runs without a file: ${unsaved.length ? unsaved.join(', ') : 'none'}. A cell is table,row,column as rhwp counts them.`, '', '## By cell', '', '| Form, cell, kind | Runs |', '|---|---|', ...Object.entries(tally).sort((x, y) => y[1] - x[1]).map(([k, n]) => `| ${k} | ${n} |`), '', '## By run', '', '| Run | Cell | Kind | The file holds | The key asks for |', '|---|---|---|---|---|', ...rows, ''];
mkdirSync(dirname(a.out), { recursive: true }); writeFileSync(a.out, md.join('\n')); console.log(`${rows.length} cells, ${runs} runs`);
