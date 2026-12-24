# Runs that need a look, against the key

Runs: runs/gq. Rule: `tracing/look.mjs`.
A wrong run is one that isn't fully right by the key. The last two columns are the first alert rule, `form.check.alert`.

| Set, model, version | Wrong runs marked | Wrong runs missed | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| B, qwen4-35b-a3b, fix2 | 3 of 3 | 0 | 0 of 2 | 0 of 3 | 0 of 2 |
| All, fix2 | 3 of 3 | 0 | 0 of 2 | 0 of 3 | 0 of 2 |

Reasons, one run can have several. On wrong runs: hint left 3, text missing 1. On right runs: none.

## By form, all versions together

| Form | Runs | Wrong runs marked | Right runs marked | First rule: wrong runs marked | First rule: right runs marked |
|---|---|---|---|---|---|
| `uiwang-sns` | 5 | 3 of 3 | 0 of 2 | 0 of 3 | 0 of 2 |
