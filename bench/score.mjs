// node bench/score.mjs [--check] [RUN_DIR...] : score saved runs against their keys, without a model. No folder: every run
// under runs/. --check compares with the recorded score.json and leaves the saved runs as they are.
// Reads the filled form through rhwp and writes score.json. filled.tables.json keeps the text of its cells; it is read
// only when the filled form itself is not there.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { basename, join } from 'node:path';
import { gridMap, judgeForm, norm } from './judge.mjs';
import { ROOT, formPath, json, originalTables, readControls, readTables } from './files.mjs';

export function readEvents(dir) {
  const p = join(dir, 'events.jsonl'), text = existsSync(p) ? readFileSync(p, 'utf8') : existsSync(p + '.gz') ? gunzipSync(readFileSync(p + '.gz')).toString() : '';
  return text.split('\n').filter(l => l.startsWith('{')).flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } });
}

export function summarizeEvents(events) {
  const msgs = events.filter(e => e.type === 'message_end').map(e => e.message), asst = msgs.filter(m => m.role === 'assistant');
  const sum = f => asst.reduce((n, m) => n + (f(m.usage ?? {}) ?? 0), 0), calls = asst.flatMap(m => m.content.filter(c => c.type === 'toolCall'));
  const results = msgs.filter(m => m.role === 'toolResult'); let streak = 0, longest = 0, prev;
  for (const c of calls) { const s = JSON.stringify([c.name, c.arguments]); streak = s === prev ? streak + 1 : 1; prev = s; longest = Math.max(longest, streak); }
  return { model_calls: asst.length, tool_calls: results.length, refused: results.filter(m => m.isError).length, longest_repeat: longest, tokens_in: sum(u => (u.input ?? 0) + (u.cacheRead ?? 0) + (u.cacheWrite ?? 0)), tokens_in_uncached: sum(u => u.input), tokens_out: sum(u => u.output), last_stop: asst.at(-1)?.stopReason ?? null, closing: asst.at(-1)?.content.filter(c => c.type === 'text').map(c => c.text).join('').slice(0, 600) ?? '' };
}

export function scoreFile(form, file) {
  const tables = readTables(file), controls = readControls(file, tables.tables);
  return { tables, controls, ...judgeForm(json(`${ROOT}keys/${form}.key.json`), gridMap(tables), gridMap(originalTables(form)), controls) };
}

export function scoreRun(dir, write = true) {
  const meta = json(join(dir, 'run.json')), key = json(`${ROOT}keys/${meta.form}.key.json`), saved = readdirSync(dir).find(f => f.startsWith('filled.hwp')), kept = join(dir, 'filled.tables.json');
  const rec = { run: basename(dir), ...summarizeEvents(readEvents(dir)), saved: Boolean(saved) || existsSync(kept) };
  if (!rec.saved) {
    // Nothing to score. What the open document held when the run ended is kept apart from the score.
    const original = gridMap(originalTables(meta.form)), grid = { ...original }, log = join(dir, 'calls.jsonl');
    for (const c of existsSync(log) ? readFileSync(log, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : []) if (!c.error) {
      if (c.tool === 'hwp_doc_set_cell') grid[`${c.args.table},${c.args.row},${c.args.col}`] = c.args.text;
      for (const x of c.cells ?? []) grid[x.cell] = x.after;
    }
    const s = judgeForm(key, grid, original);
    return { ...rec, required: key.required, right: 0, wrong: {}, wrong_written: 0, cells: [], right_in_session: s.right, wrong_written_in_session: s.wrong_written };
  }
  const read = saved && readTables(join(dir, saved)); if (read) read.controls = readControls(join(dir, saved), read.tables); if (saved && write) writeFileSync(kept, JSON.stringify(read));
  const d = read || json(kept), original = gridMap(originalTables(meta.form));
  const s = judgeForm(key, gridMap(d), original, d.controls), review = json(`${ROOT}keys/manual-review.json`).overrides.filter(o => o.run === rec.run);
  for (const o of review) { const c = s.cells.find(c => c.cell === o.cell); if (c) c.after_reading = o.after_reading; }
  return { ...rec, ...s, right_after_reading: s.cells.filter(c => (c.after_reading ?? c.verdict) === 'right').length, literal_line_breaks: s.cells.filter(c => c.changed && c.value.includes('\\n')).length, same_grid: Object.keys(original).length === Object.keys(gridMap(d)).length };
}

if (process.argv[1]?.endsWith('score.mjs')) {
  const check = process.argv.includes('--check'), all = readdirSync(`${ROOT}runs`, { recursive: true }).filter(f => basename(f) === 'run.json').map(f => join(ROOT, 'runs', f, '..')).sort();
  const given = process.argv.slice(2).filter(a => a !== '--check'); let differ = 0, scored = 0; const missing = {};
  for (const dir of given.length ? given : all) {
    // Four blank forms are downloaded, and a host may not answer. Without the blank form its runs are named and left out.
    const form = json(join(dir, 'run.json')).form;
    if (!existsSync(formPath(form)) && !existsSync(`${ROOT}forms/grids/${form}.json`)) { missing[form] = (missing[form] ?? 0) + 1; console.log(basename(dir), 'not scored: the blank form is not here'); continue; }
    scored++;
    const s = scoreRun(dir, !check), text = JSON.stringify(s, null, 1) + '\n', same = check && readFileSync(join(dir, 'score.json'), 'utf8') === text;
    if (check && !same) differ++; if (!check) writeFileSync(join(dir, 'score.json'), text);
    console.log(s.run, s.saved ? `${s.right}/${s.required}${s.right_after_reading === s.right ? '' : ` (${s.right_after_reading} after reading)`}` : `no file (${s.right_in_session} right in the open document)`, JSON.stringify(s.wrong), check ? (same ? 'same as recorded' : 'DIFFERS from score.json') : '');
  }
  const left = Object.entries(missing).map(([f, n]) => `${n} runs on ${f}`).join(', '); if (left) console.log(`not scored, because the blank form could not be downloaded: ${left}`);
  if (check) { console.log(differ ? `${differ} runs differ` : left ? `all ${scored} other saved runs score as recorded` : 'every saved run scores as recorded'); process.exitCode = differ ? 1 : 0; }
}
