# Versions side by side

Runs: runs/b3,runs/e1,runs/e3. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. The key for seoul-park leaves out the timetable inside a cell of its plan page (bench/timetable.mjs), so the next column says how many of those runs have it filled. Chance by shuffling: how often a gap this large appears when the version labels are shuffled within each form (10,000 shuffles).

## qwen4-35b-a3b

| Version | Runs | Right cells | Share | Against v0 | Chance of that gap by shuffling | Share in runs with a file | Right cells per round, lowest to highest | Fully right runs | of these, seoul-park / with its timetable filled | Wrong cells in the files | of these, labels and instructions | Calls that wrote over one | No file | Errors from rhwp's own tools | Errors from the agent's tick tool | Refused by the agent's checks | Median seconds | Median tokens in | Median tokens out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 | 25 | 320 of 410 | 78.0% |  |  | 86.0% | 45 to 72 | 2 | 1 / 0 | 68 | 36 | 76 | 2 | 66 | 0 | 0 | 384 | 191122 | 3547 |
| f2 | 2 | 32 of 38 | 84.2% | +2 | 0.832 | 84.2% | 32 to 32 | 1 | 1 / 0 | 9 | 5 | 13 | 0 | 11 | 0 | 0 | 694 | 598982 | 6797 |
| all | 25 | 362 of 410 | 88.3% | +42 | 0.321 | 97.3% | 54 to 82 | 16 | 2 / 0 | 11 | 0 | 0 | 2 | 62 | 3 | 160 | 305 | 128612 | 4002 |
| all3 | 20 | 293 of 328 | 89.3% | +37 | 0.319 | 97.0% | 56 to 80 | 11 | 0 / 0 | 8 | 0 | 0 | 1 | 33 | 20 | 52 | 338 | 155065 | 4051 |

Right cells by form:

| Version | farm-story | moleg-law | seoul-park | smartcity-idea | youth-region |
|---|---|---|---|---|---|
| v0 | 30 of 60 (1 without a file) | 46 of 50 | 103 of 130 (1 without a file) | 71 of 95 | 70 of 75 |
| f2 | 6 of 12 |  | 26 of 26 |  |  |
| all | 47 of 60 (1 without a file) | 48 of 50 | 99 of 130 (1 without a file) | 93 of 95 | 75 of 75 |
| all3 | 46 of 48 | 39 of 40 | 74 of 104 (1 without a file) | 75 of 76 | 59 of 60 |

Cells that are not right in a saved file, and in how many runs of each version:

