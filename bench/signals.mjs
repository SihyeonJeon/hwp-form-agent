// node bench/signals.mjs --runs runs/b2[,runs/OTHER] --sentry sentry/exports/b2.json --out results/signals [--version all3]
// Applies docs/signals.md: truth from the scorer, signals from Sentry's own figures and the tool's notes in the event log.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { basename, dirname } from 'node:path';
import { json } from './files.mjs';
import { LEFT_OUT, writesOf } from './writes.mjs';
import { timetableFilled } from './timetable.mjs';

const { values: a } = parseArgs({ options: { runs: { type: 'string' }, sentry: { type: 'string' }, out: { type: 'string' }, version: { type: 'string' } } });
const read = Object.fromEntries((existsSync('results/closing-messages.json') ? json('results/closing-messages.json') : []).map(r => [r.run, r.reading]));
const sentry = json(a.sentry), by = (list, k) => Object.groupBy(list, s => s[k]), sum = (l, f) => l.reduce((n, x) => n + (f(x) ?? 0), 0);
const agents = by(sentry.spans.invoke_agent, 'form.run'), chats = by(sentry.spans.chat, 'form.run'), tools = by(sentry.spans.execute_tool, 'form.run'), convs = Object.fromEntries((sentry.conversations ?? []).map(c => [c.conversationId, c]));

const problems = [], moved = [], runs = [], calls = [], cells = [];
for (const dir of a.runs.split(',').flatMap(b => readdirSync(b).map(r => `${b}/${r}`)).filter(d => existsSync(`${d}/score.json`))) {
  const meta = json(`${dir}/run.json`), s = json(`${dir}/score.json`), id = meta.id; if (a.version && meta.version !== a.version) continue; // A run stopped by the time limit can end before pi sends its agent span. Its trace is then read from the spans that did arrive.
  const lone = !agents[id]?.[0] && [...new Set((chats[id] ?? []).map(x => x.trace))], agent = agents[id]?.[0] ?? (lone.length === 1 ? { trace: lone[0], 'span.status': 'none', 'span.duration': meta.seconds * 1000 } : undefined); if (lone && agent) problems.push(`${id}: no agent span in Sentry; its ${chats[id].length} model spans and ${(tools[id] ?? []).length} tool spans are there`);
  const mineOnly = l => (l ?? []).filter(x => x.trace === agent?.trace), chat = mineOnly(chats[id]), tool = mineOnly(tools[id]);
  // A run lost with its sandbox left spans under the same conversation id, in a trace of its own without an agent span. Its repeat is read from its own trace.
  // The read-backs in the repository have no conversations part. The same three counts then come from the spans.
  const conv = convs[id]?.traceIds?.length > 1 || (!sentry.conversations && chat.length) ? { ...convs[id], errors: [...tool, ...chat].filter(t => t['span.status'] === 'error').length, toolCalls: tool.length, llmCalls: chat.length } : convs[id];
  if (!conv || !agent) { problems.push(`${id}: missing in Sentry`); continue; }
  const local = { llmCalls: s.model_calls, toolCalls: s.tool_calls, toolErrors: s.refused, tokensIn: s.tokens_in, tokensOut: s.tokens_out }, theirs = { llmCalls: chat.length, toolCalls: tool.length, toolErrors: tool.filter(t => t['span.status'] === 'error').length, tokensIn: sum(chat, c => c['gen_ai.usage.input_tokens']), tokensOut: sum(chat, c => c['gen_ai.usage.output_tokens']) };
  for (const k in local) if (local[k] !== theirs[k]) problems.push(`${id}: ${k} log ${local[k]} Sentry ${theirs[k]}`);
  const last = {}, { writes, unlogged } = writesOf(dir); if (unlogged) problems.push(`${id}: ${unlogged} calls missing from calls.jsonl`);
  for (const x of writes) {
    if (x.done && x.verdict !== x.logged) moved.push(`${id}: ${x.tool} ${x.cell ?? ''} \`${x.logged}\` on the span, \`${x.verdict}\` here`);
    const w = { run: id, model: meta.model, form: meta.form, saved: s.saved, tool: x.tool, cell: x.cell, role: x.role, verdict: x.verdict, error: x.error, overflow: Boolean(x.overflow), manyPages: (x.changedPages ?? 0) > 1, pageCount: Boolean(x.pagesAdded), repeated: x.streak >= 3 };
    calls.push(w); if (x.done) for (const c of x.changed) last[c.cell] = w;
  }
  if (s.saved) for (const c of s.cells.filter(c => c.changed)) cells.push({ run: id, model: meta.model, form: meta.form, cell: c.cell, role: c.role, verdict: c.verdict, untraced: !last[c.cell], ...(({ error, overflow, manyPages, pageCount, repeated }) => ({ error, overflow, manyPages, pageCount, repeated }))(last[c.cell] ?? {}) });
  const mine = calls.filter(c => c.run === id && !c.error);
  runs.push({
    run: id, model: meta.model, form: meta.form, serving: meta.serving, trace: agent.trace, timetable: meta.form === 'seoul-park' ? timetableFilled(dir) : undefined, saved: s.saved, right: s.right, required: s.required, wrong_written: s.wrong_written, fully_right: s.saved && s.right === s.required && !s.wrong_written,
    right_after_reading: s.right_after_reading ?? s.right, fully_after_reading: s.saved && s.right_after_reading === s.required && !s.cells.some(c => c.changed && !['right', 'accepted'].includes(c.after_reading ?? c.verdict)), stop_right: s.right_in_session, stop_wrong: s.wrong_written_in_session,
    green: agent['span.status'] === 'ok', stopped: agent['form.stop'] === 'time_limit' || meta.exit === 124, closing: agent['form.closing'], reading: read[id], errors: conv.errors,
    duration_s: Math.round(agent['span.duration'] / 100) / 10, tokens_in: theirs.tokensIn, tokens_out: theirs.tokensOut, tool_calls: conv.toolCalls, model_calls: conv.llmCalls, cost_usd: chat.some(c => c['gen_ai.cost.total_tokens'] != null) ? sum(chat, c => c['gen_ai.cost.total_tokens']) : null,
    overflow: mine.some(c => c.overflow), manyPages: mine.some(c => c.manyPages), pageCount: Boolean(agent['form.pages_over_blank']), repeated: calls.some(c => c.run === id && c.repeated) || agent['form.longest_repeat'] >= 3,
  });
}

