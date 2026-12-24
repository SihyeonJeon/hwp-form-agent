// node sentry/versions.mjs TITLE : one dashboard over every version and model of the agent, as JSON for
// POST /api/0/organizations/ORG/dashboards/. Versions are Sentry releases. The runs behind it are the counted ones of the version comparison: test
// runs are left out by batch. v0's first runs were sent before form.model existed, so models are told apart by batch.
const [title] = process.argv.slice(2), num = n => `tags[${n},number]`;
// The trace left out is a first attempt whose files were lost with its sandbox (runs/excluded.json).
const LOST = '!trace:97ea486a335f48b7bdb036349c763062', HAIKU = `form.batch:[d4,d5,d6] ${LOST}`, QWEN = 'form.batch:[b3,e1,e3]', RUN = 'gen_ai.operation.name:invoke_agent', FIRST = `form.batch:[d4,d5,d6,e1,e3] ${LOST}`;
const widget = (title, description, conditions, columns, orderby, [x, y, w, h], displayType = 'table') => {
  const names = columns.map(c => c[0]), aggregates = names.filter(n => /\(.*\)$/.test(n));
  return { title, description, displayType, widgetType: 'spans', interval: '1h', layout: { x, y, w, h, minH: 1 }, queries: [{ name: '', conditions, columns: names.filter(n => !aggregates.includes(n)), aggregates, fields: names, fieldAliases: columns.map(c => c[1] ?? ''), orderby }] };
};
const sum = (n, t) => [`sum(${num(n)})`, t], V = ['release', 'version'], N = ['count()', 'runs'];
const score = [V, N, sum('form.score.right', 'right cells'), sum('form.required', 'required'), sum('form.score.wrong_written', 'wrong'), ['p50(span.duration)', 'median']];
const free = [V, ['form.model', 'model'], N, sum('form.check.printed_over_writes', 'writes over a printed cell'), sum('form.check.flagged_writes', 'flagged writes'), sum('form.check.hints_left', 'hints left'), sum('form.check.signs_empty', 'signatures empty')];
// The held-out forms, on the frozen version. Set A and set B are never added up.
const HELD = [['hqb', 'Set B, Qwen4 35B A3B'], ['hqa', 'Set A, Qwen4 35B A3B'], ['hhb', 'Set B, Claude Haiku 5.5'], ['hha', 'Set A, Claude Haiku 5.5']], 
  // First attempts cut off when their sandbox stopped, each made again on a new one (runs/excluded.json). They sent tool spans and no agent span.
  CUT = ['04ca67c36d064cd89c84e54329628d11', '5c59c4d05d1441879851591eb498e00f', '031a57a0f38b4716a09eee34283e69ac', 'a9ef45f524be4c279d6cd5bc7fdc7112', 'c1e89bfece8d46d9840dc07b30517d99'],
  ANY = `form.batch:[hqb,hqa,hhb,hha] ${CUT.map(t => `!trace:${t}`).join(' ')}`;
