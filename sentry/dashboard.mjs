// node sentry/dashboard.mjs TITLE 'form.batch:b2' ENVIRONMENT : prints the dashboard as JSON, for POST /api/0/organizations/ORG/dashboards/
// Every widget is a plain span query, so each figure can be opened in Explore.
const [title, only, environment] = process.argv.slice(2), num = n => `tags[${n},number]`;
const RUN = `${only} gen_ai.operation.name:invoke_agent`, WRITE = `${only} has:form.write.verdict`, MODEL = `${only} gen_ai.operation.name:chat`;
// columns: [[field, heading], ...]. An aggregate has brackets.
const widget = (title, description, conditions, columns, orderby, [x, y, w, h], displayType = 'table') => {
  const names = columns.map(c => c[0]), aggregates = names.filter(n => /\(.*\)$/.test(n));
  return { title, description, displayType, widgetType: 'spans', interval: '5m', layout: { x, y, w, h, minH: 1 },
    queries: [{ name: '', conditions, columns: names.filter(n => !aggregates.includes(n)), aggregates, fields: names, fieldAliases: columns.map(c => c[1] ?? ''), orderby }] };
};
const N = ['count()', 'count'], VERDICT = ['form.write.verdict', 'key says'], sum = (n, title) => [`sum(${num(n)})`, title], big = (title, description, conditions, x) => widget(title, description, conditions, [['count()']], '', [x, 0, 1, 1], 'big_number'), accepted = `${WRITE} span.status:ok`;
const widgets = [
  big('Agent runs', 'Spans of the agent, one per run', RUN, 0),
  big('Status ok', 'Green in the trace list', `${RUN} span.status:ok`, 1),
  big('Fully right', 'Every required cell right, no wrong cell written', `${RUN} form.outcome:correct`, 2),
  big('No file saved', 'The agent ended without saving the form', `${RUN} form.outcome:no_file`, 3),
  big('Stopped by limit', 'The time limit ended the run', `${RUN} form.stop:time_limit`, 4),
  big('Refused calls', 'Tool spans with status error', `${only} gen_ai.operation.name:execute_tool span.status:error`, 5),
  widget('Writes: key and span status', 'A refused call is the only write Sentry shows as an error', WRITE, [VERDICT, ['span.status', 'span status'], N], '-count()', [0, 1, 3, 3]),
  widget('Writes: key and overflow note', 'rhwp reports text that does not fit its cell', accepted, [VERDICT, ['form.write.overflow', 'overflow'], N], '-count()', [3, 1, 3, 3]),
  widget('Writes that changed the page count', 'Pages added by the write, from the mirror process', `${accepted} ${num('form.write.pages_added')}:!=0`, [VERDICT, ['form.write.role', 'cell is'], N, sum('form.write.pages_added', 'pages added')], '-count()', [0, 4, 3, 2]),
  widget('Writes that changed 2 pages or more', "rhwp's changedPages note", `${accepted} ${num('form.write.changed_pages')}:>1`, [VERDICT, ['form.write.role', 'cell is'], N], '-count()', [3, 4, 3, 2]),
  widget('Cells by form', 'Runs without a file count as zero right', RUN, [['form.id', 'form'], ['count()', 'runs'], sum('form.score.right', 'right cells'), sum('form.required', 'required cells'), sum('form.score.wrong_written', 'wrong cells written')], '-count()', [0, 6, 6, 2]),
  widget('Every run', 'Sort by a column: does the order lead to the wrong runs?', RUN, [['form.run', 'run'], ['form.outcome', 'outcome'], ['form.stop', 'stop'], ['form.closing', 'closing'], sum('form.score.right', 'right'), sum('form.required', 'required'), sum('form.refused', 'refused'), sum('form.calls', 'tool calls'), ['sum(gen_ai.usage.total_tokens)', 'tokens'], ['max(span.duration)', 'duration']], '-max(span.duration)', [0, 8, 6, 4]),
  widget('Model calls', 'The cost Sentry stores: priced from its table unless the client sends one', MODEL, [['gen_ai.request.model', 'model'], ['count()', 'calls'], ['sum(gen_ai.usage.input_tokens)', 'input tokens'], ['sum(gen_ai.usage.output_tokens)', 'output tokens'], ['sum(gen_ai.cost.total_tokens)', 'cost'], ['p50(span.duration)', 'median duration']], '-count()', [0, 12, 6, 2]),
];
console.log(JSON.stringify({ title, widgets, projects: [], environment: [environment], period: '14d', filters: {} }));
