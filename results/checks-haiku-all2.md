# Key-free checks against the key

Runs: runs/d5, version all2. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

551 accepted write calls: 455 judged, 96 left out of right and wrong (partial 46, no cell changed 50, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 96) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 43 | 0 | 412 | 455 | 0 |
| Replacement matched nothing | 0 | 43 | 0 | 412 | 455 | 20 |
| Call changed no cell | 2 | 41 | 5 | 412 | 455 | 50 |
| A printed hint is still in the cell | 7 | 36 | 1 | 412 | 455 | 9 |
| Longer than the limit printed in the cell | 3 | 40 | 0 | 412 | 455 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 43 | 0 | 412 | 455 | 0 |
| Any of these | 12 | 31 | 6 | 412 | 455 | 59 |
| One replacement changed more than 3 cells | 0 | 43 | 0 | 412 | 455 | 0 |
| Any of the seven | 12 | 31 | 6 | 412 | 455 | 59 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 16 | 2 | 14 |
| extra | 9 | 1 | 8 |
| hint left | 5 | 1 | 4 |
| over limit | 3 | 3 | 0 |
| reserved overwritten | 3 | 2 | 1 |
| instruction overwritten | 3 | 0 | 3 |
| unchanged | 3 | 3 | 0 |
| empty | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 28 | 0 | 383 | 411 |
| Replacement matched nothing | 0 | 28 | 0 | 383 | 411 |
| Call changed no cell | 0 | 28 | 0 | 383 | 411 |
| A printed hint is still in the cell | 0 | 28 | 1 | 383 | 411 |
| Longer than the limit printed in the cell | 2 | 26 | 0 | 383 | 411 |
| Typed text into a cell whose answer is a check-box control | 0 | 28 | 0 | 383 | 411 |
| Any of these | 2 | 26 | 1 | 383 | 411 |
| One replacement changed more than 3 cells | 0 | 28 | 0 | 383 | 411 |
| Any of the seven | 2 | 26 | 1 | 383 | 411 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 12 | 0 | 13 | 25 |
| Saved file equals the blank form | 0 | 12 | 0 | 13 | 25 |
| Run ended on the output limit | 0 | 12 | 0 | 13 | 25 |
| 1 write or more over a label or instruction | 0 | 12 | 0 | 13 | 25 |
| Saved file: a label or instruction is changed | 0 | 12 | 0 | 13 | 25 |
| Saved file: a printed hint is left | 4 | 8 | 1 | 13 | 25 |
| Saved file: a signature line is empty | 1 | 11 | 0 | 13 | 25 |
| Alert rule of M2: any of the first four | 0 | 12 | 0 | 13 | 25 |
| Run ended on the time limit | 0 | 12 | 0 | 13 | 25 |
| Alert rule: the time limit too | 0 | 12 | 0 | 13 | 25 |

