# Which cell is printed and which is to be filled in

Switch F1 marks every table cell of a blank form and refuses a write over a printed label or instruction. The marks come
from the blank form alone, by the rule below. The rule uses the grid, the marks a form prints where something has to be
written, and lists of units and of general column words. It knows no form, no field name and no key.
Code: `agent/form/roles.mjs`. Test on invented tables: `node bench/rolestest.mjs`.

## A cell to fill in

1. An empty cell, unless it is a full-width row that only makes space.
2. A cell that prints a box, a blank bracket, a blank date, a signature mark, a character limit, an example or a request
   such as "write here".
3. A cell that prints only what goes around a value: a unit (`명`, `원`, `kg`) or marks (`-  -`, `@`, `~`). It is called a
   frame below. A frame is filled in when a printed text names it and no other cell takes the value:
   - a head stands above it in its column, or
   - a name, or another frame that is filled in, stands directly on its left, and the cell on its right is not empty, or
   - it stands in the first column with a name directly above it.

## A printed cell

4. A frame whose value goes elsewhere: with an empty cell on its left or right and no head above it
   (`예산 | (empty) | 원`, `주소 | 동 | (empty)`), or a single mark between two cells that are filled in
   (`20 . . . | ~ | 20 . . .`).
5. A frame named by the word `단위` ("unit"), beside it or above it: there the unit itself is the printed content.
6. A row of heads. All its cells are plain text (the first may be empty), and one of these holds:
   - every cell has a cell of its own to fill in directly under it;
   - at least two cells after the first have one directly under them, and the others have one further down;
   - the first cell is a general column word (`구분`, `항목`, `번호` and the like), and another column holds only cells to fill
     in. With two columns, that is the second one;
   - the first cell stands over row numbers, and another column has a cell to fill in.

   Units can be heads too (`구분 | 년 | 월 | 일`). A row in which each unit has a name of its own on its left
   (`인원 | 명 | 예산 | 천원`) is a row of pairs and no row of heads, unless one of the last two points holds.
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
