// A pi extension that tells Sentry what each tool call did to the form.
//
// @sentry/pi sends the agent, model and tool spans. When a span ends, the Sentry SDK merges the attributes
// of the global scope into it. This extension is loaded before @sentry/pi, so for each event its handler runs
// first: it sets the attributes, @sentry/pi ends the span, and the next handler takes them off again.
// It only observes. The model gets no text from here, and nothing here can block or change a call.
// A second rhwp process, the mirror, receives the same calls before the agent's own call starts, so the page count
// after each write is known without adding to the tool's measured time. The agent never talks to the mirror.
// @sentry/core is pinned to the version bundled in @sentry/pi, because the SDK keeps one global scope per version.
import { getGlobalScope } from '@sentry/core';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { gridMap, judgeWrite, norm, roleOf } from '../bench/judge.mjs';
import { ROOT, RHWP, json, originalTables, pageCount } from '../bench/files.mjs';
import { scoreFile } from '../bench/score.mjs';
import { closingClaim } from '../bench/closing.mjs';

const REFUSALS = [[/줄바꿈/, 'line_break'], [/병합/, 'merged_cell'], [/격자를 벗어/, 'outside_table'], [/번이 없습니다/, 'no_such_table']];
const PRINTED = { label: 'printed_label', instruction: 'printed_instruction', reserved: 'printed_label', choice_off: 'printed_choice', notice: 'printed_notice' };
const yes = b => (b ? 'yes' : 'no');

// rhwp's own answer to a call, from a process that holds the same document. undefined when it does not answer.
function mirror(cwd) {
  const p = spawn(RHWP, ['mcp-serve'], { cwd, env: { PATH: process.env.PATH }, stdio: ['pipe', 'pipe', 'ignore'] }), waiting = new Map(); let n = 0;
  p.on('error', () => {}); p.stdin.on('error', () => {});
  createInterface({ input: p.stdout }).on('line', l => { try { const m = JSON.parse(l); waiting.get(m.id)?.(m.result); waiting.delete(m.id); } catch {} });
  const rpc = (method, params) => new Promise(done => { const id = ++n, t = setTimeout(() => done(undefined), 5000); waiting.set(id, r => { clearTimeout(t); done(r); }); p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
  const ready = rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'mirror', version: '1' } }).then(() => p.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n'));
  return { call: async (name, args) => { await ready; const r = await rpc('tools/call', { name, arguments: args }); return r && { error: Boolean(r.isError), text: r.content?.[0]?.text ?? '' }; }, stop: () => p.kill() };
}
const EDITS = ['hwp_doc_set_cell', 'hwp_doc_replace_text'], MIRRORED = ['hwp_open', 'hwp_close', ...EDITS];

