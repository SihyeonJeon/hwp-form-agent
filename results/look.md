# Runs that need a look, against the key

Runs: runs/hqb,runs/hqa,runs/hhb,runs/hha. Rule: `tracing/look.mjs`. The rule was written from these runs, so its figures here are fitted.
A wrong run is one that isn't fully right by the key. The last two columns are the first alert rule, `form.check.alert`.

| Set, model, version | Wrong runs marked | Wrong runs missed | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| B, qwen4-35b-a3b, all3 | 17 of 19 | 2 | 1 of 1 | 2 of 19 | 0 of 1 |
| B, qwen4-35b-a3b, v0 | 12 of 14 | 2 | 5 of 6 | 8 of 14 | 1 of 6 |
| A, qwen4-35b-a3b, all3 | 6 of 9 | 3 | 0 of 11 | 0 of 9 | 0 of 11 |
| A, qwen4-35b-a3b, v0 | 9 of 9 | 0 | 2 of 11 | 0 of 9 | 0 of 11 |
| B, claude-haiku-5-5, all3 | 15 of 20 | 5 | 0 of 0 | 0 of 20 | 0 of 0 |
| B, claude-haiku-5-5, v0 | 14 of 15 | 1 | 3 of 5 | 5 of 15 | 3 of 5 |
| A, claude-haiku-5-5, all3 | 4 of 4 | 0 | 3 of 16 | 0 of 4 | 0 of 16 |
| A, claude-haiku-5-5, v0 | 9 of 10 | 1 | 0 of 10 | 0 of 10 | 0 of 10 |
| All, all3 | 42 of 52 | 10 | 4 of 28 | 2 of 52 | 0 of 28 |
| All, v0 | 44 of 48 | 4 | 10 of 32 | 13 of 48 | 4 of 32 |

Reasons, one run can have several. On wrong runs: hint left 60, text missing 21, sign empty 27, no file 3, time limit 2, output limit 2. On right runs: hint left 13, text missing 4.

## By form, all versions together

| Form | Runs | Wrong runs marked | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| `guri-policy` | 20 | 15 of 16 | 4 of 4 | 0 of 16 | 0 of 4 |
| `heritage` | 20 | 10 of 10 | 0 of 10 | 0 of 10 | 0 of 10 |
| `incheon-budget` | 20 | 6 of 13 | 7 of 7 | 0 of 13 | 0 of 7 |
| `mafra-rules` | 20 | 18 of 19 | 1 of 1 | 2 of 19 | 0 of 1 |
| `mois-safety` | 20 | 20 of 20 | no such run | 5 of 20 | no such run |
| `procurement` | 20 | no such run | 0 of 20 | no such run | 0 of 20 |
| `seoul-paperwork` | 20 | 3 of 6 | 1 of 14 | 0 of 6 | 0 of 14 |
| `uiwang-sns` | 20 | 14 of 16 | 1 of 4 | 8 of 16 | 4 of 4 |
