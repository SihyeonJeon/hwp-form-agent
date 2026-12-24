# Does the second alert point at a wrong cell?

Runs: runs/hhc. Only runs that `form.check.look` marks. The cells it points at are those behind its reasons.

| Version | Wrong runs marked | no file | points at a wrong cell | points only at cells that are right by the key | Cells it points at, all marked runs | of these, wrong | Wrong cells in the marked runs |
|---|---|---|---|---|---|---|---|
| v0 | 14 | 1 | 8 | 5 | 104 | 27 | 79 |
| all3 | 13 | 0 | 8 | 5 | 72 | 14 | 68 |
| fix2 | 12 | 0 | 6 | 6 | 82 | 11 | 59 |
| All | 39 | 1 | 22 | 16 | 258 | 52 | 206 |

| Marked wrong run that points only at right cells | Reasons | Cells it points at | Cells that are wrong |
|---|---|---|---|
| hhc-all3-claude-haiku-5-5-naju-farmhouse-r3 | hint_left | 2,7,2; 2,8,2; 2,9,2 | 0,1,5; 0,12,2; 2,1,2; 2,2,2; 2,3,2 |
| hhc-all3-claude-haiku-5-5-naju-farmhouse-r4 | hint_left | 0,1,5; 2,1,2; 2,2,2; 2,3,2; 2,4,2; 2,5,2; 2,6,2; 2,7,2; 2,8,2; 2,9,2 | 0,12,2 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r3 | hint_left | 4,0,0 | 1,1,1; 1,1,2; 1,1,3; 1,1,4; 1,3,1; 1,3,2; 1,3,3; 1,3,4; 1,5,1 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r4 | hint_left | 4,0,0 | 0,2,1; 1,5,1 |
| hhc-all3-claude-haiku-5-5-seosan-friend-r5 | hint_left | 4,0,0 | 0,2,1; 1,5,1 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r2 | hint_left, text_missing | 0,1,5; 2,1,2; 2,2,2; 2,3,2; 2,4,2; 2,5,2; 2,6,2; 2,7,2; 2,8,2; 2,9,2; 0,3,2 | 0,12,2 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r3 | hint_left | 2,1,2; 2,2,2; 2,3,2; 2,4,2; 2,5,2; 2,6,2; 2,7,2; 2,8,2; 2,9,2 | 0,1,5; 0,12,2 |
| hhc-fix2-claude-haiku-5-5-naju-farmhouse-r4 | hint_left | 0,1,5; 2,1,2; 2,2,2; 2,3,2; 2,4,2; 2,5,2; 2,6,2; 2,7,2; 2,8,2; 2,9,2 | 0,12,2 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r1 | hint_left | 4,0,0 | 1,1,1; 1,1,2; 1,1,3; 1,1,4; 1,3,1; 1,3,2; 1,3,3; 1,3,4 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r3 | hint_left | 4,0,0 | 0,2,1; 1,5,0 |
| hhc-fix2-claude-haiku-5-5-seosan-friend-r5 | hint_left | 4,0,0 | 1,1,1; 1,1,2; 1,1,3; 1,1,4; 1,3,1; 1,3,2; 1,3,3; 1,3,4; 1,5,1; 2,0,0 |
| hhc-v0-claude-haiku-5-5-naju-farmhouse-r1 | hint_left | 2,1,2; 2,2,2; 2,3,2; 2,4,2; 2,5,2; 2,6,2; 2,7,2; 2,8,2; 2,9,2 | 1,1,0 |
| hhc-v0-claude-haiku-5-5-naju-farmhouse-r3 | hint_left | 0,1,5; 2,7,2; 2,8,2; 2,9,2 | 2,1,2; 2,2,2; 2,3,2 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r1 | hint_left | 4,0,0 | 1,1,1; 1,1,2; 1,1,3; 1,1,4; 1,3,1; 1,3,2; 1,3,3; 1,3,4 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r2 | hint_left | 4,0,0 | 1,1,1; 1,1,2; 1,1,3; 1,1,4; 1,3,1; 1,3,2; 1,3,3; 1,3,4 |
| hhc-v0-claude-haiku-5-5-seosan-friend-r5 | hint_left | 4,0,0 | 1,1,1; 1,1,2; 1,1,3; 1,1,4; 1,3,1; 1,3,2; 1,3,3; 1,3,4 |
