# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-24T01:23:57.746Z. Version all3 only.

## qwen4-35b-a3b

Fully right runs: 11 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 245 of 250, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 245 required cells right, 11 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 9 | 0 | 8 | 11 | 20 |
| `overflow` note on 1 write or more | 9 | 0 | 11 | 11 | 20 |
| `changedPages` lists 2 pages or more | 2 | 7 | 1 | 11 | 20 |
| Page count of the saved file differs from the blank form | 2 | 7 | 1 | 11 | 20 |
| 3 identical calls in a row or more | 1 | 8 | 0 | 11 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 2 | 7 | 1 | 11 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 3 / 2 | 7 / 3 | 0 / 5 | 2 / 8 | 20 |
| Input tokens | 4 / 1 | 7 / 3 | 1 / 4 | 2 / 8 | 20 |
| Output tokens | 3 / 2 | 8 / 2 | 0 / 5 | 1 / 9 | 20 |
| Tool calls | 3 / 2 | 8 / 2 | 0 / 5 | 1 / 9 | 20 |
| Cost shown by Sentry | 3 / 2 | 8 / 2 | 0 / 5 | 1 / 9 | 20 |

### Writes, by call

414 write calls: 75 refused by rhwp, 66 left out (partial 28, no cell changed 15, not scored 23), 273 judged: 13 wrong, 260 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 13 | 0 | 260 | 273 |
| `overflow` note | 2 | 11 | 103 | 260 | 273 |
| `changedPages` lists 2 pages or more | 0 | 13 | 0 | 260 | 273 |
| Page count changed with this write | 0 | 13 | 0 | 260 | 273 |
| 3rd identical call in a row or later | 0 | 13 | 0 | 260 | 273 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 10 | 0 | 245 | 255 |
| `overflow` note | 0 | 10 | 98 | 245 | 255 |
| `changedPages` lists 2 pages or more | 0 | 10 | 0 | 245 | 255 |
| Page count changed with this write | 0 | 10 | 0 | 245 | 255 |
| 3rd identical call in a row or later | 0 | 10 | 0 | 245 | 255 |

Wrong cells by kind: extra 6, wrong content 4.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hqa-all3-q4-guri-policy-r1 | 15/15 | 15 | 1 | yes | saved | yes | no | done | 5 | 299.8 | 321586 | 3811 | 38 | $0.0007 |
| hqa-all3-q4-guri-policy-r2 | 15/15 | 15 | 1 | yes | saved | yes | no | other | 3 | 760.8 | 314450 | 12208 | 43 | $0.0020 |
| hqa-all3-q4-guri-policy-r3 | 14/15 | 14 | 2 | yes | saved | yes | no | done | 5 | 290.8 | 279465 | 3780 | 37 | $0.0007 |
| hqa-all3-q4-guri-policy-r4 | 15/15 | 15 | 1 | yes | saved | yes | no | done | 5 | 364.3 | 250407 | 3928 | 42 | $0.0008 |
| hqa-all3-q4-guri-policy-r5 | 15/15 | 15 | 2 | yes | saved | yes | no | done | 5 | 273.6 | 172124 | 3689 | 35 | $0.0006 |
| hqa-all3-q4-heritage-r1 | 13/13 | 13 | 0 | yes | saved | yes | no | done | 1 | 203.2 | 76296 | 2104 | 22 | $0.0004 |
| hqa-all3-q4-heritage-r2 | 12/13 | 12 | 0 | yes | saved | yes | no | other | 2 | 165.3 | 46539 | 2058 | 19 | $0.0004 |
| hqa-all3-q4-heritage-r3 | 13/13 | 13 | 0 | yes | saved | yes | no | done | 1 | 134.3 | 41694 | 1905 | 18 | $0.0003 |
| hqa-all3-q4-heritage-r4 | 13/13 | 13 | 0 | yes | saved | yes | no | done | 2 | 162 | 104510 | 1960 | 20 | $0.0004 |
| hqa-all3-q4-heritage-r5 | 13/13 | 13 | 0 | yes | saved | yes | no | done | 1 | 136.7 | 49918 | 1801 | 20 | $0.0003 |
| hqa-all3-q4-procurement-r1 | 8/8 | 8 | 0 | yes | saved | yes | no | incomplete | 1 | 173.7 | 108086 | 1758 | 15 | $0.0004 |
| hqa-all3-q4-procurement-r2 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 0 | 110.3 | 44273 | 1414 | 12 | $0.0003 |
| hqa-all3-q4-procurement-r3 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 0 | 127.8 | 82104 | 1696 | 15 | $0.0003 |
| hqa-all3-q4-procurement-r4 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 1 | 166.8 | 59230 | 1736 | 19 | $0.0004 |
| hqa-all3-q4-procurement-r5 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 0 | 155 | 49716 | 1442 | 14 | $0.0003 |
| hqa-all3-q4-seoul-paperwork-r1 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 20 | 547.3 | 598226 | 6396 | 61 | $0.0013 |
| hqa-all3-q4-seoul-paperwork-r2 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 8 | 294.9 | 159862 | 3885 | 38 | $0.0007 |
| hqa-all3-q4-seoul-paperwork-r3 | 13/14 | 13 | 1 | yes | saved | yes | no | done | 8 | 276.2 | 122490 | 3558 | 33 | $0.0007 |
| hqa-all3-q4-seoul-paperwork-r4 | 13/14 | 13 | 1 | yes | saved | yes | no | done | 4 | 190.6 | 53904 | 2452 | 23 | $0.0005 |
| hqa-all3-q4-seoul-paperwork-r5 | 13/14 | 13 | 1 | yes | saved | yes | no | done | 6 | 261.2 | 231244 | 3301 | 33 | $0.0006 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| qwen4-35b-a3b | Duration | WRWWRWWWWRWRRWRRRRRR |
| qwen4-35b-a3b | Input tokens | RWWWWWWRWRRRRRWRRWRR |
| qwen4-35b-a3b | Output tokens | WRWRWWWWWWRWRRRRRRRR |
| qwen4-35b-a3b | Tool calls | RWWWRWWWWWRRRWRRRRRR |
| qwen4-35b-a3b | Cost shown by Sentry | WRWRWWWWWWRWRRRRRRRR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
