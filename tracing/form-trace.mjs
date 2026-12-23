// A pi extension that tells Sentry what each tool call did to the form.
//
// @sentry/pi sends the agent, model and tool spans. When a span ends, the Sentry SDK merges the attributes
// of the global scope into it. This extension is loaded before @sentry/pi, so for each event its handler runs
// first: it sets the attributes, @sentry/pi ends the span, and the next handler takes them off again.
// It only observes. The model gets no text from here, and nothing here can block or change a call.
// @sentry/core is pinned to the version bundled in @sentry/pi, because the SDK keeps one global scope per version.
import { getGlobalScope } from '@sentry/core';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { gridMap, judgeWrite, norm, roleOf } from '../bench/judge.mjs';
import { ROOT, json, originalTables } from '../bench/files.mjs';
import { scoreFile } from '../bench/score.mjs';

const REFUSALS = [[/줄바꿈/, 'line_break'], [/병합/, 'merged_cell'], [/격자를 벗어/, 'outside_table'], [/번이 없습니다/, 'no_such_table']];
const PRINTED = { label: 'printed_label', instruction: 'printed_instruction', reserved: 'printed_label', choice_off: 'printed_choice', notice: 'printed_notice' };
const yes = b => (b ? 'yes' : 'no');

export default function formTrace(pi) {
  const run = JSON.parse(process.env.FORM_TRACE_RUN ?? 'null');
  if (!run) return;
  const key = json(`${ROOT}keys/${run.form}.key.json`), original = gridMap(originalTables(run.form)), current = { ...original };
  const scope = getGlobalScope(), calls = new Map();
  let live = [], last, repeat = 0, longest = 0, count = 0, refused = 0, scored = false, lastStop;
  const verdicts = {};

  const clear = () => { for (const k of live) scope.removeAttribute(k); live = []; };
  const set = attrs => { clear(); const kept = Object.fromEntries(Object.entries(attrs).filter(([, v]) => v !== undefined && v !== '')); live = Object.keys(kept); scope.setAttributes(kept); };
  const safe = fn => (...a) => { try { return fn(...a); } catch (e) { writeFileSync(`${run.dir}/trace-error.txt`, `${e?.stack}\n`, { flag: 'a' }); } };

  pi.on('session_start', safe(() => scope.setAttributes({
    'sentry.release': run.version, 'form.id': run.form, 'form.split': run.split, 'form.run': run.id, 'form.batch': run.batch, 'form.repeat': run.repeat, 'form.file_type': run.ext, 'form.required': key.required, 'form.serving': run.serving,
  })));

  pi.on('tool_execution_start', safe(e => {
    clear(); const s = JSON.stringify([e.toolName, e.args]); repeat = s === last ? repeat + 1 : 1; last = s; longest = Math.max(longest, repeat); count++;
    calls.set(e.toolCallId, { args: e.args ?? {}, repeat });
  }));

  pi.on('tool_execution_end', safe(e => {
    const { args, repeat } = calls.get(e.toolCallId) ?? { args: {} }, name = e.toolName.replace(/^mcp__rhwp__/, ''); calls.delete(e.toolCallId);
    const text = (e.result?.content ?? []).map(c => c.text ?? '').join(' ');
    const attrs = { 'form.call.outcome': e.isError ? 'refused' : 'ok', 'form.call.repeat': repeat };
    if (e.isError) { refused++; attrs['form.call.refusal'] = REFUSALS.find(([r]) => r.test(text))?.[1] ?? 'other'; }
    if (name === 'hwp_doc_set_cell') {
      const k = `${args.table},${args.row},${args.col}`, before = current[k];
      let out = {}; try { out = JSON.parse(text); } catch {}
      const { role, verdict } = judgeWrite(key, k, args.text, original[k]);
      Object.assign(attrs, { 'form.write.cell': k, 'form.write.role': role, 'form.write.field': key.cells[k]?.field, 'form.write.chars': String(args.text ?? '').trim().length, 'form.write.limit': key.cells[k]?.limit, 'form.write.verdict': e.isError ? 'refused' : verdict });
      if (!e.isError) {
        const old = out.oldText ?? before ?? '', printed = norm(old) === norm(original[k]);
        attrs['form.write.replaced'] = norm(old).slice(0, 160);
        attrs['form.write.replaced_kind'] = !norm(old) ? 'blank' : !printed ? 'own_text' : PRINTED[role] ?? 'printed_hint';
        attrs['form.write.changed'] = yes(norm(old) !== norm(args.text)); attrs['form.write.overflow'] = yes(out.overflow?.length);
        current[k] = args.text; verdicts[attrs['form.write.verdict']] = (verdicts[attrs['form.write.verdict']] ?? 0) + 1;
      }
    } else if (name === 'hwp_doc_replace_text' && !e.isError) { try { attrs['form.replace.count'] = JSON.parse(text).replacedCount; } catch {} }
    set(attrs);
  }));
  pi.on('agent_start', safe(clear));
  pi.on('message_end', safe(e => { clear(); if (e.message?.role === 'assistant') lastStop = e.message.stopReason; }));

  // The run span ends right after this handler, so it carries the score of the file the agent saved.
  // pi also settles when the runner's time limit ends it, and says so in `aborted`.
  const STOPS = { error: 'model_error', length: 'output_limit' };
  const finish = ended => safe(e => {
    if (scored) return clear();
    scored = true;
    const file = readdirSync(run.dir).find(f => f.startsWith('filled.hwp')), t0 = Date.now();
    const s = file ? scoreFile(run.form, `${run.dir}/${file}`) : { right: 0, wrong: {}, wrong_written: 0 };
    const v = Object.values(verdicts).reduce((a, b) => a + b, 0);
    set({
      'form.outcome': !file ? 'no_file' : s.right === key.required && !s.wrong_written ? 'correct' : 'wrong', 'form.stop': !ended || e?.aborted ? 'time_limit' : STOPS[lastStop] ?? 'finished', 'form.saved': yes(file),
      'form.score.right': s.right, 'form.score.pct': Math.round((1000 * s.right) / key.required) / 10, 'form.score.wrong_written': s.wrong_written,
      ...Object.fromEntries(Object.entries(s.wrong).map(([k, n]) => [`form.score.${k}`, n])),
      'form.calls': count, 'form.refused': refused, 'form.longest_repeat': longest, 'form.writes': v, 'form.writes.not_right': v - (verdicts.right ?? 0), 'form.score_ms': Date.now() - t0,
    });
  });
  pi.on('agent_settled', finish(true));
  pi.on('session_shutdown', finish(false));
}
