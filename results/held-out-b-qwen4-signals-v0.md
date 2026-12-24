# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-24T01:24:20.641Z. Version v0 only.

## qwen4-35b-a3b

Fully right runs: 6 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 2 of 20. Required cells right: 339 of 410, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 339 required cells right, 6 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 13 | 1 | 6 | 6 | 20 |
| `overflow` note on 1 write or more | 14 | 0 | 6 | 6 | 20 |
| `changedPages` lists 2 pages or more | 10 | 4 | 5 | 6 | 20 |
| Page count of the saved file differs from the blank form | 7 | 7 | 6 | 6 | 20 |
| 3 identical calls in a row or more | 1 | 13 | 0 | 6 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 9 | 5 | 2 | 6 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 9 / 1 | 2 / 3 | 5 / 5 | 20 |
| Input tokens | 5 / 0 | 9 / 1 | 3 / 2 | 5 / 5 | 20 |
| Output tokens | 4 / 1 | 9 / 1 | 1 / 4 | 5 / 5 | 20 |
| Tool calls | 5 / 0 | 9 / 1 | 1 / 4 | 5 / 5 | 20 |
| Cost shown by Sentry | 5 / 0 | 9 / 1 | 1 / 4 | 5 / 5 | 20 |

### Writes, by call

548 write calls: 40 refused by rhwp, 75 left out (partial 10, no cell changed 59, not scored 6), 433 judged: 45 wrong, 388 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 45 | 0 | 388 | 433 |
| `overflow` note | 15 | 30 | 93 | 388 | 433 |
| `changedPages` lists 2 pages or more | 31 | 14 | 139 | 388 | 433 |
| Page count changed with this write | 6 | 39 | 7 | 388 | 433 |
| 3rd identical call in a row or later | 0 | 45 | 0 | 388 | 433 |

### Writes, by cell

Last state of each written cell in the 18 runs that saved a file. 2 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 24 | 0 | 339 | 363 |
| `overflow` note | 7 | 17 | 77 | 339 | 363 |
| `changedPages` lists 2 pages or more | 17 | 7 | 121 | 339 | 363 |
| Page count changed with this write | 2 | 22 | 6 | 339 | 363 |
| 3rd identical call in a row or later | 0 | 24 | 0 | 339 | 363 |

Wrong cells by kind: wrong content 8, extra 5, hint left 5, wrong choice 2, over limit 2, label overwritten 1, instruction overwritten 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hqb-v0-q4-incheon-budget-r1 | 16/16 | 16 | 0 | yes | saved | yes | no | done | 2 | 330.4 | 235100 | 3254 | 27 | $0.0007 |
| hqb-v0-q4-incheon-budget-r2 | 16/16 | 16 | 0 | yes | saved | yes | no | done | 3 | 265.4 | 82271 | 3156 | 26 | $0.0006 |
| hqb-v0-q4-incheon-budget-r3 | 16/16 | 16 | 1 | yes | saved | yes | no | incomplete | 3 | 313.7 | 90653 | 3427 | 26 | $0.0007 |
| hqb-v0-q4-incheon-budget-r4 | 16/16 | 16 | 0 | yes | saved | yes | no | done | 2 | 307.3 | 186804 | 3050 | 26 | $0.0007 |
| hqb-v0-q4-incheon-budget-r5 | 16/16 | 16 | 0 | yes | saved | yes | no | done | 2 | 234.2 | 53536 | 2660 | 23 | $0.0005 |
| hqb-v0-q4-mafra-rules-r1 | 12/15 | 12 | 3 | yes | saved | yes | no | done | 3 | 302.3 | 254576 | 3005 | 27 | $0.0007 |
| hqb-v0-q4-mafra-rules-r2 | 14/15 | 14 | 3 | yes | saved | yes | no | incomplete | 2 | 407.8 | 390551 | 4663 | 34 | $0.0010 |
| hqb-v0-q4-mafra-rules-r3 | 15/15 | 15 | 0 | yes | saved | yes | no | incomplete | 2 | 230.1 | 159792 | 2715 | 21 | $0.0006 |
| hqb-v0-q4-mafra-rules-r4 | 15/15 | 15 | 2 | yes | saved | yes | no | done | 3 | 400.1 | 280483 | 4730 | 36 | $0.0010 |
| hqb-v0-q4-mafra-rules-r5 | 14/15 | 14 | 3 | yes | saved | yes | no | incomplete | 2 | 352.1 | 283735 | 3430 | 34 | $0.0008 |
| hqb-v0-q4-mois-safety-r1 | 27/29 | 27 | 2 | yes | saved | yes | no | done | 3 | 497.6 | 333303 | 5090 | 47 | $0.0010 |
| hqb-v0-q4-mois-safety-r2 | 27/29 | 27 | 1 | yes | saved | yes | no | incomplete | 1 | 453.5 | 185943 | 4508 | 42 | $0.0009 |
| hqb-v0-q4-mois-safety-r3 | 27/29 | 27 | 1 | yes | saved | yes | no | done | 0 | 456.1 | 329498 | 4033 | 40 | $0.0009 |
| hqb-v0-q4-mois-safety-r4 | 0/29 | 0 | 0 | no | 28 / 0 | yes | no | none | 2 | 741.6 | 467794 | 7137 | 51 | $0.0016 |
| hqb-v0-q4-mois-safety-r5 | 24/29 | 24 | 4 | yes | saved | yes | no | done | 1 | 413 | 476236 | 3999 | 41 | $0.0009 |
| hqb-v0-q4-uiwang-sns-r1 | 22/22 | 22 | 0 | yes | saved | yes | no | incomplete | 1 | 396.7 | 208829 | 4708 | 40 | $0.0009 |
| hqb-v0-q4-uiwang-sns-r2 | 20/22 | 20 | 2 | yes | saved | yes | no | incomplete | 2 | 344.5 | 121580 | 4105 | 38 | $0.0008 |
| hqb-v0-q4-uiwang-sns-r3 | 21/22 | 21 | 1 | yes | saved | yes | no | incomplete | 2 | 299.4 | 87416 | 3491 | 32 | $0.0007 |
| hqb-v0-q4-uiwang-sns-r4 | 21/22 | 21 | 1 | yes | saved | yes | no | incomplete | 1 | 306.6 | 89815 | 3622 | 35 | $0.0007 |
| hqb-v0-q4-uiwang-sns-r5 | 0/22 | 0 | 0 | no | 11 / 0 | yes | no | none | 3 | 813.3 | 787315 | 9922 | 50 | $0.0019 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| qwen4-35b-a3b | Duration | WWWWWWWWRWWRWRWWWRRR |
| qwen4-35b-a3b | Input tokens | WWWWWWWWWRRRWRWWWWRR |
| qwen4-35b-a3b | Output tokens | WWWWRWWWWWWWWWRRRWRR |
| qwen4-35b-a3b | Tool calls | WWWWWWRWWWWWWRWRWRRR |
| qwen4-35b-a3b | Cost shown by Sentry | WWWWWWWRWWWWRWWWRRRR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
