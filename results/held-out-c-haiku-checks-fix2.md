# Key-free checks against the key

Runs: runs/hhc, version fix2. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

692 accepted write calls: 539 judged, 153 left out of right and wrong (partial 35, no cell changed 88, not scored 30).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 153) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 66 | 0 | 473 | 539 | 0 |
| Replacement matched nothing | 0 | 66 | 0 | 473 | 539 | 17 |
| Call changed no cell | 2 | 64 | 7 | 473 | 539 | 88 |
| A printed hint is still in the cell | 2 | 64 | 12 | 473 | 539 | 20 |
| Longer than the limit printed in the cell | 0 | 66 | 0 | 473 | 539 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 66 | 0 | 473 | 539 | 0 |
| Any of these | 4 | 62 | 19 | 473 | 539 | 108 |
| One replacement changed more than 3 cells | 1 | 65 | 0 | 473 | 539 | 0 |
| Any of the seven | 5 | 61 | 19 | 473 | 539 | 108 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 45 | 4 | 41 |
| label overwritten | 13 | 0 | 13 |
| extra | 5 | 0 | 5 |
| instruction overwritten | 1 | 0 | 1 |
| unchanged | 1 | 1 | 0 |
| hint left | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 50 | 0 | 383 | 433 |
| Replacement matched nothing | 0 | 50 | 0 | 383 | 433 |
| Call changed no cell | 0 | 50 | 0 | 383 | 433 |
| A printed hint is still in the cell | 4 | 46 | 8 | 383 | 433 |
| Longer than the limit printed in the cell | 0 | 50 | 0 | 383 | 433 |
| Typed text into a cell whose answer is a check-box control | 0 | 50 | 0 | 383 | 433 |
| Any of these | 4 | 46 | 8 | 383 | 433 |
| One replacement changed more than 3 cells | 0 | 50 | 0 | 383 | 433 |
| Any of the seven | 4 | 46 | 8 | 383 | 433 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 13 | 0 | 7 | 20 |
| Saved file equals the blank form | 0 | 13 | 0 | 7 | 20 |
| Run ended on the output limit | 0 | 13 | 0 | 7 | 20 |
| 1 write or more over a label or instruction | 0 | 13 | 0 | 7 | 20 |
| Saved file: a label or instruction is changed | 0 | 13 | 0 | 7 | 20 |
| Saved file: a printed hint is left | 12 | 1 | 3 | 7 | 20 |
| Saved file: a signature line is empty | 1 | 12 | 0 | 7 | 20 |
| Alert rule of M2: any of the first four | 0 | 13 | 0 | 7 | 20 |
| Run ended on the time limit | 0 | 13 | 0 | 7 | 20 |
| Alert rule: the time limit too | 0 | 13 | 0 | 7 | 20 |

