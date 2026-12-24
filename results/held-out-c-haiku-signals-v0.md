# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-24T02:59:23.538Z. Version v0 only.

## claude-haiku-5-5

Fully right runs: 5 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 1 of 20. Required cells right: 351 of 430, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 351 required cells right, 5 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 15 | 0 | 5 | 5 | 20 |
| `overflow` note on 1 write or more | 15 | 0 | 4 | 5 | 20 |
| `changedPages` lists 2 pages or more | 7 | 8 | 2 | 5 | 20 |
| Page count of the saved file differs from the blank form | 4 | 11 | 2 | 5 | 20 |
| 3 identical calls in a row or more | 0 | 15 | 0 | 5 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 14 | 1 | 4 | 5 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 9 / 1 | 2 / 3 | 6 / 4 | 20 |
| Input tokens | 5 / 0 | 9 / 1 | 3 / 2 | 6 / 4 | 20 |
| Output tokens | 5 / 0 | 9 / 1 | 3 / 2 | 6 / 4 | 20 |
| Tool calls | 4 / 1 | 9 / 1 | 2 / 3 | 6 / 4 | 20 |
| Cost shown by Sentry | 5 / 0 | 9 / 1 | 3 / 2 | 6 / 4 | 20 |

### Writes, by call

668 write calls: 49 refused by rhwp, 134 left out (partial 28, no cell changed 69, not scored 37), 485 judged: 76 wrong, 409 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 76 | 0 | 409 | 485 |
| `overflow` note | 30 | 46 | 86 | 409 | 485 |
| `changedPages` lists 2 pages or more | 23 | 53 | 125 | 409 | 485 |
| Page count changed with this write | 5 | 71 | 5 | 409 | 485 |
| 3rd identical call in a row or later | 0 | 76 | 0 | 409 | 485 |

### Writes, by cell

Last state of each written cell in the 19 runs that saved a file. 1 run saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 59 | 0 | 351 | 410 |
| `overflow` note | 15 | 44 | 56 | 351 | 410 |
| `changedPages` lists 2 pages or more | 20 | 39 | 110 | 351 | 410 |
| Page count changed with this write | 3 | 56 | 3 | 351 | 410 |
| 3rd identical call in a row or later | 0 | 59 | 0 | 351 | 410 |

Wrong cells by kind: wrong content 44, label overwritten 6, wrong choice 3, extra 3, reserved overwritten 3.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hhc-v0-claude-haiku-5-5-gangjin-startup-r1 | 22/27 | 22 | 2 | yes | saved | yes | no | incomplete | 5 | 36.6 | 257228 | 8383 | 44 | $0.0109 |
| hhc-v0-claude-haiku-5-5-gangjin-startup-r2 | 21/27 | 21 | 5 | yes | saved | yes | no | incomplete | 8 | 46.4 | 376067 | 11446 | 44 | $0.0152 |
| hhc-v0-claude-haiku-5-5-gangjin-startup-r3 | 22/27 | 22 | 4 | yes | saved | yes | no | incomplete | 12 | 54.7 | 411441 | 10694 | 47 | $0.0152 |
| hhc-v0-claude-haiku-5-5-gangjin-startup-r4 | 22/27 | 22 | 2 | yes | saved | yes | no | incomplete | 8 | 31.8 | 165613 | 7917 | 41 | $0.0092 |
| hhc-v0-claude-haiku-5-5-gangjin-startup-r5 | 21/27 | 21 | 7 | yes | saved | yes | no | incomplete | 6 | 51.6 | 456165 | 11896 | 50 | $0.0164 |
| hhc-v0-claude-haiku-5-5-naju-farmhouse-r1 | 23/24 | 23 | 0 | yes | saved | yes | no | incomplete | 2 | 37.5 | 285569 | 9091 | 43 | $0.0108 |
| hhc-v0-claude-haiku-5-5-naju-farmhouse-r2 | 23/24 | 23 | 1 | yes | saved | yes | no | incomplete | 5 | 36.1 | 239075 | 8901 | 41 | $0.0101 |
| hhc-v0-claude-haiku-5-5-naju-farmhouse-r3 | 24/24 | 24 | 3 | yes | saved | yes | no | incomplete | 7 | 40.3 | 232932 | 10324 | 45 | $0.0112 |
| hhc-v0-claude-haiku-5-5-naju-farmhouse-r4 | 23/24 | 23 | 1 | yes | saved | yes | no | incomplete | 5 | 34.2 | 175640 | 9325 | 39 | $0.0097 |
| hhc-v0-claude-haiku-5-5-naju-farmhouse-r5 | 24/24 | 24 | 0 | yes | saved | yes | no | incomplete | 2 | 26 | 142203 | 6626 | 34 | $0.0074 |
| hhc-v0-claude-haiku-5-5-nonsan-foodtruck-r1 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 2 | 24.9 | 115028 | 6015 | 35 | $0.0065 |
| hhc-v0-claude-haiku-5-5-nonsan-foodtruck-r2 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 2 | 22.6 | 108122 | 5120 | 28 | $0.0055 |
| hhc-v0-claude-haiku-5-5-nonsan-foodtruck-r3 | 14/14 | 14 | 1 | yes | saved | yes | no | incomplete | 2 | 35.3 | 223304 | 8481 | 50 | $0.0095 |
| hhc-v0-claude-haiku-5-5-nonsan-foodtruck-r4 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 1 | 34.7 | 224645 | 8276 | 46 | $0.0096 |
| hhc-v0-claude-haiku-5-5-nonsan-foodtruck-r5 | 0/14 | 0 | 0 | no | 14 / 0 | yes | no | incomplete | 1 | 31.4 | 192389 | 7196 | 41 | $0.0088 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r1 | 13/21 | 13 | 8 | yes | saved | yes | no | done | 2 | 27.8 | 153904 | 6596 | 38 | $0.0073 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r2 | 13/21 | 13 | 8 | yes | saved | yes | no | incomplete | 4 | 27.3 | 131476 | 6892 | 39 | $0.0070 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r3 | 21/21 | 21 | 0 | yes | saved | yes | no | done | 2 | 27.3 | 173775 | 6678 | 38 | $0.0073 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r4 | 10/21 | 10 | 9 | yes | saved | yes | no | incomplete | 2 | 24.5 | 123324 | 6215 | 35 | $0.0062 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r5 | 13/21 | 13 | 8 | yes | saved | yes | no | incomplete | 2 | 25.6 | 95365 | 6438 | 35 | $0.0064 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWWWWWWWRWWWWWRRWRWR |
| claude-haiku-5-5 | Input tokens | WWWWWWWRWWWRWWRWWRRW |
| claude-haiku-5-5 | Output tokens | WWWWWWWWWRWWWRRWWWRR |
| claude-haiku-5-5 | Tool calls | WWWRWWWWWWWWWWRRWWRR |
| claude-haiku-5-5 | Cost shown by Sentry | WWWWWWWWRWWWRWRWRWWR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
