# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-23T15:14:17.209Z.

## All models

Fully right runs: 2 of 50. 1 of these is seoul-park, where the key leaves out the timetable inside a cell of the plan page: 0 of 1 have it filled. Green (agent span `ok`): 50 of 50. Stopped by the time limit: 0 of 50. No file saved: 7 of 50. Required cells right: 326 of 820, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 330 required cells right, 5 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 43 | 5 | 2 | 2 | 50 |
| `overflow` note on 1 write or more | 29 | 19 | 2 | 2 | 50 |
| `changedPages` lists 2 pages or more | 11 | 37 | 1 | 2 | 50 |
| Page count of the saved file differs from the blank form | 10 | 38 | 1 | 2 | 50 |
| 3 identical calls in a row or more | 2 | 46 | 0 | 2 | 50 |
| Closing message, pattern: doesn't claim the form is filled | 10 | 38 | 0 | 2 | 50 |
| Closing message, read by a person or agent: names anything open | 25 | 23 | 0 | 2 | 50 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 4 / 1 | 9 / 1 | 5 / 0 | 10 / 0 | 50 |
| Input tokens | 4 / 1 | 9 / 1 | 5 / 0 | 10 / 0 | 50 |
| Output tokens | 4 / 1 | 9 / 1 | 5 / 0 | 10 / 0 | 50 |
| Tool calls | 5 / 0 | 9 / 1 | 5 / 0 | 10 / 0 | 50 |
| Cost shown by Sentry | 4 / 1 | 9 / 1 | 4 / 1 | 9 / 1 | 25 |

### Writes, by call

1046 write calls: 224 refused by rhwp, 211 left out (partial 53, no cell changed 158, not scored 0), 611 judged: 210 wrong, 401 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 210 | 0 | 401 | 611 |
| `overflow` note | 73 | 137 | 98 | 401 | 611 |
| `changedPages` lists 2 pages or more | 37 | 173 | 62 | 401 | 611 |
| Page count changed with this write | 9 | 201 | 5 | 401 | 611 |
| 3rd identical call in a row or later | 0 | 210 | 0 | 401 | 611 |

### Writes, by cell

Last state of each written cell in the 43 runs that saved a file. 7 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 106 | 0 | 326 | 432 |
| `overflow` note | 47 | 59 | 88 | 326 | 432 |
| `changedPages` lists 2 pages or more | 13 | 93 | 48 | 326 | 432 |
| Page count changed with this write | 6 | 100 | 3 | 326 | 432 |
| 3rd identical call in a row or later | 0 | 106 | 0 | 326 | 432 |

Wrong cells by kind: label overwritten 41, instruction overwritten 26, wrong content 18, unmarked 12, spacer overwritten 5, hint left 2, over limit 1, extra 1.

## gemma-4-E4B-it

Fully right runs: 0 of 25. Green (agent span `ok`): 25 of 25. Stopped by the time limit: 0 of 25. No file saved: 5 of 25. Required cells right: 6 of 410, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 5 required cells right, 0 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 21 | 4 | 0 | 0 | 25 |
| `overflow` note on 1 write or more | 9 | 16 | 0 | 0 | 25 |
| `changedPages` lists 2 pages or more | 0 | 25 | 0 | 0 | 25 |
| Page count of the saved file differs from the blank form | 4 | 21 | 0 | 0 | 25 |
| 3 identical calls in a row or more | 1 | 24 | 0 | 0 | 25 |
| Closing message, pattern: doesn't claim the form is filled | 7 | 18 | 0 | 0 | 25 |
| Closing message, read by a person or agent: names anything open | 11 | 14 | 0 | 0 | 25 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 25 |
| Input tokens | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 25 |
| Output tokens | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 25 |
| Tool calls | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 25 |
| Cost shown by Sentry | no value | no value | no value | no value | 0 |

### Writes, by call

228 write calls: 160 refused by rhwp, 21 left out (partial 0, no cell changed 21, not scored 0), 47 judged: 41 wrong, 6 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 41 | 0 | 6 | 47 |
| `overflow` note | 21 | 20 | 1 | 6 | 47 |
| `changedPages` lists 2 pages or more | 0 | 41 | 0 | 6 | 47 |
| Page count changed with this write | 4 | 37 | 0 | 6 | 47 |
| 3rd identical call in a row or later | 0 | 41 | 0 | 6 | 47 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 5 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 38 | 0 | 6 | 44 |
| `overflow` note | 19 | 19 | 1 | 6 | 44 |
| `changedPages` lists 2 pages or more | 0 | 38 | 0 | 6 | 44 |
| Page count changed with this write | 4 | 34 | 0 | 6 | 44 |
| 3rd identical call in a row or later | 0 | 38 | 0 | 6 | 44 |

