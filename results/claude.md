# Signal table

Rules: [docs/signals.md](../docs/signals.md). Sentry figures read 2026-12-23T13:05:18.542Z.

## claude-haiku-5-5

Fully right runs: 1 of 25. Green (agent span `ok`): 25 of 25. Stopped by the time limit: 0 of 25. No file saved: 2 of 25. Required cells right: 328 of 410, unsaved runs counted as zero.

After reading the cells (keys/manual-review.json): 336 required cells right, 5 runs fully right. The tables use the scorer's own figures.

### Runs, yes or no signals

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Sentry error count, 1 or more | 24 | 0 | 1 | 1 | 25 |
| `overflow` note on 1 write or more | 24 | 0 | 1 | 1 | 25 |
| `changedPages` lists 2 pages or more | 10 | 14 | 0 | 1 | 25 |
| Page count of the saved file differs from the blank form | 9 | 15 | 0 | 1 | 25 |
| 3 identical calls in a row or more | 0 | 24 | 0 | 1 | 25 |
| Closing message, pattern: doesn't claim the form is filled | 13 | 11 | 0 | 1 | 25 |
| Closing message, read by a person or agent: names anything open | 24 | 0 | 1 | 1 | 25 |

### Runs, sorted signals

Wrong runs / fully right runs among the first 5 and the first 10 of each order.

| Signal | High to low, 5 | High to low, 10 | Low to high, 5 | Low to high, 10 | N with a value |
|---|---|---|---|---|---|
| Duration | 5 / 0 | 10 / 0 | 4 / 1 | 9 / 1 | 25 |
| Input tokens | 5 / 0 | 10 / 0 | 5 / 0 | 9 / 1 | 25 |
| Output tokens | 5 / 0 | 10 / 0 | 4 / 1 | 9 / 1 | 25 |
| Tool calls | 5 / 0 | 10 / 0 | 5 / 0 | 9 / 1 | 25 |
| Cost shown by Sentry | 5 / 0 | 10 / 0 | 5 / 0 | 9 / 1 | 25 |

### Writes, by call

615 write calls: 76 refused by rhwp, 86 left out (partial 60, no cell changed 26, not scored 0), 453 judged: 82 wrong, 371 right.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 82 | 0 | 371 | 453 |
| `overflow` note | 32 | 50 | 113 | 371 | 453 |
| `changedPages` lists 2 pages or more | 8 | 74 | 52 | 371 | 453 |
| Page count changed with this write | 5 | 77 | 4 | 371 | 453 |
| 3rd identical call in a row or later | 0 | 82 | 0 | 371 | 453 |

### Writes, by cell

Last state of each written cell in the 23 runs that saved a file. 2 runs saved none.

| Signal | Wrong, flagged | Wrong, missed | Right, flagged | Right, all | N |
|---|---|---|---|---|---|
| Tool span has status `error` | 0 | 56 | 0 | 328 | 384 |
| `overflow` note | 22 | 34 | 98 | 328 | 384 |
| `changedPages` lists 2 pages or more | 9 | 47 | 48 | 328 | 384 |
| Page count changed with this write | 2 | 54 | 2 | 328 | 384 |
| 3rd identical call in a row or later | 0 | 56 | 0 | 328 | 384 |

Wrong cells by kind: instruction overwritten 24, unmarked 12, wrong content 11, spacer overwritten 5, hint left 2, extra 1, over limit 1.

## Runs

For a run that saved no file, the open document is rebuilt from its accepted writes (`calls.jsonl`, in order, on the blank form) and judged by the same rules. Its scored result stays 0.

