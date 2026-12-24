# Versions side by side

Runs: runs/d4,runs/d5,runs/d6. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. The key for seoul-park leaves out the timetable inside a cell of its plan page (bench/timetable.mjs), so the next column says how many of those runs have it filled. Chance by shuffling: how often a gap this large appears when the version labels are shuffled within each form (10,000 shuffles).

## claude-haiku-5-5

| Version | Runs | Right cells | Share | Against v0 | Chance of that gap by shuffling | Share in runs with a file | Right cells per round, lowest to highest | Fully right runs | of these, seoul-park / with its timetable filled | Wrong cells in the files | of these, labels and instructions | Calls that wrote over one | No file | Errors from rhwp's own tools | Errors from the agent's tick tool | Refused by the agent's checks | Median seconds | Median tokens in | Median tokens out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 | 25 | 318 of 410 | 77.6% |  |  | 82.8% | 43 to 71 | 2 | 0 / 0 | 70 | 40 | 43 | 1 | 113 | 0 | 0 | 30 | 161201 | 6742 |
| f1 | 25 | 352 of 410 | 85.9% | +34 | 0.404 | 91.7% | 49 to 77 | 7 | 1 / 0 | 34 | 0 | 2 | 1 | 110 | 0 | 24 | 32 | 192215 | 7011 |
| f2 | 25 | 315 of 410 | 76.8% | -3 | 0.942 | 87.5% | 37 to 73 | 3 | 0 / 0 | 59 | 33 | 47 | 3 | 96 | 0 | 0 | 26 | 106828 | 5784 |
| f3 | 25 | 356 of 410 | 86.8% | +38 | 0.048 | 86.8% | 69 to 73 | 4 | 3 / 0 | 62 | 35 | 37 | 0 | 93 | 0 | 0 | 29 | 184173 | 6945 |
| f4 | 25 | 341 of 410 | 83.2% | +23 | 0.590 | 85.7% | 63 to 71 | 0 | 0 / 0 | 58 | 28 | 33 | 1 | 115 | 0 | 0 | 30 | 185283 | 7576 |
| f4b | 25 | 352 of 410 | 85.9% | +34 | 0.274 | 88.4% | 62 to 75 | 6 | 2 / 0 | 50 | 35 | 40 | 1 | 97 | 14 | 2 | 30 | 153108 | 6773 |
| f5 | 25 | 335 of 410 | 81.7% | +17 | 0.742 | 84.2% | 60 to 71 | 2 | 0 / 0 | 64 | 28 | 35 | 1 | 106 | 0 | 0 | 31 | 167106 | 7154 |
| f7 | 25 | 337 of 410 | 82.2% | +19 | 0.695 | 84.7% | 58 to 72 | 1 | 1 / 0 | 66 | 34 | 39 | 1 | 101 | 0 | 8 | 28 | 154204 | 6230 |
| all | 25 | 399 of 410 | 97.3% | +81 | under 0.001 | 97.3% | 79 to 81 | 12 | 0 / 0 | 29 | 8 | 8 | 0 | 79 | 10 | 43 | 30 | 178907 | 6643 |
| all2 | 25 | 398 of 410 | 97.1% | +80 | under 0.001 | 97.1% | 78 to 81 | 13 | 1 / 0 | 28 | 3 | 3 | 0 | 79 | 21 | 49 | 28 | 141841 | 6502 |
| all3 | 25 | 396 of 410 | 96.6% | +78 | under 0.001 | 96.6% | 75 to 81 | 13 | 1 / 0 | 25 | 7 | 7 | 0 | 77 | 37 | 61 | 30 | 166685 | 6879 |

Right cells by form:

| Version | farm-story | moleg-law | seoul-park | smartcity-idea | youth-region |
|---|---|---|---|---|---|
| v0 | 42 of 60 | 45 of 50 | 98 of 130 (1 without a file) | 61 of 95 | 72 of 75 |
| f1 | 41 of 60 | 49 of 50 | 101 of 130 (1 without a file) | 92 of 95 | 69 of 75 |
| f2 | 27 of 60 (2 without a file) | 48 of 50 | 95 of 130 (1 without a file) | 74 of 95 | 71 of 75 |
| f3 | 43 of 60 | 45 of 50 | 128 of 130 | 69 of 95 | 71 of 75 |
| f4 | 34 of 60 (1 without a file) | 44 of 50 | 125 of 130 | 69 of 95 | 69 of 75 |
| f4b | 41 of 60 (1 without a file) | 44 of 50 | 126 of 130 | 68 of 95 | 73 of 75 |
| f5 | 34 of 60 (1 without a file) | 40 of 50 | 123 of 130 | 68 of 95 | 70 of 75 |
| f7 | 33 of 60 (1 without a file) | 44 of 50 | 124 of 130 | 67 of 95 | 69 of 75 |
| all | 60 of 60 | 49 of 50 | 124 of 130 | 94 of 95 | 72 of 75 |
| all2 | 60 of 60 | 47 of 50 | 125 of 130 | 93 of 95 | 73 of 75 |
| all3 | 60 of 60 | 50 of 50 | 121 of 130 | 93 of 95 | 72 of 75 |

