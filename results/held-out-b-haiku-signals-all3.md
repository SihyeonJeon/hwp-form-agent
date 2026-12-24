# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-23T23:14:25.599Z. Version all3 only.

No run is fully right, so the run tables only say how often a signal fires. Compare signals on the write tables.

## claude-haiku-5-5

Fully right runs: 0 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 381 of 410, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 381 required cells right, 0 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 20 | 0 | 0 | 0 | 20 |
| `overflow` note on 1 write or more | 20 | 0 | 0 | 0 | 20 |
| `changedPages` lists 2 pages or more | 15 | 5 | 0 | 0 | 20 |
| Page count of the saved file differs from the blank form | 10 | 10 | 0 | 0 | 20 |
| 3 identical calls in a row or more | 0 | 20 | 0 | 0 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 17 | 3 | 0 | 0 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 20 |
| Input tokens | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 20 |
| Output tokens | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 20 |
| Tool calls | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 20 |
| Cost shown by Sentry | 5 / 0 | 10 / 0 | 5 / 0 | 10 / 0 | 20 |

### Writes, by call

659 write calls: 143 refused by rhwp, 39 left out (partial 12, no cell changed 19, not scored 8), 477 judged: 60 wrong, 417 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 60 | 0 | 417 | 477 |
| `overflow` note | 27 | 33 | 95 | 417 | 477 |
| `changedPages` lists 2 pages or more | 32 | 28 | 151 | 417 | 477 |
| Page count changed with this write | 6 | 54 | 16 | 417 | 477 |
| 3rd identical call in a row or later | 0 | 60 | 0 | 417 | 477 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 33 | 0 | 381 | 414 |
| `overflow` note | 14 | 19 | 74 | 381 | 414 |
| `changedPages` lists 2 pages or more | 21 | 12 | 157 | 381 | 414 |
| Page count changed with this write | 3 | 30 | 13 | 381 | 414 |
| 3rd identical call in a row or later | 0 | 33 | 0 | 381 | 414 |

Wrong cells by kind: instruction overwritten 7, label overwritten 7, extra 6, wrong choice 5, wrong content 5, spacer overwritten 1, reserved overwritten 1, over limit 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hhb-all3-claude-haiku-5-5-incheon-budget-r1 | 16/16 | 16 | 1 | yes | saved | yes | no | incomplete | 8 | 23.6 | 109959 | 5672 | 30 | $0.0056 |
| hhb-all3-claude-haiku-5-5-incheon-budget-r2 | 16/16 | 16 | 1 | yes | saved | yes | no | incomplete | 7 | 21.6 | 79985 | 5377 | 29 | $0.0051 |
| hhb-all3-claude-haiku-5-5-incheon-budget-r3 | 16/16 | 16 | 1 | yes | saved | yes | no | done | 7 | 26.2 | 115714 | 5782 | 30 | $0.0057 |
| hhb-all3-claude-haiku-5-5-incheon-budget-r4 | 16/16 | 16 | 2 | yes | saved | yes | no | incomplete | 7 | 21.5 | 81865 | 5503 | 30 | $0.0052 |
| hhb-all3-claude-haiku-5-5-incheon-budget-r5 | 16/16 | 16 | 1 | yes | saved | yes | no | incomplete | 7 | 24.8 | 83348 | 6068 | 32 | $0.0056 |
| hhb-all3-claude-haiku-5-5-mafra-rules-r1 | 15/15 | 15 | 3 | yes | saved | yes | no | incomplete | 6 | 45.9 | 320499 | 11183 | 52 | $0.0123 |
| hhb-all3-claude-haiku-5-5-mafra-rules-r2 | 15/15 | 15 | 4 | yes | saved | yes | no | done | 10 | 29.9 | 150623 | 7347 | 34 | $0.0074 |
| hhb-all3-claude-haiku-5-5-mafra-rules-r3 | 15/15 | 15 | 4 | yes | saved | yes | no | incomplete | 12 | 32.4 | 162122 | 7670 | 35 | $0.0074 |
| hhb-all3-claude-haiku-5-5-mafra-rules-r4 | 15/15 | 15 | 3 | yes | saved | yes | no | incomplete | 10 | 36.3 | 209975 | 8613 | 39 | $0.0089 |
| hhb-all3-claude-haiku-5-5-mafra-rules-r5 | 15/15 | 15 | 4 | yes | saved | yes | no | done | 7 | 27.3 | 136105 | 6803 | 30 | $0.0066 |
| hhb-all3-claude-haiku-5-5-mois-safety-r1 | 27/29 | 27 | 2 | yes | saved | yes | no | incomplete | 2 | 42.6 | 289727 | 9739 | 45 | $0.0113 |
| hhb-all3-claude-haiku-5-5-mois-safety-r2 | 26/29 | 26 | 1 | yes | saved | yes | no | incomplete | 4 | 37.8 | 233377 | 9099 | 47 | $0.0100 |
| hhb-all3-claude-haiku-5-5-mois-safety-r3 | 27/29 | 27 | 1 | yes | saved | yes | no | incomplete | 7 | 42.2 | 306441 | 9380 | 46 | $0.0110 |
| hhb-all3-claude-haiku-5-5-mois-safety-r4 | 28/29 | 28 | 2 | yes | saved | yes | no | incomplete | 8 | 39.1 | 193081 | 9297 | 48 | $0.0092 |
| hhb-all3-claude-haiku-5-5-mois-safety-r5 | 27/29 | 27 | 1 | yes | saved | yes | no | incomplete | 6 | 37.9 | 271453 | 8866 | 43 | $0.0103 |
| hhb-all3-claude-haiku-5-5-uiwang-sns-r1 | 18/22 | 18 | 1 | yes | saved | yes | no | incomplete | 10 | 34.2 | 135071 | 8639 | 41 | $0.0079 |
| hhb-all3-claude-haiku-5-5-uiwang-sns-r2 | 19/22 | 19 | 0 | yes | saved | yes | no | incomplete | 12 | 45.1 | 341069 | 10535 | 52 | $0.0119 |
| hhb-all3-claude-haiku-5-5-uiwang-sns-r3 | 19/22 | 19 | 0 | yes | saved | yes | no | incomplete | 16 | 45 | 210743 | 11511 | 57 | $0.0105 |
| hhb-all3-claude-haiku-5-5-uiwang-sns-r4 | 16/22 | 16 | 1 | yes | saved | yes | no | incomplete | 9 | 31.7 | 126007 | 7844 | 42 | $0.0072 |
| hhb-all3-claude-haiku-5-5-uiwang-sns-r5 | 19/22 | 19 | 0 | yes | saved | yes | no | incomplete | 10 | 39.7 | 263778 | 9923 | 47 | $0.0100 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWWWWWWWWWWWWWWWWWWW |
| claude-haiku-5-5 | Input tokens | WWWWWWWWWWWWWWWWWWWW |
| claude-haiku-5-5 | Output tokens | WWWWWWWWWWWWWWWWWWWW |
| claude-haiku-5-5 | Tool calls | WWWWWWWWWWWWWWWWWWWW |
| claude-haiku-5-5 | Cost shown by Sentry | WWWWWWWWWWWWWWWWWWWW |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
