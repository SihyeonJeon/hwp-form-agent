// node bench/timetable.mjs RUNS_DIR... : the timetable that sits inside a cell of the seoul-park plan page. The sealed key
// leaves it out, so a run can be fully right by the key with it blank. Filled here means: the inner table holds the brief's
// start times 10:00, 10:30 and 14:00 and what happens at them, and no "00:00~00:00" is left in it. The score does not change.
import { existsSync, readdirSync } from 'node:fs';
import { json } from './files.mjs';

export function timetableFilled(dir) {
  if (!existsSync(`${dir}/filled.tables.json`)) return false;
  const inner = json(`${dir}/filled.tables.json`).tables.flatMap(t => t.cells.flatMap(c => (c.nested ?? []).flatMap(n => n.cells.map(x => x.text)))).join('\n');
  return ['10:00', '10:30', '14:00', '접수', '악기', '연주'].every(t => inner.includes(t)) && !inner.includes('00:00~00:00');
}
if (process.argv[1]?.endsWith('timetable.mjs')) for (const b of process.argv.slice(2)) {
  const runs = readdirSync(b).filter(r => r.includes('seoul-park') && existsSync(`${b}/${r}/score.json`)).map(r => ({ r, s: json(`${b}/${r}/score.json`), t: timetableFilled(`${b}/${r}`) })), full = runs.filter(x => x.s.saved && x.s.right === x.s.required && !x.s.wrong_written);
  console.log(`${b}: ${runs.length} seoul-park runs, timetable filled in ${runs.filter(x => x.t).length}; fully right by the key ${full.length}, with the timetable filled ${full.filter(x => x.t).length}`);
}
