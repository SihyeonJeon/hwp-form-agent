// The agent's switches, each off unless named in FORM_FIXES. Every rule here is computed from the blank form the agent
// opened, the calls it made and the file it saved. No key, form name, cell address or printed text of a known form.
//   F1  cell roles in the table listing; a write over a printed label or instruction is refused
//   F2  shorter tool results, with each line's text left exactly as it is in the document (the compaction setting that goes with it is in the version file)
//   F3  before the agent finishes: no file, file equal to the blank form, hints left, empty signature lines
//   F4B a tool that ticks check boxes which are form controls in an HWPX file
//   F5  names the cells that hold another table, and says what to use for the inner one
//   F7  a replacement that matches or changes nothing is a failure; identical calls in a row are stopped
//   W   four changes of wording in the switches above, kept apart so that version `all` stays as it was measured:
//       W1  F7's failure names form_tick_box when the searched text is the caption of a check-box control
//       W2  F7 asks for a save, and doesn't end the run, while no file is saved
//       W3  form_tick_box says when a box is a printed character and what to use; it also answers to the name with rhwp's prefix
//       W4  F5's note says that empty cells of an inner table can't be filled, and where that content goes
//   R   four repairs in the switches above, kept apart in the same way:
//       R1  F1 knows the form before it judges a write, also when opening and writing come in one message
//       R2  F3 looks for the file under the name the task gives (FORM_OUTPUT), and names a file saved under another
//       R3  F3 reports changes made after the last save
//       R4  F7 stops a run at the sixth identical call even with no file saved. The document as it then stands is saved first,
//           by repeating the model's own accepted calls in a second rhwp process (a document it closed is saved as well). When the form
//           was opened more than once, the copy with the last accepted change is saved. A run that never opened a form ends there
//           too, without a file. After F3 has asked, the count starts again if a form is open
//   N   F1's refusal names no other cell: it says what is printed in the target and what can be done
//   A   F1's rule takes a printed note for the place of the answer when the grid leaves no other (docs/roles.md, points 13 and 14)
//   O   a refusal of F1 can be overruled: once the model has read it, hwp_doc_set_cell on that same cell goes through
// (F4, showing rhwp's own hwp_set_checkbox, is a line in the version file's tool list.)
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { cellRoles, norm } from '../form/roles.mjs';
import { checkFile, isPrinted } from '../form/checks.mjs';
import { controlBoxes } from '../form/boxes.mjs';
import { rhwpProcess } from '../form/rhwp.mjs';

