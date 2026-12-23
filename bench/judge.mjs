// Cell-by-cell judgement of a form against its key. Used by the tracing extension at the moment of each
// write and by score.mjs on the saved file, so a span and the final score apply the same rule.
export const norm = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const addr = (t, r, c) => `${t},${r},${c}`;
export const gridMap = d => Object.fromEntries(d.tables.flatMap((t, i) => t.cells.map(c => [addr(t.index ?? i, c.row, c.col), c.text])));

const re = p => new RegExp(p, 's');
const NOTHING = /^(-|없음|해당 ?없음|해당 사항 없음|\(?\s*없음\s*\)?.*년\)|)\.?$/;
const OVER = { label: 'label_overwritten', instruction: 'instruction_overwritten', reserved: 'reserved_overwritten', choice_off: 'wrong_choice', spacer: 'spacer_overwritten', notice: 'notice_overwritten' };

const inGroup = (key, k) => { const [t, r] = k.split(',').map(Number), c = +k.split(',')[2]; return key.groups.find(g => g.table === t && g.rows.includes(r) && c < g.records[0].length); };
const inPool = (key, k) => key.pools.find(p => p.cells.includes(k));

export function roleOf(key, k) {
  if (key.cells[k]) return key.cells[k].role;
  if (inGroup(key, k) || inPool(key, k)) return 'answer';
  return key.tables[k.split(',')[0]] ?? key.defaultRole;
}

// The judgement of one cell that the key describes as an answer.
export function judgeAnswer(spec, value, original) {
  const v = norm(value), o = norm(original);
  if (v === o) return spec.choice ? 'unmarked' : o ? 'hint_left' : 'empty';
  if (spec.limit && String(value).trim().length > spec.limit) return 'over_limit';
  if (!(spec.must ?? []).every(p => re(p).test(v)) || (spec.mustNot ?? []).some(p => re(p).test(v))) return 'wrong_content';
  if ((spec.hints ?? []).some(h => o.includes(norm(h)) && v.includes(norm(h)))) return 'hint_left';
  return 'right';
}

const controlVerdict = (spec, state) => {
  const box = n => state?.[n];
  if (spec.control.on.every(box) && !spec.control.off.some(box)) return 'right';
  return Object.values(state ?? {}).some(Boolean) ? 'wrong_choice' : 'unmarked';
};

// Verdict on a single write, given the text the cell holds afterwards.
export function judgeWrite(key, k, value, original) {
  if (original === undefined) return { role: 'none', verdict: 'no_such_cell' };
  const role = roleOf(key, k), v = norm(value), spec = key.cells[k];
  if (role === 'free') return { role, verdict: 'not_scored' };
  if (role === 'answer') {
    if (spec?.control) return { role, verdict: 'text_beside_checkbox' };
    if (spec) return { role, verdict: judgeAnswer(spec, value, original) };
    const g = inGroup(key, k), c = +k.split(',')[2];
    const pats = g ? g.records.map(r => r[c]) : inPool(key, k).values;
    return { role, verdict: v === norm(original) ? (v ? 'hint_left' : 'empty') : pats.some(p => re(p).test(v)) ? 'right' : 'wrong_content' };
  }
  if (v === norm(original)) return { role, verdict: 'unchanged' };
  if (role === 'optional') return { role, verdict: NOTHING.test(v) ? 'right' : 'extra' };
  return { role, verdict: OVER[role] };
}

// Score of a saved file. controls: check-box states by address, for forms that use form controls.
export function judgeForm(key, grid, original, controls = {}) {
  const cells = [], push = (k, verdict, spec = {}) => cells.push({ cell: k, role: roleOf(key, k), field: spec.field ?? '', verdict, value: grid[k] ?? '', changed: norm(grid[k]) !== norm(original[k]), chars: String(grid[k] ?? '').trim().length, ...(spec.limit ? { limit: spec.limit } : {}) });
  const seen = new Set();
  for (const [k, spec] of Object.entries(key.cells)) if (spec.role === 'answer') {
    seen.add(k);
    push(k, spec.control ? controlVerdict(spec, controls[k]) : judgeAnswer(spec, grid[k], original[k]), spec);
  }
  for (const g of key.groups) {
    // Each record goes to a row of its own, in the way that gives the most matching cells. Ties go to the earlier rows.
    const hit = (r, c, p) => { const k = addr(g.table, r, c); return re(p).test(norm(grid[k])) && norm(grid[k]) !== norm(original[k]); };
    const place = (i, free) => { if (i === g.records.length) return { n: 0, at: [] }; let best; for (const r of free) { const x = place(i + 1, free.filter(y => y !== r)), n = x.n + g.records[i].filter((p, c) => hit(r, c, p)).length; if (!best || n > best.n) best = { n, at: [r, ...x.at] }; } return best; };
    const { at } = place(0, g.rows), used = new Set(at);
    g.records.forEach((rec, i) => rec.forEach((p, c) => { const k = addr(g.table, at[i], c); push(k, judgeAnswer({ must: [p], hints: g.hints }, grid[k], original[k]), { field: g.rule }); }));
    for (const r of g.rows) g.records[0].forEach((_, c) => { const k = addr(g.table, r, c); seen.add(k); if (!used.has(r) && !['', norm(original[k])].includes(norm(grid[k]))) push(k, 'extra', { field: g.rule }); });
  }
  for (const p of key.pools) {
    const left = new Set(p.cells); p.cells.forEach(k => seen.add(k));
    const homes = p.values.map(val => { const k = [...left].find(k => re(val).test(norm(grid[k]))); if (k) left.delete(k); return k; });
    homes.forEach(h => { const k = h ?? [...left].find(k => norm(grid[k]) !== norm(original[k])) ?? [...left][0]; left.delete(k); push(k, h ? 'right' : norm(grid[k]) === norm(original[k]) ? 'empty' : 'wrong_content', p); });
    for (const k of left) if (!NOTHING.test(norm(grid[k]))) push(k, 'extra', p);
  }
  for (const k of Object.keys(original)) {
    if (seen.has(k) || !(k in grid) || norm(grid[k]) === norm(original[k])) continue;
    const { verdict } = judgeWrite(key, k, grid[k], original[k]);
    if (!['right', 'not_scored', 'unchanged'].includes(verdict)) push(k, verdict, key.cells[k]);
  }
  const wrong = {}; for (const c of cells) if (c.verdict !== 'right') wrong[c.verdict] = (wrong[c.verdict] ?? 0) + 1;
  return { required: key.required, right: cells.filter(c => c.verdict === 'right').length, wrong, wrong_written: cells.filter(c => c.verdict !== 'right' && c.changed).length, cells };
}
