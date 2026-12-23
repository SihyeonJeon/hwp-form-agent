// Checks that need only the blank form and what was done to it. No key is read here or in anything imported here.
// The tracing sets them on spans as form.check.*; the agent's switches F1, F3 and F7 act on the same functions.
import { BLANK, EXAMPLE, LIMIT, REQUEST, SIGN, norm } from './roles.mjs';
export const isPrinted = role => role === 'label' || role === 'instruction';
const flat = s => norm(s).replaceAll(' ', '');
// The applicant's own printed statement, which stays: "... is submitted", "... agrees".
const OATH = /(?:제출|신청|동의|서약|확인|약속|응모|참가)\s*(?:합니다|함)/;
const TICKED = /[■☑☒▣✓✔√]|\[\s*[vVoO]\s*\]/;

// Printed guidance of an answer cell that is still in its text: a request, an example, a limit, an unfilled blank, or a
// row of boxes with none ticked. A signature mark may stay, so it is not a hint; signEmpty looks at it.
export function hintLeft(blank, now) {
  const o = String(blank ?? ''), v = String(now ?? ''); if (!norm(o) || !norm(v)) return false;
  if (/[□☐]/.test(o)) return !TICKED.test(v) && (v.match(/[□☐]/g) ?? []).length >= (o.match(/[□☐]/g) ?? []).length;
  const parts = o.split('\n').filter(l => !/^\s*※/.test(l) && !OATH.test(l)).flatMap(l => [l, ...(l.match(/\([^()]*\)/g) ?? [])]).filter(p => norm(p) && (REQUEST.test(p) || EXAMPLE.test(p) || (LIMIT.test(p) && norm(p).length <= 60)));
  if (parts.some(p => flat(v).includes(flat(p)))) return true;
  if (/^\s*\([^()]*\)\s*$/.test(o) && !SIGN.test(o) && flat(v).includes(flat(o))) return true;
  return BLANK.some(r => r !== SIGN && !r.source.includes('□') && r.test(o) && r.test(v));
}
// A signature line that reads as it was printed, or holds only blanks before the mark.
export const signEmpty = (blank, now) => String(blank ?? '').split('\n').some(l => SIGN.test(l) && !/^\s*※/.test(l) && String(now ?? '').split('\n').some(m => SIGN.test(m) && !/^\s*※/.test(m) && (flat(m) === flat(l) || /[:：][\s○◯〇]*\(?\s*(?:서명|인|직인|날인)/.test(m))));

// One replacement may fill the same fact on three papers of a form. The reason is in docs/attributes.md.
export const CELLS_AT_ONCE = 3;
// One write call. changed: [{cell, before, after}], the cells it altered, or for hwp_doc_set_cell the cell it named.
export function checkCall({ tool, roles, blank, changed, count, boxes = [] }) {
  const real = changed.filter(c => norm(c.before) !== norm(c.after)), over = real.filter(c => isPrinted(roles[c.cell]?.role) && norm(c.after) !== norm(blank[c.cell]));
  const answers = real.filter(c => roles[c.cell]?.role === 'answer');
  return {
    role: roles[(over[0] ?? real[0] ?? changed[0])?.cell]?.role, printed_over: over.length > 0, no_match: tool === 'hwp_doc_replace_text' && count === 0, no_change: !real.length,
    hint_left: answers.some(c => hintLeft(blank[c.cell], c.after)), over_limit: answers.some(c => roles[c.cell].limit && String(c.after).trim().length > roles[c.cell].limit), over,
    beside_box: real.some(c => boxes.some(b => b.cell === c.cell)), many_cells: tool === 'hwp_doc_replace_text' && real.length > CELLS_AT_ONCE,
  };
}
export const WRITE_CHECKS = ['printed_over', 'no_match', 'no_change', 'hint_left', 'over_limit', 'beside_box', 'many_cells'];

// A saved file against the blank form. grid: its cells, undefined when nothing was saved.
export function checkFile({ roles, blank, grid, controls }) {
  if (!grid) return { no_file: true, same_as_blank: false, printed_cells: [], hints: [], signs: [] };
  const list = Object.keys(blank).filter(k => k in grid), answers = list.filter(k => roles[k]?.role === 'answer');
  // Options printed in cells of their own, side by side or one under another: a mark in one of them answers for all.
  const option = k => /[□☐]|\(\s+\)/.test(blank[k]) && norm(blank[k]).length <= 80, near = (x, y) => { const [a, b, c] = x.split(',').map(Number), [d, e, f] = y.split(',').map(Number); return a === d && (b === e || (c === f && Math.abs(b - e) <= 3)); };
  const marked = answers.filter(k => option(k) && norm(grid[k]) !== norm(blank[k])), open = k => hintLeft(blank[k], grid[k]) && !(option(k) && norm(grid[k]) === norm(blank[k]) && marked.some(m => near(k, m)));
  const ticked = Object.values(controls ?? {}).some(b => Object.values(b).some(Boolean));
  return {
    no_file: false, same_as_blank: !ticked && list.every(k => norm(grid[k]) === norm(blank[k])), printed_cells: list.filter(k => isPrinted(roles[k]?.role) && norm(grid[k]) !== norm(blank[k])),
    hints: answers.filter(open), signs: answers.filter(k => signEmpty(blank[k], grid[k])),
  };
}