const RUN = [['Sentry error count, 1 or more', r => r.errors > 0], ['`overflow` note on 1 write or more', r => r.overflow], ['`changedPages` lists 2 pages or more', r => r.manyPages], ['Page count of the saved file differs from the blank form', r => r.pageCount], ['3 identical calls in a row or more', r => r.repeated], ["Closing message, pattern: doesn't claim the form is filled", r => r.closing !== 'done'], ['Closing message, read by a person or agent: names anything open', r => r.reading !== 'claims']];
const WRITE = [['Tool span has status `error`', w => w.error], ['`overflow` note', w => w.overflow], ['`changedPages` lists 2 pages or more', w => w.manyPages], ['Page count changed with this write', w => w.pageCount], ['3rd identical call in a row or later', w => w.repeated]];
const SORTED = [['Duration', 'duration_s'], ['Input tokens', 'tokens_in'], ['Output tokens', 'tokens_out'], ['Tool calls', 'tool_calls'], ['Cost shown by Sentry', 'cost_usd']];
const four = (items, wrong, flag) => { const w = items.filter(wrong), r = items.filter(x => !wrong(x)); return [w.filter(flag).length, w.filter(x => !flag(x)).length, r.filter(flag).length, r.length, items.length]; };
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.join(' | ')} |`)].join('\n');
const COLS = ['Signal', 'Wrong, flagged', 'Wrong, missed', 'Right, flagged', 'Right, all', 'N'], bad = r => !r.fully_right, wrongV = w => w.verdict !== 'right';

function section(title, rs, ws, cs) {
  const judged = ws.filter(w => !w.error && !LEFT_OUT.includes(w.verdict)), out = [`## ${title}`, ''], unsaved = rs.filter(r => !r.saved);
  const park = rs.filter(r => r.fully_right && r.form === 'seoul-park');
  out.push(`Fully right runs: ${rs.filter(r => r.fully_right).length} of ${rs.length}.${park.length ? ` ${park.length} of these ${park.length === 1 ? 'is' : 'are'} seoul-park, where the key leaves out the timetable inside a cell of the plan page: ${park.filter(r => r.timetable).length} of ${park.length} have it filled.` : ''} Green (agent span \`ok\`): ${rs.filter(r => r.green).length} of ${rs.length}. Stopped by the time limit: ${rs.filter(r => r.stopped).length} of ${rs.length}. No file saved: ${unsaved.length} of ${rs.length}. Required cells right: ${sum(rs, r => r.right)} of ${sum(rs, r => r.required)}, unsaved runs counted as zero.`, '', `After reading the cells (keys/manual-review.json): ${sum(rs, r => r.right_after_reading)} required cells right, ${rs.filter(r => r.fully_after_reading).length} runs fully right. The tables use the scorer's own figures.`, '');
  out.push('### Runs, yes or no signals', '', table(COLS, RUN.filter(([n]) => !n.includes('read by') || rs.every(r => r.reading)).map(([n, f]) => [n, ...four(rs, bad, f)])), '');
  out.push('### Runs, sorted signals', '', 'Wrong runs / fully right runs among the first 5 and the first 10 of each order.', '', table(['Signal', 'High to low, 5', 'High to low, 10', 'Low to high, 5', 'Low to high, 10', 'N with a value'], SORTED.map(([n, k]) => {
    const have = rs.filter(r => r[k] != null), down = have.toSorted((x, y) => y[k] - x[k] || x.run.localeCompare(y.run)), up = have.toSorted((x, y) => x[k] - y[k] || x.run.localeCompare(y.run)), top = (l, c) => (have.length ? `${l.slice(0, c).filter(bad).length} / ${l.slice(0, c).filter(r => !bad(r)).length}` : 'no value');
    return [n, top(down, 5), top(down, 10), top(up, 5), top(up, 10), have.length];
  })), '');
  out.push('### Writes, by call', '', `${ws.length} write calls: ${ws.filter(w => w.error).length} refused by rhwp, ${ws.filter(w => !w.error && LEFT_OUT.includes(w.verdict)).length} left out (${LEFT_OUT.map(v => `${v.replaceAll('_', ' ')} ${ws.filter(w => !w.error && w.verdict === v).length}`).join(', ')}), ${judged.length} judged: ${judged.filter(wrongV).length} wrong, ${judged.filter(w => !wrongV(w)).length} right.`, '', table(COLS, WRITE.map(([n, f]) => [n, ...four(judged, wrongV, f)])), '');
  out.push('### Writes, by cell', '', `Last state of each written cell in the ${rs.length - unsaved.length} runs that saved a file. ${unsaved.length} ${unsaved.length === 1 ? 'run' : 'runs'} saved none.`, '', table(COLS, WRITE.map(([n, f]) => [n, ...four(cs, wrongV, f)])), '');
  const kinds = {}; for (const c of cs) if (wrongV(c)) kinds[c.verdict] = (kinds[c.verdict] ?? 0) + 1;
  out.push(`Wrong cells by kind: ${Object.entries(kinds).sort((x, y) => y[1] - x[1]).map(([k, n]) => `${k.replaceAll('_', ' ')} ${n}`).join(', ') || 'none'}.`, '');
  return out.join('\n');
}

