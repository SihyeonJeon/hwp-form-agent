// Reading forms with rhwp, and the check-box controls of HWPX files, which rhwp's table export leaves out.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { controlBoxes } from '../agent/form/boxes.mjs';
export const ROOT = new URL('..', import.meta.url).pathname;
export const RHWP = process.env.RHWP ?? '/opt/rhwp/rhwp/rhwp';
export const json = p => JSON.parse(readFileSync(p, 'utf8'));
export const readTables = f => JSON.parse(execFileSync(RHWP, ['export-tables', f, '--json'], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }));

// {"table,row,col": {caption: checked}} for each cell of an HWPX file that holds check-box controls.
export function readControls(f) {
  if (!f.endsWith('.hwpx')) return {};
  const xml = execFileSync('unzip', ['-p', f, 'Contents/section*.xml'], { encoding: 'utf8', maxBuffer: 1 << 26 });
  const out = {}, stack = []; let table = -1;
  for (const m of xml.matchAll(/<hp:tbl\b|<\/hp:tbl>|<hp:tc\b|<\/hp:tc>|<hp:cellAddr colAddr="(\d+)" rowAddr="(\d+)"|<hp:checkBtn\b[^>]*>/g)) {
    const s = m[0];
    if (s === '<hp:tbl') stack.push({ table: ++table });
    else if (s === '</hp:tbl>') stack.pop();
    else if (s === '<hp:tc') stack.at(-1).boxes = {};
    else if (s.startsWith('<hp:cellAddr')) stack.at(-1).at = `${stack.at(-1).table},${m[2]},${m[1]}`;
    else if (s === '</hp:tc>') { const t = stack.at(-1); if (Object.keys(t.boxes).length) out[t.at] = t.boxes; }
    else if (stack.length) stack.at(-1).boxes[/caption="([^"]*)"/.exec(s)[1].trim()] = /value="CHECKED"/.test(s);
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
