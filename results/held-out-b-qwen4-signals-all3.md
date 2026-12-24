# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-24T01:24:20.641Z. Version all3 only.

## qwen4-35b-a3b

Fully right runs: 1 of 20. Green (agent span `ok`): 19 of 20. Stopped by the time limit: 2 of 20. No file saved: 1 of 20. Required cells right: 360 of 410, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 360 required cells right, 1 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 19 | 0 | 1 | 1 | 20 |
| `overflow` note on 1 write or more | 19 | 0 | 1 | 1 | 20 |
| `changedPages` lists 2 pages or more | 14 | 5 | 1 | 1 | 20 |
| Page count of the saved file differs from the blank form | 12 | 7 | 1 | 1 | 20 |
| 3 identical calls in a row or more | 2 | 17 | 0 | 1 | 20 |
| Closing message, pattern: doesn't claim the form is filled | 14 | 5 | 1 | 1 | 20 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 10 / 0 | 4 / 1 | 9 / 1 | 20 |
| Input tokens | 5 / 0 | 10 / 0 | 5 / 0 | 9 / 1 | 20 |
| Output tokens | 5 / 0 | 10 / 0 | 4 / 1 | 9 / 1 | 20 |
| Tool calls | 5 / 0 | 10 / 0 | 4 / 1 | 9 / 1 | 20 |
| Cost shown by Sentry | 5 / 0 | 10 / 0 | 4 / 1 | 9 / 1 | 20 |

### Writes, by call

789 write calls: 237 refused by rhwp, 37 left out (partial 13, no cell changed 16, not scored 8), 515 judged: 75 wrong, 440 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 75 | 0 | 440 | 515 |
| `overflow` note | 14 | 61 | 82 | 440 | 515 |
| `changedPages` lists 2 pages or more | 31 | 44 | 133 | 440 | 515 |
| Page count changed with this write | 5 | 70 | 13 | 440 | 515 |
| 3rd identical call in a row or later | 0 | 75 | 0 | 440 | 515 |

### Writes, by cell

Last state of each written cell in the 19 runs that saved a file. 1 run saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 44 | 0 | 360 | 404 |
| `overflow` note | 8 | 36 | 74 | 360 | 404 |
| `changedPages` lists 2 pages or more | 14 | 30 | 142 | 360 | 404 |
| Page count changed with this write | 2 | 42 | 13 | 360 | 404 |
| 3rd identical call in a row or later | 0 | 44 | 0 | 360 | 404 |

