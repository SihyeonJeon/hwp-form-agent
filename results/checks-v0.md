# Key-free checks against the key

Runs: runs/b2,runs/b3,runs/c1,runs/c2. Replayed from the logs with bench/checks.mjs; no run was repeated.

## All models

### By call

1361 accepted write calls: 1071 judged, 290 left out of right and wrong (partial 105, no cell changed 185, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 290) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 129 | 170 | 0 | 772 | 1071 | 0 |
| Replacement matched nothing | 0 | 299 | 1 | 772 | 1071 | 71 |
| Call changed no cell | 22 | 277 | 5 | 772 | 1071 | 185 |
| A printed hint is still in the cell | 13 | 286 | 2 | 772 | 1071 | 18 |
| Longer than the limit printed in the cell | 5 | 294 | 0 | 772 | 1071 | 0 |
| Typed text into a cell whose answer is a check-box control | 39 | 260 | 0 | 772 | 1071 | 0 |
| Any of these | 208 | 91 | 8 | 772 | 1071 | 203 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| label overwritten | 81 | 79 | 2 |
| instruction overwritten | 63 | 59 | 4 |
| wrong content | 44 | 6 | 38 |
| text beside checkbox | 39 | 39 | 0 |
| unchanged | 33 | 7 | 26 |
| hint left | 12 | 8 | 4 |
| spacer overwritten | 11 | 0 | 11 |
| over limit | 6 | 6 | 0 |
| empty | 4 | 4 | 0 |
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
| A printed hint is still in the cell | 7 | 155 | 1 | 654 | 816 |
| Longer than the limit printed in the cell | 2 | 160 | 0 | 654 | 816 |
| Typed text into a cell whose answer is a check-box control | 24 | 138 | 0 | 654 | 816 |
| Any of these | 118 | 44 | 1 | 654 | 816 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 9 | 63 | 0 | 3 | 75 |
| Saved file equals the blank form | 11 | 61 | 0 | 3 | 75 |
| Run ended on the output limit | 2 | 70 | 0 | 3 | 75 |
| 1 write or more over a label or instruction | 31 | 41 | 0 | 3 | 75 |
| Saved file: a label or instruction is changed | 23 | 49 | 0 | 3 | 75 |
| Saved file: a printed hint is left | 38 | 34 | 0 | 3 | 75 |
| Saved file: a signature line is empty | 28 | 44 | 0 | 3 | 75 |
| Alert rule: any of the first four | 47 | 25 | 0 | 3 | 75 |

## claude-haiku-5-5

### By call

539 accepted write calls: 460 judged, 79 left out of right and wrong (partial 52, no cell changed 27, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 79) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 30 | 59 | 0 | 371 | 460 | 0 |
| Replacement matched nothing | 0 | 89 | 0 | 371 | 460 | 9 |
| Call changed no cell | 3 | 86 | 2 | 371 | 460 | 27 |
| A printed hint is still in the cell | 9 | 80 | 2 | 371 | 460 | 8 |
| Longer than the limit printed in the cell | 3 | 86 | 0 | 371 | 460 | 0 |
| Typed text into a cell whose answer is a check-box control | 14 | 75 | 0 | 371 | 460 | 0 |
| Any of these | 59 | 30 | 4 | 371 | 460 | 35 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| instruction overwritten | 32 | 28 | 4 |
| wrong content | 17 | 4 | 13 |
| text beside checkbox | 14 | 14 | 0 |
| unchanged | 8 | 3 | 5 |
| spacer overwritten | 5 | 0 | 5 |
| hint left | 4 | 4 | 0 |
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
| A printed hint is still in the cell | 4 | 52 | 1 | 328 | 384 |
| Longer than the limit printed in the cell | 1 | 55 | 0 | 328 | 384 |
| Typed text into a cell whose answer is a check-box control | 12 | 44 | 0 | 328 | 384 |
| Any of these | 37 | 19 | 1 | 328 | 384 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 2 | 22 | 0 | 1 | 25 |
| Saved file equals the blank form | 0 | 24 | 0 | 1 | 25 |
| Run ended on the output limit | 0 | 24 | 0 | 1 | 25 |
| 1 write or more over a label or instruction | 8 | 16 | 0 | 1 | 25 |
| Saved file: a label or instruction is changed | 5 | 19 | 0 | 1 | 25 |
| Saved file: a printed hint is left | 9 | 15 | 0 | 1 | 25 |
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

754 accepted write calls: 564 judged, 190 left out of right and wrong (partial 53, no cell changed 137, not scored 0).

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N | Left out, flagged (of 190) |
|---|---|---|---|---|---|---|
| Wrote over a printed label or instruction | 69 | 100 | 0 | 395 | 564 | 0 |
| Replacement matched nothing | 0 | 169 | 1 | 395 | 564 | 41 |
| Call changed no cell | 17 | 152 | 3 | 395 | 564 | 137 |
| A printed hint is still in the cell | 4 | 165 | 0 | 395 | 564 | 10 |
| Longer than the limit printed in the cell | 2 | 167 | 0 | 395 | 564 | 0 |
| Typed text into a cell whose answer is a check-box control | 25 | 144 | 0 | 395 | 564 | 0 |
| Any of these | 117 | 52 | 4 | 395 | 564 | 147 |

Wrong calls by kind, and how many of each a key-free check marks:

| Kind (from the key) | Wrong calls | Marked without a key | Only the key shows it |
|---|---|---|---|
| label overwritten | 46 | 46 | 0 |
| instruction overwritten | 30 | 30 | 0 |
| text beside checkbox | 25 | 25 | 0 |
| unchanged | 25 | 4 | 21 |
| wrong content | 19 | 1 | 18 |
| hint left | 8 | 4 | 4 |
| spacer overwritten | 6 | 0 | 6 |
| empty | 4 | 4 | 0 |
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
| A printed hint is still in the cell | 3 | 65 | 0 | 320 | 388 |
| Longer than the limit printed in the cell | 1 | 67 | 0 | 320 | 388 |
| Typed text into a cell whose answer is a check-box control | 12 | 56 | 0 | 320 | 388 |
| Any of these | 52 | 16 | 0 | 320 | 388 |

### By run

Right means every required cell is right and nothing else was written.

| Key-free check | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| No file saved | 2 | 21 | 0 | 2 | 25 |
| Saved file equals the blank form | 0 | 23 | 0 | 2 | 25 |
| Run ended on the output limit | 2 | 21 | 0 | 2 | 25 |
| 1 write or more over a label or instruction | 13 | 10 | 0 | 2 | 25 |
| Saved file: a label or instruction is changed | 9 | 14 | 0 | 2 | 25 |
| Saved file: a printed hint is left | 9 | 14 | 0 | 2 | 25 |
| Saved file: a signature line is empty | 10 | 13 | 0 | 2 | 25 |
| Alert rule: any of the first four | 13 | 10 | 0 | 2 | 25 |

