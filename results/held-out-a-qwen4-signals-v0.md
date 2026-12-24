# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-24T01:23:57.746Z. Version v0 only.

## qwen4-35b-a3b

Fully right runs: 11 of 20. Green (agent span `ok`): 20 of 20. Stopped by the time limit: 0 of 20. No file saved: 0 of 20. Required cells right: 243 of 250, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 243 required cells right, 11 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 4 | 5 | 11 | 11 | 20 |
| `overflow` note on 1 write or more | 9 | 0 | 11 | 11 | 20 |
| `changedPages` lists 2 pages or more | 0 | 9 | 4 | 11 | 20 |
| Page count of the saved file differs from the blank form | 1 | 8 | 4 | 11 | 20 |
| 3 identical calls in a row or more | 0 | 9 | 0 | 11 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 0 | 9 | 2 | 11 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 1 / 4 | 4 / 6 | 3 / 2 | 5 / 5 | 20 |
| Input tokens | 2 / 3 | 3 / 7 | 4 / 1 | 6 / 4 | 20 |
| Output tokens | 1 / 4 | 5 / 5 | 3 / 2 | 4 / 6 | 20 |
| Tool calls | 1 / 4 | 4 / 6 | 2 / 3 | 5 / 5 | 20 |
| Cost shown by Sentry | 1 / 4 | 4 / 6 | 3 / 2 | 5 / 5 | 20 |

### Writes, by call

415 write calls: 31 refused by rhwp, 92 left out (partial 29, no cell changed 35, not scored 28), 292 judged: 13 wrong, 279 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 13 | 0 | 279 | 292 |
| `overflow` note | 3 | 10 | 122 | 279 | 292 |
| `changedPages` lists 2 pages or more | 0 | 13 | 0 | 279 | 292 |
| Page count changed with this write | 0 | 13 | 0 | 279 | 292 |
| 3rd identical call in a row or later | 0 | 13 | 0 | 279 | 292 |

### Writes, by cell

Last state of each written cell in the 20 runs that saved a file. 0 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 11 | 0 | 243 | 254 |
| `overflow` note | 2 | 9 | 106 | 243 | 254 |
| `changedPages` lists 2 pages or more | 0 | 11 | 0 | 243 | 254 |
| Page count changed with this write | 0 | 11 | 0 | 243 | 254 |
| 3rd identical call in a row or later | 0 | 11 | 0 | 243 | 254 |

Wrong cells by kind: extra 8, wrong content 2, reserved overwritten 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hqa-v0-q4-guri-policy-r1 | 15/15 | 15 | 2 | yes | saved | yes | no | done | 1 | 342.4 | 115612 | 3477 | 32 | $0.0007 |
| hqa-v0-q4-guri-policy-r2 | 15/15 | 15 | 1 | yes | saved | yes | no | done | 3 | 487.4 | 263352 | 5944 | 60 | $0.0012 |
| hqa-v0-q4-guri-policy-r3 | 13/15 | 13 | 7 | yes | saved | yes | no | done | 1 | 276.4 | 103320 | 3364 | 30 | $0.0007 |
| hqa-v0-q4-guri-policy-r4 | 15/15 | 15 | 0 | yes | saved | yes | no | done | 4 | 373.5 | 160388 | 4230 | 35 | $0.0009 |
| hqa-v0-q4-guri-policy-r5 | 15/15 | 15 | 1 | yes | saved | yes | no | done | 1 | 310.2 | 279572 | 3280 | 31 | $0.0007 |
| hqa-v0-q4-heritage-r1 | 12/13 | 12 | 0 | yes | saved | yes | no | done | 0 | 200.1 | 99601 | 1737 | 17 | $0.0004 |
| hqa-v0-q4-heritage-r2 | 12/13 | 12 | 0 | yes | saved | yes | no | done | 0 | 158.8 | 39210 | 1678 | 17 | $0.0004 |
| hqa-v0-q4-heritage-r3 | 12/13 | 12 | 0 | yes | saved | yes | no | done | 0 | 166.8 | 47679 | 1826 | 17 | $0.0004 |
| hqa-v0-q4-heritage-r4 | 12/13 | 12 | 0 | yes | saved | yes | no | done | 0 | 251.4 | 70741 | 3082 | 30 | $0.0006 |
| hqa-v0-q4-heritage-r5 | 12/13 | 12 | 0 | yes | saved | yes | no | done | 0 | 171.2 | 53012 | 1898 | 17 | $0.0004 |
| hqa-v0-q4-procurement-r1 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 1 | 232.9 | 71571 | 1773 | 15 | $0.0004 |
| hqa-v0-q4-procurement-r2 | 8/8 | 8 | 0 | yes | saved | yes | no | incomplete | 2 | 211 | 98590 | 2228 | 20 | $0.0005 |
| hqa-v0-q4-procurement-r3 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 1 | 144.2 | 47725 | 1625 | 13 | $0.0003 |
| hqa-v0-q4-procurement-r4 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 2 | 208.2 | 103696 | 1991 | 19 | $0.0005 |
| hqa-v0-q4-procurement-r5 | 8/8 | 8 | 0 | yes | saved | yes | no | done | 1 | 193.2 | 77426 | 1833 | 16 | $0.0004 |
| hqa-v0-q4-seoul-paperwork-r1 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 4 | 495.3 | 854595 | 4820 | 60 | $0.0011 |
| hqa-v0-q4-seoul-paperwork-r2 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 5 | 346.3 | 226946 | 4413 | 40 | $0.0009 |
| hqa-v0-q4-seoul-paperwork-r3 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 3 | 277.8 | 132812 | 3325 | 31 | $0.0007 |
| hqa-v0-q4-seoul-paperwork-r4 | 14/14 | 14 | 0 | yes | saved | yes | no | done | 3 | 357.8 | 257674 | 3551 | 37 | $0.0008 |
| hqa-v0-q4-seoul-paperwork-r5 | 14/14 | 14 | 0 | yes | saved | yes | no | incomplete | 2 | 318.9 | 284405 | 3013 | 31 | $0.0007 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| qwen4-35b-a3b | Duration | RWRRRWRWRWWRRRWRWWWR |
| qwen4-35b-a3b | Input tokens | RRWWRRRRWRWWRRRWWRWW |
| qwen4-35b-a3b | Output tokens | WRRRRWWRWWRRRWRWRWWR |
| qwen4-35b-a3b | Tool calls | WRRRRWWRRWWRRWWWWRRR |
| qwen4-35b-a3b | Cost shown by Sentry | WRRRRWRWWRWRRRWRWWWR |

## Verdicts that differ from the span

None.

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 20 runs.
