# Key-free checks against the key

Runs: runs/d4, version v0. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

557 accepted write calls: 463 judged, 94 left out of right and wrong (partial 59, no cell changed 35, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 94) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 34 | 57 | 0 | 372 | 463 | 0 |
| Replacement matched nothing | 0 | 91 | 0 | 372 | 463 | 15 |
| Call changed no cell | 2 | 89 | 5 | 372 | 463 | 35 |
| A printed hint is still in the cell | 5 | 86 | 1 | 372 | 463 | 10 |
| Longer than the limit printed in the cell | 2 | 89 | 0 | 372 | 463 | 0 |
| Typed text into a cell whose answer is a check-box control | 17 | 74 | 0 | 372 | 463 | 0 |
| Any of these | 60 | 31 | 6 | 372 | 463 | 45 |
| One replacement changed more than 3 cells | 3 | 88 | 0 | 372 | 463 | 0 |
| Any of the seven | 62 | 29 | 6 | 372 | 463 | 45 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| instruction overwritten | 35 | 26 | 9 |
| text beside checkbox | 17 | 17 | 0 |
| wrong content | 8 | 1 | 7 |
| label overwritten | 8 | 8 | 0 |
| unchanged | 7 | 4 | 3 |
| spacer overwritten | 5 | 0 | 5 |
| wrong choice | 3 | 2 | 1 |
| empty | 3 | 0 | 3 |
| hint left | 2 | 2 | 0 |
| over limit | 2 | 2 | 0 |
| extra | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 31 | 39 | 0 | 318 | 388 |
| Replacement matched nothing | 0 | 70 | 0 | 318 | 388 |
| Call changed no cell | 0 | 70 | 0 | 318 | 388 |
| A printed hint is still in the cell | 4 | 66 | 1 | 318 | 388 |
| Longer than the limit printed in the cell | 0 | 70 | 0 | 318 | 388 |
| Typed text into a cell whose answer is a check-box control | 13 | 57 | 0 | 318 | 388 |
| Any of these | 48 | 22 | 1 | 318 | 388 |
| One replacement changed more than 3 cells | 0 | 70 | 0 | 318 | 388 |
| Any of the seven | 48 | 22 | 1 | 318 | 388 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 1 | 22 | 0 | 2 | 25 |
| Saved file equals the blank form | 0 | 23 | 0 | 2 | 25 |
| Run ended on the output limit | 0 | 23 | 0 | 2 | 25 |
| 1 write or more over a label or instruction | 6 | 17 | 0 | 2 | 25 |
| Saved file: a label or instruction is changed | 5 | 18 | 0 | 2 | 25 |
| Saved file: a printed hint is left | 10 | 13 | 0 | 2 | 25 |
| Saved file: a signature line is empty | 7 | 16 | 0 | 2 | 25 |
| Alert rule of M2: any of the first four | 6 | 17 | 0 | 2 | 25 |
| Run ended on the time limit | 0 | 23 | 0 | 2 | 25 |
| Alert rule: the time limit too | 6 | 17 | 0 | 2 | 25 |

