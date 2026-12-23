// node bench/rolestest.mjs : cell roles on small invented tables, none of them from a form in this repository. Needs no key,
// no rhwp and no model. A = a person writes here, so a write must not be refused. S = printed, and a write has to be
// refused. L = printed too, but in a place where either reading is possible: letting a write through is counted, not failed.
import { cellRoles } from '../agent/form/roles.mjs';
import { isPrinted } from '../agent/form/checks.mjs';
const T = rows => { const cells = []; let cols = 0; rows.forEach((r, i) => { let c = 0; for (const x of r) { const [text, colSpan = 1, rowSpan = 1] = Array.isArray(x) ? x : [x]; cells.push({ row: i, col: c, colSpan, rowSpan, text }); c += colSpan; } cols = Math.max(cols, c); }); return { rows: rows.length, cols, cells }; };
const CASES = [
  // The 13 tables of the independent check of commit dfafefa.
  ['unit after a number', [['지원 금액', '      원'], ['참가 인원', '명'], ['비고', '']], 'LALALA'],
  ['unit cells in one row', [['수량', '개', '단가', '원', '합계', '']], 'LALALA'],
  ['phone dashes', [['전화', '    -      -     '], ['팩스', '']], 'LALA'],
  ['e-mail with @', [['전자우편', '            @           '], ['누리집', '']], 'LALA'],
  ['dates with dots', [['사업 기간', '20  .   .   . ~ 20  .   .   .'], ['장소', '']], 'LALA'],
  ['postcode', [['주소', '(우       )'], ['상세', '']], 'LALA'],
  ['range', [['시간', '       ~       '], ['장소', '']], 'LALA'],
  ['count of people in words', [['구성', '남     명, 여     명'], ['대표', '']], 'LALA'],
  ['column heads over blanks', [['연번', '품명', '규격'], ['1', '', ''], ['2', '', '']], 'LSSSAASAA'],
  ['office-use cell', [['접수번호', '※ 기관에서 기재'], ['성명', '']], 'LLLA'],
  ['agreement text over boxes', [[['개인정보를 수집하는 데 동의하십니까?', 2]], ['□ 동의함', '□ 동의하지 않음']], 'SAA'],
  ['default value', [['국적', '대한민국'], ['성명', '']], 'LALA'],
  ['name and seal', [['대표자', '            (인)'], ['소속', '']], 'LALA'],
  // More of the same patterns, and printed texts that look like them and have to stay refused.
  ['two units side by side', [['남', '명', '여', '명'], ['비고', ['', 3]]], 'LALALA'],
  ['area and share', [['면적', '㎡', '자부담', '%'], ['비고', ['', 3]]], 'LALALA'],
  ['two defaults in a row', [['국적', '대한민국', '언어', '한국어'], ['성명', '', '연락처', '']], 'LALALALA'],
  ['unit words as heads', [['구분', '년', '월', '일'], ['착수', '', '', ''], ['완료', '', '', '']], 'LSSSSAAASAAA'],
  ['hours and date as names', [['날짜', '', '시간', ''], ['장소', '', '인원', '']], 'SASASASA'],
  ['name, date mark, name, range', [['날짜', '  .   .   .', '시간', '     ~     '], ['장소', ['', 3]]], 'LALALA'],
  ['heads with a row name', [['구분', '성명', '소속'], ['팀장', '', ''], ['팀원', '', '']], 'LSSSAASAA'],
  ['name beside an empty cell', [['성명', '', '생년월일', ''], ['주소', ['', 3]]], 'SASASA'],
  ['name over a full-width answer', [[['사업 내용', 2]], [['', 2]]], 'SA'],
];
let bad = 0, refused = 0, writes = 0, printed = 0, open = 0, undecided = 0;
for (const [name, rows, want] of CASES) {
  const t = T(rows), r = cellRoles({ tables: [t] }), notes = [];
  t.cells.forEach((c, i) => { const role = r[`0,${c.row},${c.col}`].role, text = JSON.stringify(c.text.trim());
    if (want[i] === 'A') { writes++; if (isPrinted(role)) { refused++; bad++; notes.push(`right write REFUSED: ${text}`); } }
    else { printed++; if (role === 'answer') open++; if (role === 'unsure') undecided++; if (!isPrinted(role)) { if (want[i] === 'S') bad++; notes.push(`printed, ${want[i] === 'S' ? 'NOT refused' : role}: ${text}`); } } });
  console.log(notes.some(n => /REFUSED|NOT/.test(n)) ? 'FAIL' : 'ok  ', name, notes.join(' | '));
}
console.log(`${CASES.length} tables: ${refused} of ${writes} right writes refused; of ${printed} printed cells ${open} called answer, ${undecided} undecided`); console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
