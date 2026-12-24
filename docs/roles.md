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

## Notes that stand where the answer goes (switch A)

On a form that no version had seen, points 10 and 12 weren't enough: three cells print a note marked with `※` or `*` and are also
the only place for the answer. The guard refused 100 writes to them in 10 runs. Version `fix2a` adds two points. They come before point 10.

13. A note is left undecided, so a write goes through, when it stands in the only cell beside a name: a printed name is directly
    on its left, nothing is on its right, and the rows of that name hold no other cell to fill in and no other note. This isn't
    done when the name is itself about guidance (`비고`, `제출 서류`, `작성 방법`, `유의사항` and the like).
14. A full-width note is a cell to fill in when a line of it ends in a request to write (`자유롭게 작성`, `구체적으로 기술하세요`),
    a full-width heading that isn't about guidance stands directly above it, and under it comes the next heading or the end of the table.
    An empty box after the table takes the answer instead. A note in a box of its own counts when the next table has nothing to fill in.

**What it costs.** A printed fact with a note mark beside a name looks the same in the grid: `발표 장소 | ※ 시청 3층 회의실`. A write there
goes through. `node bench/rolesdiff.mjs` lists every cell whose role changes. On the 13 forms these are the three cells and the two
names beside them, and no printed cell opens. The 300 older invented tables hold no note in such a place and don't change. On 18 tables
written for these two points, refused right writes go from 9 to 0 of 26, and two printed facts of the kind above open. The request words
were widened once after the first count on those 18 tables, so that figure is a fit.

Added after the tag `freeze-2`, from an independent check of the rule. The rule itself didn't change:

- Point 14 has a cost of its own. Some notes end in a word for writing and don't ask anyone to fill them in: `※ 신청서는 두 부 작성`
  (write two copies), `※ 접수란은 담당 공무원이 기재` (an official fills in the receipt box). Four such notes in the check's tables open.
  The listing also marks them `<hint>`, which tells the model that an answer replaces the text.
- On the check's 46 new groups of tables, written after reading the rule and the 18 tables above:

| New tables of the check | `all3` | `fix2` |
|---|---|---|
| Cells a person fills in, refused | 14 of 81 | 5 of 81 |
| Printed cells open to a write | 50 of 144 | 57 of 144 |

- A name beside a note counts as a printed label. On `uiwang-sns`, `직업` and `본인 제작 콘텐츠 URL` were open to a write under `all3`
  and are refused under `fix2`. A replacement across the whole document that would hit one of them is refused too.

## Known limits

An independent check wrote invented tables for this rule. The last 28 are of form kinds that no other set has. They were
written after reading the rule and were never used to change it, so they are the test of it.

| 28 tables the rule was never fitted to | Commit `dfafefa` | Commit `57236d5` | This version |
|---|---|---|---|
| Cells a person fills in, refused | 21 of 139 | 16 of 139 | 15 of 139 |
| Printed cells open to a write | 59 of 138 | 35 of 138 | 33 of 138 |

No empty cell is refused in any set. 77 of the 139 cells print something, so 15 of 77 printed units, marks and texts to complete are refused.

The 128 tables of the check before that showed three patterns, which this version repairs. The drop on them is a fit:

| Tables | Harm | Commit `57236d5` | This version |
|---|---|---|---|
| First 96, written before the checker opened the tables used here | cells a person fills in, refused | 31 of 356 | 23 of 356 |
| | printed cells open to a write | 50 of 386 | 47 of 386 |
| Last 32, aimed at lines in the code | cells a person fills in, refused | 36 of 157 | 6 of 157 |
| | printed cells open to a write | 33 of 142 | 23 of 142 |

Cells that can be read either way are in neither harm. `bench/rolestest.mjs` counts them as printed, so its totals of printed cells are a little higher.

What is left, first over the 128 tables, then over the 28:

| A cell a person fills in, but the write is refused | In 128 | In 28 | Example |
|---|---|---|---|
| One-row table with a text to complete that no list here knows | 10 | 0 | `졸업 예정 \| 2027년     월`, `[  ] 동의  [  ] 미동의`, the units `마리` and `박` |
| Two or more printed columns, then a unit, then an empty cell | 8 | 4 | `체육관 \| 본관 \| ㎡ \| (empty)` |
| Two cells under one merged head, one a unit, with an empty cell on its right | 7 | 0 | `인원` over `남 명 \| 여 명`, then an empty `비고` |
| Name, unit, empty cell, no head | 2 | 0 | `참여 인원 \| 명 \| (empty)` |
| A unit that is on no list, with an empty cell or another unit on its right, and the units beside it | 2 | 8 | `마리` under `사육 규모`, then an empty `비고`; `kWh \| ㎥`; `대 \| 일간` |
| One-row table with an empty cell inside it and a unit at its end | 0 | 3 | `단체명 \| (empty) \| 인원 \| 명`: `명` is refused, though points 3 and 11 would have it filled in, and the empty cell is marked as space, so the final check doesn't count it as unfilled |

In most of these the refusal names a wrong cell for the answer, often the remark column. In a one-row table it names none.
The list of units decides most of it: a unit that isn't on it reads as a name.

| A printed cell, but a write goes through | In 128 | In 28 |
|---|---|---|
| Heads and printed values of a grid whose other columns are printed | 30 | 12 |
| A table with nothing to fill in, or only boxes to mark | 15 | 0 |
| Heads of a table with merged or two-level heads | 13 | 0 |
| Unit and length notes in a cell of their own (`(단위: 천원)`, `(3쪽 이내)`) | 5 | 0 |
| Heads and row names over or beside units that are on no list | 4 | 16 |
| Example rows | 3 | 0 |
| Heads over printed percentages and boxes | 0 | 2 |
| A total row with a printed value | 0 | 2 |
| A name beside a text to complete | 0 | 1 |
