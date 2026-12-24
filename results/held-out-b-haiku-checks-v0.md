# Key-free checks against the key

Runs: runs/hhb, version v0. Replayed from the logs with bench/checks.mjs; no run was repeated.

"Any of these" holds the six checks above it. "Any of the seven" adds `form.check.many_cells`, "One replacement changed more than 3 cells", which came later. `docs/attributes.md` lists all seven.

## All models

### By call

494 accepted write calls: 431 judged, 63 left out of right and wrong (partial 11, no cell changed 48, not scored 4).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 63) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 18 | 26 | 14 | 387 | 431 | 0 |
| Replacement matched nothing | 0 | 44 | 0 | 387 | 431 | 15 |
| Call changed no cell | 4 | 40 | 3 | 387 | 431 | 48 |
| A printed hint is still in the cell | 2 | 42 | 0 | 387 | 431 | 0 |
| Longer than the limit printed in the cell | 0 | 44 | 0 | 387 | 431 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 44 | 0 | 387 | 431 | 0 |
| Any of these | 24 | 20 | 17 | 387 | 431 | 48 |
| One replacement changed more than 3 cells | 0 | 44 | 0 | 387 | 431 | 5 |
| Any of the seven | 24 | 20 | 17 | 387 | 431 | 53 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| label overwritten | 16 | 16 | 0 |
| over limit | 6 | 0 | 6 |
| wrong content | 5 | 0 | 5 |
| unchanged | 4 | 4 | 0 |
| instruction overwritten | 3 | 1 | 2 |
| extra | 3 | 0 | 3 |
| wrong choice | 3 | 0 | 3 |
| unmarked | 2 | 2 | 0 |
| spacer overwritten | 1 | 0 | 1 |
| hint left | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 14 | 12 | 14 | 376 | 402 |
| Replacement matched nothing | 0 | 26 | 0 | 376 | 402 |
| Call changed no cell | 0 | 26 | 0 | 376 | 402 |
| A printed hint is still in the cell | 0 | 26 | 0 | 376 | 402 |
| Longer than the limit printed in the cell | 0 | 26 | 0 | 376 | 402 |
| Typed text into a cell whose answer is a check-box control | 0 | 26 | 0 | 376 | 402 |
| Any of these | 14 | 12 | 14 | 376 | 402 |
| One replacement changed more than 3 cells | 0 | 26 | 0 | 376 | 402 |
| Any of the seven | 14 | 12 | 14 | 376 | 402 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 0 | 15 | 0 | 5 | 20 |
| Saved file equals the blank form | 0 | 15 | 0 | 5 | 20 |
| Run ended on the output limit | 0 | 15 | 0 | 5 | 20 |
| 1 write or more over a label or instruction | 5 | 10 | 3 | 5 | 20 |
| Saved file: a label or instruction is changed | 5 | 10 | 3 | 5 | 20 |
| Saved file: a printed hint is left | 13 | 2 | 3 | 5 | 20 |
| Saved file: a signature line is empty | 5 | 10 | 0 | 5 | 20 |
| Alert rule of M2: any of the first four | 5 | 10 | 3 | 5 | 20 |
| Run ended on the time limit | 0 | 15 | 0 | 5 | 20 |
| Alert rule: the time limit too | 5 | 10 | 3 | 5 | 20 |

