# Key-free checks against the key

Runs: runs/hhc, version all3. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

654 accepted write calls: 513 judged, 141 left out of right and wrong (partial 43, no cell changed 68, not scored 30).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 141) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 73 | 0 | 440 | 513 | 0 |
| Replacement matched nothing | 0 | 73 | 0 | 440 | 513 | 12 |
| Call changed no cell | 3 | 70 | 6 | 440 | 513 | 68 |
| A printed hint is still in the cell | 2 | 71 | 13 | 440 | 513 | 23 |
| Longer than the limit printed in the cell | 0 | 73 | 0 | 440 | 513 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 73 | 0 | 440 | 513 | 0 |
| Any of these | 5 | 68 | 19 | 440 | 513 | 91 |
| One replacement changed more than 3 cells | 0 | 73 | 0 | 440 | 513 | 0 |
| Any of the seven | 5 | 68 | 19 | 440 | 513 | 91 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 40 | 4 | 36 |
| label overwritten | 13 | 0 | 13 |
| extra | 7 | 0 | 7 |
| hint left | 7 | 0 | 7 |
| reserved overwritten | 3 | 0 | 3 |
| unchanged | 2 | 1 | 1 |
| instruction overwritten | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 55 | 0 | 376 | 431 |
| Replacement matched nothing | 0 | 55 | 0 | 376 | 431 |
| Call changed no cell | 0 | 55 | 0 | 376 | 431 |
| A printed hint is still in the cell | 3 | 52 | 7 | 376 | 431 |
| Longer than the limit printed in the cell | 0 | 55 | 0 | 376 | 431 |
| Typed text into a cell whose answer is a check-box control | 0 | 55 | 0 | 376 | 431 |
| Any of these | 3 | 52 | 7 | 376 | 431 |
| One replacement changed more than 3 cells | 0 | 55 | 0 | 376 | 431 |
| Any of the seven | 3 | 52 | 7 | 376 | 431 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 14 | 0 | 6 | 20 |
| Saved file equals the blank form | 0 | 14 | 0 | 6 | 20 |
| Run ended on the output limit | 0 | 14 | 0 | 6 | 20 |
| 1 write or more over a label or instruction | 0 | 14 | 0 | 6 | 20 |
| Saved file: a label or instruction is changed | 0 | 14 | 0 | 6 | 20 |
| Saved file: a printed hint is left | 13 | 1 | 2 | 6 | 20 |
| Saved file: a signature line is empty | 1 | 13 | 0 | 6 | 20 |
| Alert rule of M2: any of the first four | 0 | 14 | 0 | 6 | 20 |
| Run ended on the time limit | 0 | 14 | 0 | 6 | 20 |
| Alert rule: the time limit too | 0 | 14 | 0 | 6 | 20 |