export default function formTrace(pi) {
  const run = JSON.parse(process.env.FORM_TRACE_RUN ?? 'null');
  if (!run) return;
  const key = json(`${ROOT}keys/${run.form}.key.json`), original = gridMap(originalTables(run.form)), current = { ...original };
  const scope = getGlobalScope(), calls = new Map();
  let live = [], last, repeat = 0, longest = 0, count = 0, refused = 0, scored = false, lastStop;
  const verdicts = {}, shadow = mirror(run.dir), blankPages = pageCount(`${run.dir}/form.${run.ext}`); let pages = blankPages, unmatched = 0, overflowed = 0, repeats = 0, closing = '';
  // How many of the facts a cell needs its text holds. A replacement that adds one but not the last is `partial`.
  const facts = (k, text) => (key.cells[k]?.must ?? []).filter(m => new RegExp(m, 's').test(norm(text))).length;
  const short = n => n.replace(/^mcp__rhwp__/, '');

  const clear = () => { for (const k of live) scope.removeAttribute(k); live = []; };
  const set = attrs => { clear(); const kept = Object.fromEntries(Object.entries(attrs).filter(([, v]) => v !== undefined && v !== '')); live = Object.keys(kept); scope.setAttributes(kept); };
  const safe = fn => async (...a) => { try { return await fn(...a); } catch (e) { writeFileSync(`${run.dir}/trace-error.txt`, `${e?.stack}\n`, { flag: 'a' }); } };

  pi.on('session_start', safe(() => scope.setAttributes({
    'sentry.release': run.version, 'form.id': run.form, 'form.split': run.split, 'form.run': run.id, 'form.batch': run.batch, 'form.repeat': run.repeat, 'form.file_type': run.ext, 'form.required': key.required, 'form.serving': run.serving, 'form.pages.blank': blankPages,
  })));

  pi.on('tool_execution_start', safe(async e => {
    clear(); const name = short(e.toolName), args = e.args ?? {}, before = pages; let same;
    if (MIRRORED.includes(name)) {
      same = await shadow.call(name, args);
      if (EDITS.includes(name) && same && !same.error) try { pages = JSON.parse((await shadow.call('hwp_doc_info', { docId: args.docId })).text).pageCount ?? pages; } catch {}
      // A replacement names no cell, so the cells it changed are read from the mirror and judged one by one.
      if (name === 'hwp_doc_replace_text' && same && !same.error) try {
        const now = gridMap(JSON.parse((await shadow.call('hwp_doc_tables', { docId: args.docId })).text));
        same.cells = Object.keys(now).filter(k => now[k] !== current[k]).map(k => { const j = judgeWrite(key, k, now[k], original[k]), before = current[k]; current[k] = now[k]; if (j.verdict === 'wrong_content' && facts(k, now[k]) > facts(k, before)) j.verdict = 'partial'; return { cell: k, ...j, before, after: now[k] }; });
      } catch {}
    }
    const s = JSON.stringify([e.toolName, e.args]); repeat = s === last ? repeat + 1 : 1; last = s; longest = Math.max(longest, repeat); count++; if (repeat > 1) repeats++;
    calls.set(e.toolCallId, { args, repeat, same, before, after: pages });
  }));

  pi.on('tool_execution_end', safe(e => {
    const { args, repeat, same, before: pagesBefore, after } = calls.get(e.toolCallId) ?? { args: {} }, name = short(e.toolName); calls.delete(e.toolCallId);
    const text = (e.result?.content ?? []).map(c => c.text ?? '').join(' ');
    const attrs = { 'form.call.outcome': e.isError ? 'refused' : 'ok', 'form.call.repeat': repeat };
    if (e.isError) { refused++; attrs['form.call.refusal'] = REFUSALS.find(([r]) => r.test(text))?.[1] ?? 'other'; }
    if (MIRRORED.includes(name) && (!same || same.error !== Boolean(e.isError))) { unmatched++; writeFileSync(`${run.dir}/mirror.txt`, `${name} ${JSON.stringify(args)} agent ${text.slice(0, 200)} mirror ${same?.text?.slice(0, 200)}\n`, { flag: 'a' }); }
    if (EDITS.includes(name) && !e.isError) Object.assign(attrs, { 'form.write.pages': after, 'form.write.pages_added': after - pagesBefore, 'form.write.pages_over_blank': after - blankPages });
    if (name === 'hwp_doc_set_cell') {
      const k = `${args.table},${args.row},${args.col}`, before = current[k];
      let out = {}; try { out = JSON.parse(text); } catch {}
      const { role, verdict } = judgeWrite(key, k, args.text, original[k]);
      Object.assign(attrs, { 'form.write.cell': k, 'form.write.role': role, 'form.write.field': key.cells[k]?.field, 'form.write.chars': String(args.text ?? '').trim().length, 'form.write.limit': key.cells[k]?.limit, 'form.write.verdict': e.isError ? 'refused' : verdict });
      if (!e.isError) {
        const old = out.oldText ?? before ?? '', printed = norm(old) === norm(original[k]);
        attrs['form.write.replaced'] = norm(old).slice(0, 160);
        attrs['form.write.replaced_kind'] = !norm(old) ? 'blank' : !printed ? 'own_text' : PRINTED[role] ?? 'printed_hint';
        attrs['form.write.changed'] = yes(norm(old) !== norm(args.text)); attrs['form.write.overflow'] = yes(out.overflow?.length); attrs['form.write.changed_pages'] = out.changedPages?.length; if (out.overflow?.length) overflowed++;
        current[k] = args.text; verdicts[attrs['form.write.verdict']] = (verdicts[attrs['form.write.verdict']] ?? 0) + 1;
      }
    } else if (name === 'hwp_doc_replace_text' && !e.isError) { try { attrs['form.replace.count'] = JSON.parse(text).replacedCount; } catch {}
      const cells = same?.cells ?? []; const wrong = cells.find(c => !['right', 'partial'].includes(c.verdict)) ?? cells.find(c => c.verdict === 'partial');
      Object.assign(attrs, { 'form.write.cells': cells.length, 'form.write.cell': cells[0]?.cell, 'form.write.role': (wrong ?? cells[0])?.role, 'form.write.verdict': !cells.length ? 'no_cell_changed' : wrong?.verdict ?? 'right' });
      verdicts[attrs['form.write.verdict']] = (verdicts[attrs['form.write.verdict']] ?? 0) + 1;
    }
    set(attrs);
    writeFileSync(`${run.dir}/calls.jsonl`, JSON.stringify({ call: e.toolCallId, tool: name, args, error: Boolean(e.isError), ...attrs, ...(same?.cells ? { cells: same.cells } : {}) }) + '\n', { flag: 'a' });
  }));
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
    const v = Object.values(verdicts).reduce((a, b) => a + b, 0);
    set({
      'form.outcome': !file ? 'no_file' : s.right === key.required && !s.wrong_written ? 'correct' : 'wrong', 'form.stop': !ended || e?.aborted ? 'time_limit' : STOPS[lastStop] ?? 'finished', 'form.saved': yes(file),
      'form.score.right': s.right, 'form.score.pct': Math.round((1000 * s.right) / key.required) / 10, 'form.score.wrong_written': s.wrong_written,
      ...Object.fromEntries(Object.entries(s.wrong).map(([k, n]) => [`form.score.${k}`, n])),
      'form.calls': count, 'form.refused': refused, 'form.longest_repeat': longest, 'form.writes': v, 'form.writes.not_right': v - ['right', 'partial', 'no_cell_changed', 'not_scored'].reduce((n, k) => n + (verdicts[k] ?? 0), 0), 'form.writes.overflow': overflowed, 'form.repeated_calls': repeats,
      'form.pages': filePages, 'form.pages_over_blank': filePages && filePages - blankPages, 'form.closing': closingClaim(lastStop === 'stop' ? closing : ''), 'form.mirror_differs': unmatched, 'form.score_ms': Date.now() - t0,
    });
  });
  pi.on('agent_settled', finish(true));
  pi.on('session_shutdown', finish(false));
}
