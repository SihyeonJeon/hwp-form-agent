// node sentry/versions.mjs TITLE : one dashboard over every version and model of the agent, as JSON for
// POST /api/0/organizations/ORG/dashboards/. Versions are Sentry releases. The runs behind it are the counted ones of the version comparison: test
// runs are left out by batch. v0's first runs were sent before form.model existed, so models are told apart by batch.
const [title] = process.argv.slice(2), num = n => `tags[${n},number]`;
const HAIKU = 'form.batch:[d4,d5,d6]', QWEN = 'form.batch:[b3,e1,e3]', RUN = 'gen_ai.operation.name:invoke_agent', FIRST = 'form.batch:[d4,d5,d6,e1,e3]';
const widget = (title, description, conditions, columns, orderby, [x, y, w, h], displayType = 'table') => {
  const names = columns.map(c => c[0]), aggregates = names.filter(n => /\(.*\)$/.test(n));
  return { title, description, displayType, widgetType: 'spans', interval: '1h', layout: { x, y, w, h, minH: 1 }, queries: [{ name: '', conditions, columns: names.filter(n => !aggregates.includes(n)), aggregates, fields: names, fieldAliases: columns.map(c => c[1] ?? ''), orderby }] };
};
const sum = (n, t) => [`sum(${num(n)})`, t], V = ['release', 'version'], N = ['count()', 'runs'];
const score = [V, N, sum('form.score.right', 'right cells'), sum('form.required', 'required cells'), sum('form.score.wrong_written', 'wrong cells'), ['p50(span.duration)', 'median time']];
const free = [V, ['form.model', 'model'], N, sum('form.check.printed_over_writes', 'writes over a printed cell'), sum('form.check.flagged_writes', 'flagged writes'), sum('form.check.hints_left', 'hints left'), sum('form.check.signs_empty', 'signatures empty')];
const widgets = [
  widget('Qwen4 35B A3B: right cells by version', 'Needs the key. Runs without a file count as zero', `${QWEN} ${RUN}`, score, 'release', [0, 0, 3, 3]),
  widget('Claude Haiku 5.5: right cells by version', 'Needs the key. Runs without a file count as zero', `${HAIKU} ${RUN}`, score, 'release', [3, 0, 3, 3]),
  widget('Key-free checks by version', 'Read from the blank form, the calls and the saved file', `${FIRST} ${RUN}`, free, 'release', [0, 3, 6, 3]),
  widget('Runs that need a look', 'What the monitor watches: a printed cell overwritten, nothing saved, a blank file, the output limit, the time limit', `${FIRST} ${RUN} form.check.alert:yes`, [V, ['form.model', 'model'], ['form.check.alert_reason', 'reason'], N], '-count()', [0, 6, 3, 3]),
  widget('Result of the runs', 'Needs the key', `${FIRST} ${RUN}`, [V, ['form.model', 'model'], ['form.outcome', 'outcome'], N], 'release', [3, 6, 3, 3]),
  widget('Writes: key-free flags beside the verdict', 'How often a flag and the key agree', `${FIRST} has:form.check.flags`, [['form.check.flags', 'key-free checks'], ['form.write.verdict', 'key says'], ['count()', 'writes']], '-count()', [0, 9, 3, 4]),
  widget('Refused calls by version', 'By rhwp, or by one of the agent\'s own checks', `${FIRST} form.call.outcome:refused`, [V, ['form.call.refused_by', 'refused by'], ['form.call.refusal', 'reason'], ['count()', 'calls']], '-count()', [3, 9, 3, 4]),
];
console.log(JSON.stringify({ title, widgets, projects: [], environment: [], period: '14d', filters: {} }));
