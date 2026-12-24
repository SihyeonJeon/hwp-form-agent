# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-24T02:59:23.538Z. Version fix2 only.

## claude-haiku-5-5

Fully right runs: 7 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 383 of 430, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 383 required cells right, 7 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 13 | 0 | 7 | 7 | 20 |
| `overflow` note on 1 write or more | 13 | 0 | 6 | 7 | 20 |
| `changedPages` lists 2 pages or more | 6 | 7 | 4 | 7 | 20 |
| Page count of the saved file differs from the blank form | 5 | 8 | 4 | 7 | 20 |
| 3 identical calls in a row or more | 0 | 13 | 0 | 7 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 9 | 4 | 7 | 7 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 7 / 3 | 2 / 3 | 6 / 4 | 20 |
| Input tokens | 5 / 0 | 7 / 3 | 3 / 2 | 6 / 4 | 20 |
| Output tokens | 3 / 2 | 8 / 2 | 1 / 4 | 5 / 5 | 20 |
| Tool calls | 4 / 1 | 7 / 3 | 3 / 2 | 7 / 3 | 20 |
| Cost shown by Sentry | 5 / 0 | 7 / 3 | 1 / 4 | 6 / 4 | 20 |

### Writes, by call

775 write calls: 102 refused by rhwp, 134 left out (partial 35, no cell changed 69, not scored 30), 539 judged: 66 wrong, 473 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 66 | 0 | 473 | 539 |
| `overflow` note | 35 | 31 | 95 | 473 | 539 |
| `changedPages` lists 2 pages or more | 29 | 37 | 160 | 473 | 539 |
| Page count changed with this write | 6 | 60 | 1 | 473 | 539 |
| 3rd identical call in a row or later | 0 | 66 | 0 | 473 | 539 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 50 | 0 | 383 | 433 |
| `overflow` note | 17 | 33 | 64 | 383 | 433 |
| `changedPages` lists 2 pages or more | 25 | 25 | 116 | 383 | 433 |
| Page count changed with this write | 4 | 46 | 0 | 383 | 433 |
| 3rd identical call in a row or later | 0 | 50 | 0 | 383 | 433 |

Wrong cells by kind: wrong content 36, label overwritten 9, extra 3, instruction overwritten 1, hint left 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hhc-fix2-claude-haiku-5-5-gangjin-startup-r1 | 24/27 | 24 | 2 | yes | saved | yes | no | incomplete | 8 | 47.4 | 426501 | 10809 | 49 | $0.0134 |
| hhc-fix2-claude-haiku-5-5-gangjin-startup-r2 | 23/27 | 23 | 5 | yes | saved | yes | no | incomplete | 10 | 74.9 | 818031 | 17653 | 82 | $0.0229 |
| hhc-fix2-claude-haiku-5-5-gangjin-startup-r3 | 21/27 | 21 | 6 | yes | saved | yes | no | incomplete | 12 | 58 | 544180 | 14058 | 65 | $0.0179 |
| hhc-fix2-claude-haiku-5-5-gangjin-startup-r4 | 23/27 | 23 | 5 | yes | saved | yes | no | incomplete | 9 | 46.3 | 303631 | 10977 | 48 | $0.0122 |
| hhc-fix2-claude-haiku-5-5-gangjin-startup-r5 | 23/27 | 23 | 7 | yes | saved | yes | no | incomplete | 13 | 53 | 496805 | 12181 | 58 | $0.0163 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r1 | 22/24 | 22 | 2 | yes | saved | yes | no | incomplete | 6 | 34.5 | 195599 | 8825 | 40 | $0.0085 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r2 | 23/24 | 23 | 1 | yes | saved | yes | no | done | 5 | 51.2 | 228051 | 10237 | 43 | $0.0103 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r3 | 22/24 | 22 | 2 | yes | saved | yes | no | incomplete | 7 | 34.4 | 167470 | 9279 | 40 | $0.0090 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r4 | 23/24 | 23 | 1 | yes | saved | yes | no | incomplete | 6 | 36.9 | 213242 | 9141 | 40 | $0.0093 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r5 | 24/24 | 24 | 0 | yes | saved | yes | no | incomplete | 9 | 44.7 | 235710 | 11084 | 45 | $0.0109 |
| hhc-fix2-claude-haiku-5-5-nonsan-foodtruck-r1 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 1 | 25 | 96185 | 6136 | 33 | $0.0057 |
| hhc-fix2-claude-haiku-5-5-nonsan-foodtruck-r2 | 13/14 | 13 | 1 | yes | saved | yes | no | incomplete | 2 | 37.1 | 212201 | 8003 | 41 | $0.0083 |
| hhc-fix2-claude-haiku-5-5-nonsan-foodtruck-r3 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 1 | 25.2 | 99464 | 6131 | 35 | $0.0060 |
| hhc-fix2-claude-haiku-5-5-nonsan-foodtruck-r4 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 7 | 35.3 | 173502 | 7499 | 40 | $0.0075 |
| hhc-fix2-claude-haiku-5-5-nonsan-foodtruck-r5 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 7 | 39.4 | 227415 | 8597 | 47 | $0.0090 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r1 | 13/21 | 13 | 8 | yes | saved | yes | no | done | 1 | 25.9 | 98434 | 6383 | 34 | $0.0059 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r2 | 21/21 | 21 | 0 | yes | saved | yes | no | incomplete | 4 | 31.4 | 191952 | 7381 | 41 | $0.0079 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r3 | 20/21 | 20 | 1 | yes | saved | yes | no | done | 4 | 35.4 | 171963 | 9267 | 34 | $0.0089 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r4 | 21/21 | 21 | 0 | yes | saved | yes | no | incomplete | 4 | 47.3 | 280514 | 12026 | 65 | $0.0116 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r5 | 11/21 | 11 | 9 | yes | saved | yes | no | done | 1 | 33.9 | 190358 | 8085 | 38 | $0.0080 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWWWWRWRRWWWRWWWRWRR |
| claude-haiku-5-5 | Input tokens | WWWWWRRWRWWWRWRWWRWR |
| claude-haiku-5-5 | Output tokens | WWWRRWWWWWWWRWWRRWRR |
| claude-haiku-5-5 | Tool calls | WWRWWWRRWWRWWWRWRWWR |
| claude-haiku-5-5 | Cost shown by Sentry | WWWWWRRWWRWWWWWRRRWR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
