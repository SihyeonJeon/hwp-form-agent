# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-23T23:14:23.392Z. Version v0 only.

## claude-haiku-5-5

Fully right runs: 10 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 244 of 250, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 244 required cells right, 10 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 10 | 0 | 10 | 10 | 20 |
| `overflow` note on 1 write or more | 10 | 0 | 10 | 10 | 20 |
| `changedPages` lists 2 pages or more | 2 | 8 | 3 | 10 | 20 |
| Page count of the saved file differs from the blank form | 1 | 9 | 4 | 10 | 20 |
| 3 identical calls in a row or more | 0 | 10 | 0 | 10 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 8 | 2 | 4 | 10 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 6 / 4 | 0 / 5 | 4 / 6 | 20 |
| Input tokens | 5 / 0 | 6 / 4 | 3 / 2 | 4 / 6 | 20 |
| Output tokens | 4 / 1 | 7 / 3 | 0 / 5 | 3 / 7 | 20 |
| Tool calls | 3 / 2 | 7 / 3 | 0 / 5 | 3 / 7 | 20 |
| Cost shown by Sentry | 4 / 1 | 7 / 3 | 0 / 5 | 3 / 7 | 20 |

### Writes, by call

386 write calls: 59 refused by rhwp, 58 left out (partial 17, no cell changed 28, not scored 13), 269 judged: 7 wrong, 262 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 7 | 0 | 262 | 269 |
| `overflow` note | 1 | 6 | 118 | 262 | 269 |
| `changedPages` lists 2 pages or more | 0 | 7 | 3 | 262 | 269 |
| Page count changed with this write | 0 | 7 | 0 | 262 | 269 |
| 3rd identical call in a row or later | 0 | 7 | 0 | 262 | 269 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 6 | 0 | 244 | 250 |
| `overflow` note | 1 | 5 | 105 | 244 | 250 |
| `changedPages` lists 2 pages or more | 0 | 6 | 3 | 244 | 250 |
| Page count changed with this write | 0 | 6 | 0 | 244 | 250 |
| 3rd identical call in a row or later | 0 | 6 | 0 | 244 | 250 |

Wrong cells by kind: extra 5, wrong content 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hha-v0-claude-haiku-5-5-guri-policy-r1 | 15/15 | 15 | 1 | yes | saved | yes | no | incomplete | 4 | 26.9 | 160807 | 6509 | 32 | $0.0076 |
| hha-v0-claude-haiku-5-5-guri-policy-r2 | 15/15 | 15 | 1 | yes | saved | yes | no | incomplete | 4 | 26.9 | 146291 | 6459 | 33 | $0.0070 |
| hha-v0-claude-haiku-5-5-guri-policy-r3 | 15/15 | 15 | 1 | yes | saved | yes | no | incomplete | 5 | 29.2 | 155263 | 7096 | 35 | $0.0078 |
| hha-v0-claude-haiku-5-5-guri-policy-r4 | 15/15 | 15 | 1 | yes | saved | yes | no | incomplete | 4 | 22.4 | 117367 | 5564 | 30 | $0.0060 |
| hha-v0-claude-haiku-5-5-guri-policy-r5 | 15/15 | 15 | 1 | yes | saved | yes | no | done | 5 | 31.2 | 192598 | 7184 | 35 | $0.0081 |
| hha-v0-claude-haiku-5-5-heritage-r1 | 12/13 | 12 | 0 | yes | saved | yes | no | incomplete | 6 | 22 | 78257 | 5333 | 23 | $0.0054 |
| hha-v0-claude-haiku-5-5-heritage-r2 | 13/13 | 13 | 0 | yes | saved | yes | no | incomplete | 7 | 23.1 | 100703 | 5488 | 26 | $0.0055 |
| hha-v0-claude-haiku-5-5-heritage-r3 | 13/13 | 13 | 0 | yes | saved | yes | no | incomplete | 2 | 18 | 77170 | 4078 | 21 | $0.0043 |
| hha-v0-claude-haiku-5-5-heritage-r4 | 12/13 | 12 | 0 | yes | saved | yes | no | incomplete | 5 | 18.6 | 61041 | 4829 | 21 | $0.0046 |
| hha-v0-claude-haiku-5-5-heritage-r5 | 12/13 | 12 | 0 | yes | saved | yes | no | incomplete | 7 | 22.1 | 80308 | 5595 | 25 | $0.0053 |
| hha-v0-claude-haiku-5-5-procurement-r1 | 8/8 | 8 | 0 | yes | saved | yes | no | incomplete | 2 | 15.1 | 95506 | 3181 | 15 | $0.0044 |
| hha-v0-claude-haiku-5-5-procurement-r2 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 2 | 15.2 | 94078 | 3128 | 15 | $0.0043 |
| hha-v0-claude-haiku-5-5-procurement-r3 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 1 | 12.7 | 76522 | 2948 | 15 | $0.0040 |
| hha-v0-claude-haiku-5-5-procurement-r4 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 3 | 14.1 | 95758 | 3067 | 16 | $0.0043 |
| hha-v0-claude-haiku-5-5-procurement-r5 | 8/8 | 8 | 0 | yes | saved | yes | no | incomplete | 2 | 17.8 | 115389 | 3341 | 17 | $0.0048 |
| hha-v0-claude-haiku-5-5-seoul-paperwork-r1 | 12/14 | 12 | 1 | yes | saved | yes | no | incomplete | 8 | 28.4 | 112387 | 6737 | 34 | $0.0066 |
| hha-v0-claude-haiku-5-5-seoul-paperwork-r2 | 13/14 | 13 | 0 | yes | saved | yes | no | done | 5 | 22.2 | 92434 | 5612 | 28 | $0.0057 |
| hha-v0-claude-haiku-5-5-seoul-paperwork-r3 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 7 | 26.9 | 116917 | 6631 | 36 | $0.0066 |
| hha-v0-claude-haiku-5-5-seoul-paperwork-r4 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 6 | 23.3 | 109143 | 5863 | 30 | $0.0060 |
| hha-v0-claude-haiku-5-5-seoul-paperwork-r5 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 6 | 25.4 | 110983 | 6252 | 34 | $0.0063 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWWWWRRRRWWWWWRRRRRR |
| claude-haiku-5-5 | Input tokens | WWWWWRRWRRRRRRWWWRRW |
| claude-haiku-5-5 | Output tokens | WWWRWWRRWWWRWWRRRRRR |
| claude-haiku-5-5 | Tool calls | RWWWRWWWRWRWWRWRRRRR |
| claude-haiku-5-5 | Cost shown by Sentry | WWWWRWRWRWRWWRWRRRRR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
