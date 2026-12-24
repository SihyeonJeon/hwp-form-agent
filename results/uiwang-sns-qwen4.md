# Qwen4 on the form the fault was found on, not held out for fix2, uiwang-sns: qwen4-35b-a3b

Runs: runs/hqb,runs/gq, 5 of v0, 5 of all3, 5 of fix2. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. Chance: how often a gap at least this large appears when the version labels are shuffled within each form (10,000 shuffles, two-sided).

## The versions

| Measure | v0 | all3 | fix2 | Chance: v0, all3 | Chance: v0, fix2 | Chance: all3, fix2 |
|---|---|---|---|---|---|---|
| Required cells right | 84 of 110 (76.4%) | 72 of 110 (65.5%) | 106 of 110 (96.4%) | 0.462 | 0.519 | 0.009 |
| Fully right runs | 1 of 5 | 0 of 5 | 2 of 5 | 1.000 | 1.000 | 0.451 |
| Printed labels and instructions changed in the files | 0 | 0 | 0 | 1.000 | 1.000 | 1.000 |
| Calls that wrote over one | 0 | 0 | 0 | 1.000 | 1.000 | 1.000 |
| Other printed cells changed (reserved, notice) | 0 | 0 | 0 |  |  |  |
| Wrong cells written, all kinds | 4 | 4 | 4 | 1.000 | 1.000 | 1.000 |
| of these, cells outside the required answers | 0 | 0 | 0 | 1.000 | 1.000 | 1.000 |
| of these, required answer cells with a wrong text | 4 | 4 | 4 | 1.000 | 1.000 | 1.000 |
| Runs without a file | 1 | 1 | 0 | 1.000 | 1.000 | 1.000 |
| Errors from rhwp's own tools | 9 | 5 | 7 |  |  |  |
| Errors from the agent's tick tool | 0 | 6 | 16 |  |  |  |
| Refused by the agent's checks | 0 | 95 | 4 |  |  |  |
| Runs that reached compaction | 0 | 1 | 0 |  |  |  |

## By form

| Form | v0: right | v0: fully right | v0: no file | v0: printed cells changed | all3: right | all3: fully right | all3: no file | all3: printed cells changed | fix2: right | fix2: fully right | fix2: no file | fix2: printed cells changed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| uiwang-sns | 84 of 110 | 1 of 5 | 1 | 0 | 72 of 110 | 0 of 5 | 1 | 0 | 106 of 110 | 2 of 5 | 0 | 0 |

Forms with fewer right cells per run under all3 than under v0: uiwang-sns.

Forms with fewer right cells per run under fix2 than under v0: none.

Forms with fewer right cells per run under fix2 than under all3: none.

## Runs without a file

| Run | What ended it | Seconds | Right cells in the open document | Trace |
|---|---|---|---|---|
| all3 uiwang-sns r1 | time limit | 900 | 18 | b7271e4c94f64f81818c651ec9d01d3a |
| v0 uiwang-sns r5 | output limit in its last message | 814 | 11 | b75e85afd18e463fa0da1f2132174c86 |

## Every run

