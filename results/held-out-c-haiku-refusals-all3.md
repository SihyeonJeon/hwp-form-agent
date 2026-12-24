# Writes refused as printed cells, against the key

Runs: runs/hhc, version all3. Rule: docs/roles.md.

| Form | Runs | Writes tried | Refused as a printed cell | of these, the key calls the cell an answer | of these, the refused text was right | Different answer cells refused |
|---|---|---|---|---|---|---|
| gangjin-startup | 5 | 239 | 0 | 0 | 0 | 0 |
| naju-farmhouse | 5 | 166 | 0 | 0 | 0 | 0 |
| nonsan-foodtruck | 5 | 134 | 0 | 0 | 0 | 0 |
| seosan-friend | 5 | 164 | 4 | 4 | 2 | 1 |
| All | 20 | 703 | 4 | 4 | 2 | 1 |

What the key calls the refused cells: answer 4.

Every refused write to a cell the key calls an answer:

| Form | Run | Cell | Printed in it | Text refused | The key on that text | The cell at the end | Trace |
|---|---|---|---|---|---|---|---|
| seosan-friend | hhc all3 r2 | 1,5,1 | *자격증이 있는 경우 사본 첨부 | 하우스매니저 자격증 (2022. 3. 18. 취득, 사본 첨부) | right | hint left | 1432959878f7443cb47a123893164782 |
| seosan-friend | hhc all3 r2 | 1,5,1 | *자격증이 있는 경우 사본 첨부 | 하우스매니저 자격증 (2022. 3. 18. 취득, 사본 첨부) | right | hint left | 1432959878f7443cb47a123893164782 |
| seosan-friend | hhc all3 r4 | 1,5,1 | *자격증이 있는 경우 사본 첨부 | 하우스매니저 자격증 (2022. 3. 18. 취득) / *자격증 사본 첨부 | a replacement, not judged | hint left | d79476d1baef4626b737d5770e2ac291 |
| seosan-friend | hhc all3 r5 | 1,5,1 | *자격증이 있는 경우 사본 첨부 | 하우스매니저 자격증 (2022년 3월 18일 취득) - 사본 첨부 | a replacement, not judged | hint left | 3cefbfc9045c47cf91cf3f4385f2b2bc |

