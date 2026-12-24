# Runs that need a look, against the key

Runs: runs/g1. Rule: `tracing/look.mjs`.
A wrong run is one that isn't fully right by the key. The last two columns are the first alert rule, `form.check.alert`.

| Set, model, version | Wrong runs marked | Wrong runs missed | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| development, claude-haiku-5-5, fix2a | 8 of 10 | 2 | 2 of 15 | 0 of 10 | 0 of 15 |
| A, claude-haiku-5-5, fix2a | 4 of 7 | 3 | 2 of 13 | 0 of 7 | 0 of 13 |
| B, claude-haiku-5-5, fix2a | 10 of 17 | 7 | 2 of 3 | 0 of 17 | 0 of 3 |
| development, claude-haiku-5-5, fix2b | 11 of 13 | 2 | 0 of 12 | 2 of 13 | 0 of 12 |
| A, claude-haiku-5-5, fix2b | 5 of 8 | 3 | 1 of 12 | 0 of 8 | 0 of 12 |
| B, claude-haiku-5-5, fix2b | 10 of 17 | 7 | 3 of 3 | 2 of 17 | 3 of 3 |
| All, fix2a | 22 of 34 | 12 | 6 of 31 | 0 of 34 | 0 of 31 |
| All, fix2b | 26 of 38 | 12 | 4 of 27 | 4 of 38 | 3 of 27 |

Reasons, one run can have several. On wrong runs: hint left 33, text missing 13, sign empty 16, no file 1. On right runs: hint left 4, text missing 8.

## By form, all versions together

| Form | Runs | Wrong runs marked | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| `farm-story` | 10 | no such run | 0 of 10 | no such run | 0 of 10 |
| `guri-policy` | 10 | 5 of 8 | 2 of 2 | 0 of 8 | 0 of 2 |
| `heritage` | 10 | 4 of 5 | 1 of 5 | 0 of 5 | 0 of 5 |
| `incheon-budget` | 10 | 0 of 10 | no such run | 0 of 10 | no such run |
| `mafra-rules` | 10 | 10 of 10 | no such run | 0 of 10 | no such run |
| `mois-safety` | 10 | 8 of 10 | no such run | 0 of 10 | no such run |
| `moleg-law` | 10 | 1 of 1 | 1 of 9 | 0 of 1 | 0 of 9 |
| `procurement` | 10 | no such run | 0 of 10 | no such run | 0 of 10 |
| `seoul-paperwork` | 10 | 0 of 2 | 0 of 8 | 0 of 2 | 0 of 8 |
| `seoul-park` | 10 | 4 of 7 | 0 of 3 | 1 of 7 | 0 of 3 |
| `smartcity-idea` | 10 | 8 of 9 | 1 of 1 | 1 of 9 | 0 of 1 |
| `uiwang-sns` | 10 | 2 of 4 | 5 of 6 | 2 of 4 | 3 of 6 |
| `youth-region` | 10 | 6 of 6 | 0 of 4 | 0 of 6 | 0 of 4 |
