# Key-free checks against the key

Runs: runs/hqb, version v0. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

508 accepted write calls: 433 judged, 75 left out of right and wrong (partial 10, no cell changed 59, not scored 6).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 75) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 8 | 37 | 11 | 388 | 433 | 0 |
| Replacement matched nothing | 0 | 45 | 0 | 388 | 433 | 32 |
| Call changed no cell | 6 | 39 | 5 | 388 | 433 | 59 |
| A printed hint is still in the cell | 9 | 36 | 0 | 388 | 433 | 1 |
| Longer than the limit printed in the cell | 0 | 45 | 0 | 388 | 433 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 45 | 0 | 388 | 433 | 0 |
| Any of these | 23 | 22 | 16 | 388 | 433 | 60 |
| One replacement changed more than 3 cells | 2 | 43 | 0 | 388 | 433 | 5 |
| Any of the seven | 24 | 21 | 16 | 388 | 433 | 65 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 12 | 5 | 7 |
| hint left | 10 | 9 | 1 |
| extra | 5 | 0 | 5 |
| empty | 4 | 4 | 0 |
| label overwritten | 3 | 3 | 0 |
| wrong choice | 3 | 1 | 2 |
| unchanged | 3 | 1 | 2 |
| over limit | 3 | 0 | 3 |
| unmarked | 1 | 1 | 0 |
| instruction overwritten | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 3 | 21 | 10 | 339 | 363 |
| Replacement matched nothing | 0 | 24 | 0 | 339 | 363 |
| Call changed no cell | 0 | 24 | 0 | 339 | 363 |
| A printed hint is still in the cell | 3 | 21 | 0 | 339 | 363 |
| Longer than the limit printed in the cell | 0 | 24 | 0 | 339 | 363 |
| Typed text into a cell whose answer is a check-box control | 0 | 24 | 0 | 339 | 363 |
| Any of these | 6 | 18 | 10 | 339 | 363 |
| One replacement changed more than 3 cells | 0 | 24 | 0 | 339 | 363 |
| Any of the seven | 6 | 18 | 10 | 339 | 363 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 2 | 12 | 0 | 6 | 20 |
| Saved file equals the blank form | 0 | 14 | 0 | 6 | 20 |
| Run ended on the output limit | 2 | 12 | 0 | 6 | 20 |
| 1 write or more over a label or instruction | 7 | 7 | 1 | 6 | 20 |
| Saved file: a label or instruction is changed | 4 | 10 | 1 | 6 | 20 |
| Saved file: a printed hint is left | 9 | 5 | 5 | 6 | 20 |
| Saved file: a signature line is empty | 4 | 10 | 0 | 6 | 20 |
| Alert rule of M2: any of the first four | 8 | 6 | 1 | 6 | 20 |
| Run ended on the time limit | 0 | 14 | 0 | 6 | 20 |
| Alert rule: the time limit too | 8 | 6 | 1 | 6 | 20 |