// Fix 2 was chosen on the thirteen forms above (batch g1) and then run on set C beside v0 and All 3 (batch hhc). Top of the page.
const look = b => widget(`${b === 'hhc' ? 'Set C, Claude Haiku 5.5' : 'Choice of the repair'}: runs that need a look`, 'The second rule, form.check.look. No key needed', `form.batch:${b} ${RUN} form.check.look:yes`, [V, ['form.check.look_reason', 'reason'], N], '-count()', [b === 'hhc' ? 0 : 3, 3, 3, 3]);
const second = [
  widget('Held-out forms: Set C, Claude Haiku 5.5', 'Needs the key. Runs without a file count as zero', `form.batch:hhc ${RUN}`, score, 'release', [0, 0, 3, 3]),
  widget('Choice of the repair: thirteen known forms, Claude Haiku 5.5', 'Needs the key. Two candidates; fix2a became fix2', `form.batch:g1 ${RUN}`, score, 'release', [3, 0, 3, 3]),
  look('hhc'), look('g1'),
  widget('Set C, Claude Haiku 5.5: runs that need a look, by form', 'On three forms the second rule marks every run. The result needs the key', `form.batch:hhc ${RUN}`, [['form.id', 'form'], ['form.outcome', 'result by the key'], N, ['count_if(form.check.look,equals,yes)', 'marked by look'], ['count_if(form.check.alert,equals,yes)', 'marked by alert']], 'form.id', [0, 6, 6, 3]),
  // The all3 run that the time limit stopped sent no agent span and saved no file. It counts 0 cells, so the sum is right and a count of runs would say 4.
  widget('Uiwang City form, Qwen4 35B A3B: required cells right, of 110', 'Five runs of each version, 22 cells each. Needs the key', `form.batch:[hqb,gq] form.id:uiwang-sns ${RUN}`, [V, sum('form.score.right', 'required cells right')], 'release', [0, 9, 6, 2]),
];
// Accepted writes the key calls wrong, whatever the span status says: these are all ok. Writes that changed no cell, that the key leaves out
// or that hold part of the answer are not among them.
const wrongOk = (name, batch, x) => widget(`${name}: wrong writes with span status ok`, 'Accepted by the tool, wrong by the key', `${batch} has:form.check.flags has:form.write.verdict !form.write.verdict:[right,partial,no_cell_changed,not_scored] span.status:ok`, [['form.write.verdict', 'key says'], ['form.check.flags', 'key-free checks'], ['count()', 'writes']], '-count()', [x, 9, 3, 4]);
const widgets = [
  ...second,
  ...HELD.map(([b, t], i) => widget(`Held-out forms: ${t}`, 'Needs the key. Runs without a file count as zero', `form.batch:${b} ${RUN}`, score, 'release', [i % 2 ? 3 : 0, i < 2 ? 0 : 3, 3, 3])),
  widget('Held-out forms: key-free checks', 'Read from the blank form, the calls and the saved file', `${ANY} ${RUN}`, [V, ['form.split', 'set'], ...free.slice(1)], 'release', [0, 6, 6, 3]),
  wrongOk('Held-out forms, sets A and B', ANY, 0),
  widget('Held-out forms: runs that need a look', 'What the monitor watches', `${ANY} ${RUN} form.check.alert:yes`, [V, ['form.split', 'set'], ['form.model', 'model'], ['form.check.alert_reason', 'reason'], N], '-count()', [3, 9, 3, 4]),
  // Without the all3 run that was killed: it sent no agent span. The logs have 52 wrong runs of all3, 2 of them marked. Set A is `held-out`, set B `held-out-b`.
  widget("Sets A and B: runs the first alert marks, by version and the key's result", 'The first alert is form.check.alert. The result needs the key', `${ANY} ${RUN}`, [V, ['form.split', 'set'], ['form.outcome', 'result by the key'], N, ['count_if(form.check.alert,equals,yes)', 'marked by the alert']], '-release', [0, 9, 6, 4]),
  wrongOk('Held-out forms, set C', 'form.batch:hhc', 0),
  widget('Held-out forms, sets A and B: every write with span status ok', 'Key-free flags beside what the key says', `${ANY} has:form.check.flags span.status:ok`, [['form.check.flags', 'key-free checks'], ['form.write.verdict', 'key says'], ['count()', 'writes']], '-count()', [3, 9, 3, 4]),
  widget('Development forms: Qwen4 35B A3B, right cells by version', 'Needs the key. Runs without a file count as zero', `${QWEN} ${RUN}`, score, 'release', [0, 13, 3, 3]),
  widget('Development forms: Claude Haiku 5.5, right cells by version', 'Needs the key. Runs without a file count as zero', `${HAIKU} ${RUN}`, score, 'release', [3, 13, 3, 3]),
  widget('Development forms: key-free checks by version', 'Read from the blank form, the calls and the saved file', `${FIRST} ${RUN}`, free, 'release', [0, 16, 6, 3]),
  widget('Development forms: runs that need a look', 'What the monitor watches: a printed cell overwritten, nothing saved, a blank file, the output limit, the time limit', `${FIRST} ${RUN} form.check.alert:yes`, [V, ['form.model', 'model'], ['form.check.alert_reason', 'reason'], N], '-count()', [0, 19, 3, 3]),
  widget('Development forms: result of the runs', 'Needs the key', `${FIRST} ${RUN}`, [V, ['form.model', 'model'], ['form.outcome', 'outcome'], N], 'release', [3, 19, 3, 3]),
  widget('Development forms: writes: key-free flags beside the verdict', 'How often a flag and the key agree', `${FIRST} has:form.check.flags`, [['form.check.flags', 'key-free checks'], ['form.write.verdict', 'key says'], ['count()', 'writes']], '-count()', [0, 22, 3, 4]),
  widget('Development forms: refused calls by version', 'By rhwp, or by one of the agent\'s own checks', `${FIRST} form.call.outcome:refused`, [V, ['form.call.refused_by', 'refused by'], ['form.call.refusal', 'reason'], ['count()', 'calls']], '-count()', [3, 22, 3, 4]),
];
// Height of each line of the page, fitted to its rows: a table shows about 3 rows at 2, 6 at 3, 9 at 4, 12 at 5 and 15 at 6.
const HEIGHTS = [2, 5, 4, 2, 2, 2, 4, 4, 4, 4, 5, 6, 4, 4]; let line = -1, top = 0;
for (const w of widgets) { if (w.layout.x === 0) { top += HEIGHTS[line] ?? 0; line += 1; } w.layout.y = top; w.layout.h = HEIGHTS[line]; }
console.log(JSON.stringify({ title, widgets, projects: [], environment: [], period: '14d', filters: {} }));