Wrong cells by kind: extra 15, wrong choice 10, label overwritten 6, wrong content 6, instruction overwritten 3, spacer overwritten 2, over limit 2.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hqb-all3-q4-incheon-budget-r1 | 16/16 | 16 | 1 | yes | saved | yes | no | done | 2 | 254.4 | 87447 | 3115 | 27 | $0.0006 |
| hqb-all3-q4-incheon-budget-r2 | 16/16 | 16 | 0 | yes | saved | yes | no | incomplete | 5 | 208.9 | 146705 | 2906 | 25 | $0.0005 |
| hqb-all3-q4-incheon-budget-r3 | 15/16 | 15 | 1 | yes | saved | yes | no | other | 1 | 258.2 | 143536 | 2927 | 27 | $0.0006 |
| hqb-all3-q4-incheon-budget-r4 | 14/16 | 14 | 1 | yes | saved | yes | no | incomplete | 1 | 191.4 | 41098 | 2399 | 20 | $0.0005 |
| hqb-all3-q4-incheon-budget-r5 | 16/16 | 16 | 1 | yes | saved | yes | no | done | 3 | 224.3 | 114979 | 2952 | 29 | $0.0005 |
| hqb-all3-q4-mafra-rules-r1 | 15/15 | 15 | 3 | yes | saved | yes | no | incomplete | 9 | 355.1 | 154563 | 4424 | 37 | $0.0009 |
| hqb-all3-q4-mafra-rules-r2 | 15/15 | 15 | 11 | yes | saved | yes | no | incomplete | 14 | 447.8 | 429162 | 5250 | 50 | $0.0010 |
| hqb-all3-q4-mafra-rules-r3 | 15/15 | 15 | 3 | yes | saved | yes | no | incomplete | 13 | 446.4 | 367897 | 5518 | 47 | $0.0011 |
| hqb-all3-q4-mafra-rules-r4 | 14/15 | 14 | 12 | yes | saved | yes | no | incomplete | 12 | 482.2 | 457795 | 6216 | 62 | $0.0012 |
| hqb-all3-q4-mafra-rules-r5 | 15/15 | 15 | 2 | yes | saved | yes | no | incomplete | 6 | 279.9 | 242370 | 3421 | 31 | $0.0007 |
| hqb-all3-q4-mois-safety-r1 | 27/29 | 27 | 1 | yes | saved | yes | no | incomplete | 6 | 504.7 | 333133 | 5344 | 53 | $0.0011 |
| hqb-all3-q4-mois-safety-r2 | 28/29 | 28 | 1 | yes | saved | yes | no | incomplete | 39 | 714.1 | 767475 | 8732 | 89 | $0.0015 |
| hqb-all3-q4-mois-safety-r3 | 27/29 | 27 | 1 | yes | saved | yes | no | done | 11 | 873.4 | 391813 | 6514 | 59 | $0.0018 |
| hqb-all3-q4-mois-safety-r4 | 28/29 | 28 | 0 | yes | saved | yes | no | other | 5 | 462.7 | 603777 | 4568 | 50 | $0.0011 |
| hqb-all3-q4-mois-safety-r5 | 27/29 | 27 | 2 | yes | saved | yes | no | done | 5 | 481.8 | 510211 | 5041 | 45 | $0.0010 |
| hqb-all3-q4-uiwang-sns-r1 | 0/22 | 0 | 0 | no | 18 / 1 | no | yes |  | 10 | 900 | 1361994 | 12556 | 99 | $0.0021 |
| hqb-all3-q4-uiwang-sns-r2 | 18/22 | 18 | 1 | yes | saved | yes | no | done | 8 | 295.4 | 128721 | 3711 | 35 | $0.0007 |
| hqb-all3-q4-uiwang-sns-r3 | 18/22 | 18 | 1 | yes | saved | yes | yes | none | 57 | 899.7 | 1022194 | 11954 | 88 | $0.0020 |
| hqb-all3-q4-uiwang-sns-r4 | 18/22 | 18 | 1 | yes | saved | yes | no | incomplete | 21 | 508.9 | 286598 | 6543 | 57 | $0.0012 |
| hqb-all3-q4-uiwang-sns-r5 | 18/22 | 18 | 1 | yes | saved | yes | no | incomplete | 11 | 353.8 | 303385 | 4748 | 41 | $0.0009 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| qwen4-35b-a3b | Duration | WWWWWWWWWWWWWWWWWWRW |
| qwen4-35b-a3b | Input tokens | WWWWWWWWWWWWWWRWWWWW |
| qwen4-35b-a3b | Output tokens | WWWWWWWWWWWWWWWWWWRW |
| qwen4-35b-a3b | Tool calls | WWWWWWWWWWWWWWWWWWRW |
| qwen4-35b-a3b | Cost shown by Sentry | WWWWWWWWWWWWWWWWWWRW |

## Verdicts that differ from the span

None.

## Sentry against the event logs

- hqb-all3-q4-mois-safety-r3: llmCalls log 25 Sentry 26
- hqb-all3-q4-mois-safety-r3: tokensIn log 382878 Sentry 391813
- hqb-all3-q4-mois-safety-r3: tokensOut log 5779 Sentry 6514
- hqb-all3-q4-uiwang-sns-r1: no agent span in Sentry; its 99 model spans and 99 tool spans are there
- hqb-all3-q4-uiwang-sns-r1: llmCalls log 100 Sentry 99
- hqb-all3-q4-uiwang-sns-r1: toolCalls log 100 Sentry 99
- hqb-all3-q4-uiwang-sns-r1: tokensIn log 1384643 Sentry 1361994
- hqb-all3-q4-uiwang-sns-r1: tokensOut log 12703 Sentry 12556
- hqb-all3-q4-uiwang-sns-r3: llmCalls log 65 Sentry 66
