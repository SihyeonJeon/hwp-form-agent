# Key-free checks against the key

Runs: runs/hha, version all3. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

374 accepted write calls: 278 judged, 96 left out of right and wrong (partial 26, no cell changed 45, not scored 25).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 96) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 10 | 0 | 268 | 278 | 0 |
| Replacement matched nothing | 0 | 10 | 0 | 268 | 278 | 16 |
| Call changed no cell | 3 | 7 | 5 | 268 | 278 | 46 |
| A printed hint is still in the cell | 1 | 9 | 6 | 268 | 278 | 8 |
| Longer than the limit printed in the cell | 0 | 10 | 0 | 268 | 278 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 10 | 0 | 268 | 278 | 0 |
| Any of these | 4 | 6 | 11 | 268 | 278 | 54 |
| One replacement changed more than 3 cells | 0 | 10 | 0 | 268 | 278 | 0 |
| Any of the seven | 4 | 6 | 11 | 268 | 278 | 54 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| unchanged | 3 | 2 | 1 |
| extra | 3 | 1 | 2 |
| wrong content | 2 | 0 | 2 |
| reserved overwritten | 1 | 0 | 1 |
| unmarked | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 3 | 0 | 248 | 251 |
| Replacement matched nothing | 0 | 3 | 0 | 248 | 251 |
| Call changed no cell | 0 | 3 | 0 | 248 | 251 |
| A printed hint is still in the cell | 0 | 3 | 5 | 248 | 251 |
| Longer than the limit printed in the cell | 0 | 3 | 0 | 248 | 251 |
| Typed text into a cell whose answer is a check-box control | 0 | 3 | 0 | 248 | 251 |
| Any of these | 0 | 3 | 5 | 248 | 251 |
| One replacement changed more than 3 cells | 0 | 3 | 0 | 248 | 251 |
| Any of the seven | 0 | 3 | 5 | 248 | 251 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 4 | 0 | 16 | 20 |
| Saved file equals the blank form | 0 | 4 | 0 | 16 | 20 |
| Run ended on the output limit | 0 | 4 | 0 | 16 | 20 |
| 1 write or more over a label or instruction | 0 | 4 | 0 | 16 | 20 |
| Saved file: a label or instruction is changed | 0 | 4 | 0 | 16 | 20 |
| Saved file: a printed hint is left | 2 | 2 | 3 | 16 | 20 |
| Saved file: a signature line is empty | 1 | 3 | 0 | 16 | 20 |
| Alert rule of M2: any of the first four | 0 | 4 | 0 | 16 | 20 |
| Run ended on the time limit | 0 | 4 | 0 | 16 | 20 |
| Alert rule: the time limit too | 0 | 4 | 0 | 16 | 20 |

