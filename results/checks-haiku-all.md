# Key-free checks against the key

Runs: runs/d4, version all. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

575 accepted write calls: 468 judged, 107 left out of right and wrong (partial 51, no cell changed 56, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 107) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 47 | 0 | 421 | 468 | 0 |
| Replacement matched nothing | 0 | 47 | 0 | 421 | 468 | 16 |
| Call changed no cell | 4 | 43 | 4 | 421 | 468 | 56 |
| A printed hint is still in the cell | 2 | 45 | 0 | 421 | 468 | 6 |
| Longer than the limit printed in the cell | 2 | 45 | 0 | 421 | 468 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 47 | 0 | 421 | 468 | 0 |
| Any of these | 8 | 39 | 4 | 421 | 468 | 62 |
| One replacement changed more than 3 cells | 0 | 47 | 0 | 421 | 468 | 0 |
| Any of the seven | 8 | 39 | 4 | 421 | 468 | 62 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 26 | 2 | 24 |
| instruction overwritten | 8 | 0 | 8 |
| extra | 5 | 0 | 5 |
| unchanged | 4 | 4 | 0 |
| over limit | 2 | 2 | 0 |
| reserved overwritten | 1 | 0 | 1 |
| empty | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 29 | 0 | 384 | 413 |
| Replacement matched nothing | 0 | 29 | 0 | 384 | 413 |
| Call changed no cell | 0 | 29 | 0 | 384 | 413 |
| A printed hint is still in the cell | 0 | 29 | 0 | 384 | 413 |
| Longer than the limit printed in the cell | 1 | 28 | 0 | 384 | 413 |
| Typed text into a cell whose answer is a check-box control | 0 | 29 | 0 | 384 | 413 |
| Any of these | 1 | 28 | 0 | 384 | 413 |
| One replacement changed more than 3 cells | 0 | 29 | 0 | 384 | 413 |
| Any of the seven | 1 | 28 | 0 | 384 | 413 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 13 | 0 | 12 | 25 |
| Saved file equals the blank form | 0 | 13 | 0 | 12 | 25 |
| Run ended on the output limit | 0 | 13 | 0 | 12 | 25 |
| 1 write or more over a label or instruction | 0 | 13 | 0 | 12 | 25 |
| Saved file: a label or instruction is changed | 0 | 13 | 0 | 12 | 25 |
| Saved file: a printed hint is left | 5 | 8 | 0 | 12 | 25 |
| Saved file: a signature line is empty | 2 | 11 | 0 | 12 | 25 |
| Alert rule of M2: any of the first four | 0 | 13 | 0 | 12 | 25 |
| Run ended on the time limit | 0 | 13 | 0 | 12 | 25 |
| Alert rule: the time limit too | 0 | 13 | 0 | 12 | 25 |

