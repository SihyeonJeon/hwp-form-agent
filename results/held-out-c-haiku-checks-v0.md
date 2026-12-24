# Key-free checks against the key

Runs: runs/hhc, version v0. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

619 accepted write calls: 485 judged, 134 left out of right and wrong (partial 28, no cell changed 69, not scored 37).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 134) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 76 | 5 | 409 | 485 | 0 |
| Replacement matched nothing | 0 | 76 | 0 | 409 | 485 | 14 |
| Call changed no cell | 2 | 74 | 2 | 409 | 485 | 70 |
| A printed hint is still in the cell | 5 | 71 | 15 | 409 | 485 | 20 |
| Longer than the limit printed in the cell | 0 | 76 | 0 | 409 | 485 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 76 | 0 | 409 | 485 | 0 |
| Any of these | 7 | 69 | 22 | 409 | 485 | 90 |
| One replacement changed more than 3 cells | 0 | 76 | 0 | 409 | 485 | 0 |
| Any of the seven | 7 | 69 | 22 | 409 | 485 | 90 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 52 | 2 | 50 |
| label overwritten | 8 | 0 | 8 |
| unchanged | 4 | 1 | 3 |
| reserved overwritten | 4 | 0 | 4 |
| wrong choice | 3 | 3 | 0 |
| extra | 3 | 0 | 3 |
| instruction overwritten | 1 | 0 | 1 |
| empty | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 59 | 5 | 351 | 410 |
| Replacement matched nothing | 0 | 59 | 0 | 351 | 410 |
| Call changed no cell | 0 | 59 | 0 | 351 | 410 |
| A printed hint is still in the cell | 8 | 51 | 12 | 351 | 410 |
| Longer than the limit printed in the cell | 0 | 59 | 0 | 351 | 410 |
| Typed text into a cell whose answer is a check-box control | 0 | 59 | 0 | 351 | 410 |
| Any of these | 8 | 51 | 17 | 351 | 410 |
| One replacement changed more than 3 cells | 0 | 59 | 0 | 351 | 410 |
| Any of the seven | 8 | 51 | 17 | 351 | 410 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 1 | 14 | 0 | 5 | 20 |
| Saved file equals the blank form | 0 | 15 | 0 | 5 | 20 |
| Run ended on the output limit | 0 | 15 | 0 | 5 | 20 |
| 1 write or more over a label or instruction | 4 | 11 | 1 | 5 | 20 |
| Saved file: a label or instruction is changed | 4 | 11 | 1 | 5 | 20 |
| Saved file: a printed hint is left | 13 | 2 | 2 | 5 | 20 |
| Saved file: a signature line is empty | 2 | 13 | 0 | 5 | 20 |
| Alert rule of M2: any of the first four | 5 | 10 | 1 | 5 | 20 |
| Run ended on the time limit | 0 | 15 | 0 | 5 | 20 |
| Alert rule: the time limit too | 5 | 10 | 1 | 5 | 20 |

