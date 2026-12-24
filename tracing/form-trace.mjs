// A pi extension that tells Sentry what each tool call did to the form.
//
// @sentry/pi sends the agent, model and tool spans. When a span ends, the Sentry SDK merges the attributes
// of the global scope into it. This extension is loaded before @sentry/pi, so for each event its handler runs
// first: it sets the attributes, @sentry/pi ends the span, and the next handler takes them off again.
// It only observes. The model gets no text from here, and nothing here can block or change a call.
// A second rhwp process, the mirror, receives the same calls before the agent's own call starts, so the page count
// after each write is known without adding to the tool's measured time. The agent never talks to the mirror.
// form.check.* attributes are key-free: they come from the blank form, the call and the saved file, so a production trace
// can carry them. form.write.role, .field, .limit, .verdict, .replaced_kind and form.score.* need the key of a test form.
// docs/attributes.md lists every attribute with its kind.
// The agent's switches (agent/extensions/fixes.mjs) leave a note here when they refuse a call or reword a result.
// @sentry/core is pinned to the version bundled in @sentry/pi, because the SDK keeps one global scope per version.
import { getGlobalScope } from '@sentry/core';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { gridMap, judgeWrite, norm, roleOf } from '../bench/judge.mjs';
import { ROOT, RHWP, json, originalBoxes, originalTables, pageCount } from '../bench/files.mjs';
import { scoreFile } from '../bench/score.mjs';
import { closingClaim } from '../bench/closing.mjs';
import { cellRoles } from '../agent/form/roles.mjs';
import { WRITE_CHECKS, checkCall, checkFile } from '../agent/form/checks.mjs';
import { rhwpProcess } from '../agent/form/rhwp.mjs';
import { needsLook } from './look.mjs';

const REFUSALS = [[/줄바꿈/, 'line_break'], [/병합/, 'merged_cell'], [/격자를 벗어/, 'outside_table'], [/번이 없습니다/, 'no_such_table']];
const PRINTED = { label: 'printed_label', instruction: 'printed_instruction', reserved: 'printed_label', choice_off: 'printed_choice', notice: 'printed_notice' };
const yes = b => (b ? 'yes' : 'no');

const EDITS = ['hwp_doc_set_cell', 'hwp_doc_replace_text'], MIRRORED = ['hwp_open', 'hwp_close', ...EDITS];

