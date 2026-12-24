// What each table cell of a blank form is, read from the blank form alone. No key, no form name and no label text
// is used here: only the grid (spans, neighbours, position) and the marks Korean forms print where something has to
// be written: boxes, blank brackets, blank dates, list marks with nothing after them, a colon at the end of a line, signature marks, character limits, and
// requests such as "write" or "enter". The rule is stated in words in docs/roles.md.
//
//   answer       to be filled in; `hint` says that something is printed there which the answer replaces or completes
//   label        a printed heading or field name
//   instruction  printed guidance about another cell
//   gap          an empty row or cell that only makes space
//   unsure       printed text in a place where a form can also print a value, such as a default. Nothing is refused there
export const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();

export const LIMIT = /(\d[\d,]*)\s*자\s*(?:이내|이하|내외|까지|미만)/;
export const EXAMPLE = /^\s*[([]?\s*(?:예\s*[):.]|예시\s*[):.]|ex\s*[).:])/i;
export const REQUEST = /(?:기재|작성|기술|입력|선택|표기|표시|제시|서술|적어|적으|써)\s*(?:(?:하|해|할|한|란|바랍|요망|주|시)|\(|[).,]*\s*$)/m;
const NOTICE = /^\s*[※*•]/;
export const SIGN = /\(\s*(?:서명|인|직인|날인|서명\s*또는\s*(?:인|날인))\s*[^)]*\)|(?:서명|직인|날인)\s*(?:또는|날인|\))/;
export const BLANK = [/[□☐]/, /\(\s{1,}[-:.]?\s*\)/, /[:：]\s*\)/, /(?:^|[^\d\s])\s*년\s{1,}월\s{1,}일|년\s{2,}월\s{2,}일/m, /[○◯〇]\s?[○◯〇]\s?[○◯〇]/, /^\s*[-·ㆍ∙]\s*$/m, SIGN];
const COLON_END = /[:：]\s*$/m;
const blank = t => BLANK.some(r => r.test(t));
export const limitOf = t => { const m = LIMIT.exec(t ?? ''); return m ? +m[1].replaceAll(',', '') : undefined; };
// A cell that prints only what goes around a value: a unit or a count to complete ("명", "남   명, 여   명"), or marks with
// room between them ("-     -", "@", "~", "20  .   .   ."). A finished number or date, or a row number, is none of these.
const UNIT = /^(?:명|인|원|천원|만원|백만원|억원|개|건|회|부|권|매|장|대|세|살|년|월|일|시|분|초|시간|개월|주|주일|층|호|동|구|군|도|읍|리|평|번|번지|차|점|팀|쪽|면|곳|종|학년|반|톤|리터|%|％|㎡|m2|m²|㎥|m|㎝|cm|㎞|km|㎏|kg|g|[￦₩$€])$/i, COUNT = /^(?:남|여|남자|여자|남성|여성|성인|총|계|합계|약|금|일금|만|제|각|외|월|연|주|일)$/;
const room = t => /^\s{2,}\S|\S\s{2,}\S/.test(t);
export const marksOnly = t => /^[\s\d.,:/()[\]_@~∼〜～–—-]+$/.test(t) && /[^\s\d]/.test(t) && (!/\d/.test(t) || room(t));
export const unitOnly = t => { const w = norm(t).split(/[\s,./()·:~-]+/).filter(Boolean); return w.some(x => UNIT.test(x)) && w.every(x => UNIT.test(x) || COUNT.test(x)); };
// A row number or a year is no name. The words are those a table uses over its first column, whatever it lists.
const NUMBER = /^\(?(?:\d+|[①-⑳])\s*[.)]?\s*(?:년|월|차|회|호)?$/, LIST = /^(?:구\s*분|항\s*목|번\s*호|순\s*번|연\s*번|일련\s*번호|비\s*목|세\s*목|요\s*일|(?:.*\s)?항\s*목|no\.?)$/i, UNITNAME = /^\s*\(?\s*단\s*위\s*(?:[:：(].*)?\)?\s*$/;
// A cell that prints only its limit, one bracketed remark, or one example.
const hintOnly = t => (/^\s*\([^()]*\)\s*$/.test(t) || EXAMPLE.test(t) || (LIMIT.test(t) && norm(t).length <= 60));

// With `notes` (switch A, docs/roles.md points 13 and 14): a printed note can stand where the answer goes. ASKS is a line that ends in a request to write.
// ABOUT is a heading whose own text is about guidance, so that the note under it is guidance too.
const ASKS = /(?:작성|기재|기술|서술|입력|적어|써)(?:\s*(?:하(?:세요|십시오|시오|여\s*주\S*(?:\s*바랍니다)?|기|시기\s*바랍니다|시기\s*바람)|할\s*것|해\s*주\S*(?:\s*바랍니다)?|주(?:세요|십시오|시기\s*바랍니다)|바랍니다|바람|요망|요함))?\s*[).,]*\s*$/m;
const ABOUT = /안내|유의|주의|참고|비\s*고|방법|요령|기준|제출|첨부|서류/;

