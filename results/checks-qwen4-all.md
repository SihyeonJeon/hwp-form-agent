# Key-free checks against the key

Runs: runs/e1, version all. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

677 accepted write calls: 460 judged, 217 left out of right and wrong (partial 73, no cell changed 144, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 217) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 54 | 0 | 406 | 460 | 0 |
| Replacement matched nothing | 0 | 54 | 0 | 406 | 460 | 109 |
| Call changed no cell | 5 | 49 | 8 | 406 | 460 | 144 |
| A printed hint is still in the cell | 4 | 50 | 1 | 406 | 460 | 19 |
| Longer than the limit printed in the cell | 0 | 54 | 0 | 406 | 460 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 54 | 0 | 406 | 460 | 0 |
| Any of these | 9 | 45 | 9 | 406 | 460 | 163 |
| One replacement changed more than 3 cells | 5 | 49 | 0 | 406 | 460 | 0 |
| Any of the seven | 13 | 41 | 9 | 406 | 460 | 163 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 40 | 6 | 34 |
| unchanged | 6 | 4 | 2 |
| hint left | 4 | 2 | 2 |
| reserved overwritten | 4 | 1 | 3 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 11 | 0 | 350 | 361 |
| Replacement matched nothing | 0 | 11 | 0 | 350 | 361 |
| Call changed no cell | 0 | 11 | 0 | 350 | 361 |
| A printed hint is still in the cell | 1 | 10 | 0 | 350 | 361 |
| Longer than the limit printed in the cell | 0 | 11 | 0 | 350 | 361 |
| Typed text into a cell whose answer is a check-box control | 0 | 11 | 0 | 350 | 361 |
| Any of these | 1 | 10 | 0 | 350 | 361 |
| One replacement changed more than 3 cells | 0 | 11 | 0 | 350 | 361 |
| Any of the seven | 1 | 10 | 0 | 350 | 361 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 2 | 7 | 0 | 16 | 25 |
| Saved file equals the blank form | 0 | 9 | 0 | 16 | 25 |
| Run ended on the output limit | 0 | 9 | 0 | 16 | 25 |
| 1 write or more over a label or instruction | 0 | 9 | 0 | 16 | 25 |
| Saved file: a label or instruction is changed | 0 | 9 | 0 | 16 | 25 |
| Saved file: a printed hint is left | 3 | 6 | 3 | 16 | 25 |
| Saved file: a signature line is empty | 0 | 9 | 0 | 16 | 25 |
| Alert rule of M2: any of the first four | 2 | 7 | 0 | 16 | 25 |
| Run ended on the time limit | 2 | 7 | 0 | 16 | 25 |
| Alert rule: the time limit too | 3 | 6 | 0 | 16 | 25 |