export default function formTrace(pi) {
  const run = JSON.parse(process.env.FORM_TRACE_RUN ?? 'null');
  if (!run) return;
  const key = json(`${ROOT}keys/${run.form}.key.json`), original = gridMap(originalTables(run.form)), docs = {};
  // The cells of each open document. The agent may open the form a second time, or open the file it saved.
  const cellsOf = id => (docs[id] ??= { ...original });
  const free = { roles: cellRoles(originalTables(run.form), { notes: run.fixes?.includes('A') }), blank: original, boxes: originalBoxes(run.form) }, note = (globalThis.__formFixes ??= { refused: new Map(), raw: new Map(), overruled: new Map() });
  const scope = getGlobalScope(), calls = new Map();
  let live = [], last, repeat = 0, longest = 0, count = 0, refused = 0, scored = false, lastStop;
  const verdicts = {}, shadow = rhwpProcess(RHWP, run.dir, 'mirror'), blankPages = pageCount(`${run.dir}/form.${run.ext}`); const pagesOf = {}; let unmatched = 0, overflowed = 0, repeats = 0, closing = '', over = 0, checksHit = 0, compactions = 0;
  // Per cell: writes accepted, writes the agent's guard refused, and the last text sent. The totals so far go on every tool span as well,
  // because a run that is killed sends no agent span: its last tool span then says how far it had come.
  const written = {}, guarded = {}, sent = {}; let guards = 0, overrules = 0; const add = (o, k) => (o[k] = (o[k] ?? 0) + 1), most = o => Math.max(0, ...Object.values(o));
  // How many of the facts a cell needs its text holds. A replacement that adds one but not the last is `partial`.
  const facts = (k, text) => (key.cells[k]?.must ?? []).filter(m => new RegExp(m, 's').test(norm(text))).length;
  const short = n => n.replace(/^mcp__rhwp__/, '');

  const clear = () => { for (const k of live) scope.removeAttribute(k); live = []; };
  const set = attrs => { clear(); const kept = Object.fromEntries(Object.entries(attrs).filter(([, v]) => v !== undefined && v !== '')); live = Object.keys(kept); scope.setAttributes(kept); };
  const safe = fn => async (...a) => { try { return await fn(...a); } catch (e) { writeFileSync(`${run.dir}/trace-error.txt`, `${e?.stack}\n`, { flag: 'a' }); } };

  pi.on('session_start', safe(() => scope.setAttributes({
    'sentry.release': run.version, 'form.model': run.model, 'form.fix': run.fixes?.join(',') || 'none', 'form.id': run.form, 'form.split': run.split, 'form.run': run.id, 'form.batch': run.batch, 'form.repeat': run.repeat, 'form.file_type': run.ext, 'form.required': key.required, 'form.serving': run.serving, 'form.pages.blank': blankPages,
  })));

  pi.on('tool_execution_start', safe(async e => {
    clear(); const name = short(e.toolName), args = e.args ?? {}, before = pagesOf[args.docId] ?? blankPages; let after = before, same; const mine = note.refused.get(e.toolCallId);
    if (!mine && MIRRORED.includes(name)) {
      same = await shadow.call(name, args);
      if (name === 'hwp_open' && same && !same.error) try { const { docId, pageCount } = JSON.parse(same.text); pagesOf[docId] = pageCount; docs[docId] = gridMap(JSON.parse((await shadow.call('hwp_doc_tables', { docId })).text)); } catch {}
      if (EDITS.includes(name) && same && !same.error) try { after = pagesOf[args.docId] = JSON.parse((await shadow.call('hwp_doc_info', { docId: args.docId })).text).pageCount ?? before; } catch {}
      // A replacement names no cell, so the cells it changed are read from the mirror and judged one by one.
      if (name === 'hwp_doc_replace_text' && same && !same.error) try {
        const current = cellsOf(args.docId), now = gridMap(JSON.parse((await shadow.call('hwp_doc_tables', { docId: args.docId })).text));
        same.cells = Object.keys(now).filter(k => now[k] !== current[k]).map(k => { const j = judgeWrite(key, k, now[k], original[k]), before = current[k]; current[k] = now[k]; if (j.verdict === 'wrong_content' && facts(k, now[k]) > facts(k, before)) j.verdict = 'partial'; return { cell: k, ...j, before, after: now[k] }; });
      } catch {}
    }
    // pi starts every call of a message before the first one ends, so a cell's text before and after belongs to the start.
    let was; if (name === 'hwp_doc_set_cell') { const k = `${args.table},${args.row},${args.col}`, current = cellsOf(args.docId); was = current[k]; if (same && !same.error) current[k] = String(args.text ?? ''); }
    const s = JSON.stringify([e.toolName, e.args]); repeat = s === last ? repeat + 1 : 1; last = s; longest = Math.max(longest, repeat); count++; if (repeat > 1) repeats++;
    calls.set(e.toolCallId, { args, repeat, same, before, after, mine, was });
  }));

  pi.on('tool_execution_end', safe(e => {
    const { args, repeat, same, before: pagesBefore, after, mine, was } = calls.get(e.toolCallId) ?? { args: {} }, name = short(e.toolName); calls.delete(e.toolCallId);
    // With a switch on, the model may read other words than rhwp's; done says what rhwp itself did.
    const raw = note.raw.get(e.toolCallId), text = raw ?? (e.result?.content ?? []).map(c => c.text ?? '').join(' '), done = !e.isError || raw !== undefined;
    const attrs = { 'form.call.outcome': e.isError ? 'refused' : 'ok', 'form.call.repeat': repeat };
    if (e.isError) { refused++; attrs['form.call.refusal'] = mine?.kind ?? (done ? 'nothing_matched' : REFUSALS.find(([r]) => r.test(text))?.[1] ?? 'other'); attrs['form.call.refused_by'] = mine || done ? 'agent_check' : 'rhwp'; }
    if (!mine && MIRRORED.includes(name) && (!same || same.error === done)) { unmatched++; writeFileSync(`${run.dir}/mirror.txt`, `${name} ${JSON.stringify(args)} agent ${text.slice(0, 200)} mirror ${same?.text?.slice(0, 200)}\n`, { flag: 'a' }); }
    if (EDITS.includes(name) && done) Object.assign(attrs, { 'form.write.pages': after, 'form.write.pages_added': after - pagesBefore, 'form.write.pages_over_blank': after - blankPages });
    if (EDITS.includes(name) && done) {
      const k = `${args.table},${args.row},${args.col}`, changed = name === 'hwp_doc_set_cell' ? [{ cell: k, before: was, after: String(args.text ?? '') }] : same?.cells ?? []; let n; try { n = JSON.parse(text).replacedCount; } catch {}
      const x = checkCall({ tool: name, ...free, changed, count: n }), hit = WRITE_CHECKS.filter(f => x[f]); if (x.printed_over) over++; if (hit.length) checksHit++;
      Object.assign(attrs, { 'form.check.role': x.role, 'form.check.flags': hit.join(',') || 'none', ...Object.fromEntries(WRITE_CHECKS.map(f => [`form.check.${f}`, yes(x[f])])) });
    }
    if (name === 'form_tick_box') {
      const k = `${args.table},${args.row},${args.col}`, c = key.cells[k]?.control, right = c && (args.checked !== false) === c.on.includes(String(args.caption ?? '').trim());
      Object.assign(attrs, { 'form.write.cell': k, 'form.write.role': roleOf(key, k), 'form.write.field': key.cells[k]?.field, 'form.write.verdict': e.isError ? 'refused' : right ? 'right' : 'wrong_choice' }); if (!e.isError) verdicts[attrs['form.write.verdict']] = (verdicts[attrs['form.write.verdict']] ?? 0) + 1;
    }
    if (name === 'hwp_doc_set_cell') {
      const k = `${args.table},${args.row},${args.col}`;
      let out = {}; try { out = JSON.parse(text); } catch {}
      const { role, verdict } = judgeWrite(key, k, args.text, original[k]);
      Object.assign(attrs, { 'form.write.cell': k, 'form.write.role': role, 'form.write.field': key.cells[k]?.field, 'form.write.chars': String(args.text ?? '').trim().length, 'form.write.limit': key.cells[k]?.limit, 'form.write.verdict': !done ? 'refused' : verdict });
      if (done) {
        const old = out.oldText ?? was ?? '', printed = norm(old) === norm(original[k]);
        attrs['form.write.replaced'] = norm(old).slice(0, 160);
        attrs['form.write.replaced_kind'] = !norm(old) ? 'blank' : !printed ? 'own_text' : PRINTED[role] ?? 'printed_hint';
        attrs['form.write.changed'] = yes(norm(old) !== norm(args.text)); attrs['form.write.overflow'] = yes(out.overflow?.length); attrs['form.write.changed_pages'] = out.changedPages?.length; if (out.overflow?.length) overflowed++;
        verdicts[attrs['form.write.verdict']] = (verdicts[attrs['form.write.verdict']] ?? 0) + 1;
      }
    } else if (name === 'hwp_doc_replace_text' && done) { try { const r = JSON.parse(text); attrs['form.replace.count'] = r.replacedCount; attrs['form.write.changed_pages'] = r.changedPages?.length; } catch {}
      const cells = same?.cells ?? []; const wrong = cells.find(c => !['right', 'partial'].includes(c.verdict)) ?? cells.find(c => c.verdict === 'partial');
      Object.assign(attrs, { 'form.write.cells': cells.length, 'form.write.cell': cells[0]?.cell, 'form.write.role': (wrong ?? cells[0])?.role, 'form.write.verdict': !cells.length ? 'no_cell_changed' : wrong?.verdict ?? 'right' });
      verdicts[attrs['form.write.verdict']] = (verdicts[attrs['form.write.verdict']] ?? 0) + 1;
    }
    if (name === 'hwp_doc_set_cell') sent[`${args.table},${args.row},${args.col}`] = args.text;
    if (mine?.kind === 'printed_cell') { guards++; add(guarded, mine.cell); Object.assign(attrs, { 'form.guard.refused': 'yes', 'form.guard.cell': mine.cell, 'form.guard.refusals_on_cell': guarded[mine.cell] }); }
    if (EDITS.includes(name) && done) for (const k of name === 'hwp_doc_set_cell' ? [`${args.table},${args.row},${args.col}`] : (same?.cells ?? []).map(c => c.cell)) attrs['form.write.times'] = Math.max(attrs['form.write.times'] ?? 0, add(written, k));
    if (note.overruled?.has(e.toolCallId) && done) { overrules++; Object.assign(attrs, { 'form.guard.overruled': 'yes', 'form.guard.cell': note.overruled.get(e.toolCallId) }); }
    Object.assign(attrs, { 'form.sofar.calls': count, 'form.sofar.guard_refusals': guards, 'form.sofar.guard_refusals_one_cell': most(guarded), 'form.sofar.writes_one_cell': most(written) });
    set(attrs);
    writeFileSync(`${run.dir}/calls.jsonl`, JSON.stringify({ call: e.toolCallId, tool: name, args, error: Boolean(e.isError), ...attrs, ...(same?.cells ? { cells: same.cells } : {}) }) + '\n', { flag: 'a' });
  }));
  pi.on('session_compact', safe(() => { compactions++; }));
  pi.on('agent_start', safe(clear));
  pi.on('message_end', safe(e => { clear(); if (e.message?.role === 'assistant') { lastStop = e.message.stopReason; closing = (e.message.content ?? []).filter(c => c.type === 'text').map(c => c.text).join(''); } }));

  // The run span ends right after this handler, so it carries the score of the file the agent saved.
  // pi also settles when the runner's time limit ends it, and says so in `aborted`.
  const STOPS = { error: 'model_error', length: 'output_limit' };
  const finish = ended => safe(e => {
    if (scored) return clear();
    scored = true; shadow.stop();
    const file = readdirSync(run.dir).find(f => f.startsWith('filled.hwp')), t0 = Date.now();
    const s = file ? scoreFile(run.form, `${run.dir}/${file}`) : { right: 0, wrong: {}, wrong_written: 0 };
    const filePages = file ? pageCount(`${run.dir}/${file}`) : undefined;
    const f = checkFile({ ...free, grid: s.tables && gridMap(s.tables), controls: s.controls }), stop = !ended || e?.aborted ? 'time_limit' : STOPS[lastStop] ?? 'finished';
    const alert = [f.no_file && 'no_file', f.same_as_blank && 'same_as_blank', stop === 'output_limit' && 'output_limit', stop === 'time_limit' && 'time_limit', over && 'printed_over'].filter(Boolean);
    const look = needsLook({ blank: original, grid: s.tables && gridMap(s.tables), file: f, stop, sent });
    const v = Object.values(verdicts).reduce((a, b) => a + b, 0);
    set({
      'form.outcome': !file ? 'no_file' : s.right === key.required && !s.wrong_written ? 'correct' : 'wrong', 'form.stop': stop, 'form.saved': yes(file),
      'form.score.right': s.right, 'form.score.pct': Math.round((1000 * s.right) / key.required) / 10, 'form.score.wrong_written': s.wrong_written,
      ...Object.fromEntries(Object.entries(s.wrong).map(([k, n]) => [`form.score.${k}`, n])),
      'form.calls': count, 'form.refused': refused, 'form.longest_repeat': longest, 'form.writes': v, 'form.writes.not_right': v - ['right', 'partial', 'no_cell_changed', 'not_scored'].reduce((n, k) => n + (verdicts[k] ?? 0), 0), 'form.writes.overflow': overflowed, 'form.repeated_calls': repeats,
      'form.pages': filePages, 'form.pages_over_blank': filePages && filePages - blankPages, 'form.closing': closingClaim(lastStop === 'stop' ? closing : ''), 'form.mirror_differs': unmatched, 'form.compactions': compactions,
      'form.check.no_file': yes(f.no_file), 'form.check.same_as_blank': yes(f.same_as_blank), 'form.check.output_limit': yes(stop === 'output_limit'), 'form.check.time_limit': yes(stop === 'time_limit'), 'form.check.printed_over_writes': over, 'form.check.printed_cells': f.printed_cells.length, 'form.check.hints_left': f.hints.length, 'form.check.signs_empty': f.signs.length,
      'form.check.flagged_writes': checksHit, 'form.check.alert': yes(alert.length), 'form.check.alert_reason': alert.join(','), 'form.check.look': yes(look.reasons.length), 'form.check.look_reason': look.reasons.join(','), 'form.check.text_missing': look.missing.length,
      'form.guard.refusals': guards, 'form.guard.refusals_one_cell': most(guarded), 'form.guard.overruled_writes': overrules, 'form.writes.one_cell': most(written), 'form.check.asked_again': note.final?.length ?? 0, 'form.check.saved_by_agent': yes(note.savedFor), 'form.score_ms': Date.now() - t0,
    });
  });
  pi.on('agent_settled', finish(true));
  pi.on('session_shutdown', finish(false));
}
