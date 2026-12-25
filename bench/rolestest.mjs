// node bench/rolestest.mjs [--open] : the rule of docs/roles.md on small invented tables (rolestables.json), none of them from
// a form in this repository. Needs no key, no rhwp and no model. "own" sets are by the author of the rule, the others by another
// author, for the commit they name. A = a person writes here, so a write must not be refused.
// S = printed, and a write has to be refused. L = printed too, but the rule leaves it open. R = a person writes here and the
// rule refuses it, a known limit of docs/roles.md. L and R are counted and not failed; --open lists them.
import { readFileSync } from 'node:fs';
import { cellRoles } from '../agent/form/roles.mjs';
import { isPrinted } from '../agent/form/checks.mjs';
export function table(rows) {
  const cells = [], busy = new Set(); let cols = 0;
  rows.forEach((r, row) => { let col = 0; for (const x of r) { while (busy.has(`${row},${col}`)) col++; const [text, colSpan = 1, rowSpan = 1] = Array.isArray(x) ? x : [x]; for (let a = row; a < row + rowSpan; a++) for (let b = col; b < col + colSpan; b++) busy.add(`${a},${b}`); cells.push({ row, col, colSpan, rowSpan, text }); col += colSpan; } cols = Math.max(cols, col); });
  return { rows: rows.length, cols, cells };
}
if (process.argv[1]?.endsWith('rolestest.mjs')) {
let bad = 0;
for (const [set, cases] of Object.entries(JSON.parse(readFileSync(new URL('rolestables.json', import.meta.url), 'utf8')))) {
  let refused = 0, writes = 0, printed = 0, open = 0;
  for (const [name, want, rows] of cases) {
    const t = table(rows), r = cellRoles({ tables: [t] }, { notes: set.startsWith('notes') }), show = [];
    t.cells.forEach((c, i) => { const role = r[`0,${c.row},${c.col}`].role, text = JSON.stringify(c.text.trim());
      if ('AR'.includes(want[i])) { writes++; if (isPrinted(role)) { refused++; if (want[i] === 'A') bad++; if (want[i] === 'A' || process.argv.includes('--open')) show.push(`right write ${want[i] === 'A' ? 'REFUSED' : 'refused, known limit'}: ${text}`); } return; }
      printed++; if (isPrinted(role)) return; open++; if (want[i] === 'S') bad++;
      if (want[i] === 'S' || process.argv.includes('--open')) show.push(`${want[i] === 'S' ? 'printed, NOT refused' : `left open (${role})`}: ${text}`); });
    if (show.length) console.log(`${name}: ${show.join(' | ')}`);
  }
  console.log(`${set}: ${cases.length} tables, ${refused} of ${writes} right writes refused, ${open} of ${printed} printed cells open to a write`);
}
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
}
