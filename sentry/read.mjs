// node sentry/read.mjs OUT.json [--query 'release:v0 environment:m1'] [--period 14d]
// Reads the spans and conversations of this project back from Sentry. GET requests only.
// SENTRY_AUTH_TOKEN (org:read, project:read, event:read) and SENTRY_ORG come from the environment.
import { writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
const { values: a, positionals: [out] } = parseArgs({ allowPositionals: true, options: { query: { type: 'string', default: 'release:v0' }, period: { type: 'string', default: '14d' }, project: { type: 'string', default: 'form-agent' } } });
const base = `https://sentry.io/api/0/organizations/${process.env.SENTRY_ORG}`, headers = { Authorization: `Bearer ${process.env.SENTRY_AUTH_TOKEN}` };
export const get = async path => { for (let i = 0; i < 6; i++) { const r = await fetch(base + path, { headers }); if (r.status === 429) { await new Promise(s => setTimeout(s, 3000 * (i + 1))); continue; } if (!r.ok) throw new Error(`${r.status} ${path.slice(0, 80)} ${(await r.text()).slice(0, 200)}`); return r.json(); } throw new Error('rate limited'); };
const project = (await get('/projects/')).find(p => p.slug === a.project).id;
const common = ['id', 'trace', 'timestamp', 'span.op', 'span.description', 'span.status', 'span.duration', 'error.type', 'release', 'environment', 'gen_ai.conversation.id', 'form.run'];
const FIELDS = {
  invoke_agent: ['form.id', 'form.split', 'form.outcome', 'form.stop', 'form.saved', 'form.score.right', 'form.required', 'form.score.wrong_written', 'form.calls', 'form.refused', 'form.longest_repeat', 'form.repeated_calls', 'form.writes', 'form.writes.not_right', 'form.writes.overflow', 'form.pages', 'form.pages_over_blank', 'form.closing', 'form.mirror_differs', 'form.serving', 'form.check.alert', 'form.check.alert_reason', 'form.check.look', 'form.check.look_reason', 'form.check.text_missing', 'form.guard.refusals', 'form.guard.refusals_one_cell', 'form.guard.overruled_writes', 'form.writes.one_cell'],
  chat: ['gen_ai.operation.type', 'gen_ai.request.model', 'gen_ai.response.model', 'gen_ai.provider.name', 'gen_ai.usage.input_tokens', 'gen_ai.usage.output_tokens', 'gen_ai.usage.cache_read.input_tokens', 'gen_ai.cost.total_tokens', 'gen_ai.response.time_to_first_token'],
  execute_tool: ['gen_ai.tool.name', 'form.call.outcome', 'form.call.repeat', 'form.call.refusal', 'form.write.cell', 'form.write.role', 'form.write.verdict', 'form.write.overflow', 'form.write.changed_pages', 'form.write.pages', 'form.write.pages_added', 'form.write.pages_over_blank', 'form.write.replaced_kind', 'form.write.changed', 'form.write.times', 'form.guard.refused', 'form.guard.cell', 'form.guard.refusals_on_cell', 'form.guard.overruled', 'form.sofar.calls', 'form.sofar.guard_refusals', 'form.sofar.guard_refusals_one_cell', 'form.sofar.writes_one_cell'],
};
// Sentry keeps numbers apart from text: a numeric attribute of our own has to be asked for as tags[name,number].
const NUMBER = /^form\.(required|score\.|calls|refused|longest_repeat|repeated_calls|writes|pages|mirror|call\.repeat|write\.(changed_pages|pages|times)|sofar\.|guard\.(refusals|overruled_writes)|check\.text_missing)/, asked = f => (NUMBER.test(f) ? `tags[${f},number]` : f);
const spans = {};
for (const [op, extra] of Object.entries(FIELDS)) {
  spans[op] = [];
  for (let i = 0; ; i += 100) {
    const q = new URLSearchParams({ dataset: 'spans', project, statsPeriod: a.period, per_page: '100', cursor: `0:${i}:0`, sort: 'timestamp', query: `${a.query} gen_ai.operation.name:${op}` });
    for (const f of [...common, ...extra]) q.append('field', asked(f));
    const { data } = await get(`/events/?${q}`); spans[op].push(...data.map(d => Object.fromEntries(Object.entries(d).map(([k, v]) => [k.replace(/^tags\[(.*),number\]$/, '$1'), v])))); if (data.length < 100) break;
  }
}
const conversations = [];
for (let i = 0; ; i += 100) { const page = await get(`/agents/conversations/?${new URLSearchParams({ project, statsPeriod: a.period, per_page: '100', cursor: `0:${i}:0`, query: a.query })}`); conversations.push(...page); if (page.length < 100) break; }
writeFileSync(out, JSON.stringify({ read_at: new Date().toISOString(), query: a.query, spans, conversations }, null, 1));
console.log(Object.entries(spans).map(([k, v]) => `${k} ${v.length}`).join(', '), 'conversations', conversations.length);
