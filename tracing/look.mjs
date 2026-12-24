// Does a run need a look by a person? Computed when it ends, without a key and without asking whether the agent's own guard was right.
// A run needs a look when it saved no file or hit a limit, when the saved file still holds a printed request, a blank to fill or an
// unsigned signature line, or when the last text the agent sent to a cell is nowhere in the file.
// The last part is what finds a write that was refused or lost: the agent had an answer, and the file doesn't have it.
// The rule was fitted to the 160 runs of sets A and B (bench/look.mjs, results/look.md).
import { norm } from '../agent/form/roles.mjs';
const flat = s => norm(s).replace(/[\s□☐■☑☒▣✓✔√]/g, '');
// Lines of the text that the blank form does not print itself, without spaces and box marks.
const own = (text, blank) => String(text ?? '').split(/\n|\s{3,}/).map(flat).filter(x => x.length > 1 && !blank.includes(x));
// sent: { cell: the last text sent to it with hwp_doc_set_cell, accepted or refused }. file: the result of checkFile.
export function needsLook({ blank, grid, file, stop, sent }) {
  const printed = flat(Object.values(blank).join('\n')), saved = grid ? flat(Object.values(grid).join('\n')) : '';
  const missing = grid ? Object.keys(sent).filter(k => own(sent[k], printed).some(x => !saved.includes(x))) : [];
  const reasons = [file.no_file && 'no_file', ['output_limit', 'time_limit'].includes(stop) && stop, file.hints.length && 'hint_left', file.signs.length && 'sign_empty', missing.length && 'text_missing'].filter(Boolean);
  return { reasons, missing };
}