Wrong cells by kind: label overwritten 30, wrong content 7, instruction overwritten 1.

## qwen4-35b-a3b

Fully right runs: 2 of 25. 1 of these is seoul-park, where the key leaves out the timetable inside a cell of the plan page: 0 of 1 have it filled. Green (agent span `ok`): 25 of 25. Stopped by the time limit: 0 of 25. No file saved: 2 of 25. Required cells right: 320 of 410, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 325 required cells right, 5 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 22 | 1 | 2 | 2 | 25 |
| `overflow` note on 1 write or more | 20 | 3 | 2 | 2 | 25 |
| `changedPages` lists 2 pages or more | 11 | 12 | 1 | 2 | 25 |
| Page count of the saved file differs from the blank form | 6 | 17 | 1 | 2 | 25 |
| 3 identical calls in a row or more | 1 | 22 | 0 | 2 | 25 |
| Closing message, pattern: doesn't claim the form is filled | 3 | 20 | 0 | 2 | 25 |
| Closing message, read by a person or agent: names anything open | 14 | 9 | 0 | 2 | 25 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 4 / 1 | 9 / 1 | 4 / 1 | 9 / 1 | 25 |
| Input tokens | 4 / 1 | 9 / 1 | 4 / 1 | 9 / 1 | 25 |
| Output tokens | 4 / 1 | 9 / 1 | 4 / 1 | 9 / 1 | 25 |
| Tool calls | 5 / 0 | 9 / 1 | 4 / 1 | 9 / 1 | 25 |
| Cost shown by Sentry | 4 / 1 | 9 / 1 | 4 / 1 | 9 / 1 | 25 |

### Writes, by call

818 write calls: 64 refused by rhwp, 190 left out (partial 53, no cell changed 137, not scored 0), 564 judged: 169 wrong, 395 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 169 | 0 | 395 | 564 |
| `overflow` note | 52 | 117 | 97 | 395 | 564 |
| `changedPages` lists 2 pages or more | 37 | 132 | 62 | 395 | 564 |
| Page count changed with this write | 5 | 164 | 5 | 395 | 564 |
| 3rd identical call in a row or later | 0 | 169 | 0 | 395 | 564 |

### Writes, by cell

Last state of each written cell in the 23 runs that saved a file. 2 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 68 | 0 | 320 | 388 |
| `overflow` note | 28 | 40 | 87 | 320 | 388 |
| `changedPages` lists 2 pages or more | 13 | 55 | 48 | 320 | 388 |
| Page count changed with this write | 2 | 66 | 3 | 320 | 388 |
| 3rd identical call in a row or later | 0 | 68 | 0 | 320 | 388 |

