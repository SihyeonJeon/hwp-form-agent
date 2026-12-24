# Runs that need a look, against the key

Runs: runs/hhc. Rule: `tracing/look.mjs`.
A wrong run is one that isn't fully right by the key. The last two columns are the first alert rule, `form.check.alert`.

| Set, model, version | Wrong runs marked | Wrong runs missed | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| C, claude-haiku-5-5, all3 | 13 of 14 | 1 | 2 of 6 | 0 of 14 | 0 of 6 |
| C, claude-haiku-5-5, fix2 | 12 of 13 | 1 | 3 of 7 | 0 of 13 | 0 of 7 |
| C, claude-haiku-5-5, v0 | 14 of 15 | 1 | 2 of 5 | 5 of 15 | 1 of 5 |
| All, all3 | 13 of 14 | 1 | 2 of 6 | 0 of 14 | 0 of 6 |
| All, fix2 | 12 of 13 | 1 | 3 of 7 | 0 of 13 | 0 of 7 |
| All, v0 | 14 of 15 | 1 | 2 of 5 | 5 of 15 | 1 of 5 |

Reasons, one run can have several. On wrong runs: hint left 38, text missing 12, sign empty 4, no file 1. On right runs: hint left 7.

## By form, all versions together

| Form | Runs | Wrong runs marked | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| `gangjin-startup` | 15 | 15 of 15 | no such run | 0 of 15 | no such run |
| `naju-farmhouse` | 15 | 11 of 11 | 4 of 4 | 0 of 11 | 0 of 4 |
| `nonsan-foodtruck` | 15 | 1 of 4 | 0 of 11 | 1 of 4 | 0 of 11 |
| `seosan-friend` | 15 | 12 of 12 | 3 of 3 | 4 of 12 | 1 of 3 |
