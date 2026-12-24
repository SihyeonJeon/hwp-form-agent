# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-23T23:14:25.599Z. Version v0 only.

## claude-haiku-5-5

Fully right runs: 5 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 376 of 410, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 376 required cells right, 5 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 15 | 0 | 5 | 5 | 20 |
| `overflow` note on 1 write or more | 15 | 0 | 5 | 5 | 20 |
| `changedPages` lists 2 pages or more | 13 | 2 | 2 | 5 | 20 |
| Page count of the saved file differs from the blank form | 10 | 5 | 3 | 5 | 20 |
| 3 identical calls in a row or more | 0 | 15 | 0 | 5 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 15 | 0 | 5 | 5 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 9 / 1 | 3 / 2 | 6 / 4 | 20 |
| Input tokens | 5 / 0 | 9 / 1 | 2 / 3 | 6 / 4 | 20 |
| Output tokens | 5 / 0 | 7 / 3 | 3 / 2 | 8 / 2 | 20 |
| Tool calls | 5 / 0 | 7 / 3 | 4 / 1 | 8 / 2 | 20 |
| Cost shown by Sentry | 5 / 0 | 8 / 2 | 3 / 2 | 7 / 3 | 20 |

### Writes, by call

549 write calls: 55 refused by rhwp, 63 left out (partial 11, no cell changed 48, not scored 4), 431 judged: 44 wrong, 387 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 44 | 0 | 387 | 431 |
| `overflow` note | 22 | 22 | 101 | 387 | 431 |
| `changedPages` lists 2 pages or more | 31 | 13 | 130 | 387 | 431 |
| Page count changed with this write | 0 | 44 | 12 | 387 | 431 |
| 3rd identical call in a row or later | 0 | 44 | 0 | 387 | 431 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 26 | 0 | 376 | 402 |
| `overflow` note | 12 | 14 | 85 | 376 | 402 |
| `changedPages` lists 2 pages or more | 15 | 11 | 125 | 376 | 402 |
| Page count changed with this write | 0 | 26 | 10 | 376 | 402 |
| 3rd identical call in a row or later | 0 | 26 | 0 | 376 | 402 |

Wrong cells by kind: label overwritten 12, wrong content 4, instruction overwritten 3, extra 3, spacer overwritten 1, wrong choice 1, over limit 1, hint left 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hhb-v0-claude-haiku-5-5-incheon-budget-r1 | 15/16 | 15 | 1 | yes | saved | yes | no | incomplete | 2 | 24.8 | 132109 | 5492 | 26 | $0.0062 |
| hhb-v0-claude-haiku-5-5-incheon-budget-r2 | 16/16 | 16 | 0 | yes | saved | yes | no | incomplete | 3 | 22.2 | 88932 | 5240 | 26 | $0.0053 |
| hhb-v0-claude-haiku-5-5-incheon-budget-r3 | 16/16 | 16 | 1 | yes | saved | yes | no | incomplete | 4 | 24.5 | 112491 | 6190 | 29 | $0.0062 |
| hhb-v0-claude-haiku-5-5-incheon-budget-r4 | 14/16 | 14 | 3 | yes | saved | yes | no | incomplete | 3 | 21.9 | 72477 | 5549 | 25 | $0.0054 |
| hhb-v0-claude-haiku-5-5-incheon-budget-r5 | 16/16 | 16 | 0 | yes | saved | yes | no | incomplete | 3 | 24.2 | 91643 | 5772 | 27 | $0.0057 |
| hhb-v0-claude-haiku-5-5-mafra-rules-r1 | 14/15 | 14 | 0 | yes | saved | yes | no | incomplete | 5 | 28.2 | 167076 | 6349 | 27 | $0.0076 |
| hhb-v0-claude-haiku-5-5-mafra-rules-r2 | 15/15 | 15 | 2 | yes | saved | yes | no | incomplete | 5 | 24.7 | 133389 | 5808 | 27 | $0.0063 |
| hhb-v0-claude-haiku-5-5-mafra-rules-r3 | 11/15 | 11 | 1 | yes | saved | yes | no | incomplete | 6 | 27.5 | 157902 | 6197 | 27 | $0.0068 |
| hhb-v0-claude-haiku-5-5-mafra-rules-r4 | 13/15 | 13 | 0 | yes | saved | yes | no | incomplete | 7 | 25.7 | 135375 | 6086 | 26 | $0.0070 |
| hhb-v0-claude-haiku-5-5-mafra-rules-r5 | 13/15 | 13 | 0 | yes | saved | yes | no | incomplete | 6 | 24.1 | 94677 | 5626 | 24 | $0.0057 |
| hhb-v0-claude-haiku-5-5-mois-safety-r1 | 25/29 | 25 | 3 | yes | saved | yes | no | incomplete | 2 | 33.3 | 197798 | 8152 | 45 | $0.0090 |
| hhb-v0-claude-haiku-5-5-mois-safety-r2 | 27/29 | 27 | 2 | yes | saved | yes | no | incomplete | 2 | 42.4 | 363151 | 9292 | 49 | $0.0114 |
| hhb-v0-claude-haiku-5-5-mois-safety-r3 | 25/29 | 25 | 3 | yes | saved | yes | no | incomplete | 4 | 33.5 | 230015 | 8397 | 45 | $0.0095 |
| hhb-v0-claude-haiku-5-5-mois-safety-r4 | 24/29 | 24 | 4 | yes | saved | yes | no | incomplete | 1 | 34.5 | 224176 | 8089 | 41 | $0.0099 |
| hhb-v0-claude-haiku-5-5-mois-safety-r5 | 27/29 | 27 | 1 | yes | saved | yes | no | incomplete | 10 | 39.5 | 258957 | 9592 | 52 | $0.0106 |
| hhb-v0-claude-haiku-5-5-uiwang-sns-r1 | 22/22 | 22 | 0 | yes | saved | yes | no | incomplete | 4 | 26.4 | 125785 | 7183 | 40 | $0.0074 |
| hhb-v0-claude-haiku-5-5-uiwang-sns-r2 | 21/22 | 21 | 0 | yes | saved | yes | no | incomplete | 4 | 28.1 | 116855 | 7156 | 34 | $0.0068 |
| hhb-v0-claude-haiku-5-5-uiwang-sns-r3 | 22/22 | 22 | 0 | yes | saved | yes | no | incomplete | 7 | 26.9 | 82537 | 7439 | 38 | $0.0070 |
| hhb-v0-claude-haiku-5-5-uiwang-sns-r4 | 18/22 | 18 | 5 | yes | saved | yes | no | incomplete | 6 | 31.4 | 152306 | 8129 | 40 | $0.0080 |
| hhb-v0-claude-haiku-5-5-uiwang-sns-r5 | 22/22 | 22 | 0 | yes | saved | yes | no | incomplete | 3 | 26.7 | 147617 | 6862 | 39 | $0.0070 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWWWWWWWWRRRWWWWRWRW |
| claude-haiku-5-5 | Input tokens | WWWWWWWWRWWWRWWWRRRW |
| claude-haiku-5-5 | Output tokens | WWWWWWRRWRWWWWWRWWWR |
| claude-haiku-5-5 | Tool calls | WWWWWRWRRWWRWWWWRWWW |
| claude-haiku-5-5 | Cost shown by Sentry | WWWWWWWRRWRWWWWWWRWR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
