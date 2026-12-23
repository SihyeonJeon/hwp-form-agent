// Reading forms with rhwp, and the check-box controls of HWPX files, which rhwp's table export leaves out.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { controlBoxes } from '../agent/form/boxes.mjs';
export const ROOT = new URL('..', import.meta.url).pathname;
export const RHWP = process.env.RHWP ?? '/opt/rhwp/rhwp/rhwp';
export const json = p => JSON.parse(readFileSync(p, 'utf8'));
export const readTables = f => JSON.parse(execFileSync(RHWP, ['export-tables', f, '--json'], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }));

// {"table,row,col": {caption: checked}} for each cell of an HWPX file that holds check-box controls. Read by the same code
// the agent uses, so both number the tables as rhwp does: a table inside a cell has no number, and its boxes no address.
export function readControls(f, tables) {
  const out = {}; if (!f.endsWith('.hwpx')) return out;
  for (const b of controlBoxes(f, (tables ?? readTables(f).tables).map((t, i) => ({ ...t, index: t.index ?? i })))) (out[b.cell] ??= {})[b.caption] = b.on;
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
