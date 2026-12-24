// node bench/readbacks.mjs         recount wrong writes by span status, and the cost Sentry shows, from sentry/exports/*.json.gz alone
// node bench/readbacks.mjs --pack  write those files from the full read-backs of sentry/read.mjs: spans only, without the conversations part
// Reads nothing but the files: no key, no log and no login. The key's verdict is on each write's span, put there while the run went on.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';

const DIR = new URL('../sentry/exports/', import.meta.url).pathname;
const files = end => readdirSync(DIR).filter(f => f.endsWith(end)).sort();
if (process.argv.includes('--pack')) {
  for (const f of files('.json')) {
    const { read_at, query, spans } = JSON.parse(readFileSync(DIR + f));
    writeFileSync(`${DIR}${f}.gz`, gzipSync(JSON.stringify({ read_at, query, spans }), { level: 9 }));
  }
}

const VERDICT = 'form.write.verdict', COST = 'gen_ai.cost.total_tokens';
const LEFT_OUT = ['refused', 'partial', 'no_cell_changed', 'not_scored'];
const median = l => { const s = l.toSorted((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.join(' | ')} |`)].join('\n');
const byVersion = list => Object.entries(Object.groupBy(list, s => s.release)).sort();

const writes = [], costs = [], left = [];
for (const f of files('.json.gz')) {
  const batch = f.split('.')[0], { read_at, spans } = JSON.parse(gunzipSync(readFileSync(DIR + f)));
  // A first attempt cut off with its sandbox sent no agent span, and the run made again under its name did (runs/excluded.json).
  const whole = new Set(spans.invoke_agent.map(s => s.trace)), named = new Set(spans.invoke_agent.map(s => s['form.run']));
  const cut = s => !whole.has(s.trace) && named.has(s['form.run']);
  const dropped = new Set([...spans.chat, ...spans.execute_tool].filter(cut).map(s => s.trace));
  if (dropped.size) left.push(`- ${batch}: ${[...dropped].join(', ')}`);

  for (const [version, list] of byVersion(spans.execute_tool.filter(s => !cut(s) && s[VERDICT] && !LEFT_OUT.includes(s[VERDICT])))) {
    const wrong = list.filter(s => s[VERDICT] !== 'right'), ok = wrong.filter(s => s['span.status'] === 'ok');
    writes.push([batch, version, list.length, wrong.length, ok.length, wrong.length - ok.length]);
  }
  for (const [version, list] of byVersion(spans.chat.filter(s => !cut(s)))) {
    const runs = Object.values(Object.groupBy(list, s => s['form.run'])).map(l => l.reduce((n, s) => n + (s[COST] ?? 0), 0));
    const sum = runs.reduce((x, y) => x + y, 0);
    costs.push([batch, version, read_at.slice(0, 16).replace('T', ' '), runs.length, list.length, `$${median(runs).toFixed(4)}`, `$${sum.toFixed(3)}`]);
  }
}
console.log([
  '## Accepted writes by span status', '',
  table(['Batch', 'Version', 'Right or wrong by the key', 'Wrong', 'of these, span status ok', 'any other status'], writes), '',
  '## Cost as Sentry shows it', '',
  table(['Batch', 'Version', 'Read back (UTC)', 'Runs', 'Model calls', 'Median run', 'Sum'], costs), '',
  'Traces of first attempts left out:', '', ...left,
].join('\n'));

// --logs: hold each tool span against the run's own log (runs/*/RUN/calls.jsonl). The labels are compared as counts per run, tool and status.
if (process.argv.includes('--logs')) {
  const LABELS = ['form.call.outcome', 'form.write.cell', VERDICT], ROOT = new URL('../runs/', import.meta.url).pathname;
  const count = l => l.reduce((m, k) => m.set(k, (m.get(k) ?? 0) + 1), new Map()), extra = (x, y) => [...x].flatMap(([k, n]) => Array(Math.max(0, n - (y.get(k) ?? 0))).fill(k));
  const logs = Object.fromEntries(readdirSync(ROOT, { withFileTypes: true }).filter(d => d.isDirectory()).flatMap(d => readdirSync(ROOT + d.name).map(r => [r, `${ROOT}${d.name}/${r}/calls.jsonl`])));
  const all = {}, off = {}, status = [];
  for (const f of files('.json.gz')) {
    const { spans } = JSON.parse(gunzipSync(readFileSync(DIR + f))), tools = Object.groupBy(spans.execute_tool, s => s.trace);
    for (const agent of spans.invoke_agent) {
      const seen = (tools[agent.trace] ?? []).map(s => [s['gen_ai.tool.name'].split('__').at(-1), s['span.status'] !== 'ok', ...LABELS.map(k => s[k] ?? null)]);
      const log = readFileSync(logs[agent['form.run']], 'utf8').trim().split('\n').map(l => JSON.parse(l)).map(c => [c.tool, c.error, ...LABELS.map(k => c[k] ?? null)]);
      for (const [tool] of seen) all[tool] = (all[tool] ?? 0) + 1;
      for (const k of extra(count(seen.map(x => JSON.stringify(x))), count(log.map(x => JSON.stringify(x))))) { const [tool] = JSON.parse(k); off[tool] = (off[tool] ?? 0) + 1; }
      status.push(...extra(count(seen.map(x => x.slice(0, 2).join())), count(log.map(x => x.slice(0, 2).join()))));
    }
  }
  console.log(['', '## Tool spans held against the logs', '', table(['Tool', 'Spans', "Labels that aren't in the log"], Object.keys(all).sort().map(t => [t, all[t], off[t] ?? 0])), '', `Spans whose status differs from the log: ${status.length}`].join('\n'));
}