const models = [...new Set(runs.map(r => r.model))].sort(), md = [`# Signal table`, '', `Rules: [docs/signals.md](../docs/signals.md). Sentry figures read ${sentry.read_at}.${a.version ? ` Version ${a.version} only.` : ''}`, ''];
if (runs.length && !runs.some(r => r.fully_right)) md.push('No run is fully right, so the run tables only say how often a signal fires. Compare signals on the write tables.', '');
if (models.length > 1) md.push(section('All models', runs, calls, cells)); for (const m of models) md.push(section(m, runs.filter(r => r.model === m), calls.filter(c => c.model === m), cells.filter(c => c.model === m)));
md.push('## Runs', '', 'For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.', '', table(['Run', 'Right', 'After reading', 'Wrong cells written', 'File', 'Open document at the end: right / wrong written', 'Green', 'Stopped', 'Closing', 'Errors', 'Seconds', 'Tokens in', 'Tokens out', 'Tool calls', 'Cost'], runs.map(r => [r.run, `${r.right}/${r.required}`, r.right_after_reading, r.wrong_written, r.saved ? 'yes' : 'no', r.saved ? 'saved' : `${r.stop_right} / ${r.stop_wrong}`, r.green ? 'yes' : 'no', r.stopped ? 'yes' : 'no', r.closing, r.errors, r.duration_s, r.tokens_in, r.tokens_out, r.tool_calls, r.cost_usd == null ? 'none' : `$${r.cost_usd.toFixed(4)}`])), '');
md.push('## Every cut point', '', 'Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.', '', table(['Model', 'Signal', 'Order'], models.flatMap(m => SORTED.map(([n, k]) => [m, n, runs.filter(r => r.model === m && r[k] != null).toSorted((x, y) => y[k] - x[k] || x.run.localeCompare(y.run)).map(r => (bad(r) ? 'W' : 'R')).join('') || 'no value']))), '');
md.push('## Verdicts that differ from the span', '', moved.length ? moved.map(m => `- ${m}`).join('\n') : 'None.', '');
md.push('## Sentry against the event logs', '', problems.length ? problems.map(p => `- ${p}`).join('\n') : `Model calls, tool calls, tool errors and tokens agree on all ${runs.length} runs.`, '');
mkdirSync(dirname(a.out), { recursive: true }); writeFileSync(`${a.out}.md`, md.join('\n')); writeFileSync(`${a.out}.json`, JSON.stringify({ read_at: sentry.read_at, runs, calls, cells, problems }, null, 1) + '\n');
console.log(`${runs.length} runs, ${calls.length} write calls, ${cells.length} written cells, ${problems.length} differences`);
