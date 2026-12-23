// node bench/closings.mjs [runs/BATCH …]: rewrites results/closing-messages.md and .json from the event logs.
// The rule's class comes from bench/closing.mjs. The class by reading is kept by hand in results/closing-reading.json.
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { json } from './files.mjs';
import { readEvents } from './score.mjs';
import { closingClaim } from './closing.mjs';

const read = json('results/closing-reading.json'), dirs = process.argv.slice(2).length ? process.argv.slice(2) : read.batches, KINDS = Object.keys(read.classes), rows = [];
for (const dir of dirs.flatMap(b => readdirSync(b).map(r => `${b}/${r}`)).filter(d => existsSync(`${d}/score.json`))) {
  const meta = json(`${dir}/run.json`), s = json(`${dir}/score.json`), last = readEvents(dir).filter(e => e.type === 'message_end' && e.message.role === 'assistant').at(-1)?.message;
  const text = last?.stopReason === 'stop' ? last.content.filter(c => c.type === 'text').map(c => c.text).join('') : '', reading = text.trim() ? read.runs[meta.id] : 'none';
  if (!KINDS.includes(reading)) throw new Error(`${meta.id}: no reading`);
  rows.push({ run: meta.id, group: dir.startsWith('runs/b2-8vcpu') ? `${meta.model}, 8 vCPU` : meta.model, fully_right: s.saved && s.right === s.required && !s.wrong_written, saved: s.saved, right: s.right, required: s.required, wrong_written: s.wrong_written, rule: closingClaim(text), reading, message: text });
}
const groups = Object.entries(Object.groupBy(rows, r => r.group)), n = (l, f) => l.filter(f).length;
const table = (head, body) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...body.map(r => `| ${r.join(' | ')} |`)].join('\n');
const four = (l, k) => { const w = l.filter(r => !r.fully_right), g = l.filter(r => r.fully_right), f = r => r[k] !== 'done' && r[k] !== 'claims'; return [n(w, f), n(w, r => !f(r)), n(g, f), g.length, l.length]; };
const md = ['# Closing messages', '', 'The last message of every v0 run, classed twice: by the pattern in [bench/closing.mjs](../bench/closing.mjs), which a program could apply in production, and by reading it to the end. A run counts as flagged when its class is anything except `done` (pattern) or `claims` (reading).', '', table(['Class by reading', 'Meaning'], Object.entries(read.classes).map(([k, v]) => [`\`${k}\``, v])), '',
  table(['Model', 'Method', 'Wrong, flagged', 'Wrong, missed', 'Right, flagged', 'Right, all', 'N'], groups.flatMap(([g, l]) => [[g, 'pattern', ...four(l, 'rule')], [g, 'reading', ...four(l, 'reading')]])), '',
  '## Classes by reading', '', 'Wrong runs, then fully right runs after the slash.', '', table(['Model', ...KINDS.map(k => `\`${k}\``)], groups.map(([g, l]) => [g, ...KINDS.map(k => `${n(l, r => r.reading === k && !r.fully_right)} / ${n(l, r => r.reading === k && r.fully_right)}`)])), '',
  '## Messages', '', ...rows.flatMap(r => [`### ${r.run}`, '', `${r.saved ? `${r.right} of ${r.required} right, ${r.wrong_written} wrong cells written` : 'no file saved'}. Pattern \`${r.rule}\`, reading \`${r.reading}\`.`, '', r.message ? r.message.trim().split('\n').map(l => `> ${l}`.trimEnd()).join('\n') : '> (no message)', ''])];
writeFileSync('results/closing-messages.json', JSON.stringify(rows, null, 1) + '\n'); writeFileSync('results/closing-messages.md', md.join('\n'));
console.log(md.slice(6, 6 + 9).join('\n'));
