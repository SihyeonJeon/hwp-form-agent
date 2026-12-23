// node bench/matrix.mjs --batch NAME --model M --forms dev --repeats 1-5 [--version v0] [--shard 1/2]
// Runs the matrix one run at a time, one full round of forms before the next repeat. Finished runs are skipped.
import { parseArgs } from 'node:util';
import { ROOT, json } from './files.mjs';
import { runOne } from './run.mjs';
const { values: a } = parseArgs({ options: Object.fromEntries(['batch', 'model', 'forms', 'repeats', 'version', 'shard'].map(k => [k, { type: 'string' }])) });
const all = json(`${ROOT}forms/forms.json`), forms = ['dev', 'held-out'].includes(a.forms) ? Object.keys(all).filter(f => all[f].split === a.forms) : a.forms.split(',');
const [from, to = from] = a.repeats.split('-').map(Number), [i, n] = (a.shard ?? '1/1').split('/').map(Number);
const list = []; for (let r = from; r <= to; r++) for (const form of forms) list.push({ form, repeat: r });
for (const x of list.filter((_, j) => j % n === i - 1)) runOne({ version: a.version ?? 'v0', model: a.model, batch: a.batch, ...x });
console.log('matrix done');
