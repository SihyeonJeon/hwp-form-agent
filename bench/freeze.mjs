// node bench/freeze.mjs --base runs/e1:all --new runs/e3:all3 [--repeats 1-4] : is the new version worse than the base by more than chance?
// Written before the new runs had a result. One-sided shuffle test on the runs of one model: the version labels are shuffled
// within each form 10,000 times from a fixed seed, and p is how often the new version falls behind by at least as much as it
// did. Two measures: required cells right and fully right runs. Worse means p of 0.05 or less on either.
// --repeats compares the same rounds on both sides. Added when sandbox stops left hours for four rounds of the new version, not five;
// at that time two of its runs had a result.
import { existsSync, readdirSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { json } from './files.mjs';
const { values: a } = parseArgs({ options: { base: { type: 'string' }, new: { type: 'string' }, repeats: { type: 'string', default: '1-99' } } }), [from, to = from] = a.repeats.split('-').map(Number);
const load = s => { const [dir, version] = s.split(':'); return readdirSync(dir).filter(r => existsSync(`${dir}/${r}/score.json`)).map(r => ({ m: json(`${dir}/${r}/run.json`), s: json(`${dir}/${r}/score.json`) })).filter(x => x.m.version === version && x.m.repeat >= from && x.m.repeat <= to).map(({ m, s }) => ({ form: m.form, right: s.right, full: +(s.saved && s.right === s.required && !s.wrong_written), required: s.required })); };
const base = load(a.base), next = load(a.new), forms = [...new Set(base.map(r => r.form))], sum = (l, k) => l.reduce((n, r) => n + r[k], 0);
let x = 20261224; const random = () => ((x = (x * 48271) % 2147483647) / 2147483647), N = 10000;
const groups = forms.map(f => ({ all: [...base, ...next].filter(r => r.form === f), k: next.filter(r => r.form === f).length }));
const uneven = forms.filter(f => base.filter(r => r.form === f).length !== next.filter(r => r.form === f).length); if (uneven.length) console.log(`not the same number of runs on: ${uneven.join(', ')}`);
let worse = false;
for (const [k, name] of [['right', 'required cells right'], ['full', 'fully right runs']]) {
  const total = groups.reduce((n, g) => n + sum(g.all, k), 0), seen = sum(next, k); let hits = 0;
  for (let i = 0; i < N; i++) { let got = 0; for (const g of groups) { const l = [...g.all]; for (let j = 0; j < g.k; j++) { const t = j + Math.floor(random() * (l.length - j)); [l[j], l[t]] = [l[t], l[j]]; got += l[j][k]; } } if (got <= seen) hits++; }
  const p = hits / N; if (p <= 0.05) worse = true; console.log(`${name}: base ${total - seen}, new ${seen}${k === 'right' ? ` of ${sum(next, 'required')}` : ` of ${next.length}`}. A result this low or lower by chance: ${p.toFixed(4)}`);
}
console.log(worse ? 'WORSE by more than chance: nothing is frozen' : 'not worse by more than chance');
