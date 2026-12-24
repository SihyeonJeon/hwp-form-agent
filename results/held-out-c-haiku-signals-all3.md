# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-24T02:59:23.538Z. Version all3 only.

## claude-haiku-5-5

Fully right runs: 6 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 376 of 430, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 376 required cells right, 6 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 14 | 0 | 6 | 6 | 20 |
| `overflow` note on 1 write or more | 14 | 0 | 6 | 6 | 20 |
| `changedPages` lists 2 pages or more | 6 | 8 | 4 | 6 | 20 |
| Page count of the saved file differs from the blank form | 6 | 8 | 4 | 6 | 20 |
| 3 identical calls in a row or more | 0 | 14 | 0 | 6 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 6 | 8 | 6 | 6 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 9 / 1 | 3 / 2 | 5 / 5 | 20 |
| Input tokens | 5 / 0 | 9 / 1 | 3 / 2 | 5 / 5 | 20 |
| Output tokens | 5 / 0 | 9 / 1 | 2 / 3 | 5 / 5 | 20 |
| Tool calls | 5 / 0 | 8 / 2 | 3 / 2 | 6 / 4 | 20 |
| Cost shown by Sentry | 5 / 0 | 8 / 2 | 3 / 2 | 6 / 4 | 20 |

### Writes, by call

742 write calls: 102 refused by rhwp, 127 left out (partial 43, no cell changed 54, not scored 30), 513 judged: 73 wrong, 440 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 73 | 0 | 440 | 513 |
| `overflow` note | 27 | 46 | 87 | 440 | 513 |
| `changedPages` lists 2 pages or more | 28 | 45 | 143 | 440 | 513 |
| Page count changed with this write | 8 | 65 | 2 | 440 | 513 |
| 3rd identical call in a row or later | 0 | 73 | 0 | 440 | 513 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 55 | 0 | 376 | 431 |
| `overflow` note | 16 | 39 | 66 | 376 | 431 |
| `changedPages` lists 2 pages or more | 23 | 32 | 117 | 376 | 431 |
| Page count changed with this write | 5 | 50 | 0 | 376 | 431 |
| 3rd identical call in a row or later | 0 | 55 | 0 | 376 | 431 |

Wrong cells by kind: wrong content 32, label overwritten 11, extra 4, hint left 4, reserved overwritten 3, instruction overwritten 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hhc-all3-claude-haiku-5-5-gangjin-startup-r1 | 23/27 | 23 | 6 | yes | saved | yes | no | done | 10 | 84.5 | 950684 | 19644 | 88 | $0.0268 |
| hhc-all3-claude-haiku-5-5-gangjin-startup-r2 | 24/27 | 24 | 3 | yes | saved | yes | no | incomplete | 20 | 62.9 | 712438 | 13349 | 62 | $0.0193 |
| hhc-all3-claude-haiku-5-5-gangjin-startup-r3 | 23/27 | 23 | 9 | yes | saved | yes | no | done | 4 | 47.9 | 434102 | 11252 | 48 | $0.0149 |
| hhc-all3-claude-haiku-5-5-gangjin-startup-r4 | 24/27 | 24 | 3 | yes | saved | yes | no | incomplete | 6 | 49.7 | 444692 | 11286 | 49 | $0.0163 |
| hhc-all3-claude-haiku-5-5-gangjin-startup-r5 | 23/27 | 23 | 3 | yes | saved | yes | no | done | 16 | 47.4 | 323917 | 11340 | 52 | $0.0127 |
| hhc-all3-claude-haiku-5-5-naju-farmhouse-r1 | 24/24 | 24 | 0 | yes | saved | yes | no | incomplete | 5 | 37.8 | 228235 | 9288 | 42 | $0.0094 |
| hhc-all3-claude-haiku-5-5-naju-farmhouse-r2 | 24/24 | 24 | 0 | yes | saved | yes | no | incomplete | 5 | 35.6 | 162336 | 9039 | 42 | $0.0088 |
| hhc-all3-claude-haiku-5-5-naju-farmhouse-r3 | 22/24 | 22 | 5 | yes | saved | yes | no | incomplete | 5 | 36.3 | 151005 | 9071 | 39 | $0.0081 |
| hhc-all3-claude-haiku-5-5-naju-farmhouse-r4 | 23/24 | 23 | 1 | yes | saved | yes | no | done | 8 | 39.4 | 207276 | 10258 | 45 | $0.0104 |
| hhc-all3-claude-haiku-5-5-naju-farmhouse-r5 | 22/24 | 22 | 2 | yes | saved | yes | no | done | 6 | 32.9 | 172143 | 8427 | 37 | $0.0080 |
| hhc-all3-claude-haiku-5-5-nonsan-foodtruck-r1 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 8 | 28.2 | 149437 | 6440 | 36 | $0.0070 |
| hhc-all3-claude-haiku-5-5-nonsan-foodtruck-r2 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 1 | 28.6 | 151583 | 6340 | 35 | $0.0066 |
| hhc-all3-claude-haiku-5-5-nonsan-foodtruck-r3 | 9/14 | 9 | 4 | yes | saved | yes | no | incomplete | 5 | 33.9 | 176351 | 7336 | 37 | $0.0077 |
| hhc-all3-claude-haiku-5-5-nonsan-foodtruck-r4 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 2 | 26 | 81089 | 6262 | 34 | $0.0055 |
| hhc-all3-claude-haiku-5-5-nonsan-foodtruck-r5 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 7 | 28.7 | 139519 | 7034 | 40 | $0.0069 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r1 | 17/21 | 17 | 3 | yes | saved | yes | no | done | 3 | 44.2 | 217855 | 11331 | 59 | $0.0105 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r2 | 12/21 | 12 | 8 | yes | saved | yes | no | incomplete | 5 | 40.1 | 207700 | 9556 | 44 | $0.0092 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r3 | 12/21 | 12 | 8 | yes | saved | yes | no | done | 1 | 27.7 | 114051 | 6576 | 34 | $0.0061 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r4 | 19/21 | 19 | 0 | yes | saved | yes | no | done | 5 | 28.1 | 110177 | 6827 | 35 | $0.0061 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r5 | 19/21 | 19 | 0 | yes | saved | yes | no | incomplete | 2 | 27 | 111562 | 6374 | 32 | $0.0060 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWWWWWWWRWRWWRRRWWWR |
| claude-haiku-5-5 | Input tokens | WWWWWRWWWWWRRWRRWWWR |
| claude-haiku-5-5 | Output tokens | WWWWWWWWRWRWWRWWRWRR |
| claude-haiku-5-5 | Tool calls | WWWWWWWWRRRWWWRRWRWW |
| claude-haiku-5-5 | Cost shown by Sentry | WWWWWWWRWRWWWRRRWWWR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
