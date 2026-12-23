// node bench/roles-check.mjs [FORM...] : the cell roles the agent works out from a blank form, compared with the key.
// Development forms unless forms are named. Only this script reads the key; agent/form/roles.mjs does not.
import { ROOT, json, originalTables } from './files.mjs';
import { roleOf } from './judge.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
const all = json(`${ROOT}forms/forms.json`), forms = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(all).filter(f => all[f].split === 'dev');
const PRINTED = ['label', 'instruction', 'notice', 'reserved'], sum = {}, rows = [];
for (const f of forms) {
  const key = json(`${ROOT}keys/${f}.key.json`), n = { answers: 0, blocked: [], unsure: [], gap: [], printed: 0, open: [], printed_unsure: 0 };
  for (const x of Object.values(cellRoles(originalTables(f)))) {
    const truth = roleOf(key, x.cell), note = `${x.cell} ${x.printed.slice(0, 30)}`;
    if (truth === 'answer') { n.answers++; if (['label', 'instruction'].includes(x.role)) n.blocked.push(note); if (x.role === 'unsure') n.unsure.push(note); if (x.role === 'gap') n.gap.push(note); }
    else if (PRINTED.includes(truth) && x.printed) { n.printed++; if (x.role === 'answer') n.open.push(note); if (x.role === 'unsure') n.printed_unsure++; }
  }
  rows.push([f, n]); for (const [k, v] of Object.entries(n)) sum[k] = (sum[k] ?? 0) + (v.length ?? v);
}
console.log('| Form | Answer cells | Called label or instruction (would be refused) | Unsure or gap | Printed labels and instructions | Called answer (would be let through) | Unsure (let through) |\n|---|---|---|---|---|---|---|');
for (const [f, n] of [...rows, ['All', sum]]) console.log(`| ${f} | ${n.answers} | ${n.blocked.length ?? n.blocked} | ${(n.unsure.length ?? n.unsure) + (n.gap.length ?? n.gap)} | ${n.printed} | ${n.open.length ?? n.open} | ${n.printed_unsure} |`);
for (const [f, n] of rows) for (const [k, t] of [['blocked', 'answer called printed'], ['unsure', 'answer called unsure'], ['gap', 'answer called gap'], ['open', 'printed called answer']]) if (n[k].length) console.log(`${f}, ${t}: ${n[k].join(' | ')}`);
