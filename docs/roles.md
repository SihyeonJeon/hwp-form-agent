# Which cell is printed and which is to be filled in

Switch F1 marks every table cell of a blank form and refuses a write over a printed label or instruction. The marks come
from the blank form alone, by the rule below. The rule uses the grid, the marks a form prints where something has to be
written, and lists of units and of general column words. It knows no form, no field name and no key.
Code: `agent/form/roles.mjs`. Test on invented tables: `node bench/rolestest.mjs`.

## A cell to fill in

1. An empty cell, unless it is a full-width row that only makes space.
2. A cell that prints a box (`□`), a blank round bracket, a blank date with its month and day (`년   월   일`), a signature
   mark, a character limit, an example or a request such as "write here". Square brackets (`[  ]`) and a year with a blank
   month (`2027년     월`) are not on this list.
3. A cell that prints only what goes around a value: a unit (`명`, `원`, `kg`) or marks (`-  -`, `@`, `~`). It is called a
   frame below. A frame is filled in when a printed text names it and no other cell takes the value:
   - a head stands above it in its column. This holds for a single mark too: `~` under `근무 기간` is filled in, whatever
     stands beside it; or
   - a name, or another frame that is filled in, stands directly on its left, and the cell on its right is not empty; or
   - it stands in the first column with a name directly above it.

## A printed cell

4. A frame with no head above it whose value goes elsewhere: with an empty cell on its left or right
   (`예산 | (empty) | 원`, `주소 | 동 | (empty)`), or a single mark between two cells that are filled in
   (`20 . . . | ~ | 20 . . .`).
5. A frame beside or under a cell that says only `단위` ("unit"), with or without the unit after it (`단위`, `단위: 천원`,
   `(단위)`): there the unit itself is the printed content. `단위` inside a longer name counts as any other name:
   the `천원` of `단위 사업비 | 천원` is filled in.
6. A row of heads. All its cells are plain text (the first may be empty), and one of these holds. A cell to fill in is an
   empty cell, a blank of point 2 or a frame.
   - every cell has a cell of its own to fill in directly under it;
   - at least two cells after the first have one directly under them, and the others have one further down;
   - the first cell is a general column word (`구분`, `항목`, `번호` and the like), and another column holds only cells to fill
     in. With two columns, that is the second one;
   - the first cell stands over row numbers, and another column has a cell to fill in.

   Units can be heads too (`구분 | 년 | 월 | 일`). In a row with a unit in it, only empty cells count under the heads,
   because rows of units also stand under each other in forms (`생년월일 | 년 | 월 | 일` over `기간 | 년 | 월 | 일`). There are
   two exceptions. Under a general column word every cell to fill in counts. And when a head that is no unit has an empty
   cell directly under it, the other heads that are no units count every cell to fill in, and a unit counts marks and
   itself: `과목명 | 강사 | 시간` over `(empty) | (empty) | 시간`.

   A row in which each unit has a name of its own on its left (`인원 | 명 | 예산 | 천원`) is a row of pairs and no row of
   heads, unless one of the last two points of the list holds.
7. A text with a cell to fill in on its right.
8. A text above a row of heads, and a text above a cell to fill in when that cell has no name on its own left. A row number
   or a unit is no name.
9. A text in the first column beside an undecided cell, when another text in that column has its answer beside it. In
   `국적 | 대한민국` over `성명 | (empty)`, `국적` is a name, and `대한민국` stays undecided.
10. A note marked with `※`, `*` or `•`, and guidance in a box of its own.
11. Every text of a table with one row, unless its last cell is one to fill in or its cells are pairs of a name and a frame.

## Left open

12. Every other printed text is marked as undecided, and a write there goes through. The usual case is a value the form
    prints in advance: `국적 | 대한민국` looks the same in the grid as a name over an answer. A refusal there would stop a
    person's correct entry, so the agent isn't stopped. A sentence of guidance in the only cell beside a name is left open
    for the same reason: the answer has no other place to go.

## Known limits

An independent check wrote 128 invented tables for this rule (`check of 57236d5` in `bench/rolestables.json`). Its first
96 were written before the checker opened the tables used here, its last 32 after reading the code, aimed at lines in it.

| Tables | Harm | Commit `57236d5` | This version |
|---|---|---|---|
| First 96 | cells a person fills in, refused | 31 of 356 | 23 of 356 |
| | printed cells open to a write | 50 of 386 | 47 of 386 |
| Last 32 | cells a person fills in, refused | 36 of 157 | 6 of 157 |
| | printed cells open to a write | 33 of 142 | 23 of 142 |

The three patterns that this version repairs were found on these same tables. Cells that can be read either way are in neither
harm; `bench/rolestest.mjs` counts them as printed, so its total for the first 96 is higher. What is left, over all 128:

| A cell a person fills in, but the write is refused | Cells | Example |
|---|---|---|
| One-row table with a text to complete that no list here knows | 10 | `졸업 예정 \| 2027년     월`, `[  ] 동의  [  ] 미동의`, the units `마리` and `박` |
| Two or more printed columns, then a unit, then an empty cell | 8 | `체육관 \| 본관 \| ㎡ \| (empty)` |
| Two cells under one merged head, one a unit, with an empty cell on its right | 7 | `인원` over `남 명 \| 여 명`, then an empty `비고` |
| Name, unit, empty cell, no head | 2 | `참여 인원 \| 명 \| (empty)` |
| A unit that is on no list, with an empty cell on its right | 2 | `마리` under `사육 규모`, then an empty `비고` |

In most of these the refusal names a wrong cell for the answer, often the remark column. In a one-row table it names none.
No empty cell is refused.

| A printed cell, but a write goes through | Cells |
|---|---|
| Heads and printed values of a grid whose other columns are printed | 30 |
| A table with nothing to fill in, or only boxes to mark | 15 |
| Heads of a table with merged or two-level heads | 13 |
| Unit and length notes in a cell of their own (`(단위: 천원)`, `(3쪽 이내)`) | 5 |
| Heads over units that are on no list | 4 |
| Example rows | 3 |
