// What each table cell of a blank form is, read from the blank form alone. No key, no form name and no label text
// is used here: only the grid (spans, neighbours, position) and the marks Korean forms print where something has to
// be written: boxes, blank brackets, blank dates, list marks with nothing after them, a colon at the end of a line, signature marks, character limits, and
// requests such as "write" or "enter". A unit or a pair of marks beside a field name is a place to write as well.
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
const UNIT = /^(?:명|인|원|천원|만원|백만원|억원|개|건|회|부|권|매|장|대|세|살|년|월|일|시|분|초|시간|개월|주|주일|층|호|동|평|번|번지|차|점|팀|쪽|면|곳|종|학년|반|톤|리터|%|％|㎡|m2|m²|㎥|m|㎝|cm|㎞|km|㎏|kg|g|[￦₩$€])$/i, COUNT = /^(?:남|여|남자|여자|남성|여성|성인|총|계|합계|약|금|일금|만|제|각|외|월|연|주|일)$/;
const room = t => /^\s{2,}\S|\S\s{2,}\S/.test(t);
export const marksOnly = t => /^[\s\d.,:/()[\]_@~∼〜～–—-]+$/.test(t) && /[^\s\d]/.test(t) && (!/\d/.test(t) || room(t));
export const unitOnly = t => { const w = norm(t).split(/[\s,./()·:~-]+/).filter(Boolean); return w.some(x => UNIT.test(x)) && w.every(x => UNIT.test(x) || COUNT.test(x)); };
// A cell that prints only its limit, one bracketed remark, or one example.
const hintOnly = t => (/^\s*\([^()]*\)\s*$/.test(t) || EXAMPLE.test(t) || (LIMIT.test(t) && norm(t).length <= 60));

export function cellRoles(doc) {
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
      if (NOTICE.test(s) || (box && !/[□☐]/.test(s)) || (REQUEST.test(s) && !blank(s))) return put(t, c, 'instruction', box ? 'guidance above an answer box' : 'guidance in a box of its own');
      return put(t, c, blank(s) || COLON_END.test(s) ? 'answer' : 'unsure', 'text in a box of its own');
    }
    if (t.rows === 1 && !cells.some(c => blank(c.text)) && !empty(cells.at(-1)) && !hintOnly(cells.at(-1).text) && !REQUEST.test(cells.at(-1).text)) return cells.forEach(c => put(t, c, empty(c) ? 'gap' : 'label', 'one-row heading'));
    // A row of short plain texts with something to fill in under every one of them.
    const plain = c => !empty(c) && !blank(c.text) && !EXAMPLE.test(c.text), open = c => c && (empty(c) || EXAMPLE.test(c.text) || EXAMPLE.test(first(c)?.text ?? ''));
    const heading = c => { const row = cells.filter(x => x.row === c.row); return row.length > 1 && row.every(x => plain(x) && norm(x.text).length <= 40 && open(below(x))); };
    // Such a cell takes the value when printed text names it on its left and nothing on its right does the taking.
    const left = c => at[`${c.row},${c.col - 1}`], frame = c => !empty(c) && (marksOnly(c.text) || unitOnly(c.text));
    const framed = c => { const l = left(c), r = right(c); return c.col > 0 && l && frame(c) && !empty(l) && !blank(l.text) && !marksOnly(l.text) && !framed(l) && !(r && (empty(r) || blank(r.text) || frame(r))) && !heads(c); };
    // A row of heads: two or more plain texts after the first cell, each with a cell of its own to fill in under it.
    const heads = c => { const row = cells.filter(x => x.row === c.row), under = row.filter(x => x.col > 0).map(below); return row.every(plain) && under.length > 1 && new Set(under).size === under.length && under.every(x => x && answers(x)); };
    const answers = c => {
      if (empty(c)) return true;
      const s = c.text;
      if (heading(c)) return false;
      if (framed(c)) return true;
      if (/[□☐]/.test(s) || EXAMPLE.test(first(c).text)) return true;
      if (!wide(c) && c.col === 0) return blank(s) && !right(c);
      if (!wide(c) && empty(right(c)) && !hintOnly(s)) return false;
      if (blank(s) || COLON_END.test(s)) return true;
      if (hintOnly(s)) return true;
      if (wide(c)) return c.row > 0 && !NOTICE.test(s) && (LIMIT.test(s) || REQUEST.test(s));
      return REQUEST.test(s);
    };
    for (const c of cells) {
      if (empty(c)) {
        const up = above(c);
        const space = wide(c) && t.cols > 1 && (!up || !below(c) || NOTICE.test(up.text) || COLON_END.test(up.text));
        put(t, c, space ? 'gap' : 'answer', space ? 'empty full-width row' : 'empty cell'); continue;
      }
      if (answers(c)) { put(t, c, 'answer', 'prints a blank, a limit, an example or a request'); continue; }
      const r = right(c), b = below(c);
      // Text above an answer cell names it when it stands in a row of heads, or when the answer has no name on its own left.
      // Otherwise it can be a printed value ("국적 | 대한민국" over "성명 | "), and is left undecided.
      const names = b && answers(b) && (heads(c) || b.col === 0 || !left(b) || answers(left(b)));
      if (NOTICE.test(c.text) && (wide(c) || !r) && (REQUEST.test(c.text) || norm(c.text).length > 40 || !b)) put(t, c, 'instruction', 'marked as a note');
      else if (heading(c) || wide(c) || (r && answers(r)) || names || (c.col === 0 && cells.some(x => x.row >= c.row && x.row < c.row + c.rowSpan && answers(x)))) put(t, c, 'label', 'names what stands beside or under it');
      else put(t, c, 'unsure', 'printed text with nothing to fill in beside or under it');
    }
  });
  // For a printed cell, where its answer goes: the first answer cell to the right, then below, then in the next table.
  const list = Object.values(out);
  for (const x of list) if (x.role === 'label' || x.role === 'instruction') {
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
