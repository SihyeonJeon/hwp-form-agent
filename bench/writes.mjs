// The write calls of a saved run, rebuilt from its logs by one rule for every run, whatever version of the tracing made them.
//   order      calls count in the order they started, which is the order rhwp applied them in
//   cells      a call is credited only with the cells it changed. When a message holds several calls, v0's tracing could
//              list a neighbour's cells under a replacement. Here a replacement changes the cells that hold its searched text
//   documents  each opened document has its own cells and its own page count
//   notes      overflow and changedPages are read from rhwp's own answer in events.jsonl
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { gridMap, judgeWrite, norm } from './judge.mjs';
import { ROOT, json, originalTables } from './files.mjs';
import { readEvents } from './score.mjs';
export const LEFT_OUT = ['partial', 'no_cell_changed', 'not_scored'], EDITS = ['hwp_doc_set_cell', 'hwp_doc_replace_text'], TICK = 'form_tick_box';
const parse = t => { try { return JSON.parse(t); } catch { return {}; } }, short = n => n.replace(/^mcp__rhwp__/, '');
export const runDirs = list => list.split(',').flatMap(b => readdirSync(b).map(r => `${b}/${r}`)).filter(d => existsSync(`${d}/score.json`));

export function writesOf(dir) {
  const meta = json(`${dir}/run.json`), key = json(`${ROOT}keys/${meta.form}.key.json`), blank = gridMap(originalTables(meta.form));
  const log = Object.fromEntries((existsSync(`${dir}/calls.jsonl`) ? readFileSync(`${dir}/calls.jsonl`, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : []).map(c => [c.call, c]));
  const calls = {}, order = []; for (const e of readEvents(dir)) { if (e.type === 'tool_execution_start') { calls[e.toolCallId] = { args: e.args ?? {} }; order.push(e.toolCallId); } else if (e.type === 'tool_execution_end' && calls[e.toolCallId]) calls[e.toolCallId].text = (e.result?.content ?? []).map(c => c.text ?? '').join(' '); }
  const docs = {}, pages = {}, out = []; let streak = 0, prev, lastDoc, blankPages, unlogged = 0;
  const facts = (k, t) => (key.cells[k]?.must ?? []).filter(m => new RegExp(m, 's').test(norm(t))).length;
  for (const id of order) {
    const c = log[id], args = calls[id].args; if (!c) { unlogged++; continue; }
    const same = JSON.stringify([c.tool, args]); streak = same === prev ? streak + 1 : 1; prev = same;
    const answer = parse(calls[id].text), own = c['form.call.refused_by'] === 'agent_check', done = !c.error || (own && c['form.call.refusal'] === 'nothing_matched');
    if (c.tool === 'hwp_open' && done) { const d = answer.docId ?? /doc-\d+/.exec(calls[id].text)?.[0], n = answer.pageCount ?? +/(\d+)쪽/.exec(calls[id].text)?.[1]; docs[d] = /form\.hwpx?$/.test(args.path) || !lastDoc ? { ...blank } : { ...docs[lastDoc] }; pages[d] = n; blankPages ??= n; lastDoc = d; }
    if (c.tool === TICK) { out.push({ call: id, tool: c.tool, args, error: Boolean(c.error), own, verdict: c['form.write.verdict'], role: c['form.write.role'], cell: c['form.write.cell'], changed: [], streak }); continue; }
    if (!EDITS.includes(c.tool)) continue;
    const now = (docs[args.docId] ??= { ...blank }), w = { call: id, tool: c.tool, args, error: Boolean(c.error), own, done, streak, changed: [], verdict: 'refused', cell: c['form.write.cell'], role: c['form.write.role'] };
    if (done) {
      if (c.tool === 'hwp_doc_set_cell') { const k = `${args.table},${args.row},${args.col}`, text = String(args.text ?? ''); w.cell = k; w.changed = [{ cell: k, before: now[k], after: text }]; Object.assign(w, judgeWrite(key, k, text, blank[k])); now[k] = text; }
      else {
        // rhwp's listing trims a cell's last line, so the searched text is compared without spaces at its ends. It trims the
        // spaces a cell starts with too, and a searched text can be spaces alone: when no cell is found this way though rhwp
        // counts a replacement, the cells are those the tracing saw change, less any that another call of the log wrote.
        const low = t => (args.caseSensitive === false ? String(t).toLowerCase() : String(t)), find = String(args.find ?? ''), has = t => low(t ?? '').includes(low(find)) || low(t ?? '').split('\n').some(l => l.trimEnd().endsWith(low(find).trimEnd()));
        w.count = answer.replacedCount ?? c['form.replace.count']; const logged = Object.fromEntries((c.cells ?? []).map(x => [x.cell, x.after]));
        const same = args.find === args.replace, found = w.count === 0 || same ? [] : Object.keys(now).filter(k => norm(find) && has(now[k])), wrote = x => Object.values(log).some(o => o.tool === 'hwp_doc_set_cell' && `${o.args.table},${o.args.row},${o.args.col}` === x.cell && String(o.args.text ?? '') === x.after);
        w.changed = (!found.length && w.count > 0 && !same ? (c.cells ?? []).filter(x => !wrote(x)).map(x => ({ cell: x.cell, before: now[x.cell], after: x.after })) : found.map(k => ({ cell: k, before: now[k], after: logged[k] ?? (now[k].includes(find) ? now[k].replaceAll(find, String(args.replace ?? '')) : now[k].replace(find.trimEnd(), String(args.replace ?? ''))) }))).filter(x => x.before !== x.after)
          .map(x => { const j = judgeWrite(key, x.cell, x.after, blank[x.cell]); if (j.verdict === 'wrong_content' && facts(x.cell, x.after) > facts(x.cell, x.before)) j.verdict = 'partial'; now[x.cell] = x.after; return { ...x, ...j }; });
        const worst = w.changed.find(x => !['right', 'partial'].includes(x.verdict)) ?? w.changed.find(x => x.verdict === 'partial');
        w.cell = w.changed[0]?.cell; w.role = (worst ?? w.changed[0])?.role; w.verdict = !w.changed.length ? 'no_cell_changed' : worst?.verdict ?? 'right';
      }
      w.changedPages = answer.changedPages ? answer.changedPages.length : c['form.write.changed_pages']; w.overflow = answer.overflow ? answer.overflow.length > 0 : c['form.write.overflow'] === 'yes';
      const n = c['form.write.pages'], before = pages[args.docId] ?? blankPages; w.pagesAdded = n != null && before != null ? n - before : c['form.write.pages_added']; if (n != null) pages[args.docId] = n;
      w.logged = c['form.write.verdict'];
    }
    out.push(w);
  }
  return { meta, key, blank, writes: out, unlogged };
}
