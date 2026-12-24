# Key-free checks against the key

Runs: runs/hqa, version all3. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

376 accepted write calls: 273 judged, 103 left out of right and wrong (partial 28, no cell changed 52, not scored 23).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 103) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 13 | 0 | 260 | 273 | 0 |
| Replacement matched nothing | 0 | 13 | 0 | 260 | 273 | 30 |
| Call changed no cell | 1 | 12 | 4 | 260 | 273 | 52 |
| A printed hint is still in the cell | 3 | 10 | 6 | 260 | 273 | 3 |
| Longer than the limit printed in the cell | 0 | 13 | 0 | 260 | 273 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 13 | 0 | 260 | 273 | 0 |
| Any of these | 4 | 9 | 10 | 260 | 273 | 55 |
| One replacement changed more than 3 cells | 0 | 13 | 0 | 260 | 273 | 0 |
| Any of the seven | 4 | 9 | 10 | 260 | 273 | 55 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 6 | 1 | 5 |
| extra | 6 | 2 | 4 |
| unchanged | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 10 | 0 | 245 | 255 |
| Replacement matched nothing | 0 | 10 | 0 | 245 | 255 |
| Call changed no cell | 0 | 10 | 0 | 245 | 255 |
| A printed hint is still in the cell | 2 | 8 | 5 | 245 | 255 |
| Longer than the limit printed in the cell | 0 | 10 | 0 | 245 | 255 |
| Typed text into a cell whose answer is a check-box control | 0 | 10 | 0 | 245 | 255 |
| Any of these | 2 | 8 | 5 | 245 | 255 |
| One replacement changed more than 3 cells | 0 | 10 | 0 | 245 | 255 |
| Any of the seven | 2 | 8 | 5 | 245 | 255 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 9 | 0 | 11 | 20 |
| Saved file equals the blank form | 0 | 9 | 0 | 11 | 20 |
| Run ended on the output limit | 0 | 9 | 0 | 11 | 20 |
| 1 write or more over a label or instruction | 0 | 9 | 0 | 11 | 20 |
| Saved file: a label or instruction is changed | 0 | 9 | 0 | 11 | 20 |
| Saved file: a printed hint is left | 5 | 4 | 0 | 11 | 20 |
| Saved file: a signature line is empty | 1 | 8 | 0 | 11 | 20 |
| Alert rule of M2: any of the first four | 0 | 9 | 0 | 11 | 20 |
| Run ended on the time limit | 0 | 9 | 0 | 11 | 20 |
| Alert rule: the time limit too | 0 | 9 | 0 | 11 | 20 |

