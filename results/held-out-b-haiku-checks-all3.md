# Key-free checks against the key

Runs: runs/hhb, version all3. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

552 accepted write calls: 477 judged, 75 left out of right and wrong (partial 12, no cell changed 55, not scored 8).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 75) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 60 | 0 | 417 | 477 | 0 |
| Replacement matched nothing | 0 | 60 | 0 | 417 | 477 | 29 |
| Call changed no cell | 6 | 54 | 21 | 417 | 477 | 55 |
| A printed hint is still in the cell | 1 | 59 | 0 | 417 | 477 | 2 |
| Longer than the limit printed in the cell | 0 | 60 | 0 | 417 | 477 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 60 | 0 | 417 | 477 | 0 |
| Any of these | 7 | 53 | 21 | 417 | 477 | 57 |
| One replacement changed more than 3 cells | 0 | 60 | 1 | 417 | 477 | 5 |
| Any of the seven | 7 | 53 | 22 | 417 | 477 | 62 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| wrong content | 13 | 0 | 13 |
| label overwritten | 11 | 0 | 11 |
| instruction overwritten | 8 | 0 | 8 |
| extra | 7 | 0 | 7 |
| wrong choice | 6 | 0 | 6 |
| over limit | 6 | 0 | 6 |
| unchanged | 4 | 4 | 0 |
| unmarked | 2 | 2 | 0 |
| spacer overwritten | 1 | 0 | 1 |
| empty | 1 | 1 | 0 |
| reserved overwritten | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 0 | 33 | 0 | 381 | 414 |
| Replacement matched nothing | 0 | 33 | 0 | 381 | 414 |
| Call changed no cell | 0 | 33 | 0 | 381 | 414 |
| A printed hint is still in the cell | 0 | 33 | 0 | 381 | 414 |
| Longer than the limit printed in the cell | 0 | 33 | 0 | 381 | 414 |
| Typed text into a cell whose answer is a check-box control | 0 | 33 | 0 | 381 | 414 |
| Any of these | 0 | 33 | 0 | 381 | 414 |
| One replacement changed more than 3 cells | 0 | 33 | 0 | 381 | 414 |
| Any of the seven | 0 | 33 | 0 | 381 | 414 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 20 | 0 | 0 | 20 |
| Saved file equals the blank form | 0 | 20 | 0 | 0 | 20 |
| Run ended on the output limit | 0 | 20 | 0 | 0 | 20 |
| 1 write or more over a label or instruction | 0 | 20 | 0 | 0 | 20 |
| Saved file: a label or instruction is changed | 0 | 20 | 0 | 0 | 20 |
| Saved file: a printed hint is left | 9 | 11 | 0 | 0 | 20 |
| Saved file: a signature line is empty | 4 | 16 | 0 | 0 | 20 |
| Alert rule of M2: any of the first four | 0 | 20 | 0 | 0 | 20 |
| Run ended on the time limit | 0 | 20 | 0 | 0 | 20 |
| Alert rule: the time limit too | 0 | 20 | 0 | 0 | 20 |