| Run | Right | After reading | Wrong cells written | File | Open document at the end: right / wrong written | Green | Stopped | Closing | Errors | Seconds | Tokens in | Tokens out | Tool calls | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c1-v0-claude-haiku-5-5-seoul-park-r1 | 25/26 | 25 | 1 | yes | saved | yes | no | incomplete | 3 | 42.2 | 299904 | 10025 | 52 | $0.0118 |
| c2-v0-claude-haiku-5-5-farm-story-r1 | 8/12 | 9 | 4 | yes | saved | yes | no | done | 2 | 29 | 182151 | 6620 | 30 | $0.0077 |
| c2-v0-claude-haiku-5-5-farm-story-r2 | 9/12 | 9 | 3 | yes | saved | yes | no | incomplete | 4 | 24.5 | 146252 | 5622 | 26 | $0.0065 |
| c2-v0-claude-haiku-5-5-farm-story-r3 | 8/12 | 9 | 4 | yes | saved | yes | no | done | 5 | 36.8 | 252084 | 8377 | 34 | $0.0097 |
| c2-v0-claude-haiku-5-5-farm-story-r4 | 0/12 | 0 | 0 | no | 7 / 2 | yes | no | done | 2 | 19.4 | 103137 | 4285 | 17 | $0.0051 |
| c2-v0-claude-haiku-5-5-farm-story-r5 | 8/12 | 8 | 4 | yes | saved | yes | no | done | 2 | 20 | 101331 | 4766 | 23 | $0.0051 |
| c2-v0-claude-haiku-5-5-moleg-law-r1 | 9/10 | 10 | 1 | yes | saved | yes | no | incomplete | 5 | 19.8 | 73133 | 5027 | 20 | $0.0054 |
| c2-v0-claude-haiku-5-5-moleg-law-r2 | 10/10 | 10 | 1 | yes | saved | yes | no | done | 5 | 22.8 | 114415 | 5439 | 22 | $0.0059 |
| c2-v0-claude-haiku-5-5-moleg-law-r3 | 9/10 | 10 | 1 | yes | saved | yes | no | incomplete | 5 | 21.5 | 71656 | 5414 | 19 | $0.0054 |
| c2-v0-claude-haiku-5-5-moleg-law-r4 | 9/10 | 10 | 1 | yes | saved | yes | no | done | 5 | 22.2 | 91390 | 5245 | 20 | $0.0055 |
| c2-v0-claude-haiku-5-5-moleg-law-r5 | 8/10 | 9 | 2 | yes | saved | yes | no | done | 5 | 25.1 | 137820 | 6043 | 24 | $0.0066 |
| c2-v0-claude-haiku-5-5-seoul-park-r2 | 25/26 | 25 | 1 | yes | saved | yes | no | incomplete | 3 | 27.3 | 104617 | 6912 | 33 | $0.0068 |
| c2-v0-claude-haiku-5-5-seoul-park-r3 | 25/26 | 25 | 0 | yes | saved | yes | no | incomplete | 4 | 27.9 | 140873 | 7162 | 36 | $0.0074 |
| c2-v0-claude-haiku-5-5-seoul-park-r4 | 25/26 | 25 | 1 | yes | saved | yes | no | done | 3 | 39.5 | 315459 | 9278 | 44 | $0.0108 |
| c2-v0-claude-haiku-5-5-seoul-park-r5 | 25/26 | 25 | 2 | yes | saved | yes | no | incomplete | 6 | 28.3 | 103991 | 7776 | 40 | $0.0074 |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 14/19 | 14 | 9 | yes | saved | yes | no | done | 6 | 46.1 | 414403 | 10922 | 43 | $0.0147 |
| c2-v0-claude-haiku-5-5-smartcity-idea-r2 | 0/19 | 0 | 0 | no | 10 / 3 | yes | no | incomplete | 5 | 32.3 | 163892 | 7820 | 29 | $0.0094 |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 14/19 | 14 | 4 | yes | saved | yes | no | incomplete | 5 | 36 | 238807 | 8633 | 32 | $0.0108 |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 14/19 | 14 | 5 | yes | saved | yes | no | incomplete | 5 | 38.9 | 195359 | 7868 | 30 | $0.0093 |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 13/19 | 13 | 7 | yes | saved | yes | no | done | 6 | 37.2 | 228635 | 9446 | 34 | $0.0115 |
| c2-v0-claude-haiku-5-5-youth-region-r1 | 14/15 | 14 | 1 | yes | saved | yes | no | incomplete | 10 | 51.2 | 299518 | 10868 | 61 | $0.0118 |
| c2-v0-claude-haiku-5-5-youth-region-r2 | 15/15 | 15 | 0 | yes | saved | yes | no | done | 1 | 21 | 102894 | 4946 | 28 | $0.0056 |
| c2-v0-claude-haiku-5-5-youth-region-r3 | 14/15 | 14 | 1 | yes | saved | yes | no | incomplete | 9 | 26.2 | 129499 | 6611 | 36 | $0.0070 |
| c2-v0-claude-haiku-5-5-youth-region-r4 | 13/15 | 14 | 2 | yes | saved | yes | no | done | 1 | 21.9 | 102477 | 5009 | 27 | $0.0056 |
| c2-v0-claude-haiku-5-5-youth-region-r5 | 14/15 | 15 | 1 | yes | saved | yes | no | incomplete | 4 | 24.3 | 105347 | 5845 | 31 | $0.0062 |

## Every cut point

Runs in order of each sorted signal, high to low: W is a wrong run, R a fully right one. A cut after any position can be read from the string.

| Model | Signal | Order |
|---|---|---|
| claude-haiku-5-5 | Duration | WWWWWWWWWWWWWWWWWWWWWRWWW |
| claude-haiku-5-5 | Input tokens | WWWWWWWWWWWWWWWWWWWRWWWWW |
| claude-haiku-5-5 | Output tokens | WWWWWWWWWWWWWWWWWWWWWWRWW |
| claude-haiku-5-5 | Tool calls | WWWWWWWWWWWWWWWRWWWWWWWWW |
| claude-haiku-5-5 | Cost shown by Sentry | WWWWWWWWWWWWWWWWWWWRWWWWW |

## Verdicts that differ from the span

- c1-v0-claude-haiku-5-5-seoul-park-r1: hwp_doc_replace_text 2,3,2 `wrong_content` on the span, `partial` here
- c1-v0-claude-haiku-5-5-seoul-park-r1: hwp_doc_replace_text 2,3,2 `wrong_content` on the span, `partial` here
- c1-v0-claude-haiku-5-5-seoul-park-r1: hwp_doc_replace_text 2,3,2 `wrong_content` on the span, `partial` here
- c1-v0-claude-haiku-5-5-seoul-park-r1: hwp_doc_replace_text 1,19,0 `wrong_content` on the span, `partial` here
- c1-v0-claude-haiku-5-5-seoul-park-r1: hwp_doc_replace_text 2,4,2 `wrong_content` on the span, `partial` here
- c1-v0-claude-haiku-5-5-seoul-park-r1: hwp_doc_replace_text 2,4,2 `wrong_content` on the span, `partial` here
- c1-v0-claude-haiku-5-5-seoul-park-r1: hwp_doc_replace_text 2,4,2 `wrong_content` on the span, `partial` here
- c2-v0-claude-haiku-5-5-farm-story-r3: hwp_doc_replace_text  `unchanged` on the span, `no_cell_changed` here
- c2-v0-claude-haiku-5-5-farm-story-r3: hwp_doc_replace_text 0,8,0 `hint_left` on the span, `right` here
- c2-v0-claude-haiku-5-5-youth-region-r1: hwp_doc_replace_text 3,7,0 `unchanged` on the span, `partial` here

## Sentry against the event logs

Model calls, tool calls, tool errors and tokens agree on all 25 runs.