export function cellRoles(doc, { notes = false } = {}) {
  const out = {}, tables = doc.tables.map((t, i) => ({ ...t, index: t.index ?? i }));
  const put = (t, c, role, why) => { const text = norm(c.text), k = `${t.index},${c.row},${c.col}`; out[k] = { cell: k, role, why, printed: text, hint: role === 'answer' && Boolean(text), limit: role === 'answer' ? limitOf(c.text) : undefined, nested: Boolean(c.nested?.length) }; };
  tables.forEach((t, n) => {
    const at = {}, cells = t.cells; for (const c of cells) for (let r = c.row; r < c.row + c.rowSpan; r++) for (let k = c.col; k < c.col + c.colSpan; k++) at[`${r},${k}`] = c;
    const right = c => at[`${c.row},${c.col + c.colSpan}`], below = c => at[`${c.row + c.rowSpan},${c.col}`], above = c => at[`${c.row - 1},${c.col}`], first = c => at[`${c.row},0`];
    const empty = c => c && !norm(c.text), wide = c => c.colSpan >= t.cols;
    if (cells.length === 1) {
      const c = cells[0], s = c.text, next = tables[n + 1], box = next?.cells.length === 1 && (empty(next.cells[0]) || hintOnly(next.cells[0].text));
      if (empty(c)) return put(t, c, 'answer', 'empty box');
      if (hintOnly(s)) return put(t, c, 'answer', 'prints only a limit or an example');
      const fill = next?.cells.some(x => empty(x) || hintOnly(x.text));
      if (notes && NOTICE.test(s) && ASKS.test(s) && !fill) return put(t, c, 'answer', 'a note that asks for writing, with nothing to fill in after it');
      if (NOTICE.test(s) || (box && !/[□☐]/.test(s)) || (REQUEST.test(s) && !blank(s))) return put(t, c, 'instruction', box ? 'guidance above an answer box' : 'guidance in a box of its own');
      return put(t, c, blank(s) || COLON_END.test(s) ? 'answer' : 'unsure', 'text in a box of its own');
    }
    const plain = c => !empty(c) && !blank(c.text) && !EXAMPLE.test(c.text), open = c => c && (empty(c) || EXAMPLE.test(c.text) || EXAMPLE.test(first(c)?.text ?? ''));
    const left = c => at[`${c.row},${c.col - 1}`], frame = c => !empty(c) && (marksOnly(c.text) || unitOnly(c.text)), named = c => plain(c) && !frame(c) && !NUMBER.test(norm(c.text));
    // A row in which each unit or pair of marks has a name of its own on its left.
    const bare = c => !/\s/.test(c.text.trim()) && !marksOnly(c.text), pairs = row => row.length % 2 === 0 && row.every((c, i) => (i % 2 ? frame(c) : named(c) && !UNITNAME.test(c.text)));
    if (t.rows === 1 && !cells.some(c => blank(c.text)) && !pairs(cells) && !cells.some(c => frame(c) && !bare(c) && named(left(c) ?? c)) && !empty(cells.at(-1)) && !hintOnly(cells.at(-1).text) && !REQUEST.test(cells.at(-1).text)) return cells.forEach(c => put(t, c, empty(c) ? 'gap' : 'label', 'one-row heading'));
    // A row of short plain texts with something to fill in under every one of them.
    const rowOf = c => cells.filter(x => x.row === c.row), heading = c => { const row = rowOf(c); return row.length > 1 && row.every(x => plain(x) && !frame(x) && norm(x.text).length <= 40 && open(below(x))); };
    // A row of heads: each text names the column under it. `own` are the cells of that column, as wide as the head.
    const own = c => cells.filter(x => x.row > c.row && x.col === c.col && x.colSpan === c.colSpan), takes = c => empty(c) || blank(c.text) || frame(c), isHeads = {};
    const heads = c => (isHeads[c.row] ??= [headRow(rowOf(c))])[0];
    const headRow = row => {
      if (row.length < 2 || !row.every((x, i) => (i === 0 && x.col === 0 && empty(x)) || (plain(x) && (!frame(x) || bare(x)) && norm(x.text).length <= 40))) return false;
      const lead = row.find(x => x.col === 0), rest = row.filter(x => x !== lead), under = lead ? own(lead) : [], list = lead && under.length && LIST.test(norm(lead.text)), units = row.some(frame), direct = x => own(x).find(y => y.row === x.row + x.rowSpan);
      if (units && row[0].row > 0 && row.some(x => frame(x) && headed(x))) return false;
      // A unit as a head ("시간" over cells that print "시간" or "~") counts when another head of the row has an empty cell under it.
      const begun = units && row.some(h => named(h) && empty(direct(h))), ok = (x, h) => x && (!units || list ? takes(x) : empty(x) || (begun && (frame(h) ? marksOnly(x.text) || norm(x.text) === norm(h.text) : takes(x))));
      const every = h => own(h).length > 0 && own(h).every(x => ok(x, h)), some = h => own(h).some(x => ok(x, h)), next = h => ok(direct(h), h);
      if (list && (rest.length > 1 ? rest.some(every) : rest.every(every))) return true;
      if (lead && under.length && under.every(x => NUMBER.test(norm(x.text))) && rest.some(some)) return true;
      return !pairs(row) && ((!empty(row[0]) && row.every(next)) || (rest.filter(next).length > 1 && rest.every(some)));
    };
    // The head over a cell: up its column over cells that are filled in themselves, to a text in a row of heads.
    const headed = c => { let u = above(c); while (u && takes(u) && !(plain(u) && u.row === 0)) u = above(u); return u && u.col === c.col && u.colSpan === c.colSpan && plain(u) && heads(u) ? u : undefined; };
    // A mark between two cells that are filled in, such as the ~ of a range. Under a head of its own it's a cell to fill in.
    const between = c => { const l = left(c), r = right(c); return /^[~∼〜～:/@–—-]$/.test(norm(c.text)) && l && r && takes(l) && takes(r) && !headed(c); };
    const framed = c => {
      if (!frame(c) || heads(c) || between(c)) return false; const h = headed(c), l = left(c), r = right(c), u = above(c); if (h) return !UNITNAME.test(h.text);
      if (r && empty(r)) return false; if (!l) return Boolean(u) && named(u) && !UNITNAME.test(u.text);
      return !UNITNAME.test(l.text) && (named(l) || (!empty(l) && (blank(l.text) || framed(l))));
    };
    // A unit or mark that is printed: the cell beside it takes the value, or the word "unit" names it.
    const fixed = c => frame(c) && (empty(left(c)) || empty(right(c)) || between(c) || UNITNAME.test(left(c)?.text ?? '') || UNITNAME.test(headed(c)?.text ?? ''));
    const answers = c => {
      if (empty(c)) return true;
      const s = c.text;
      if (heading(c) || heads(c) || between(c)) return false;
      if (framed(c)) return true;
      if (/[□☐]/.test(s) || EXAMPLE.test(first(c).text)) return true;
      if (!wide(c) && c.col === 0) return blank(s) && !right(c);
      if (!wide(c) && empty(right(c)) && !hintOnly(s)) return false;
      if (blank(s) || COLON_END.test(s)) return true;
      if (hintOnly(s)) return true;
      if (wide(c)) return c.row > 0 && !NOTICE.test(s) && (LIMIT.test(s) || REQUEST.test(s));
      return REQUEST.test(s);
    };
    // The only place for the answer to the name on its left: the rows of that name hold no other cell to fill in and no other note.
    const only = c => { const l = left(c); return Boolean(l) && !wide(c) && !right(c) && named(l) && !ABOUT.test(l.text) && !answers(l) && !cells.some(x => x !== c && x.col > l.col && x.row < l.row + l.rowSpan && x.row + x.rowSpan > l.row && (answers(x) || NOTICE.test(x.text))); };
    // A full-width note under a full-width heading, which asks for writing and has nothing to fill in under it before the next heading.
    const section = c => { const u = above(c), b = below(c); return wide(c) && ASKS.test(c.text) && u && wide(u) && plain(u) && !NOTICE.test(u.text) && !ABOUT.test(u.text) && (b ? wide(b) && named(b) && !NOTICE.test(b.text) : !(tables[n + 1]?.cells.length === 1 && empty(tables[n + 1].cells[0]))); };
    for (const c of cells) {
      if (empty(c)) {
        const up = above(c);
        const space = wide(c) && t.cols > 1 && (!up || !below(c) || NOTICE.test(up.text) || COLON_END.test(up.text));
        put(t, c, space ? 'gap' : 'answer', space ? 'empty full-width row' : 'empty cell'); continue;
      }
      if (answers(c)) { put(t, c, 'answer', 'prints a blank, a limit, an example or a request'); continue; }
      const r = right(c), b = below(c);
      // Text above an answer cell names it when the answer has no name on its own left.
      // Otherwise it can be a printed value ("국적 | 대한민국" over "성명 | "), and is left undecided.
      const names = b && answers(b) && (b.col === 0 || !left(b) || answers(left(b)) || !named(left(b)));
      if (notes && NOTICE.test(c.text) && only(c)) put(t, c, 'unsure', 'a note in the only cell beside a name');
      else if (notes && NOTICE.test(c.text) && section(c)) put(t, c, 'answer', 'a note that asks for writing, with nothing to fill in under it');
      else if (NOTICE.test(c.text) && (wide(c) || !r) && (REQUEST.test(c.text) || norm(c.text).length > 40 || !b)) put(t, c, 'instruction', 'marked as a note');
      else if (heading(c) || heads(c) || fixed(c) || (b && heads(b)) || wide(c) || (r && answers(r)) || names || (c.col === 0 && cells.some(x => x.row >= c.row && x.row < c.row + c.rowSpan && answers(x)))) put(t, c, 'label', 'names what stands beside or under it');
      else put(t, c, 'unsure', 'printed text with nothing to fill in beside or under it');
    }
    // A name in the first column whose neighbour is undecided, in a table where another first-column name has its answer beside it.
    const id = c => c && `${t.index},${c.row},${c.col}`, role = c => out[id(c)]?.role, column = cells.filter(c => c.col === 0 && !wide(c));
    for (const c of column) if (role(c) === 'unsure' && named(c) && role(right(c)) === 'unsure' && column.some(x => x !== c && role(x) === 'label' && role(right(x)) === 'answer')) { put(t, c, 'label', 'names the undecided cell beside it'); out[id(c)].answer = id(right(c)); }
  });
  // For a printed cell, where its answer goes: the first answer cell to the right, then below, then in the next table.
  const list = Object.values(out);
  for (const x of list) if ((x.role === 'label' || x.role === 'instruction') && !x.answer) {
    const [t, r, c] = x.cell.split(',').map(Number), of = f => list.find(y => { const [a, b, d] = y.cell.split(',').map(Number); return y.role === 'answer' && f(a, b, d); });
    x.answer = (of((a, b, d) => a === t && b === r && d > c) ?? of((a, b, d) => a === t && b > r && d === c) ?? of((a, b) => a === t && b > r) ?? of(a => a === t + 1))?.cell;
  }
  // For an answer cell, the printed text that names it: the nearest label to the left, else above, else the box before.
  for (const x of list) if (x.role === 'answer') {
    const [t, r, c] = x.cell.split(',').map(Number), near = f => list.filter(y => { const [a, b, d] = y.cell.split(',').map(Number); return ['label', 'instruction'].includes(y.role) && f(a, b, d); }).at(-1);
    x.name = norm((near((a, b, d) => a === t && b === r && d < c) ?? near((a, b, d) => a === t && b < r && d === c) ?? near((a, b, d) => a === t && b < r && d < c) ?? near(a => a === t - 1))?.printed ?? '').slice(0, 40);
  }
  return out;
}
