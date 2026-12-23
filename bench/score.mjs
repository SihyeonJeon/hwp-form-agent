// node bench/score.mjs RUN_DIR... : score saved runs against their keys, without a model.
// Reads the filled form through rhwp and writes score.json. filled.tables.json keeps the text of its cells; it is read
// only when the filled form itself is not there.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { basename, join } from 'node:path';
import { gridMap, judgeForm, norm } from './judge.mjs';
import { ROOT, json, originalTables, readControls, readTables } from './files.mjs';

export function readEvents(dir) {
  const p = join(dir, 'events.jsonl'), text = existsSync(p) ? readFileSync(p, 'utf8') : existsSync(p + '.gz') ? gunzipSync(readFileSync(p + '.gz')).toString() : '';
  return text.split('\n').filter(l => l.startsWith('{')).flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } });
}

export function summarizeEvents(events) {
  const msgs = events.filter(e => e.type === 'message_end').map(e => e.message), asst = msgs.filter(m => m.role === 'assistant');
  const sum = f => asst.reduce((n, m) => n + (f(m.usage ?? {}) ?? 0), 0), calls = asst.flatMap(m => m.content.filter(c => c.type === 'toolCall'));
  const results = msgs.filter(m => m.role === 'toolResult'); let streak = 0, longest = 0, prev;
  for (const c of calls) { const s = JSON.stringify([c.name, c.arguments]); streak = s === prev ? streak + 1 : 1; prev = s; longest = Math.max(longest, streak); }
  return { model_calls: asst.length, tool_calls: results.length, refused: results.filter(m => m.isError).length, longest_repeat: longest, tokens_in: sum(u => (u.input ?? 0) + (u.cacheRead ?? 0)), tokens_in_uncached: sum(u => u.input), tokens_out: sum(u => u.output), last_stop: asst.at(-1)?.stopReason ?? null, closing: asst.at(-1)?.content.filter(c => c.type === 'text').map(c => c.text).join('').slice(0, 600) ?? '' };
}

export function scoreFile(form, file) {
  const tables = readTables(file), controls = readControls(file);
  return { tables, controls, ...judgeForm(json(`${ROOT}keys/${form}.key.json`), gridMap(tables), gridMap(originalTables(form)), controls) };
}

export function scoreRun(dir) {
  const meta = json(join(dir, 'run.json')), key = json(`${ROOT}keys/${meta.form}.key.json`), saved = readdirSync(dir).find(f => f.startsWith('filled.hwp')), kept = join(dir, 'filled.tables.json');
  const rec = { run: basename(dir), ...summarizeEvents(readEvents(dir)), saved: Boolean(saved) || existsSync(kept) };
  if (!rec.saved) return { ...rec, required: key.required, right: 0, wrong: {}, wrong_written: 0, cells: [] };
  if (saved) writeFileSync(kept, JSON.stringify({ ...readTables(join(dir, saved)), controls: readControls(join(dir, saved)) }));
  const d = json(kept), original = gridMap(originalTables(meta.form));
  const s = judgeForm(key, gridMap(d), original, d.controls), review = json(`${ROOT}keys/manual-review.json`).overrides.filter(o => o.run === rec.run);
  for (const o of review) { const c = s.cells.find(c => c.cell === o.cell); if (c) c.after_reading = o.after_reading; }
  return { ...rec, ...s, right_after_reading: s.cells.filter(c => (c.after_reading ?? c.verdict) === 'right').length, literal_line_breaks: s.cells.filter(c => c.changed && c.value.includes('\\n')).length, same_grid: Object.keys(original).length === Object.keys(gridMap(d)).length };
}

if (process.argv[1]?.endsWith('score.mjs')) for (const dir of process.argv.slice(2)) {
  const s = scoreRun(dir); writeFileSync(join(dir, 'score.json'), JSON.stringify(s, null, 1) + '\n');
  console.log(s.run, s.saved ? `${s.right_after_reading}/${s.required}` : 'no file', JSON.stringify(s.wrong));
}
