# Key-free checks against the key

Runs: runs/hqb, version all3. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

638 accepted write calls: 515 judged, 123 left out of right and wrong (partial 13, no cell changed 102, not scored 8).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 123) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 75 | 0 | 440 | 515 | 0 |
| Replacement matched nothing | 0 | 75 | 0 | 440 | 515 | 63 |
| Call changed no cell | 9 | 66 | 8 | 440 | 515 | 102 |
| A printed hint is still in the cell | 1 | 74 | 0 | 440 | 515 | 1 |
| Longer than the limit printed in the cell | 0 | 75 | 0 | 440 | 515 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 75 | 0 | 440 | 515 | 0 |
| Any of these | 10 | 65 | 8 | 440 | 515 | 103 |
| One replacement changed more than 3 cells | 2 | 73 | 0 | 440 | 515 | 5 |
| Any of the seven | 12 | 63 | 8 | 440 | 515 | 108 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| extra | 19 | 2 | 17 |
| wrong content | 14 | 3 | 11 |
| wrong choice | 13 | 1 | 12 |
| label overwritten | 9 | 1 | 8 |
| instruction overwritten | 7 | 0 | 7 |
| spacer overwritten | 3 | 0 | 3 |
| unchanged | 3 | 1 | 2 |
| unmarked | 3 | 3 | 0 |
| over limit | 3 | 0 | 3 |
| hint left | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 44 | 0 | 360 | 404 |
| Replacement matched nothing | 0 | 44 | 0 | 360 | 404 |
| Call changed no cell | 0 | 44 | 0 | 360 | 404 |
| A printed hint is still in the cell | 0 | 44 | 0 | 360 | 404 |
| Longer than the limit printed in the cell | 0 | 44 | 0 | 360 | 404 |
| Typed text into a cell whose answer is a check-box control | 0 | 44 | 0 | 360 | 404 |
| Any of these | 0 | 44 | 0 | 360 | 404 |
| One replacement changed more than 3 cells | 0 | 44 | 0 | 360 | 404 |
| Any of the seven | 0 | 44 | 0 | 360 | 404 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 1 | 18 | 0 | 1 | 20 |
| Saved file equals the blank form | 0 | 19 | 0 | 1 | 20 |
| Run ended on the output limit | 0 | 19 | 0 | 1 | 20 |
| 1 write or more over a label or instruction | 0 | 19 | 0 | 1 | 20 |
| Saved file: a label or instruction is changed | 0 | 19 | 0 | 1 | 20 |
| Saved file: a printed hint is left | 12 | 7 | 1 | 1 | 20 |
| Saved file: a signature line is empty | 3 | 16 | 0 | 1 | 20 |
| Alert rule of M2: any of the first four | 1 | 18 | 0 | 1 | 20 |
| Run ended on the time limit | 2 | 17 | 0 | 1 | 20 |
| Alert rule: the time limit too | 2 | 17 | 0 | 1 | 20 |

