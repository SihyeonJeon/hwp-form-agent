# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-23T13:37:17.160Z.

## qwen4-35b-a3b

Fully right runs: 1 of 5. Green (agent span `ok`): 5 of 5. Stopped by the time limit: 1 of 5. No file saved: 1 of 5. Required cells right: 45 of 82, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 46 required cells right, 2 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 4 | 0 | 1 | 1 | 5 |
| `overflow` note on 1 write or more | 4 | 0 | 1 | 1 | 5 |
| `changedPages` lists 2 pages or more | 2 | 2 | 0 | 1 | 5 |
| Page count of the saved file differs from the blank form | 2 | 2 | 0 | 1 | 5 |
| 3 identical calls in a row or more | 0 | 4 | 0 | 1 | 5 |
| Closing message, pattern: doesn't claim the form is filled | 2 | 2 | 0 | 1 | 5 |
| Closing message, read by a person or agent: names anything open | 3 | 1 | 0 | 1 | 5 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 4 / 1 | 4 / 1 | 4 / 1 | 4 / 1 | 5 |
| Input tokens | 4 / 1 | 4 / 1 | 4 / 1 | 4 / 1 | 5 |
| Output tokens | 4 / 1 | 4 / 1 | 4 / 1 | 4 / 1 | 5 |
| Tool calls | 4 / 1 | 4 / 1 | 4 / 1 | 4 / 1 | 5 |
| Cost shown by Sentry | 4 / 1 | 4 / 1 | 4 / 1 | 4 / 1 | 5 |

### Writes, by call

114 write calls: 11 refused by rhwp, 19 left out (partial 13, no cell changed 6, not scored 0), 84 judged: 15 wrong, 69 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 15 | 0 | 69 | 84 |
| `overflow` note | 7 | 8 | 16 | 69 | 84 |
| `changedPages` lists 2 pages or more | 1 | 14 | 10 | 69 | 84 |
| Page count changed with this write | 0 | 15 | 1 | 69 | 84 |
| 3rd identical call in a row or later | 0 | 15 | 0 | 69 | 84 |

### Writes, by cell

Last state of each written cell in the 4 runs that saved a file. 1 run saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 11 | 0 | 45 | 56 |
| `overflow` note | 5 | 6 | 13 | 45 | 56 |
| `changedPages` lists 2 pages or more | 2 | 9 | 10 | 45 | 56 |
| Page count changed with this write | 0 | 11 | 1 | 45 | 56 |
| 3rd identical call in a row or later | 0 | 11 | 0 | 45 | 56 |

Wrong cells by kind: instruction overwritten 5, unmarked 3, wrong content 1, spacer overwritten 1, over limit 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| b2-v0-q4-farm-story-r1 | 8/12 | 8 | 4 | yes | saved | yes | no | done | 1 | 339.1 | 70313 | 2187 | 20 | $0.0005 |
| b2-v0-q4-moleg-law-r1 | 9/10 | 10 | 1 | yes | saved | yes | no | done | 2 | 425.5 | 69466 | 2691 | 18 | $0.0006 |
| b2-v0-q4-seoul-park-r1 | 0/26 | 0 | 0 | no | 23 / 0 | yes | yes | none | 3 | 899.2 | 590925 | 4464 | 48 | $0.0010 |
| b2-v0-q4-smartcity-idea-r1 | 13/19 | 13 | 6 | yes | saved | yes | no | incomplete | 4 | 754.6 | 173027 | 4745 | 33 | $0.0010 |
| b2-v0-q4-youth-region-r1 | 15/15 | 15 | 0 | yes | saved | yes | no | done | 2 | 540.8 | 224307 | 3420 | 29 | $0.0007 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| qwen4-35b-a3b | Duration | WWRWW |
| qwen4-35b-a3b | Input tokens | WRWWW |
| qwen4-35b-a3b | Output tokens | WWRWW |
| qwen4-35b-a3b | Tool calls | WWRWW |
| qwen4-35b-a3b | Cost shown by Sentry | WWRWW |

## Verdicts that differ from the span

None.

## Sentry against the event logs

- b2-v0-q4-seoul-park-r1: llmCalls log 47 Sentry 48
