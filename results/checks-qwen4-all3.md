# Key-free checks against the key

Runs: runs/e3, version all3. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

463 accepted write calls: 370 judged, 93 left out of right and wrong (partial 42, no cell changed 51, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 93) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 49 | 0 | 321 | 370 | 0 |
| Replacement matched nothing | 0 | 49 | 0 | 321 | 370 | 30 |
| Call changed no cell | 10 | 39 | 2 | 321 | 370 | 51 |
| A printed hint is still in the cell | 10 | 39 | 2 | 321 | 370 | 7 |
| Longer than the limit printed in the cell | 1 | 48 | 0 | 321 | 370 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 49 | 0 | 321 | 370 | 0 |
| Any of these | 21 | 28 | 4 | 321 | 370 | 58 |
| One replacement changed more than 3 cells | 0 | 49 | 0 | 321 | 370 | 0 |
| Any of the seven | 21 | 28 | 4 | 321 | 370 | 58 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| hint left | 28 | 14 | 14 |
| wrong content | 16 | 2 | 14 |
| unchanged | 4 | 4 | 0 |
| over limit | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 8 | 0 | 281 | 289 |
| Replacement matched nothing | 0 | 8 | 0 | 281 | 289 |
| Call changed no cell | 0 | 8 | 0 | 281 | 289 |
| A printed hint is still in the cell | 0 | 8 | 1 | 281 | 289 |
| Longer than the limit printed in the cell | 1 | 7 | 0 | 281 | 289 |
| Typed text into a cell whose answer is a check-box control | 0 | 8 | 0 | 281 | 289 |
| Any of these | 1 | 7 | 1 | 281 | 289 |
| One replacement changed more than 3 cells | 0 | 8 | 0 | 281 | 289 |
| Any of the seven | 1 | 7 | 1 | 281 | 289 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 1 | 8 | 0 | 11 | 20 |
| Saved file equals the blank form | 0 | 9 | 0 | 11 | 20 |
| Run ended on the output limit | 0 | 9 | 0 | 11 | 20 |
| 1 write or more over a label or instruction | 0 | 9 | 0 | 11 | 20 |
| Saved file: a label or instruction is changed | 0 | 9 | 0 | 11 | 20 |
| Saved file: a printed hint is left | 2 | 7 | 3 | 11 | 20 |
| Saved file: a signature line is empty | 2 | 7 | 0 | 11 | 20 |
| Alert rule of M2: any of the first four | 1 | 8 | 0 | 11 | 20 |
| Run ended on the time limit | 1 | 8 | 0 | 11 | 20 |
| Alert rule: the time limit too | 1 | 8 | 0 | 11 | 20 |

