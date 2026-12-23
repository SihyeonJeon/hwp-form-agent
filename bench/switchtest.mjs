// node bench/switchtest.mjs : each of the agent's switches without a model. A stand-in for pi passes the calls below through
// agent/extensions/fixes.mjs and a real rhwp process, in pi's own order of events. Development forms only.
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { ROOT, RHWP, formPath, readControls } from './files.mjs';
import { rhwpProcess } from '../agent/form/rhwp.mjs';
let bad = 0; const check = (what, ok, got = '') => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', what, ok ? '' : got); }, show = process.argv.includes('--show');
async function session(form, fixes) {
  process.env.FORM_FIXES = fixes; delete globalThis.__formFixes; const dir = `/tmp/switch-${fixes}-${form}`, ext = formPath(form).split('.').pop(); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir); copyFileSync(formPath(form), `${dir}/form.${ext}`);
  const on = {}, tools = {}, rhwp = rhwpProcess(RHWP, dir, 'switchtest'); let n = 0;
  (await import('../agent/extensions/fixes.mjs')).default({ on: (e, f) => (on[e] ??= []).push(f), registerTool: t => { tools[t.name] = t; } });
  const fire = async (e, x) => { let out; for (const f of on[e] ?? []) out = (await f(x, { cwd: dir })) ?? out; return out; };
  const call = async (tool, args) => {
    const id = `c${++n}`, own = tools[tool], toolName = own ? tool : `mcp__rhwp__${tool}`; await fire('tool_execution_start', { toolCallId: id, toolName, args });
    const b = await fire('tool_call', { toolCallId: id, toolName, input: args }); if (b?.block) return { error: true, blocked: true, text: b.reason, terminate: b.terminate };
    if (own) try { return { text: (await own.execute(id, args)).content[0].text }; } catch (e) { return { error: true, text: e.message }; }
    const r = await rhwp.call(tool, args), x = await fire('tool_result', { toolCallId: id, toolName, input: args, content: [{ type: 'text', text: r.text }], isError: r.error });
    return { error: x?.isError ?? r.error, text: x?.content[0].text ?? r.text };
  };
  await call('hwp_open', { path: `form.${ext}` }); return { call, raw: (tool, args) => rhwp.call(tool, args), tools, dir, ext, end: () => fire('agent_before_settle', { entries: [] }), stop: () => rhwp.stop() };
}
const doc = { docId: 'doc-1' }, say = (what, t) => show && console.log(`--- ${what}\n${t}\n`);
{ const s = await session('youth-region', 'F1'); let r = await s.call('hwp_doc_tables', doc); check('F1: roles in the listing', JSON.parse(r.text).tables[3].cells.some(c => c.role === 'label'), r.text.slice(0, 200));
  r = await s.call('hwp_doc_set_cell', { ...doc, table: 3, row: 2, col: 1, text: '김예시' }); say('F1 refusal, set_cell', r.text); check('F1: a write to a label is refused', r.blocked);
  r = await s.call('hwp_doc_replace_text', { ...doc, find: '생년월일', replace: '1998' }); say('F1 refusal, replace_text', r.text); check('F1: a replacement that reaches a label is refused', r.blocked);
  r = await s.call('hwp_doc_set_cell', { ...doc, table: 3, row: 2, col: 3, text: '김예시' }); check('F1: an answer cell is written', !r.error, r.text); s.stop(); }
{ const s = await session('youth-region', 'F2'), a = await session('youth-region', 'F1,F2,F5,F4B'); const r = await s.call('hwp_doc_tables', doc), raw = JSON.parse((await s.raw('hwp_doc_tables', doc)).text), t = await s.call('hwp_doc_text', doc), w = await s.call('hwp_doc_set_cell', { ...doc, table: 3, row: 2, col: 3, text: '김예시' }), b = await a.call('hwp_doc_tables', doc);
  say('F2 listing', r.text.slice(0, 1200)); say('all, listing', b.text.slice(0, 1800)); say('F2 text', t.text.slice(0, 500)); check('F2: listing keeps every cell', r.text.includes('[2,3 1x3]') && r.text.includes('표 5 (') && r.text.length < 8000, r.text.length); { const lines = raw.tables.flatMap(t => t.cells.flatMap(c => c.text.split('\n').map(l => l.trimEnd()).filter(l => l.trim()))), lost = lines.filter(l => !r.text.includes(l)); check('F2: every printed line is in the listing with its own spacing', !lost.length, JSON.stringify(lost.slice(0, 3))); }
  check('F2: set_cell answer is short', w.text.length < 60, w.text); console.log('     F2 listing characters', r.text.length, 'with F1, F5', b.text.length); s.stop(); a.stop(); }
{ const s = await session('moleg-law', 'F3'); let r = await s.end(); say('F3, no file', r?.entries[0].content); check('F3: no file is reported', r?.continue && /저장된 파일이 없/.test(r.entries[0].content)); check('F3: asks once', !(await s.end())); s.stop();
  const q = await session('moleg-law', 'F3'); await q.call('hwp_doc_save', { ...doc, output: `filled.${q.ext}` }); r = await q.end(); check('F3: an unfilled file is reported', /빈 양식과 같/.test(r?.entries[0].content)); q.stop();
  const p = await session('seoul-park', 'F3'); await p.call('hwp_doc_set_cell', { ...doc, table: 1, row: 5, col: 2, text: '여름 책 나눔 행사' }); await p.call('hwp_doc_save', { ...doc, output: `filled.${p.ext}` }); r = await p.end(); say('F3, partly filled', r?.entries[0].content); check('F3: hints and signature lines are listed', /그대로 남아/.test(r?.entries[0].content) && /서명란/.test(r?.entries[0].content)); p.stop(); }
{ const s = await session('farm-story', 'F4B'); let r = await s.call('hwp_doc_tables', doc); check('F4B: boxes in the listing', /checkBoxes/.test(r.text)); r = await s.call('hwp_doc_set_cell', { ...doc, table: 0, row: 0, col: 1, text: '이야기 부문' }); say('F4B refusal', r.text); check('F4B: text in a box cell is refused', r.blocked);
  r = await s.call('form_tick_box', { table: 0, row: 0, col: 1, caption: '이야기 부문' }); check('F4B: tick taken', !r.error, r.text); r = await s.call('form_tick_box', { table: 0, row: 0, col: 1, caption: '없는 부문' }); check('F4B: unknown caption', r.error); r = await s.call('hwp_doc_save', { ...doc, output: 'filled.hwpx' }); say('F4B save', r.text);
  check('F4B: the saved file has the tick', readControls(`${s.dir}/filled.hwpx`)['0,0,1']['이야기 부문'] === true, JSON.stringify(readControls(`${s.dir}/filled.hwpx`))); r = await s.call('form_tick_box', { table: 0, row: 4, col: 1, caption: '일부 사용' }); check('F4B: a tick after saving reaches the file', readControls(`${s.dir}/filled.hwpx`)['0,4,1']['일부 사용'] === true, r.text); s.stop(); }
{ const s = await session('youth-region', 'F5'), r = await s.call('hwp_doc_tables', doc); say('F5 note', JSON.parse(r.text).notes?.[0]); { const d = JSON.parse(r.text), at = d.tables.flatMap(t => t.cells.filter(c => c.nested?.length).map(c => `표 ${t.index} (행 ${c.row}, 열 ${c.col})`)); check('F5: names every cell that holds a table, and no other', at.length && d.notes[0].includes(at.join(', ')) && d.notes[0].match(/표 \d+ \(/g).length === at.length, d.notes?.[0]); } s.stop(); }
{ const s = await session('youth-region', 'F7'); let r = await s.call('hwp_doc_replace_text', { ...doc, find: '없는 글자열', replace: 'x' }); say('F7 failure', r.text); check('F7: nothing matched is a failure', r.error); await s.call('hwp_doc_replace_text', { ...doc, find: '없는 글자열', replace: 'x' }); r = await s.call('hwp_doc_replace_text', { ...doc, find: '없는 글자열', replace: 'x' }); say('F7, third identical call', r.text); check('F7: third identical call is stopped', r.blocked && !r.terminate); for (let i = 0; i < 3; i++) r = await s.call('hwp_doc_replace_text', { ...doc, find: '없는 글자열', replace: 'x' }); check('F7: the sixth ends the run', r.terminate); s.stop(); }
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
