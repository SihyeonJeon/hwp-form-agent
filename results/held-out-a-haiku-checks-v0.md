# Key-free checks against the key

Runs: runs/hha, version v0. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

327 accepted write calls: 269 judged, 58 left out of right and wrong (partial 17, no cell changed 28, not scored 13).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 58) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 7 | 0 | 262 | 269 | 0 |
| Replacement matched nothing | 0 | 7 | 0 | 262 | 269 | 6 |
| Call changed no cell | 1 | 6 | 2 | 262 | 269 | 28 |
| A printed hint is still in the cell | 0 | 7 | 4 | 262 | 269 | 5 |
| Longer than the limit printed in the cell | 0 | 7 | 0 | 262 | 269 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 7 | 0 | 262 | 269 | 0 |
| Any of these | 1 | 6 | 6 | 262 | 269 | 33 |
| One replacement changed more than 3 cells | 0 | 7 | 0 | 262 | 269 | 0 |
| Any of the seven | 1 | 6 | 6 | 262 | 269 | 33 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| extra | 5 | 0 | 5 |
| unchanged | 1 | 1 | 0 |
| wrong content | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 6 | 0 | 244 | 250 |
| Replacement matched nothing | 0 | 6 | 0 | 244 | 250 |
| Call changed no cell | 0 | 6 | 0 | 244 | 250 |
| A printed hint is still in the cell | 0 | 6 | 4 | 244 | 250 |
| Longer than the limit printed in the cell | 0 | 6 | 0 | 244 | 250 |
| Typed text into a cell whose answer is a check-box control | 0 | 6 | 0 | 244 | 250 |
| Any of these | 0 | 6 | 4 | 244 | 250 |
| One replacement changed more than 3 cells | 0 | 6 | 0 | 244 | 250 |
| Any of the seven | 0 | 6 | 4 | 244 | 250 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 10 | 0 | 10 | 20 |
| Saved file equals the blank form | 0 | 10 | 0 | 10 | 20 |
| Run ended on the output limit | 0 | 10 | 0 | 10 | 20 |
| 1 write or more over a label or instruction | 0 | 10 | 0 | 10 | 20 |
| Saved file: a label or instruction is changed | 0 | 10 | 0 | 10 | 20 |
| Saved file: a printed hint is left | 6 | 4 | 0 | 10 | 20 |
| Saved file: a signature line is empty | 3 | 7 | 0 | 10 | 20 |
| Alert rule of M2: any of the first four | 0 | 10 | 0 | 10 | 20 |
| Run ended on the time limit | 0 | 10 | 0 | 10 | 20 |
| Alert rule: the time limit too | 0 | 10 | 0 | 10 | 20 |

