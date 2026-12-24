// node bench/rolesdiff.mjs : the cells whose role changes with the switch A (points 13 and 14 of docs/roles.md), by what the cell is.
// First the blank forms, against their keys. Then the invented tables of bench/rolestables.json, against the marks written there.
// A cell a person fills in that opens to a write is the purpose; a printed cell that opens to a write is the cost.
import { readFileSync, readdirSync } from 'node:fs';
import { ROOT, json, originalTables } from './files.mjs';
import { roleOf } from './judge.mjs';
import { table } from './rolestest.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
import { isPrinted } from '../agent/form/checks.mjs';
const compare = (doc, isAnswer) => { const a = cellRoles(doc), b = cellRoles(doc, { notes: true }), n = { answers: 0, printed: 0, refusedBefore: 0, refusedAfter: 0, openBefore: 0, openAfter: 0, changed: [] };
  for (const k of Object.keys(a)) { const ans = isAnswer(k), p = isPrinted(a[k].role), q = isPrinted(b[k].role); if (ans === undefined) continue; if (ans) { n.answers++; n.refusedBefore += p; n.refusedAfter += q; } else { n.printed++; n.openBefore += !p; n.openAfter += !q; } if (a[k].role !== b[k].role) n.changed.push({ cell: k, ans, from: a[k].role, to: b[k].role, text: a[k].printed }); }
  return n; };
const row = (name, l) => { const s = f => l.reduce((n, x) => n + f(x), 0), ch = l.flatMap(x => x.changed); return `| ${name} | ${s(x => x.refusedBefore)} of ${s(x => x.answers)} | ${s(x => x.refusedAfter)} of ${s(x => x.answers)} | ${s(x => x.openBefore)} of ${s(x => x.printed)} | ${s(x => x.openAfter)} of ${s(x => x.printed)} | ${ch.filter(c => c.ans).length} | ${ch.filter(c => !c.ans).length} |`; };
const head = first => `| ${first} | Cells to fill in, refused: before | after | Printed cells open to a write: before | after | Role changed: cells to fill in | Role changed: printed cells |\n|---|---|---|---|---|---|---|`, detail = [];
const forms = readdirSync(`${ROOT}keys`).filter(f => f.endsWith('.key.json')).map(f => f.replace('.key.json', '')), all = forms.map(f => { const key = json(`${ROOT}keys/${f}.key.json`), n = compare(originalTables(f), k => { const r = roleOf(key, k); return r === 'answer' || r === 'optional' ? true : ['label', 'instruction', 'notice', 'reserved'].includes(r) ? false : undefined; }); detail.push(...n.changed.map(c => ({ where: f, ...c }))); return [f, n]; });
console.log(`${head('Form')}\n${all.map(([f, n]) => row(f, [n])).join('\n')}\n${row('All', all.map(x => x[1]))}\n`);
const sets = Object.entries(JSON.parse(readFileSync(new URL('rolestables.json', import.meta.url), 'utf8'))).map(([set, cases]) => [set, cases.map(([name, want, rows]) => { const t = table(rows), at = Object.fromEntries(t.cells.map((c, i) => [`0,${c.row},${c.col}`, 'AR'.includes(want[i])])), n = compare({ tables: [t] }, k => at[k]); detail.push(...n.changed.map(c => ({ where: `${set}: ${name}`, ...c }))); return n; })]);
console.log(`${head('Invented tables')}\n${sets.map(([s, l]) => row(s, l)).join('\n')}\n${row('All', sets.flatMap(x => x[1]))}\n`);
for (const c of detail) console.log(`- ${c.where} ${c.cell}, ${c.ans ? 'to fill in' : 'printed'}: ${c.from} -> ${c.to}: ${c.text.slice(0, 70)}`);
