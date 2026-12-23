# Key-free checks against the key

Runs: runs/b2,runs/b3,runs/c1,runs/c2. Replayed from the logs with bench/checks.mjs; no run was repeated.

## All models

### By call

1361 accepted write calls: 1075 judged, 286 left out of right and wrong (partial 104, no cell changed 182, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 286) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 126 | 178 | 0 | 771 | 1075 | 0 |
| Replacement matched nothing | 0 | 304 | 1 | 771 | 1075 | 71 |
| Call changed no cell | 23 | 281 | 28 | 771 | 1075 | 182 |
| A printed hint is still in the cell | 13 | 291 | 4 | 771 | 1075 | 17 |
| Longer than the limit printed in the cell | 5 | 299 | 0 | 771 | 1075 | 0 |
| Typed text into a cell whose answer is a check-box control | 39 | 265 | 0 | 771 | 1075 | 0 |
| Any of these | 206 | 98 | 33 | 771 | 1075 | 199 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| label overwritten | 81 | 76 | 5 |
| instruction overwritten | 63 | 59 | 4 |
| wrong content | 44 | 3 | 41 |
| text beside checkbox | 39 | 39 | 0 |
| unchanged | 36 | 9 | 27 |
| hint left | 13 | 9 | 4 |
| spacer overwritten | 11 | 1 | 10 |
| over limit | 6 | 6 | 0 |
| empty | 5 | 4 | 1 |
| extra | 3 | 0 | 3 |
| wrong choice | 2 | 0 | 2 |
| reserved overwritten | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 85 | 77 | 0 | 654 | 816 |
| Replacement matched nothing | 0 | 162 | 0 | 654 | 816 |
| Call changed no cell | 0 | 162 | 0 | 654 | 816 |
| A printed hint is still in the cell | 12 | 150 | 3 | 654 | 816 |
| Longer than the limit printed in the cell | 2 | 160 | 0 | 654 | 816 |
| Typed text into a cell whose answer is a check-box control | 24 | 138 | 0 | 654 | 816 |
| Any of these | 123 | 39 | 3 | 654 | 816 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 9 | 63 | 0 | 3 | 75 |
| Saved file equals the blank form | 11 | 61 | 0 | 3 | 75 |
| Run ended on the output limit | 2 | 70 | 0 | 3 | 75 |
| 1 write or more over a label or instruction | 31 | 41 | 0 | 3 | 75 |
| Saved file: a label or instruction is changed | 23 | 49 | 0 | 3 | 75 |
| Saved file: a printed hint is left | 42 | 30 | 0 | 3 | 75 |
| Saved file: a signature line is empty | 28 | 44 | 0 | 3 | 75 |
| Alert rule: any of the first four | 47 | 25 | 0 | 3 | 75 |

## claude-haiku-5-5

### By call

539 accepted write calls: 462 judged, 77 left out of right and wrong (partial 52, no cell changed 25, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 77) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 30 | 62 | 0 | 370 | 462 | 0 |
| Replacement matched nothing | 0 | 92 | 0 | 370 | 462 | 9 |
| Call changed no cell | 3 | 89 | 15 | 370 | 462 | 25 |
| A printed hint is still in the cell | 8 | 84 | 4 | 370 | 462 | 5 |
| Longer than the limit printed in the cell | 3 | 89 | 0 | 370 | 462 | 0 |
| Typed text into a cell whose answer is a check-box control | 14 | 78 | 0 | 370 | 462 | 0 |
| Any of these | 58 | 34 | 19 | 370 | 462 | 30 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| instruction overwritten | 32 | 28 | 4 |
| wrong content | 17 | 1 | 16 |
| text beside checkbox | 14 | 14 | 0 |
| unchanged | 10 | 4 | 6 |
| hint left | 5 | 5 | 0 |
| spacer overwritten | 5 | 0 | 5 |
| label overwritten | 3 | 3 | 0 |
| over limit | 3 | 3 | 0 |
| wrong choice | 2 | 0 | 2 |
| extra | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 20 | 36 | 0 | 328 | 384 |
| Replacement matched nothing | 0 | 56 | 0 | 328 | 384 |
| Call changed no cell | 0 | 56 | 0 | 328 | 384 |
| A printed hint is still in the cell | 5 | 51 | 3 | 328 | 384 |
| Longer than the limit printed in the cell | 1 | 55 | 0 | 328 | 384 |
| Typed text into a cell whose answer is a check-box control | 12 | 44 | 0 | 328 | 384 |
| Any of these | 38 | 18 | 3 | 328 | 384 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 2 | 22 | 0 | 1 | 25 |
| Saved file equals the blank form | 0 | 24 | 0 | 1 | 25 |
| Run ended on the output limit | 0 | 24 | 0 | 1 | 25 |
| 1 write or more over a label or instruction | 8 | 16 | 0 | 1 | 25 |
| Saved file: a label or instruction is changed | 5 | 19 | 0 | 1 | 25 |
| Saved file: a printed hint is left | 11 | 13 | 0 | 1 | 25 |
| Saved file: a signature line is empty | 6 | 18 | 0 | 1 | 25 |
| Alert rule: any of the first four | 9 | 15 | 0 | 1 | 25 |

