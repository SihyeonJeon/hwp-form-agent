# Key-free checks against the key

Runs: runs/d6, version all3. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

601 accepted write calls: 491 judged, 110 left out of right and wrong (partial 54, no cell changed 56, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 110) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 54 | 0 | 437 | 491 | 0 |
| Replacement matched nothing | 0 | 54 | 0 | 437 | 491 | 20 |
| Call changed no cell | 2 | 52 | 7 | 437 | 491 | 56 |
| A printed hint is still in the cell | 2 | 52 | 3 | 437 | 491 | 17 |
| Longer than the limit printed in the cell | 5 | 49 | 0 | 437 | 491 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 54 | 0 | 437 | 491 | 0 |
| Any of these | 9 | 45 | 10 | 437 | 491 | 73 |
| One replacement changed more than 3 cells | 0 | 54 | 0 | 437 | 491 | 0 |
| Any of the seven | 9 | 45 | 10 | 437 | 491 | 73 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 29 | 3 | 26 |
| instruction overwritten | 7 | 0 | 7 |
| over limit | 5 | 5 | 0 |
| extra | 4 | 0 | 4 |
| empty | 4 | 0 | 4 |
| reserved overwritten | 3 | 0 | 3 |
| unchanged | 2 | 1 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 25 | 0 | 381 | 406 |
| Replacement matched nothing | 0 | 25 | 0 | 381 | 406 |
| Call changed no cell | 0 | 25 | 0 | 381 | 406 |
| A printed hint is still in the cell | 1 | 24 | 1 | 381 | 406 |
| Longer than the limit printed in the cell | 2 | 23 | 0 | 381 | 406 |
| Typed text into a cell whose answer is a check-box control | 0 | 25 | 0 | 381 | 406 |
| Any of these | 3 | 22 | 1 | 381 | 406 |
| One replacement changed more than 3 cells | 0 | 25 | 0 | 381 | 406 |
| Any of the seven | 3 | 22 | 1 | 381 | 406 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 12 | 0 | 13 | 25 |
| Saved file equals the blank form | 0 | 12 | 0 | 13 | 25 |
| Run ended on the output limit | 0 | 12 | 0 | 13 | 25 |
| 1 write or more over a label or instruction | 0 | 12 | 0 | 13 | 25 |
| Saved file: a label or instruction is changed | 0 | 12 | 0 | 13 | 25 |
| Saved file: a printed hint is left | 5 | 7 | 0 | 13 | 25 |
| Saved file: a signature line is empty | 3 | 9 | 0 | 13 | 25 |
| Alert rule of M2: any of the first four | 0 | 12 | 0 | 13 | 25 |
| Run ended on the time limit | 0 | 12 | 0 | 13 | 25 |
| Alert rule: the time limit too | 0 | 12 | 0 | 13 | 25 |

