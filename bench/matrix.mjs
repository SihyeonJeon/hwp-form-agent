// node bench/matrix.mjs --batch NAME --model M --forms dev --repeats 1-5 [--version v0[,all3]] [--shard 1/2]
// Runs the matrix one run at a time, one full round of forms before the next repeat. Finished runs are skipped.
// --forms takes names or a split of forms.json: dev, held-out (set A), held-out-b (set B) or held-out-c (set C). With two versions each form
// is run with one and then the other before the next form, so they alternate within every form.
// With three, the version that starts a form moves on by one each round.
import { parseArgs } from 'node:util';
import { ROOT, json } from './files.mjs';
import { runOne } from './run.mjs';
const { values: a } = parseArgs({ options: Object.fromEntries(['batch', 'model', 'forms', 'repeats', 'version', 'shard'].map(k => [k, { type: 'string' }])) });
const all = json(`${ROOT}forms/forms.json`), versions = (a.version ?? 'v0').split(','), forms = Object.values(all).some(f => f.split === a.forms) ? Object.keys(all).filter(f => all[f].split === a.forms) : a.forms.split(',');
const [from, to = from] = a.repeats.split('-').map(Number), [i, n] = (a.shard ?? '1/1').split('/').map(Number);
const list = []; for (let r = from; r <= to; r++) for (const form of forms) for (const j of versions.keys()) list.push({ version: versions[versions.length > 2 ? (j + r - 1) % versions.length : j], form, repeat: r });
for (const x of list.filter((_, j) => j % n === i - 1)) runOne({ model: a.model, batch: a.batch, ...x });
console.log('matrix done');
