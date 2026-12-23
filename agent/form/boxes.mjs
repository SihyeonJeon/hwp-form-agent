// Check boxes that are form controls in an HWPX file. rhwp's table listing leaves them out, so they are read from the XML.
// [{cell: "table,row,col", caption, on, para, ctrl}], tables numbered as rhwp numbers them. A .hwp file gives none.
import { execFileSync } from 'node:child_process';
export function controlBoxes(file, tables) {
  if (!file.endsWith('.hwpx')) return [];
  const xml = execFileSync('unzip', ['-p', file, 'Contents/section*.xml'], { encoding: 'utf8', maxBuffer: 1 << 26 }), out = [], stack = []; let top = -1;
  for (const m of xml.matchAll(/<hp:tbl\b|<\/hp:tbl>|<hp:tc\b|<\/hp:tc>|<hp:p\b|<hp:cellAddr colAddr="(\d+)" rowAddr="(\d+)"|<hp:checkBtn\b[^>]*>/g)) {
    const s = m[0], t = stack.at(-1);
    if (s === '<hp:tbl') { if (t?.cell) t.ctrl++; stack.push({ table: stack.length ? undefined : tables[++top] }); }
    else if (s === '</hp:tbl>') stack.pop();
    else if (!t) continue;
    else if (s === '<hp:tc') Object.assign(t, { cell: [], para: -1, ctrl: 0 });
    else if (s === '<hp:p') { t.para++; t.ctrl = 0; }
    else if (s.startsWith('<hp:cellAddr')) t.at = `${t.table?.index},${m[2]},${m[1]}`;
    else if (s === '</hp:tc>') { if (t.table) for (const b of t.cell) out.push({ cell: t.at, ...b }); t.cell = undefined; }
    else if (t.cell) t.cell.push({ caption: (/caption="([^"]*)"/.exec(s)?.[1] ?? '').trim(), on: /value="CHECKED"/.test(s), para: t.para, ctrl: t.ctrl++ });
  }
  return out;
}