## gemma-4-E4B-it

### By call

68 accepted write calls: 47 judged, 21 left out of right and wrong (partial 0, no cell changed 21, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 21) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 30 | 11 | 0 | 6 | 47 | 0 |
| Replacement matched nothing | 0 | 41 | 0 | 6 | 47 | 21 |
| Call changed no cell | 2 | 39 | 0 | 6 | 47 | 21 |
| A printed hint is still in the cell | 0 | 41 | 0 | 6 | 47 | 0 |
| Longer than the limit printed in the cell | 0 | 41 | 0 | 6 | 47 | 0 |
| Typed text into a cell whose answer is a check-box control | 0 | 41 | 0 | 6 | 47 | 0 |
| Any of these | 32 | 9 | 0 | 6 | 47 | 21 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| label overwritten | 32 | 30 | 2 |
| wrong content | 8 | 1 | 7 |
| instruction overwritten | 1 | 1 | 0 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 29 | 9 | 0 | 6 | 44 |
| Replacement matched nothing | 0 | 38 | 0 | 6 | 44 |
| Call changed no cell | 0 | 38 | 0 | 6 | 44 |
| A printed hint is still in the cell | 0 | 38 | 0 | 6 | 44 |
| Longer than the limit printed in the cell | 0 | 38 | 0 | 6 | 44 |
| Typed text into a cell whose answer is a check-box control | 0 | 38 | 0 | 6 | 44 |
| Any of these | 29 | 9 | 0 | 6 | 44 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 5 | 20 | 0 | 0 | 25 |
| Saved file equals the blank form | 11 | 14 | 0 | 0 | 25 |
| Run ended on the output limit | 0 | 25 | 0 | 0 | 25 |
| 1 write or more over a label or instruction | 10 | 15 | 0 | 0 | 25 |
| Saved file: a label or instruction is changed | 9 | 16 | 0 | 0 | 25 |
| Saved file: a printed hint is left | 20 | 5 | 0 | 0 | 25 |
| Saved file: a signature line is empty | 12 | 13 | 0 | 0 | 25 |
| Alert rule: any of the first four | 25 | 0 | 0 | 0 | 25 |

## qwen4-35b-a3b

### By call

754 accepted write calls: 566 judged, 188 left out of right and wrong (partial 52, no cell changed 136, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 188) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 66 | 105 | 0 | 395 | 566 | 0 |
| Replacement matched nothing | 0 | 171 | 1 | 395 | 566 | 41 |
| Call changed no cell | 18 | 153 | 13 | 395 | 566 | 136 |
| A printed hint is still in the cell | 5 | 166 | 0 | 395 | 566 | 12 |
| Longer than the limit printed in the cell | 2 | 169 | 0 | 395 | 566 | 0 |
| Typed text into a cell whose answer is a check-box control | 25 | 146 | 0 | 395 | 566 | 0 |
| Any of these | 116 | 55 | 14 | 395 | 566 | 148 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| label overwritten | 46 | 43 | 3 |
| instruction overwritten | 30 | 30 | 0 |
| unchanged | 26 | 5 | 21 |
| text beside checkbox | 25 | 25 | 0 |
| wrong content | 19 | 1 | 18 |
| hint left | 8 | 4 | 4 |
| spacer overwritten | 6 | 1 | 5 |
| empty | 5 | 4 | 1 |
| over limit | 3 | 3 | 0 |
| extra | 2 | 0 | 2 |
| reserved overwritten | 1 | 0 | 1 |

### By cell

Cells changed in the saved files. A call that changed nothing leaves no cell, so those two checks are zero here.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 36 | 32 | 0 | 320 | 388 |
| Replacement matched nothing | 0 | 68 | 0 | 320 | 388 |
| Call changed no cell | 0 | 68 | 0 | 320 | 388 |
| A printed hint is still in the cell | 7 | 61 | 0 | 320 | 388 |
| Longer than the limit printed in the cell | 1 | 67 | 0 | 320 | 388 |
| Typed text into a cell whose answer is a check-box control | 12 | 56 | 0 | 320 | 388 |
| Any of these | 56 | 12 | 0 | 320 | 388 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 2 | 21 | 0 | 2 | 25 |
| Saved file equals the blank form | 0 | 23 | 0 | 2 | 25 |
| Run ended on the output limit | 2 | 21 | 0 | 2 | 25 |
| 1 write or more over a label or instruction | 13 | 10 | 0 | 2 | 25 |
| Saved file: a label or instruction is changed | 9 | 14 | 0 | 2 | 25 |
| Saved file: a printed hint is left | 11 | 12 | 0 | 2 | 25 |
| Saved file: a signature line is empty | 10 | 13 | 0 | 2 | 25 |
| Alert rule: any of the first four | 13 | 10 | 0 | 2 | 25 |