const RHWP = process.env.RHWP ?? '/opt/rhwp/rhwp/rhwp', short = n => n.replace(/^mcp__rhwp__/, ''), cut = (s, n = 40) => (norm(s).length > n ? `${norm(s).slice(0, n)}…` : norm(s));
// Text the model may copy into a replacement keeps its own spacing.
const exact = (s, n = 60) => { const x = String(s).split('\n').filter(l => l.trim()).join(' / '); return x.length > n ? `${x.slice(0, n)}…` : x; };
const where = k => { const [t, r, c] = k.split(','); return `표 ${t} (행 ${r}, 열 ${c}) 칸`; };
const tablesOf = f => new Promise((ok, no) => execFile(RHWP, ['export-tables', f, '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 }, (e, out) => (e ? no(e) : ok(JSON.parse(out)))));
const gridOf = d => Object.fromEntries(d.tables.flatMap((t, i) => t.cells.map(c => [`${t.index ?? i},${c.row},${c.col}`, c.text])));
const ROLE_LEGEND = 'role 뜻: label = 인쇄된 항목 이름, instruction = 인쇄된 안내문 (둘 다 쓰면 거부됨). answer = 답을 쓸 빈칸. hint = 답을 쓸 칸이며 안내 글이나 빈 자리 표시가 인쇄되어 있음: 안내 글은 답으로 바꾸고, 콜론(:) 앞의 항목 이름과 목록의 소제목은 남긴 채 그 뒤에 답을 씀. space = 간격용 빈칸. role이 없으면 판단하지 못한 칸.';
const nestedNote = (d, w) => { const at = d.tables.flatMap((t, i) => t.cells.filter(c => c.nested?.length).map(c => `표 ${t.index ?? i} (행 ${c.row}, 열 ${c.col})`)); return at.length && `다른 표가 안에 들어 있는 칸은 ${at.join(', ')}뿐임. 그 안쪽 표에는 번호가 없어서 거기 인쇄된 글자만 hwp_doc_replace_text의 find에 넣어 바꿈.${w ? ' 안쪽 표의 빈칸은 채울 수 없으니, 거기 들어갈 내용은 그 표를 담은 칸의 글에 씀.' : ''} 나머지 칸은 모두 표 번호, 행, 열로 hwp_doc_set_cell에 쓸 수 있음.`; };
const roleName = x => ({ gap: 'space', unsure: undefined, answer: x?.hint ? 'hint' : 'answer' })[x?.role] ?? (isPrinted(x?.role) ? x.role : undefined);

export default function fixes(pi) {
  const on = new Set((process.env.FORM_FIXES ?? '').split(',').filter(Boolean)), has = f => on.has(f); if (!on.size) return;
  // What the tracing needs to know about a call and cannot see from outside: that it was refused here, and rhwp's own answer.
  const note = (globalThis.__formFixes ??= { refused: new Map(), raw: new Map(), overruled: new Map() });
  let blank, roles = {}, boxes = [], file, saved, streak = 0, last, checked = false; const ticks = new Map();
  // With R: the file the task asks for, the calls rhwp accepted, and the order of the last change and the last save.
  let target, cwd0 = process.cwd(), seq = 0, lastEdit = 0, lastSave = 0; const accepted = [], started = new Map(), exists = f => Boolean(f) && existsSync(f);
  const goal = () => (target ??= process.env.FORM_OUTPUT && resolve(cwd0, process.env.FORM_OUTPUT)), hasFile = () => exists(has('R') && goal() ? target : saved), named = f => String(f).split('/').pop();
  // With O: the model's message in which a cell was first refused. Calls of that same message were written before the refusal was read.
  let message = 0; const told = new Map(); pi.on('message_end', e => { if (e.message?.role === 'assistant') message++; });
  const overruled = k => has('O') && told.has(k) && told.get(k) < message;
  let queue = Promise.resolve(); const inTurn = f => (queue = queue.then(f, f));

  async function learn(path, cwd) {
    if (blank) return; file = resolve(cwd, path); const d = await tablesOf(file); roles = cellRoles(d, { notes: has('A') }); blank = gridOf(d); if (has('F4B')) boxes = controlBoxes(file, d.tables);
  }
  function refusal(name, args, id) {
    if (has('W') && has('F7') && streak >= 3 && name !== 'hwp_doc_save' && !hasFile()) return { kind: 'repeated_call', reason: `거부: 똑같은 호출이 ${streak}번 이어졌고 결과는 달라지지 않습니다. ${has('R') && goal() ? `${named(target)} 파일이` : '저장한 파일이'} 아직 없으니 지금까지 쓴 내용을 먼저 hwp_doc_save로 저장하고, 그다음에 다른 방법을 쓰세요.` };
    if (has('F7') && streak >= 3) return { kind: 'repeated_call', reason: `거부: 똑같은 호출이 ${streak}번 이어졌고 결과는 달라지지 않습니다. 다른 방법을 쓰거나, 남은 일이 없으면 저장하고 마치세요.`, terminate: streak >= 6 };
    if (!blank) return;
    const printed = (k, text) => { const x = roles[k];
      if (has('N')) {
        const what = `거부: ${where(k)}에는 양식의 ${x.role === 'label' ? '항목 이름' : '안내문'}('${cut(blank[k])}')이 인쇄되어 있어 바꾸지 않습니다.${text ? ' 바꾸기는 문서 전체에 적용되므로 이 칸의 글자도 바뀝니다.' : ''}`;
        if (has('O') && !told.has(k)) told.set(k, message);
        return { kind: 'printed_cell', cell: k, reason: `${what} ${has('O') ? '이 칸이 답을 쓸 자리가 맞으면 같은 칸에 hwp_doc_set_cell로 쓰세요. 다음번에는 그대로 씁니다. 아니면 이 칸은 두고 답을 쓸 칸에 쓰세요.' : '이 칸은 두고, 답은 빈칸이나 role이 answer 또는 hint인 칸에 hwp_doc_set_cell로 쓰세요.'}` };
      }
      return { cell: k, kind: 'printed_cell', reason: `거부: ${where(k)}은 양식에 인쇄된 ${x.role === 'label' ? '항목 이름' : '안내문'}('${cut(blank[k])}')이라 바꾸지 않습니다.${text ?? ''}${x.answer ? ` 이 항목의 답은 ${where(x.answer)}에 씁니다.` : ''}` }; };
    if (name === 'hwp_doc_set_cell') {
      const k = `${args.table},${args.row},${args.col}`;
      if (has('F4B') && boxes.some(b => b.cell === k)) return { kind: 'box_cell', reason: `거부: ${where(k)}의 답은 글자가 아니라 체크 상자입니다. form_tick_box로 표시하세요. 선택지: ${boxes.filter(b => b.cell === k).map(b => b.caption).join(', ')}` };
      if (has('F1') && isPrinted(roles[k]?.role) && norm(args.text) !== norm(blank[k])) { if (!overruled(k)) return printed(k); note.overruled.set(id, k); }
    }
    if (has('F1') && name === 'hwp_doc_replace_text' && norm(args.find) && args.find !== args.replace) {
      const k = Object.keys(blank).find(k => isPrinted(roles[k]?.role) && (args.caseSensitive === false ? blank[k].toLowerCase().includes(String(args.find).toLowerCase()) : blank[k].includes(args.find)));
      if (k) return printed(k, ' 바꾸기는 문서 전체에 적용되므로 이 칸의 글자도 바뀝니다. 답칸에는 hwp_doc_set_cell을 쓰세요.');
    }
  }
  // Decided before the tracing sees the call, so that its copy of the document does not take a write that never happened.
  pi.on('tool_execution_start', async (e, ctx) => {
    const s = JSON.stringify([e.toolName, e.args]), name = short(e.toolName); streak = s === last ? streak + 1 : 1; last = s;
    if (has('R')) {
      cwd0 = ctx?.cwd ?? cwd0; started.set(e.toolCallId, ++seq);
      if (name === 'hwp_open' && !blank) try { await learn(e.args?.path, cwd0); } catch {}
      if (has('F7') && streak >= 6 && !hasFile()) {
        const kept = await saveForModel(), opened = accepted.length > 0;
        return void note.refused.set(e.toolCallId, { kind: 'repeated_call', reason: `거부: 똑같은 호출이 ${streak}번 이어져 여기서 멈춥니다. ${kept ? `${named(target)} 파일이 없어서 지금까지 쓴 내용을 그 이름으로 저장해 두었습니다.` : opened ? '파일은 저장하지 못했습니다.' : '열린 양식이 없어서 저장한 파일도 없습니다.'}`, terminate: true });
      }
    }
    const r = refusal(name, e.args ?? {}, e.toolCallId); if (r) note.refused.set(e.toolCallId, r);
  });
  async function saveForModel() {
    if (!goal() || !accepted.some(c => c.tool === 'hwp_open')) return false; const p = rhwpProcess(RHWP, cwd0, 'form-save'); let docId, edited;
    try {
      for (const c of accepted.toSorted((a, b) => a.seq - b.seq)) { const r = await p.call(c.tool, c.args); if (!r || r.error) return false; if (c.tool === 'hwp_open') docId = JSON.parse(r.text).docId; else edited = c.args.docId; }
      const r = await p.call('hwp_doc_save', { docId: edited ?? docId, output: target }); if (!r || r.error || !existsSync(target)) return false;
    } catch { return false; } finally { p.stop(); }
    saved = target; lastSave = seq; note.savedFor = true; await inTurn(() => applyTicks(target)); return true;
  }
  pi.on('tool_call', e => { const r = note.refused.get(e.toolCallId); if (r) return { block: true, reason: r.reason, terminate: r.terminate }; });

  const mark = (t, c) => { const k = `${t.index},${c.row},${c.col}`; return { role: has('F1') ? roleName(roles[k]) : undefined, boxes: boxes.filter(b => b.cell === k).map(b => `${ticks.get(`${k} ${b.caption}`) ?? b.on ? '☑' : '□'} ${b.caption}`) }; };
  const rows = (t, head, pad = '') => t.cells.flatMap(c => { const m = head ? mark(t, c) : { boxes: [] }; return [`${pad}[${c.row},${c.col}${c.rowSpan > 1 || c.colSpan > 1 ? ` ${c.rowSpan}x${c.colSpan}` : ''}]${m.role ? ` <${m.role}>` : ''} ${c.text.replace(/\n\s*\n/g, '\n').replace(/^\n+|\s+$/g, '')}${m.boxes.length ? ` (체크 상자: ${m.boxes.join(' ')})` : ''}`, ...(c.nested ?? []).flatMap(n => [`${pad}  칸 안의 표 (번호 없음)`, ...rows(n, false, `${pad}  `)])]; });
  const notes = d => [has('F1') && ROLE_LEGEND, has('F5') && nestedNote(d, has('W')), has('F4B') && boxes.length && '체크 상자가 있는 칸은 form_tick_box로 표시함.'].filter(Boolean);
  function tables(d) {
    d.tables.forEach((t, i) => { t.index ??= i; }); const n = notes(d);
    if (has('F2')) return [...n, '형식: [행,열 세로칸수x가로칸수] 칸의 글. 표 번호, 행, 열은 0부터.', ...d.tables.flatMap(t => [`표 ${t.index} (${t.rows}행 ${t.cols}열)`, ...rows(t, true)])].join('\n');
    for (const t of d.tables) for (const c of t.cells) { const m = mark(t, c); if (m.role) c.role = m.role; if (m.boxes.length) c.checkBoxes = m.boxes; }
    return JSON.stringify(n.length ? { notes: n, ...d } : d);
  }
  const applyTicks = async out => {
    if (!ticks.size || !existsSync(out)) return []; const p = rhwpProcess(RHWP, process.cwd(), 'form-tick-box'), done = [];
    try {
      const d = await tablesOf(out), now = controlBoxes(out, d.tables);
      for (const [id, want] of ticks) {
        const b = now.find(b => `${b.cell} ${b.caption}` === id); if (!b || b.on === want) continue;
        const t = d.tables.find(t => t.index === +b.cell.split(',')[0]), cell = t.cells.findIndex(c => `${t.index},${c.row},${c.col}` === b.cell);
        await p.call('hwp_set_form_value_in_cell', { path: out, section: t.section ?? 0, tablePara: t.paragraph, tableCi: t.control, cell, cellPara: b.para, ctrl: b.ctrl, value: JSON.stringify({ value: want ? 1 : 0 }), output: out });
      }
      const after = controlBoxes(out, d.tables); for (const [id, want] of ticks) if (after.find(b => `${b.cell} ${b.caption}` === id)?.on === want) done.push(id);
    } finally { p.stop(); }
    return done;
  };
  // The text without box marks and spaces, when captions of the form's check-box controls are all it holds.
  const captionsIn = find => { let rest = norm(String(find).replace(/[□☐■☑☒▣✓✔√]/g, ' ')).replaceAll(' ', ''); const hit = []; if (rest) for (const b of [...boxes].sort((x, y) => y.caption.length - x.caption.length)) { const c = norm(b.caption).replaceAll(' ', ''); if (c && rest.includes(c)) { hit.push(b); rest = rest.replace(c, ''); } } return rest ? [] : hit; };
  const ticksOf = done => [...ticks.keys()].map(id => { const [k, ...c] = id.split(' '); return `${where(k)} '${c.join(' ')}' ${done.includes(id) ? '표시됨' : '표시 실패'}`; }).join(', ');

  pi.on('tool_result', async (e, ctx) => {
    const name = short(e.toolName), text = (e.content ?? []).map(c => c.text ?? '').join(''); if (e.isError) return;
    let d; try { d = JSON.parse(text); } catch { return; }
    if (has('R')) {
      const at = started.get(e.toolCallId) ?? seq, changed = name === 'hwp_doc_set_cell' || (name === 'hwp_doc_replace_text' && d.replacedCount > 0);
      if (name === 'hwp_open' || changed) accepted.push({ seq: at, tool: name, args: e.input }); if (changed) lastEdit = Math.max(lastEdit, at);
      if (name === 'hwp_doc_save' && (!goal() || resolve(ctx.cwd, e.input.output) === target)) lastSave = Math.max(lastSave, at);
    }
    note.raw.set(e.toolCallId, text); const say = (t, isError = false) => ({ content: [{ type: 'text', text: t }], isError });
    if (name === 'hwp_open') { try { await learn(e.input.path, ctx.cwd); } catch {} return has('F2') ? say(`열림: docId ${d.docId}, ${d.pageCount}쪽`) : undefined; }
    if (name === 'hwp_doc_tables') return on.has('F1') || on.has('F2') || on.has('F5') || on.has('F4B') ? say(tables(d)) : undefined;
    if (name === 'hwp_doc_replace_text' && has('W') && has('F7') && has('F4B') && d.replacedCount === 0) { const hit = captionsIn(e.input.find); if (hit.length) return say(`실패: 바뀐 곳이 없습니다. '${exact(e.input.find)}'은 문서의 글자가 아니라 체크 상자의 이름입니다. form_tick_box로 표시하세요: ${hit.map(b => `${where(b.cell)} '${b.caption}'`).join(', ')}`, true); }
    if (name === 'hwp_doc_replace_text' && has('F7') && (d.replacedCount === 0 || e.input.find === e.input.replace)) return say(`실패: 바뀐 곳이 없습니다. ${d.replacedCount === 0 ? `문서에 '${exact(e.input.find)}'과 똑같은 글자가 없습니다. find는 문서에 있는 한 줄 안의 글자를 띄어쓰기까지 그대로 써야 합니다.` : 'find와 replace가 같습니다.'} 표의 칸이면 hwp_doc_set_cell로 쓸 수 있습니다.`, true);
    if (name === 'hwp_doc_save') { const out = resolve(ctx.cwd, e.input.output); saved = out; const done = await inTurn(() => applyTicks(out)), tail = ticks.size ? ` 체크 상자: ${ticksOf(done)}.` : ''; if (has('F2')) return say(`저장됨: ${e.input.output}.${tail}`); return tail ? say(JSON.stringify({ ...d, checkBoxes: tail.trim() })) : undefined; }
    if (!has('F2')) return;
    if (name === 'hwp_doc_text') return say(`${d.pages.map(p => `[${p.page}쪽]\n${p.text.replace(/\n{2,}/g, '\n')}`).join('\n')}${d.nextOffset ? `\n(이어보기 charOffset ${d.nextOffset})` : ''}`);
    if (name === 'hwp_doc_set_cell') return say(`${d.table},${d.row},${d.col} 기록됨.${norm(d.oldText) ? ` 지운 글: ${cut(d.oldText, 30)}` : ''}${d.overflow?.length ? ' 글이 칸보다 김.' : ''}`);
    if (name === 'hwp_doc_replace_text') return say(`${d.replacedCount}곳 바뀜.`);
    if (name === 'hwp_close') return say('닫힘.');
  });

  const tickTool = {
    name: 'form_tick_box', label: 'form_tick_box', description: '표의 칸 안에 있는 체크 상자(양식 개체)를 표시하거나 지운다. hwp_doc_tables 결과에 체크 상자로 나오는 칸에만 쓴다. 표시는 hwp_doc_save로 저장한 파일에 들어간다. 모든 좌표는 0부터.',
    parameters: { type: 'object', properties: { table: { type: 'integer', minimum: 0, description: '표 번호' }, row: { type: 'integer', minimum: 0 }, col: { type: 'integer', minimum: 0 }, caption: { type: 'string', description: '체크 상자 옆 글 그대로' }, checked: { type: 'boolean', description: '기본 true. false면 표시를 지운다' } }, required: ['table', 'row', 'col', 'caption'] },
    async execute(id, a) {
      const k = `${a.table},${a.row},${a.col}`, here = boxes.filter(b => b.cell === k), b = here.find(b => norm(b.caption) === norm(a.caption));
      if (!b && has('W') && !here.length && /[□☐]/.test(blank?.[k] ?? '')) throw new Error(`${where(k)}의 네모는 체크 상자가 아니라 인쇄된 글자입니다. hwp_doc_replace_text로 옆 글자까지 함께 찾아 바꾸세요. 칸의 글: '${exact(blank[k])}'`);
      if (!b) throw new Error(here.length ? `그 칸에 '${a.caption}' 상자가 없습니다. 선택지: ${here.map(b => b.caption).join(', ')}` : `${where(k)}에는 체크 상자가 없습니다.${boxes.length ? ` 체크 상자가 있는 칸: ${[...new Set(boxes.map(b => b.cell))].map(where).join(', ')}` : ' 이 양식의 네모는 글자입니다: hwp_doc_set_cell이나 hwp_doc_replace_text로 바꾸세요.'}`);
      ticks.set(`${k} ${b.caption}`, a.checked !== false); let tail = '저장할 때 파일에 들어갑니다.';
      if (saved) { const done = await inTurn(() => applyTicks(saved)); tail = done.includes(`${k} ${b.caption}`) ? '저장한 파일에도 넣었습니다.' : tail; }
      return { content: [{ type: 'text', text: `${where(k)} '${b.caption}' ${a.checked === false ? '지움' : '표시'}. ${tail}` }], details: {} };
    },
  };
  if (has('F4B')) pi.registerTool(tickTool);
  if (has('F4B') && has('W')) pi.registerTool({ ...tickTool, name: 'mcp__rhwp__form_tick_box', label: 'mcp__rhwp__form_tick_box', description: 'form_tick_box와 같은 도구.' });

  if (has('F3')) pi.on('agent_before_settle', async e => {
    if (checked) return; checked = true; const list = []; if (has('R') && goal() && existsSync(target)) saved = target;
    if (has('R') && accepted.length) { streak = 0; last = undefined; }
    if (has('R') && goal() && !existsSync(target)) list.push(exists(saved) ? `${named(saved)}(으)로 저장되어 있습니다. 작업에서 정한 파일 이름은 ${named(target)}입니다. hwp_doc_save로 그 이름으로 저장해야 합니다.` : `저장된 파일이 없습니다. hwp_doc_save로 ${named(target)}에 저장해야 합니다.`);
    else if (!exists(saved)) list.push('저장된 파일이 없습니다. hwp_doc_save로 저장해야 합니다.');
    else if (blank) try {
      const d = await tablesOf(saved), found = Object.values(controlBoxes(saved, d.tables)), c = checkFile({ roles, blank, grid: gridOf(d), controls: { all: Object.fromEntries(found.map((b, i) => [i, b.on])) } });
      if (c.same_as_blank) list.push('저장된 파일이 빈 양식과 같습니다. 쓴 내용이 들어 있지 않습니다.');
      else { for (const k of c.hints) list.push(`${where(k)}: 안내 글이나 빈 자리가 인쇄된 그대로 남아 있습니다 ('${exact(blank[k])}').`); for (const k of c.signs) list.push(`${where(k)}: 서명란의 이름이 비어 있습니다.`); }
    } catch { list.push('저장된 파일을 다시 읽지 못했습니다.'); }
    if (has('R') && hasFile() && lastEdit > lastSave) list.push('마지막으로 저장한 뒤에 바꾼 내용이 파일에 없습니다. hwp_doc_save로 다시 저장해야 합니다.');
    if (!list.length) return;
    note.final = list; const text = `저장한 파일을 자동으로 확인한 결과입니다.\n${list.map(l => `- ${l}`).join('\n')}\n빠진 것이면 채우고 다시 저장하세요. 신청 내용에 해당하지 않아 비워 둔 칸이면 그대로 두어도 됩니다.`;
    return { entries: [...e.entries, { type: 'custom_message', customType: 'form-check', content: text, display: false }], continue: true };
  });
}