| Form | Cell | Answer | v0 | f2 | all | all3 | What is wrong |
|---|---|---|---|---|---|---|---|
| farm-story | 0,0,1 | 공모 분야 | 4 | 1 | 0 | 0 | unmarked |
| farm-story | 0,1,0 | (not an answer cell) | 0 | 1 | 0 | 0 | label overwritten |
| farm-story | 0,1,1 | 성명 | 0 | 1 | 0 | 0 | hint left |
| farm-story | 0,3,0 | (not an answer cell) | 0 | 1 | 0 | 0 | label overwritten |
| farm-story | 0,3,1 | 연락처 | 0 | 1 | 0 | 0 | hint left |
| farm-story | 0,4,0 | (not an answer cell) | 0 | 1 | 0 | 0 | label overwritten |
| farm-story | 0,4,1 | AI 사용 공개 | 4 | 1 | 0 | 0 | unmarked |
| farm-story | 0,5,0 | (not an answer cell) | 0 | 1 | 0 | 0 | label overwritten |
| farm-story | 0,5,1 | 사진 저작권 | 4 | 1 | 0 | 0 | unmarked |
| farm-story | 0,6,0 | (not an answer cell) | 0 | 1 | 0 | 0 | label overwritten |
| farm-story | 0,7,0 | 본문 | 2 | 0 | 0 | 0 | hint left |
| farm-story | 0,8,0 | 신청 문구와 서명 | 4 | 1 | 1 | 2 | wrong content |
| moleg-law | 0,1,0 | 제목 | 3 | 0 | 1 | 0 | hint left, wrong content |
| moleg-law | 0,2,0 | (not an answer cell) | 4 | 0 | 0 | 0 | spacer overwritten |
| moleg-law | 0,8,0 | (not an answer cell) | 1 | 0 | 0 | 0 | spacer overwritten |
| moleg-law | 0,10,0 | 현황 및 문제 | 0 | 0 | 1 | 1 | hint left |
| moleg-law | 0,13,0 | (not an answer cell) | 1 | 0 | 0 | 0 | label overwritten |
| moleg-law | 0,14,0 | 기대효과 | 1 | 0 | 0 | 0 | hint left |
| seoul-park | 1,0,0 | (not an answer cell) | 0 | 0 | 2 | 0 | reserved overwritten |
| seoul-park | 1,1,2 | 기관·단체명(대표자) | 0 | 0 | 0 | 1 | wrong content |
| seoul-park | 1,2,2 | 담당자 성명 | 0 | 0 | 1 | 0 | wrong content |
| seoul-park | 1,19,0 | 신청 문구: 날짜와 단체명을 적고 인쇄된 문구는 남긴다 | 1 | 0 | 0 | 0 | wrong content |
| seoul-park | 2,1,0 | (not an answer cell) | 1 | 0 | 0 | 0 | label overwritten |
| seoul-park | 2,1,1 | (not an answer cell) | 3 | 0 | 0 | 0 | label overwritten |
| seoul-park | 2,1,2 | 계획서 기관·단체명(대표자) | 0 | 0 | 0 | 2 | wrong content, empty |
| seoul-park | 2,2,1 | (not an answer cell) | 2 | 0 | 0 | 0 | label overwritten |
| seoul-park | 2,2,2 | 계획서 담당자 | 0 | 0 | 1 | 0 | wrong content |
| seoul-park | 2,2,4 | 계획서 연락처 | 0 | 0 | 1 | 0 | wrong content |
| seoul-park | 2,3,0 | (not an answer cell) | 1 | 0 | 0 | 0 | label overwritten |
| seoul-park | 2,4,2 | 행사내용: 목적, 방향, 내용, 일정, 특이사항 | 0 | 0 | 2 | 1 | wrong content |
| smartcity-idea | 0,3,1 | 적용 대상 도시: 선택한 서비스에 따라 (세종 / 부산 / 세종·부산) | 0 | 0 | 1 | 0 | hint left |
| smartcity-idea | 0,5,1 | 제안 요약: 도시문제, AI 해결 방식, 효과 (200자 이내) | 1 | 0 | 0 | 1 | over limit |
| smartcity-idea | 2,0,0 | (not an answer cell) | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 3,0,0 | 1번 도시문제 (500자 이내) | 4 | 0 | 0 | 0 | hint left |
| smartcity-idea | 4,0,0 | (not an answer cell) | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 5,0,0 | 2번 아이디어, AI기술, 도시데이터 (500자 이내) | 5 | 0 | 0 | 0 | hint left |
| smartcity-idea | 6,0,0 | (not an answer cell) | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 7,0,0 | 3번 활용 시나리오 (700자 이내) | 5 | 0 | 0 | 0 | wrong content, hint left |
| smartcity-idea | 9,0,0 | (not an answer cell) | 1 | 0 | 0 | 0 | label overwritten |
| smartcity-idea | 9,0,1 | (not an answer cell) | 1 | 0 | 0 | 0 | label overwritten |
| smartcity-idea | 9,0,2 | (not an answer cell) | 1 | 0 | 0 | 0 | label overwritten |
| smartcity-idea | 10,0,0 | (not an answer cell) | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 11,0,0 | 4-2 차별성 (300자 이내) | 5 | 0 | 1 | 0 | hint left, wrong content |
| smartcity-idea | 12,0,0 | (not an answer cell) | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 13,0,0 | 5번 정성적·정량적 효과 (300자 이내) | 4 | 0 | 0 | 0 | hint left |
| smartcity-idea | 15,0,0 | (not an answer cell) | 1 | 0 | 0 | 0 | extra |
| youth-region | 3,7,0 | 동의와 서명 | 5 | 0 | 0 | 1 | wrong content |