Cells that are not right in a saved file, and in how many runs of each version:

| Form | Cell | Answer | v0 | f1 | f2 | f3 | f4 | f4b | f5 | f7 | all | all2 | all3 | What is wrong |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| farm-story | 0,0,1 | 공모 분야 | 5 | 5 | 3 | 5 | 4 | 0 | 4 | 4 | 0 | 0 | 0 | unmarked |
| farm-story | 0,4,1 | AI 사용 공개 | 5 | 5 | 3 | 5 | 4 | 0 | 4 | 4 | 0 | 0 | 0 | unmarked |
| farm-story | 0,5,1 | 사진 저작권 | 5 | 5 | 3 | 5 | 4 | 0 | 4 | 4 | 0 | 0 | 0 | unmarked |
| farm-story | 0,7,0 | 본문 | 2 | 3 | 0 | 1 | 2 | 2 | 2 | 3 | 0 | 0 | 0 | hint left |
| farm-story | 0,8,0 | 신청 문구와 서명 | 1 | 1 | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | wrong content, hint left |
| farm-story | 2,0,1 | 개인정보 동의 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | unmarked |
| moleg-law | 0,1,0 | 제목 | 5 | 0 | 2 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | hint left, wrong content |
| moleg-law | 0,2,0 | (not an answer cell) | 5 | 0 | 2 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | spacer overwritten |
| moleg-law | 0,3,1 | 이름 | 0 | 1 | 0 | 0 | 0 | 1 | 2 | 1 | 1 | 0 | 0 | wrong content |
| moleg-law | 0,10,0 | 현황 및 문제 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | wrong content, hint left |
| moleg-law | 0,12,0 | 개선안 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | hint left |
| moleg-law | 0,14,0 | 기대효과 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | hint left |
| seoul-park | 1,1,2 | 기관·단체명(대표자) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | wrong content |
| seoul-park | 1,2,5 | 담당자 연락처: 전화, 이메일 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | wrong content |
| seoul-park | 1,14,3 | 2안 본행사 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | wrong content |
| seoul-park | 1,18,2 | (not an answer cell) | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | instruction overwritten |
| seoul-park | 1,19,0 | 신청 문구: 날짜와 단체명을 적고 인쇄된 문구는 남긴다 | 3 | 1 | 2 | 0 | 3 | 2 | 3 | 2 | 0 | 0 | 1 | wrong content, hint left |
| seoul-park | 2,1,1 | (not an answer cell) | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | label overwritten |
| seoul-park | 2,1,2 | 계획서 기관·단체명(대표자) | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | wrong content |
| seoul-park | 2,2,4 | 계획서 연락처 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | hint left, wrong content |
| seoul-park | 2,4,2 | 행사내용: 목적, 방향, 내용, 일정, 특이사항 | 2 | 2 | 3 | 1 | 2 | 1 | 2 | 2 | 5 | 3 | 3 | wrong content, hint left |
| seoul-park | 3,1,2 | 법인명(대표자) | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 1 | 1 | wrong content, empty |
| seoul-park | 3,1,4 | 사업자등록번호 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | empty |
| seoul-park | 3,2,2 | 주소 (우편번호) | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | hint left |
| smartcity-idea | 0,0,1 | (not an answer cell) | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 2 | reserved overwritten |
| smartcity-idea | 0,5,1 | 제안 요약: 도시문제, AI 해결 방식, 효과 (200자 이내) | 0 | 3 | 1 | 1 | 2 | 2 | 2 | 1 | 1 | 2 | 2 | over limit |
| smartcity-idea | 1,0,0 | (not an answer cell) | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 2,0,0 | (not an answer cell) | 5 | 0 | 4 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 3,0,0 | 1번 도시문제 (500자 이내) | 5 | 0 | 4 | 5 | 4 | 5 | 5 | 5 | 0 | 0 | 0 | hint left |
| smartcity-idea | 4,0,0 | (not an answer cell) | 5 | 0 | 5 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 5,0,0 | 2번 아이디어, AI기술, 도시데이터 (500자 이내) | 5 | 0 | 5 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | wrong content, hint left |
| smartcity-idea | 6,0,0 | (not an answer cell) | 5 | 0 | 5 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 7,0,0 | 3번 활용 시나리오 (700자 이내) | 5 | 0 | 3 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | hint left |
| smartcity-idea | 8,0,0 | (not an answer cell) | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 9,0,0 | (not an answer cell) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | label overwritten |
| smartcity-idea | 9,0,1 | (not an answer cell) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | label overwritten |
| smartcity-idea | 9,0,2 | (not an answer cell) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | label overwritten |
| smartcity-idea | 9,1,0 | 사례명 / 주요 내용 / 출처 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | hint left, extra |
| smartcity-idea | 9,1,1 | 사례명 / 주요 내용 / 출처 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | hint left |
| smartcity-idea | 9,1,2 | 사례명 / 주요 내용 / 출처 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | hint left |
| smartcity-idea | 9,2,0 | 사례명 / 주요 내용 / 출처 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | extra, empty |
| smartcity-idea | 9,2,1 | 사례명 / 주요 내용 / 출처 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | extra, empty |
| smartcity-idea | 9,2,2 | 사례명 / 주요 내용 / 출처 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | extra, empty |
| smartcity-idea | 9,4,0 | 사례명 / 주요 내용 / 출처 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | extra |
| smartcity-idea | 9,4,1 | 사례명 / 주요 내용 / 출처 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | extra |
| smartcity-idea | 9,4,2 | 사례명 / 주요 내용 / 출처 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | extra |
| smartcity-idea | 10,0,0 | (not an answer cell) | 5 | 0 | 5 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 11,0,0 | 4-2 차별성 (300자 이내) | 5 | 0 | 4 | 5 | 5 | 5 | 5 | 5 | 0 | 0 | 0 | hint left, wrong content |
| smartcity-idea | 12,0,0 | (not an answer cell) | 5 | 0 | 5 | 5 | 4 | 5 | 5 | 3 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 13,0,0 | 5번 정성적·정량적 효과 (300자 이내) | 5 | 0 | 4 | 5 | 5 | 5 | 5 | 4 | 0 | 0 | 0 | hint left |
| smartcity-idea | 14,0,0 | (not an answer cell) | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | instruction overwritten |
| smartcity-idea | 15,0,0 | (not an answer cell) | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 3 | 4 | 2 | extra |
| smartcity-idea | 17,1,0 | (not an answer cell) | 3 | 0 | 2 | 3 | 1 | 3 | 1 | 2 | 4 | 1 | 3 | instruction overwritten |
| smartcity-idea | 17,1,1 | (not an answer cell) | 3 | 0 | 1 | 3 | 1 | 3 | 1 | 2 | 2 | 1 | 2 | instruction overwritten |
| smartcity-idea | 17,1,2 | (not an answer cell) | 3 | 0 | 1 | 3 | 1 | 3 | 1 | 2 | 2 | 1 | 2 | instruction overwritten |
| smartcity-idea | 17,2,0 | (not an answer cell) | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | extra |
| smartcity-idea | 17,2,1 | (not an answer cell) | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | extra |
| smartcity-idea | 17,2,2 | (not an answer cell) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 2 | 0 | extra |
| smartcity-idea | 19,2,0 | 생성형 AI를 활용했다면 적어주시기 바랍니다 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | extra |
| smartcity-idea | 19,2,1 | 생성형 AI를 활용했다면 적어주시기 바랍니다 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | extra |
| smartcity-idea | 19,2,2 | 생성형 AI를 활용했다면 적어주시기 바랍니다 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | extra |
| youth-region | 3,1,0 | (not an answer cell) | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | label overwritten |
| youth-region | 3,1,1 | 팀명 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | hint left |
| youth-region | 3,5,3 | 팀원 성명 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | extra |
| youth-region | 3,6,10 | 적용 권역: 강원권 | 0 | 2 | 1 | 4 | 2 | 1 | 2 | 4 | 1 | 1 | 1 | wrong content, unmarked |
| youth-region | 3,7,0 | 동의와 서명 | 3 | 4 | 3 | 0 | 4 | 0 | 3 | 2 | 2 | 1 | 2 | wrong content |
