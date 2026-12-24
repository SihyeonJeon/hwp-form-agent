// node bench/stretch.mjs --run runs/hqb/RUN --from 44 --to 99 --out results/NAME : what one stretch of a run's tool calls cost, from its event log.
// Calls are counted from 0. A model message belongs to the stretch when its first tool call does.
import { writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { json } from './files.mjs';
import { readEvents } from './score.mjs';
const { values: a } = parseArgs({ options: Object.fromEntries(['run', 'from', 'to', 'out'].map(k => [k, { type: 'string' }])) }), m = json(`${a.run}/run.json`); let i = 0;
const all = readEvents(a.run).filter(e => e.type === 'message_end' && e.message.role === 'assistant').map(e => { const first = i, tools = e.message.content.filter(c => c.type === 'toolCall'); i += tools.length; return { first, tools, u: e.message.usage }; });
const l = all.filter(x => x.tools.length && x.first >= +a.from && x.first <= +a.to), sum = (l, f) => l.reduce((n, x) => n + f(x.u), 0), tokens = l => ({ messages: l.length, tokens_in: sum(l, u => u.input + u.cacheRead + u.cacheWrite), of_these_read_from_the_cache: sum(l, u => u.cacheRead), tokens_out: sum(l, u => u.output) });
const kinds = Object.values(Object.groupBy(l.flatMap(x => x.tools), c => JSON.stringify([c.name, c.arguments]))).map(x => ({ tool: x[0].name, arguments: x[0].arguments, times: x.length }));
const out = { run: m.id, calls: `${a.from} to ${a.to}, counted from 0`, stretch: tokens(l), whole_run: tokens(all), different_calls: kinds }; console.log(JSON.stringify(out, null, 1)); if (a.out) writeFileSync(`${a.out}.json`, JSON.stringify(out, null, 1) + '\n');