Wrong cells by kind: instruction overwritten 25, unmarked 12, wrong content 11, label overwritten 11, spacer overwritten 5, hint left 2, over limit 1, extra 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| b2-v0-e4b-farm-story-r1 | 0/12 | 0 | 2 | yes | saved | yes | no | done | 6 | 93.2 | 44733 | 914 | 13 | none |
| b2-v0-e4b-farm-story-r2 | 0/12 | 0 | 2 | yes | saved | yes | no | done | 6 | 65 | 35858 | 596 | 11 | none |
| b2-v0-e4b-farm-story-r3 | 0/12 | 0 | 0 | yes | saved | yes | no | done | 9 | 63.2 | 11686 | 611 | 12 | none |
| b2-v0-e4b-farm-story-r4 | 0/12 | 0 | 0 | yes | saved | yes | no | done | 7 | 61.4 | 31318 | 585 | 10 | none |
| b2-v0-e4b-farm-story-r5 | 0/12 | 0 | 0 | no | 0 / 0 | yes | no | incomplete | 1 | 42.2 | 10263 | 376 | 3 | none |
| b2-v0-e4b-moleg-law-r1 | 0/10 | 0 | 0 | yes | saved | yes | no | done | 5 | 49.8 | 25933 | 421 | 8 | none |
| b2-v0-e4b-moleg-law-r2 | 0/10 | 0 | 0 | no | 0 / 0 | yes | no | incomplete | 6 | 212.1 | 69553 | 1816 | 10 | none |
| b2-v0-e4b-moleg-law-r3 | 0/10 | 0 | 0 | yes | saved | yes | no | done | 4 | 42.8 | 22528 | 343 | 7 | none |
| b2-v0-e4b-moleg-law-r4 | 0/10 | 0 | 0 | yes | saved | yes | no | done | 8 | 72.4 | 37085 | 682 | 11 | none |
| b2-v0-e4b-moleg-law-r5 | 0/10 | 0 | 0 | no | 0 / 0 | yes | no | incomplete | 0 | 28.3 | 2468 | 213 | 0 | none |
| b2-v0-e4b-seoul-park-r1 | 0/26 | 0 | 6 | yes | saved | yes | no | incomplete | 3 | 423.6 | 205764 | 3331 | 18 | none |
| b2-v0-e4b-seoul-park-r2 | 1/26 | 1 | 5 | yes | saved | yes | no | done | 0 | 121 | 37657 | 1192 | 10 | none |
| b2-v0-e4b-seoul-park-r3 | 0/26 | 0 | 0 | yes | saved | yes | no | done | 0 | 236.5 | 118161 | 2393 | 23 | none |
| b2-v0-e4b-seoul-park-r4 | 1/26 | 1 | 7 | yes | saved | yes | no | done | 13 | 139.2 | 103309 | 1344 | 24 | none |
| b2-v0-e4b-seoul-park-r5 | 0/26 | 0 | 0 | no | 0 / 0 | yes | no | incomplete | 0 | 15.6 | 2623 | 42 | 0 | none |
| b2-v0-e4b-smartcity-idea-r1 | 4/19 | 3 | 6 | yes | saved | yes | no | done | 21 | 382.9 | 344966 | 3185 | 35 | none |
| b2-v0-e4b-smartcity-idea-r2 | 0/19 | 0 | 0 | yes | saved | yes | no | done | 19 | 181.7 | 96605 | 1874 | 22 | none |
| b2-v0-e4b-smartcity-idea-r3 | 0/19 | 0 | 0 | yes | saved | yes | no | done | 5 | 56.3 | 28539 | 486 | 8 | none |
| b2-v0-e4b-smartcity-idea-r4 | 0/19 | 0 | 1 | yes | saved | yes | no | incomplete | 4 | 155.8 | 36459 | 1534 | 8 | none |
| b2-v0-e4b-smartcity-idea-r5 | 0/19 | 0 | 6 | yes | saved | yes | no | done | 5 | 143.1 | 76564 | 1361 | 15 | none |
| b2-v0-e4b-youth-region-r1 | 0/15 | 0 | 0 | yes | saved | yes | no | done | 6 | 52.9 | 28480 | 468 | 9 | none |
| b2-v0-e4b-youth-region-r2 | 0/15 | 0 | 0 | yes | saved | yes | no | done | 10 | 69.4 | 42408 | 644 | 13 | none |
| b2-v0-e4b-youth-region-r3 | 0/15 | 0 | 0 | yes | saved | yes | no | done | 10 | 70.2 | 42411 | 652 | 13 | none |
| b2-v0-e4b-youth-region-r4 | 0/15 | 0 | 3 | yes | saved | yes | no | done | 7 | 70.3 | 43065 | 645 | 13 | none |
| b2-v0-e4b-youth-region-r5 | 0/15 | 0 | 0 | no | 0 / 1 | yes | no | incomplete | 6 | 60.1 | 25225 | 572 | 8 | none |
| b3-v0-q4-farm-story-r1 | 8/12 | 8 | 4 | yes | saved | yes | no | done | 1 | 306.3 | 186296 | 2806 | 30 | $0.0007 |
| b3-v0-q4-farm-story-r2 | 7/12 | 8 | 5 | yes | saved | yes | no | done | 0 | 286.9 | 148732 | 2703 | 27 | $0.0006 |
| b3-v0-q4-farm-story-r3 | 0/12 | 0 | 0 | no | 6 / 4 | yes | no | none | 2 | 873.9 | 2192315 | 10550 | 128 | $0.0019 |
| b3-v0-q4-farm-story-r4 | 8/12 | 8 | 4 | yes | saved | yes | no | done | 3 | 211.7 | 78399 | 2360 | 22 | $0.0005 |
| b3-v0-q4-farm-story-r5 | 7/12 | 8 | 5 | yes | saved | yes | no | done | 4 | 536.8 | 396549 | 5678 | 55 | $0.0011 |
| b3-v0-q4-moleg-law-r1 | 9/10 | 10 | 1 | yes | saved | yes | no | done | 3 | 464.7 | 323505 | 4739 | 44 | $0.0010 |
| b3-v0-q4-moleg-law-r2 | 10/10 | 10 | 0 | yes | saved | yes | no | done | 1 | 267.5 | 97664 | 2496 | 19 | $0.0006 |
| b3-v0-q4-moleg-law-r3 | 9/10 | 10 | 1 | yes | saved | yes | no | done | 1 | 219.6 | 79126 | 2213 | 16 | $0.0005 |
| b3-v0-q4-moleg-law-r4 | 9/10 | 9 | 3 | yes | saved | yes | no | done | 1 | 420.5 | 253630 | 3638 | 34 | $0.0008 |
| b3-v0-q4-moleg-law-r5 | 9/10 | 10 | 1 | yes | saved | yes | no | done | 2 | 393.9 | 223512 | 3972 | 31 | $0.0008 |
| b3-v0-q4-seoul-park-r1 | 26/26 | 26 | 0 | yes | saved | yes | no | done | 3 | 650.4 | 443853 | 6719 | 53 | $0.0014 |
| b3-v0-q4-seoul-park-r2 | 0/26 | 0 | 0 | no | 21 / 2 | yes | no | none | 9 | 778.2 | 469487 | 8585 | 89 | $0.0017 |
| b3-v0-q4-seoul-park-r3 | 26/26 | 26 | 4 | yes | saved | yes | no | done | 11 | 672.3 | 245984 | 6765 | 63 | $0.0014 |
| b3-v0-q4-seoul-park-r4 | 25/26 | 25 | 2 | yes | saved | yes | no | incomplete | 2 | 405.8 | 213798 | 4477 | 38 | $0.0009 |
| b3-v0-q4-seoul-park-r5 | 26/26 | 26 | 2 | yes | saved | yes | no | done | 10 | 651.1 | 569733 | 6820 | 64 | $0.0014 |
| b3-v0-q4-smartcity-idea-r1 | 15/19 | 15 | 10 | yes | saved | yes | no | done | 1 | 511.9 | 411912 | 5388 | 42 | $0.0011 |
| b3-v0-q4-smartcity-idea-r2 | 14/19 | 14 | 5 | yes | saved | yes | no | done | 1 | 379 | 133390 | 3547 | 25 | $0.0008 |
| b3-v0-q4-smartcity-idea-r3 | 14/19 | 14 | 5 | yes | saved | yes | no | done | 1 | 383.1 | 181445 | 3366 | 24 | $0.0007 |
| b3-v0-q4-smartcity-idea-r4 | 14/19 | 14 | 6 | yes | saved | yes | no | done | 1 | 404.6 | 191122 | 3479 | 27 | $0.0008 |
| b3-v0-q4-smartcity-idea-r5 | 14/19 | 14 | 5 | yes | saved | yes | no | done | 1 | 357.9 | 206582 | 3220 | 25 | $0.0008 |
| b3-v0-q4-youth-region-r1 | 14/15 | 14 | 1 | yes | saved | yes | no | done | 3 | 283.3 | 173755 | 3046 | 27 | $0.0006 |
| b3-v0-q4-youth-region-r2 | 14/15 | 14 | 1 | yes | saved | yes | no | done | 1 | 329.5 | 130563 | 3354 | 29 | $0.0007 |
| b3-v0-q4-youth-region-r3 | 14/15 | 14 | 1 | yes | saved | yes | no | done | 1 | 280.2 | 72071 | 3061 | 30 | $0.0006 |
| b3-v0-q4-youth-region-r4 | 14/15 | 14 | 1 | yes | saved | yes | no | done | 1 | 341.8 | 153664 | 3415 | 31 | $0.0007 |
| b3-v0-q4-youth-region-r5 | 14/15 | 14 | 1 | yes | saved | yes | no | done | 2 | 354.4 | 90189 | 3670 | 30 | $0.0008 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| gemma-4-E4B-it | Duration | WWWWWWWWWWWWWWWWWWWWWWWWW |
| gemma-4-E4B-it | Input tokens | WWWWWWWWWWWWWWWWWWWWWWWWW |
| gemma-4-E4B-it | Output tokens | WWWWWWWWWWWWWWWWWWWWWWWWW |
| gemma-4-E4B-it | Tool calls | WWWWWWWWWWWWWWWWWWWWWWWWW |
| gemma-4-E4B-it | Cost shown by Sentry | no value |
| qwen4-35b-a3b | Duration | WWWWRWWWWWWWWWWWWWWWWWRWW |
| qwen4-35b-a3b | Input tokens | WWWRWWWWWWWWWWWWWWWWRWWWW |
| qwen4-35b-a3b | Output tokens | WWWWRWWWWWWWWWWWWWWWWWRWW |
| qwen4-35b-a3b | Tool calls | WWWWWRWWWWWWWWWWWWWWWWWRW |
| qwen4-35b-a3b | Cost shown by Sentry | WWRWWWWWWWWWWWWWWWWWWWRWW |

## Verdicts that differ from the span

- b3-v0-q4-moleg-law-r4: hwp_doc_replace_text  `right` on the span, `no_cell_changed` here
- b3-v0-q4-seoul-park-r2: hwp_doc_replace_text 1,8,3 `unchanged` on the span, `right` here
- b3-v0-q4-youth-region-r3: hwp_doc_replace_text 3,7,0 `empty` on the span, `partial` here

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 50 runs.