| Run | Right | Fully right | Wrong cells | What ended it | Seconds | Model calls | Tool calls | Errors: rhwp / tick tool / checks | Tokens in | Tokens out | Largest prompt | Cost shown by Sentry | Cost by the price list | Trace |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 uiwang-sns r1 | 22/22 | yes | 0 | the model stopped by itself | 397 | 21 | 40 | 1 / 0 / 0 | 208829 | 4708 | 15032 | $0.0009 | none | 96219df70bb24559a9e2dd0318de7c1e |
| fix2 uiwang-sns r1 | 22/22 | yes | 0 | the model stopped by itself | 282 | 39 | 38 | 2 / 1 / 0 | 271595 | 3576 | 10577 | $0.0007 | none | 0898fb48aa494c8dbe455bcf53013cda |
| all3 uiwang-sns r1 | no file | no | 0 | time limit | 900 | 100 | 100 | 1 / 0 / 9 | 1384643 | 12703 | 22649 | $0.0021 | none | b7271e4c94f64f81818c651ec9d01d3a |
| v0 uiwang-sns r2 | 20/22 | no | 2 | the model stopped by itself | 345 | 14 | 38 | 2 / 0 / 0 | 121580 | 4105 | 13286 | $0.0008 | none | 9d39b747107442a5ac45b3ca658ea226 |
| fix2 uiwang-sns r2 | 20/22 | no | 2 | the model stopped by itself | 288 | 36 | 34 | 2 / 1 / 1 | 224784 | 3483 | 10043 | $0.0007 | none | 12741b0effd64355954034ed05c6c0de |
| all3 uiwang-sns r2 | 18/22 | no | 1 | the model stopped by itself | 296 | 16 | 35 | 1 / 0 / 7 | 128721 | 3711 | 11048 | $0.0007 | none | 314bf7e550e94ba0abaa6e855ba0524f |
| v0 uiwang-sns r3 | 21/22 | no | 1 | the model stopped by itself | 300 | 11 | 32 | 2 / 0 / 0 | 87416 | 3491 | 12146 | $0.0007 | none | b959e31be9d74df98d1f91e45682e892 |
| fix2 uiwang-sns r3 | 22/22 | yes | 0 | the model stopped by itself | 246 | 13 | 37 | 1 / 5 / 1 | 81333 | 3491 | 8591 | $0.0006 | none | 71ef1595d41248b8bf076ae8f1480651 |
| all3 uiwang-sns r3 | 18/22 | no | 1 | time limit | 900 | 65 | 88 | 1 / 1 / 54 | 1022194 | 11954 | 24478 | $0.0020 | none | 301f3913289e416fa4f1b5467c8bea56 |
| v0 uiwang-sns r4 | 21/22 | no | 1 | the model stopped by itself | 307 | 11 | 35 | 1 / 0 / 0 | 89815 | 3622 | 11955 | $0.0007 | none | 3293b4bd4bae4ddba769a386d3c3415d |
| fix2 uiwang-sns r4 | 21/22 | no | 1 | the model stopped by itself | 312 | 14 | 44 | 1 / 8 / 2 | 111879 | 4505 | 10764 | $0.0008 | none | e67ede82449741b082362682fc7d65b1 |
| all3 uiwang-sns r4 | 18/22 | no | 1 | the model stopped by itself | 510 | 25 | 57 | 0 / 3 / 18 | 286598 | 6543 | 17564 | $0.0012 | none | 07685e084ace4776a5d21b8c99892f97 |
| v0 uiwang-sns r5 | no file | no | 0 | output limit in its last message | 814 | 50 | 50 | 3 / 0 / 0 | 787315 | 9922 | 23717 | $0.0019 | none | b75e85afd18e463fa0da1f2132174c86 |
| fix2 uiwang-sns r5 | 21/22 | no | 1 | the model stopped by itself | 247 | 15 | 33 | 1 / 1 / 0 | 108412 | 3112 | 10211 | $0.0006 | none | 8bcacf5bc2d54157890c6aa87acac340 |
| all3 uiwang-sns r5 | 18/22 | no | 1 | the model stopped by itself | 355 | 43 | 41 | 2 / 2 / 7 | 303385 | 4748 | 11725 | $0.0009 | none | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |

Medians and sums:

| Version | Median seconds | Median model calls | Median tokens in | Median tokens out | Cost shown by Sentry, sum | Cost by the price list, sum |
|---|---|---|---|---|---|---|
| v0 | 345 | 14 | 121580 | 4105 | $0.0050 | none |
| all3 | 510 | 43 | 303385 | 6543 | $0.0069 | none |
| fix2 | 282 | 15 | 111879 | 3491 | $0.0034 | none |

## Required cells that aren't right under v0, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| uiwang-sns r2 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 / https://blog.example.org/yesi/101 (시장 골목의 아침), htt… | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 9d39b747107442a5ac45b3ca658ea226 |
| uiwang-sns r2 | 3,1,0 | 자기소개와 제작 계획 | hint left | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없음 ※ 정성평가(심사) 자료로 사용 저는 6년째 의왕에… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 9d39b747107442a5ac45b3ca658ea226 |
| uiwang-sns r3 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ☑ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | b959e31be9d74df98d1f91e45682e892 |
| uiwang-sns r4 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ■ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | 3293b4bd4bae4ddba769a386d3c3415d |

## Required cells that aren't right under all3, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| uiwang-sns r2 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns r2 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ■ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns r2 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns r2 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns r3 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns r3 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ☑ DSLR 카메라 보유 □ 기타 장비( ) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns r3 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns r3 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns r4 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns r4 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ■ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns r4 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns r4 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns r5 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns r5 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ☑ DSLR 카메라 보유 □ 기타 장비( ) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns r5 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns r5 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |

## Required cells that aren't right under fix2, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| uiwang-sns r2 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 https://blog.example.org/yesi/101 (시장 골목의 아침) https:… | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 12741b0effd64355954034ed05c6c0de |
| uiwang-sns r2 | 3,1,0 | 자기소개와 제작 계획 | hint left | ※ 자기소개 및 2026년 콘텐츠 제작 계획 안녕하세요. 의왕에서 6년째 살고 있는 김예시입니다. 출근 전 새벽에 동네를 찍으며, 같은 자리를 여러 번 찾아가면 … | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 12741b0effd64355954034ed05c6c0de |
| uiwang-sns r4 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ■ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | e67ede82449741b082362682fc7d65b1 |
| uiwang-sns r5 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | DSLR 카메라 보유 ■ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | 8bcacf5bc2d54157890c6aa87acac340 |

## Other cells written wrongly under v0

None.

## Other cells written wrongly under all3

None.

## Other cells written wrongly under fix2

None.
