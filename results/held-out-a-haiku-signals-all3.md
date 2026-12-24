# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-23T23:14:23.392Z. Version all3 only.

## claude-haiku-5-5

Fully right runs: 16 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 248 of 250, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 248 required cells right, 16 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 4 | 0 | 16 | 16 | 20 |
| `overflow` note on 1 write or more | 4 | 0 | 16 | 16 | 20 |
| `changedPages` lists 2 pages or more | 1 | 3 | 4 | 16 | 20 |
| Page count of the saved file differs from the blank form | 0 | 4 | 3 | 16 | 20 |
| 3 identical calls in a row or more | 0 | 4 | 0 | 16 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 2 | 2 | 7 | 16 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 2 / 3 | 2 / 8 | 0 / 5 | 2 / 8 | 20 |
| Input tokens | 2 / 3 | 2 / 8 | 0 / 5 | 2 / 8 | 20 |
| Output tokens | 2 / 3 | 3 / 7 | 0 / 5 | 1 / 9 | 20 |
| Tool calls | 1 / 4 | 3 / 7 | 0 / 5 | 1 / 9 | 20 |
| Cost shown by Sentry | 2 / 3 | 3 / 7 | 0 / 5 | 1 / 9 | 20 |

### Writes, by call

422 write calls: 67 refused by rhwp, 77 left out (partial 26, no cell changed 26, not scored 25), 278 judged: 10 wrong, 268 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 10 | 0 | 268 | 278 |
| `overflow` note | 2 | 8 | 109 | 268 | 278 |
| `changedPages` lists 2 pages or more | 0 | 10 | 0 | 268 | 278 |
| Page count changed with this write | 0 | 10 | 0 | 268 | 278 |
| 3rd identical call in a row or later | 0 | 10 | 0 | 268 | 278 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 3 | 0 | 248 | 251 |
| `overflow` note | 0 | 3 | 101 | 248 | 251 |
| `changedPages` lists 2 pages or more | 0 | 3 | 0 | 248 | 251 |
| Page count changed with this write | 0 | 3 | 0 | 248 | 251 |
| 3rd identical call in a row or later | 0 | 3 | 0 | 248 | 251 |

Wrong cells by kind: extra 2, wrong content 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hha-all3-claude-haiku-5-5-guri-policy-r1 | 15/15 | 15 | 1 | yes | saved | yes | no | incomplete | 2 | 31.3 | 169848 | 7256 | 35 | $0.0074 |
| hha-all3-claude-haiku-5-5-guri-policy-r2 | 15/15 | 15 | 0 | yes | saved | yes | no | done | 3 | 29.1 | 128743 | 7246 | 38 | $0.0070 |
| hha-all3-claude-haiku-5-5-guri-policy-r3 | 15/15 | 15 | 0 | yes | saved | yes | no | incomplete | 3 | 28.5 | 118859 | 6665 | 33 | $0.0062 |
| hha-all3-claude-haiku-5-5-guri-policy-r4 | 15/15 | 15 | 1 | yes | saved | yes | no | done | 7 | 36.6 | 205208 | 8334 | 42 | $0.0085 |
| hha-all3-claude-haiku-5-5-guri-policy-r5 | 15/15 | 15 | 0 | yes | saved | yes | no | done | 3 | 27.2 | 130534 | 6426 | 30 | $0.0062 |
| hha-all3-claude-haiku-5-5-heritage-r1 | 13/13 | 13 | 0 | yes | saved | yes | no | incomplete | 2 | 14.3 | 50023 | 3578 | 19 | $0.0036 |
| hha-all3-claude-haiku-5-5-heritage-r2 | 13/13 | 13 | 0 | yes | saved | yes | no | done | 6 | 25.5 | 128474 | 5503 | 26 | $0.0055 |
| hha-all3-claude-haiku-5-5-heritage-r3 | 13/13 | 13 | 0 | yes | saved | yes | no | incomplete | 4 | 25.3 | 138146 | 5416 | 26 | $0.0057 |
| hha-all3-claude-haiku-5-5-heritage-r4 | 12/13 | 12 | 0 | yes | saved | yes | no | done | 4 | 19.7 | 83719 | 4639 | 24 | $0.0045 |
| hha-all3-claude-haiku-5-5-heritage-r5 | 13/13 | 13 | 0 | yes | saved | yes | no | incomplete | 2 | 15.9 | 54180 | 3777 | 20 | $0.0036 |
| hha-all3-claude-haiku-5-5-procurement-r1 | 8/8 | 8 | 0 | yes | saved | yes | no | incomplete | 1 | 14.4 | 51409 | 2710 | 14 | $0.0032 |
| hha-all3-claude-haiku-5-5-procurement-r2 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 1 | 12.9 | 52123 | 3073 | 16 | $0.0035 |
| hha-all3-claude-haiku-5-5-procurement-r3 | 8/8 | 8 | 0 | yes | saved | yes | no | incomplete | 1 | 12.1 | 51398 | 2752 | 14 | $0.0032 |
| hha-all3-claude-haiku-5-5-procurement-r4 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 1 | 12.2 | 51428 | 2849 | 14 | $0.0033 |
| hha-all3-claude-haiku-5-5-procurement-r5 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 2 | 12.6 | 52284 | 2941 | 15 | $0.0034 |
| hha-all3-claude-haiku-5-5-seoul-paperwork-r1 | 13/14 | 13 | 1 | yes | saved | yes | no | incomplete | 8 | 24.8 | 95134 | 6072 | 32 | $0.0057 |
| hha-all3-claude-haiku-5-5-seoul-paperwork-r2 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 11 | 30.3 | 144723 | 7558 | 39 | $0.0073 |
| hha-all3-claude-haiku-5-5-seoul-paperwork-r3 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 11 | 28.9 | 124778 | 7001 | 38 | $0.0067 |
| hha-all3-claude-haiku-5-5-seoul-paperwork-r4 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 8 | 27.2 | 106846 | 6768 | 37 | $0.0063 |
| hha-all3-claude-haiku-5-5-seoul-paperwork-r5 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 8 | 23.8 | 86754 | 6318 | 34 | $0.0058 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWRRRRRRRRWRWRRRRRRR |
| claude-haiku-5-5 | Input tokens | WWRRRRRRRRWRWRRRRRRR |
| claude-haiku-5-5 | Output tokens | WRWRRRRRRWRRWRRRRRRR |
| claude-haiku-5-5 | Tool calls | WRRRRWRRWRRRWRRRRRRR |
| claude-haiku-5-5 | Cost shown by Sentry | WWRRRRRRRWRRWRRRRRRR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
