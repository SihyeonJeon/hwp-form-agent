// Reading forms with rhwp, and the check-box controls of HWPX files, which rhwp's table export leaves out.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { controlBoxes } from '../agent/form/boxes.mjs';
export const ROOT = new URL('..', import.meta.url).pathname;
export const RHWP = process.env.RHWP ?? '/opt/rhwp/rhwp/rhwp';
// A file kept only gzipped, as the read-backs in sentry/exports are, is read under its plain name.
export const json = p => JSON.parse(existsSync(p) || !existsSync(`${p}.gz`) ? readFileSync(p, 'utf8') : gunzipSync(readFileSync(`${p}.gz`)));
export const readTables = f => JSON.parse(execFileSync(RHWP, ['export-tables', f, '--json'], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }));

// {"table,row,col": {caption: checked}} for each cell of an HWPX file that holds check-box controls. Read by the same code
// the agent uses, so both number the tables as rhwp does. A table inside a cell has no number there and the agent gets no
// address for its boxes. A key can still name them: they are added under the table's place in the file, counting every table,
// unless rhwp uses that number for a table of its own.
export function readControls(f, tables) {
  const out = {}; if (!f.endsWith('.hwpx')) return out;
  const own = (tables ?? readTables(f).tables).map((t, i) => ({ ...t, index: t.index ?? i })), numbers = new Set(own.map(t => String(t.index)));
  for (const b of controlBoxes(f, own)) (out[b.cell] ??= {})[b.caption] = b.on;
  const xml = execFileSync('unzip', ['-p', f, 'Contents/section*.xml'], { encoding: 'utf8', maxBuffer: 1 << 26 }), stack = []; let n = -1;
  for (const m of xml.matchAll(/<hp:tbl\b|<\/hp:tbl>|<hp:tc\b|<\/hp:tc>|<hp:cellAddr colAddr="(\d+)" rowAddr="(\d+)"|<hp:checkBtn\b[^>]*>/g)) {
    const s = m[0], t = stack.at(-1);
    if (s === '<hp:tbl') stack.push({ number: ++n, nested: stack.length > 0 });
    else if (s === '</hp:tbl>') stack.pop();
    else if (!t) continue;
    else if (s === '<hp:tc') t.boxes = {};
    else if (s.startsWith('<hp:cellAddr')) t.at = `${t.number},${m[2]},${m[1]}`;
    else if (s === '</hp:tc>') { if (t.nested && !numbers.has(String(t.number)) && Object.keys(t.boxes).length) out[t.at] = t.boxes; }
    else t.boxes[(/caption="([^"]*)"/.exec(s)?.[1] ?? '').trim()] = /value="CHECKED"/.test(s);
  }
  return out;
}

export const formPath = id => `${ROOT}forms/files/${json(`${ROOT}forms/forms.json`)[id].file}`;
export function originalTables(id) {
  const cache = `${ROOT}forms/grids/${id}.json`;
  if (existsSync(cache)) return json(cache);
  const d = readTables(formPath(id)); writeFileSync(cache, JSON.stringify(d)); return d;
}
// The check-box controls of the blank form, kept beside its grid.
export function originalBoxes(id) {
  const cache = `${ROOT}forms/grids/${id}.boxes.json`; if (existsSync(cache)) return json(cache);
  const d = controlBoxes(formPath(id), originalTables(id).tables); writeFileSync(cache, JSON.stringify(d)); return d;
}
export function pageCount(f) {
  try { return JSON.parse(execFileSync(RHWP, ['info', f, '--json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })).pageCount; } catch { return undefined; }
}
