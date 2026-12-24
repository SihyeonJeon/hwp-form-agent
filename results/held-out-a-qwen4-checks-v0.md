# Key-free checks against the key

Runs: runs/hqa, version v0. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

384 accepted write calls: 292 judged, 92 left out of right and wrong (partial 29, no cell changed 35, not scored 28).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 92) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 13 | 0 | 279 | 292 | 0 |
| Replacement matched nothing | 0 | 13 | 0 | 279 | 292 | 8 |
| Call changed no cell | 0 | 13 | 0 | 279 | 292 | 37 |
| A printed hint is still in the cell | 1 | 12 | 6 | 279 | 292 | 2 |
| Longer than the limit printed in the cell | 0 | 13 | 0 | 279 | 292 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 13 | 0 | 279 | 292 | 0 |
| Any of these | 1 | 12 | 6 | 279 | 292 | 39 |
| One replacement changed more than 3 cells | 0 | 13 | 0 | 279 | 292 | 0 |
| Any of the seven | 1 | 12 | 6 | 279 | 292 | 39 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| extra | 9 | 0 | 9 |
| wrong content | 2 | 0 | 2 |
| reserved overwritten | 1 | 0 | 1 |
| unmarked | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 11 | 0 | 243 | 254 |
| Replacement matched nothing | 0 | 11 | 0 | 243 | 254 |
| Call changed no cell | 0 | 11 | 0 | 243 | 254 |
| A printed hint is still in the cell | 0 | 11 | 5 | 243 | 254 |
| Longer than the limit printed in the cell | 0 | 11 | 0 | 243 | 254 |
| Typed text into a cell whose answer is a check-box control | 0 | 11 | 0 | 243 | 254 |
| Any of these | 0 | 11 | 5 | 243 | 254 |
| One replacement changed more than 3 cells | 0 | 11 | 0 | 243 | 254 |
| Any of the seven | 0 | 11 | 5 | 243 | 254 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 9 | 0 | 11 | 20 |
| Saved file equals the blank form | 0 | 9 | 0 | 11 | 20 |
| Run ended on the output limit | 0 | 9 | 0 | 11 | 20 |
| 1 write or more over a label or instruction | 0 | 9 | 0 | 11 | 20 |
| Saved file: a label or instruction is changed | 0 | 9 | 0 | 11 | 20 |
| Saved file: a printed hint is left | 4 | 5 | 1 | 11 | 20 |
| Saved file: a signature line is empty | 6 | 3 | 0 | 11 | 20 |
| Alert rule of M2: any of the first four | 0 | 9 | 0 | 11 | 20 |
| Run ended on the time limit | 0 | 9 | 0 | 11 | 20 |
| Alert rule: the time limit too | 0 | 9 | 0 | 11 | 20 |

