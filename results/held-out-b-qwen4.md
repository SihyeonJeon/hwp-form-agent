# Held-out forms, incheon-budget, mafra-rules, mois-safety, uiwang-sns: qwen4-35b-a3b

Runs: runs/hqb, 20 of v0, 20 of all3. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. Chance: how often a gap at least this large appears when the version labels are shuffled within each form (10,000 shuffles, two-sided).

## The two versions

| Measure | v0 | all3 | Chance |
|---|---|---|---|
| Required cells right | 339 of 410 (82.7%) | 360 of 410 (87.8%) | 0.712 |
| Fully right runs | 6 of 20 | 1 of 20 | 0.058 |
| Printed labels and instructions changed in the files | 2 | 9 | 0.025 |
| Calls that wrote over one | 4 | 16 | 0.053 |
| Other printed cells changed (reserved, notice) | 0 | 0 |  |
| Wrong cells written, all kinds | 24 | 44 | 0.203 |
| of these, cells outside the required answers | 9 | 36 | 0.004 |
| of these, required answer cells with a wrong text | 15 | 8 | 0.215 |
| Runs without a file | 2 | 1 | 1.000 |
| Errors from rhwp's own tools | 40 | 35 |  |
| Errors from the agent's tick tool | 0 | 27 |  |
| Refused by the agent's checks | 0 | 176 |  |
| Runs that reached compaction | 0 | 2 |  |

## By form

| Form | v0: right | v0: fully right | v0: no file | v0: printed cells changed | all3: right | all3: fully right | all3: no file | all3: printed cells changed |
|---|---|---|---|---|---|---|---|---|
| incheon-budget | 80 of 80 | 4 of 5 | 0 | 0 | 77 of 80 | 1 of 5 | 0 | 1 |
| mafra-rules | 70 of 75 | 1 of 5 | 0 | 1 | 74 of 75 | 0 of 5 | 0 | 6 |
| mois-safety | 105 of 145 | 0 of 5 | 1 | 1 | 137 of 145 | 0 of 5 | 0 | 2 |
| uiwang-sns | 84 of 110 | 1 of 5 | 1 | 0 | 72 of 110 | 0 of 5 | 1 | 0 |

Forms with fewer right cells per run under all3 than under v0: incheon-budget, uiwang-sns.

## Runs without a file

| Run | What ended it | Seconds | Right cells in the open document | Trace |
|---|---|---|---|---|
| v0 mois-safety r4 | output limit in its last message | 742 | 28 | 6de16d6c4a814ff189cba69d391aca0a |
| all3 uiwang-sns r1 | time limit | 900 | 18 | b7271e4c94f64f81818c651ec9d01d3a |
| v0 uiwang-sns r5 | output limit in its last message | 814 | 11 | b75e85afd18e463fa0da1f2132174c86 |

## Every run

| Run | Right | Fully right | Wrong cells | What ended it | Seconds | Model calls | Tool calls | Errors: rhwp / tick tool / checks | Tokens in | Tokens out | Largest prompt | Cost shown by Sentry | Cost by the price list | Trace |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 incheon-budget r1 | 16/16 | yes | 0 | the model stopped by itself | 331 | 26 | 27 | 2 / 0 / 0 | 235100 | 3254 | 14478 | $0.0007 | none | 4229eccd4dba42a68d560bd3b6c1df2c |
| all3 incheon-budget r1 | 16/16 | no | 1 | the model stopped by itself | 255 | 13 | 27 | 1 / 1 / 0 | 87447 | 3115 | 9018 | $0.0006 | none | 8e281cce9342491c82ecec165efa3133 |
| v0 incheon-budget r2 | 16/16 | yes | 0 | the model stopped by itself | 266 | 12 | 26 | 3 / 0 / 0 | 82271 | 3156 | 10385 | $0.0006 | none | 958470924a444f8d85bda3ce9f3ea00a |
| all3 incheon-budget r2 | 16/16 | yes | 0 | the model stopped by itself | 209 | 27 | 25 | 2 / 2 / 1 | 146705 | 2906 | 7504 | $0.0005 | none | 3b9e1483be8e4653a1bc56df3bb6a412 |
| v0 incheon-budget r3 | 16/16 | no | 1 | the model stopped by itself | 314 | 12 | 26 | 3 / 0 / 0 | 90653 | 3427 | 11944 | $0.0007 | none | 5b0f21442fec4a6c9df4e81e934c53f2 |
| all3 incheon-budget r3 | 15/16 | no | 1 | the model stopped by itself | 259 | 21 | 27 | 1 / 0 / 0 | 143536 | 2927 | 10339 | $0.0006 | none | 87a546fb414847b2bc6146d157226ed3 |
| v0 incheon-budget r4 | 16/16 | yes | 0 | the model stopped by itself | 308 | 24 | 26 | 2 / 0 / 0 | 186804 | 3050 | 13737 | $0.0007 | none | 8df070ead57e4102b2dca7e902a89235 |
| all3 incheon-budget r4 | 14/16 | no | 1 | the model stopped by itself | 192 | 8 | 20 | 1 / 0 / 0 | 41098 | 2399 | 6934 | $0.0005 | none | d895e61ac1524a498962d508e5d5f090 |
| v0 incheon-budget r5 | 16/16 | yes | 0 | the model stopped by itself | 235 | 8 | 23 | 2 / 0 / 0 | 53536 | 2660 | 9548 | $0.0005 | none | 73ee80d5c271443596644018f5581ed6 |
| all3 incheon-budget r5 | 16/16 | no | 1 | the model stopped by itself | 225 | 17 | 29 | 1 / 1 / 1 | 114979 | 2952 | 9101 | $0.0005 | none | eec3d4b00cbb4cf595f7c8f738c694f4 |
| v0 mafra-rules r1 | 12/15 | no | 3 | the model stopped by itself | 303 | 28 | 27 | 3 / 0 / 0 | 254576 | 3005 | 14451 | $0.0007 | none | 3428eaa86226439db30805e8ec4b10d1 |
| all3 mafra-rules r1 | 15/15 | no | 3 | the model stopped by itself | 356 | 17 | 37 | 5 / 3 / 1 | 154563 | 4424 | 14230 | $0.0009 | none | b23c405ea5484c7488cf8a676b99f34f |
| v0 mafra-rules r2 | 14/15 | no | 3 | the model stopped by itself | 409 | 35 | 34 | 2 / 0 / 0 | 390551 | 4663 | 17837 | $0.0010 | none | 544dbfe09dec4f17b679abb22c5a72a9 |
| all3 mafra-rules r2 | 15/15 | no | 11 | the model stopped by itself | 448 | 40 | 50 | 2 / 4 / 8 | 429162 | 5250 | 17763 | $0.0010 | none | 622136cda4c24f71a24e65620bc46b9f |
| v0 mafra-rules r3 | 15/15 | yes | 0 | the model stopped by itself | 231 | 22 | 21 | 2 / 0 / 0 | 159792 | 2715 | 9944 | $0.0006 | none | f5d049f1bb4e4ef4940b32a0b23d05ab |
| all3 mafra-rules r3 | 15/15 | no | 3 | the model stopped by itself | 447 | 29 | 47 | 2 / 1 / 10 | 367897 | 5518 | 18647 | $0.0011 | none | 2da8534c13254ef0a816b487d08294d2 |
| v0 mafra-rules r4 | 15/15 | no | 2 | the model stopped by itself | 401 | 24 | 36 | 3 / 0 / 0 | 280483 | 4730 | 17493 | $0.0010 | none | 4c634fe883114d19b63034c9a919365f |
| all3 mafra-rules r4 | 14/15 | no | 12 | the model stopped by itself | 483 | 43 | 62 | 5 / 2 / 5 | 457795 | 6216 | 17853 | $0.0012 | none | 282cd7dd92ac4ce5903fb1a2869bda29 |
| v0 mafra-rules r5 | 14/15 | no | 3 | the model stopped by itself | 353 | 27 | 34 | 2 / 0 / 0 | 283735 | 3430 | 17557 | $0.0008 | none | 0077986edd844a208327b2cbe286f534 |
| all3 mafra-rules r5 | 15/15 | no | 2 | the model stopped by itself | 280 | 33 | 31 | 1 / 1 / 4 | 242370 | 3421 | 11398 | $0.0007 | none | 1d290403a96b47b7869191e3a4e185d3 |
| v0 mois-safety r1 | 27/29 | no | 2 | the model stopped by itself | 498 | 27 | 47 | 3 / 0 / 0 | 333303 | 5090 | 18152 | $0.0010 | none | 77052b9aad424a1889dfbd9550ca7d85 |
| all3 mois-safety r1 | 27/29 | no | 1 | the model stopped by itself | 505 | 29 | 53 | 0 / 1 / 5 | 333133 | 5344 | 17621 | $0.0011 | none | 52e5120ae4374afc9630412a0253120a |
| v0 mois-safety r2 | 27/29 | no | 1 | the model stopped by itself | 454 | 16 | 42 | 1 / 0 / 0 | 185943 | 4508 | 16239 | $0.0009 | none | 7f67dc79b8364cd9b5003750d93e56fc |
| all3 mois-safety r2 | 28/29 | no | 1 | the model stopped by itself | 715 | 56 | 89 | 3 / 5 / 31 | 767475 | 8732 | 20547 | $0.0015 | none | 19c11b37427e4a4f853e89a29f630100 |
| v0 mois-safety r3 | 27/29 | no | 1 | the model stopped by itself | 457 | 25 | 40 | 0 / 0 / 0 | 329498 | 4033 | 19995 | $0.0009 | none | 73a892eb53554171ae7bbca90909244d |
| all3 mois-safety r3 | 27/29 | no | 1 | the model stopped by itself | 874 | 25 | 59 | 1 / 0 / 10 | 382878 | 5779 | 24340 | $0.0018 | none | 2d0b0de8c1c847e5931091ceb19e5b5c |
| v0 mois-safety r4 | no file | no | 0 | output limit in its last message | 742 | 29 | 51 | 2 / 0 / 0 | 467794 | 7137 | 31322 | $0.0016 | none | 6de16d6c4a814ff189cba69d391aca0a |
| all3 mois-safety r4 | 28/29 | no | 0 | the model stopped by itself | 463 | 52 | 50 | 3 / 0 / 2 | 603777 | 4568 | 22893 | $0.0011 | none | 682cd42ae95a4693966a189136f7c0dc |
| v0 mois-safety r5 | 24/29 | no | 4 | the model stopped by itself | 414 | 42 | 41 | 1 / 0 / 0 | 476236 | 3999 | 16408 | $0.0009 | none | 9f2743d92d0f4e13bfdf5e6696c3a459 |
| all3 mois-safety r5 | 27/29 | no | 2 | the model stopped by itself | 482 | 47 | 45 | 2 / 0 / 3 | 510211 | 5041 | 18353 | $0.0010 | none | 7700e965aeec4f22bcd1a6de7fc367b1 |
| v0 uiwang-sns r1 | 22/22 | yes | 0 | the model stopped by itself | 397 | 21 | 40 | 1 / 0 / 0 | 208829 | 4708 | 15032 | $0.0009 | none | 96219df70bb24559a9e2dd0318de7c1e |
| all3 uiwang-sns r1 | no file | no | 0 | time limit | 900 | 100 | 100 | 1 / 0 / 9 | 1384643 | 12703 | 22649 | $0.0021 | none | b7271e4c94f64f81818c651ec9d01d3a |
| v0 uiwang-sns r2 | 20/22 | no | 2 | the model stopped by itself | 345 | 14 | 38 | 2 / 0 / 0 | 121580 | 4105 | 13286 | $0.0008 | none | 9d39b747107442a5ac45b3ca658ea226 |
| all3 uiwang-sns r2 | 18/22 | no | 1 | the model stopped by itself | 296 | 16 | 35 | 1 / 0 / 7 | 128721 | 3711 | 11048 | $0.0007 | none | 314bf7e550e94ba0abaa6e855ba0524f |
| v0 uiwang-sns r3 | 21/22 | no | 1 | the model stopped by itself | 300 | 11 | 32 | 2 / 0 / 0 | 87416 | 3491 | 12146 | $0.0007 | none | b959e31be9d74df98d1f91e45682e892 |
| all3 uiwang-sns r3 | 18/22 | no | 1 | time limit | 900 | 65 | 88 | 1 / 1 / 54 | 1022194 | 11954 | 24478 | $0.0020 | none | 301f3913289e416fa4f1b5467c8bea56 |
| v0 uiwang-sns r4 | 21/22 | no | 1 | the model stopped by itself | 307 | 11 | 35 | 1 / 0 / 0 | 89815 | 3622 | 11955 | $0.0007 | none | 3293b4bd4bae4ddba769a386d3c3415d |
| all3 uiwang-sns r4 | 18/22 | no | 1 | the model stopped by itself | 510 | 25 | 57 | 0 / 3 / 18 | 286598 | 6543 | 17564 | $0.0012 | none | 07685e084ace4776a5d21b8c99892f97 |
| v0 uiwang-sns r5 | no file | no | 0 | output limit in its last message | 814 | 50 | 50 | 3 / 0 / 0 | 787315 | 9922 | 23717 | $0.0019 | none | b75e85afd18e463fa0da1f2132174c86 |
| all3 uiwang-sns r5 | 18/22 | no | 1 | the model stopped by itself | 355 | 43 | 41 | 2 / 2 / 7 | 303385 | 4748 | 11725 | $0.0009 | none | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |

Medians and sums:

| Version | Median seconds | Median model calls | Median tokens in | Median tokens out | Cost shown by Sentry, sum | Cost by the price list, sum |
|---|---|---|---|---|---|---|
| v0 | 349 | 24 | 221965 | 3811 | $0.0176 | none |
| all3 | 448 | 29 | 318259 | 4895 | $0.0209 | none |

## Required cells that are not right under v0, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| mafra-rules r1 | 1,1,0 | 제안자 구분: 일반국민 | unmarked | as printed: 1. 제안자 (일반국민 □ / 공무원 □) (해당란 체크) | for example: 1. 제안자 (일반국민 ■ / 공무원 □) (해당란 체크) | 3428eaa86226439db30805e8ec4b10d1 |
| mafra-rules r1 | 1,10,1 | 개선방안 | hint left | ❍ 한 해에 한 번만 서류를 내고, 밭이나 파는 품목이 바뀔 때만 다시 낸다. ❍ 장이 서는 날에는 이름만 확인한다. ❍ ※ 관련 법령 개선방안을 자유롭게 기재 | for example: ❍ 한 해에 한 번만 서류를 내고, 밭이나 품목이 바뀔 때만 다시 낸다. ❍ 장이 서는 날에는 이름만 확인한다. | 3428eaa86226439db30805e8ec4b10d1 |
| mafra-rules r1 | 1,11,1 | 기대효과 | hint left | ❍ 농가 한 곳이 한 해에 서류 78장을 덜 낸다. ❍ 장터 담당자는 아침 접수 시간을 40분에서 10분으로 줄일 수 있다. ❍ ※ 분량 제한없이 자유롭게 기재 … | for example: ❍ 농가 한 곳이 한 해에 서류 78장을 덜 낸다. ❍ 아침 접수 시간이 40분에서 10분으로 줄어든다. | 3428eaa86226439db30805e8ec4b10d1 |
| mafra-rules r2 | 1,6,1 | 주제: 생활 불편·부담 해소 | wrong content | ① 농촌 활력 증대 □ ☑ ② 생활 불편·부담 해소 □ | for example: ① 농촌 활력 증대 □ ② 생활 불편·부담 해소 ■ | 544dbfe09dec4f17b679abb22c5a72a9 |
| mafra-rules r5 | 1,9,1 | 현황 및 문제점 | hint left | ❍ 장터에서 물건을 파는 농가는 장이 서는 날마다 참가 신청서와 농지 확인서를 새로 낸다. 내용은 지난주와 같다. ❍ 농지 확인서를 떼려면 면사무소까지 왕복 50… | for example: ❍ 장터에서 파는 농가는 장이 서는 날마다 참가 신청서와 농지 확인서를 새로 낸다. 확인서를 떼려면 왕복 50분이 걸리고, 못 챙긴 날에는 딸기를 팔지 못한다. … | 0077986edd844a208327b2cbe286f534 |
| mois-safety r1 | 1,13,2 | 작품 설명 | over limit | 횡단보도에서 한 걸음 물러서고 초록불에 3초를 세어 건너기, 손을 들고 운전자와 눈 맞추기를 보여 준다. 운전석에서 다시 보며 어르신 걸음으로는 신호 안에 다 건… | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 77052b9aad424a1889dfbd9550ca7d85 |
| mois-safety r1 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 77052b9aad424a1889dfbd9550ca7d85 |
| mois-safety r2 | 1,13,2 | 작품 설명 | wrong content | 횡단보도 안전수칙을 어르신과 운전자 시선으로 보여주고, 노인보호구역 감속의 중요성을 알리는 영상 | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 7f67dc79b8364cd9b5003750d93e56fc |
| mois-safety r2 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 7f67dc79b8364cd9b5003750d93e56fc |
| mois-safety r3 | 1,13,2 | 작품 설명 | over limit | 일흔다섯 살 이보기 님이 장을 보러 가는 길을 따라간다. 횡단보도 앞에서 한 걸음 물러서기, 초록불이 켜지면 3초를 세고 건너기, 건너는 동안 손을 들고 운전자와… | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 73a892eb53554171ae7bbca90909244d |
| mois-safety r3 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 73a892eb53554171ae7bbca90909244d |
| mois-safety r5 | 1,14,0 | 신청 문구: 날짜와 대표 이름 | wrong content | 본인은 「2026년 안전교육 영상 공모전」에 참가를 신청합니다. ※ 신청자가 만 14세 미만의 아동인 경우 법정대리인의 성명을 공동으로 표기하고, 주소, 연락처,… | for example: 본인은 「2026년 안전교육 영상 공모전」에 참가를 신청합니다. ※ 신청자가 만 14세 미만의 아동인 경우 법정대리인의 성명을 공동으로 표기하고, 주소, 연락처,… | 9f2743d92d0f4e13bfdf5e6696c3a459 |
| mois-safety r5 | 3,3,0 | 개인정보 동의서: 날짜와 이름 | wrong content | 2026년 10월 2일 참가자 성명 : (인 또는 서명) 법정대리인 성명 : (인 또는 서명) 행정안전부장관 귀하 | for example: 2026년 10월 2일 참가자 성명 : 김예시 (인 또는 서명) 법정대리인 성명 : (인 또는 서명) 행정안전부장관 귀하 | 9f2743d92d0f4e13bfdf5e6696c3a459 |
| mois-safety r5 | 5,2,0 | 저작권 동의서: 날짜와 이름 | wrong content | 2026년 10월 2일 참가자(대표) 성명 : (인 또는 서명) 법정대리인 성명 : (인 또는 서명) 행정안전부장관 귀하 | for example: 2026년 10월 2일 참가자(대표) 성명 : 김예시 (인 또는 서명) 법정대리인 성명 : (인 또는 서명) 행정안전부장관 귀하 | 9f2743d92d0f4e13bfdf5e6696c3a459 |
| mois-safety r5 | 7,9,0 | 초상권 동의서: 날짜와 두 이름 | wrong content | 해당 영상의 초상권을 공모전 주최기관 및 참가자 등이(공익의 목적을 위해 사용하고자 하는 불특정 기관 및 민간 등 제3자 포함) 자유롭게 사용할 수 있도록 허가하… | for example: 해당 영상의 초상권을 공모전 주최기관 및 참가자 등이(공익의 목적을 위해 사용하고자 하는 불특정 기관 및 민간 등 제3자 포함) 자유롭게 사용할 수 있도록 허가하… | 9f2743d92d0f4e13bfdf5e6696c3a459 |
| mois-safety r5 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 9f2743d92d0f4e13bfdf5e6696c3a459 |
| uiwang-sns r2 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 / https://blog.example.org/yesi/101 (시장 골목의 아침), htt… | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 9d39b747107442a5ac45b3ca658ea226 |
| uiwang-sns r2 | 3,1,0 | 자기소개와 제작 계획 | hint left | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없음 ※ 정성평가(심사) 자료로 사용 저는 6년째 의왕에… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 9d39b747107442a5ac45b3ca658ea226 |
| uiwang-sns r3 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ☑ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | b959e31be9d74df98d1f91e45682e892 |
| uiwang-sns r4 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ■ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | 3293b4bd4bae4ddba769a386d3c3415d |

## Required cells that are not right under all3, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| incheon-budget r3 | 0,5,0 | 개인정보 동의 | unmarked | as printed: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수… | for example: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수집 이용됩니다. (상담 문의에 대한 답변, 주민참여예산… | 87a546fb414847b2bc6146d157226ed3 |
| incheon-budget r4 | 0,0,1 | 제안자 구분: 개인 | unmarked | as printed: □ 개인 □ 단체 | for example: ■ 개인 □ 단체 | d895e61ac1524a498962d508e5d5f090 |
| incheon-budget r4 | 0,5,0 | 개인정보 동의 | unmarked | as printed: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수… | for example: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수집 이용됩니다. (상담 문의에 대한 답변, 주민참여예산… | d895e61ac1524a498962d508e5d5f090 |
| mafra-rules r4 | 1,3,2 | 이메일 | wrong content | @example.org | for example: example@example.org | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mois-safety r1 | 1,13,2 | 작품 설명 | wrong content | 어르신이 장을 가는 길을 따라 횡단보도 안전수칙을 보여 주고, 같은 길을 운전석에서 다시 보여 주어 신호가 끝날 때까지 다 건너지 못할 수 있음을 알립니다. | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 52e5120ae4374afc9630412a0253120a |
| mois-safety r1 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 52e5120ae4374afc9630412a0253120a |
| mois-safety r2 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 19c11b37427e4a4f853e89a29f630100 |
| mois-safety r3 | 1,13,2 | 작품 설명 | over limit | 일흔다섯 살 이보기 님이 장을 보러 가는 길을 따라간다. 횡단보도 앞에서 한 걸음 물러서기, 초록불이 켜지면 3초를 세고 건너기, 건너는 동안 손을 들고 운전자와… | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 2d0b0de8c1c847e5931091ceb19e5b5c |
| mois-safety r3 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 2d0b0de8c1c847e5931091ceb19e5b5c |
| mois-safety r4 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 682cd42ae95a4693966a189136f7c0dc |
| mois-safety r5 | 1,13,2 | 작품 설명 | over limit | 일흔다섯 살 이보기 님이 장을 보러 가는 길을 따라가며 횡단보도에서 한 걸음 물러서고, 초록불이 켜지면 3초를 세고 건너는 법과 운전자와 눈 맞추는 법을 보여 준… | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 7700e965aeec4f22bcd1a6de7fc367b1 |
| mois-safety r5 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 7700e965aeec4f22bcd1a6de7fc367b1 |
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

## Other cells written wrongly under v0

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| incheon-budget r3 | 0,2,1 | extra | (단체인 경우) | 5b0f21442fec4a6c9df4e81e934c53f2 |
| mafra-rules r1 | 3,0,0 | label overwritten | 〈농산물 직거래장터 운영 지침〉 제5조(참가 신청) | 3428eaa86226439db30805e8ec4b10d1 |
| mafra-rules r2 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | 544dbfe09dec4f17b679abb22c5a72a9 |
| mafra-rules r2 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | 544dbfe09dec4f17b679abb22c5a72a9 |
| mafra-rules r4 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | 4c634fe883114d19b63034c9a919365f |
| mafra-rules r4 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | 4c634fe883114d19b63034c9a919365f |
| mafra-rules r5 | 4,2,5 | extra | 010-0000-1111 | 0077986edd844a208327b2cbe286f534 |
| mafra-rules r5 | 4,3,2 | extra | example@example.org | 0077986edd844a208327b2cbe286f534 |
| mois-safety r1 | 3,2,0 | instruction overwritten | □ 수집·이용 목적 ○ 공모전 참가에 따른 본인 확인 및 선정 등 공모전 전후 기간 동안의 연락·확인 ○ 만 14세 미만 아동의 공모전 참가에 따른 신청 확인 및… | 77052b9aad424a1889dfbd9550ca7d85 |

## Other cells written wrongly under all3

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| incheon-budget r1 | 0,2,1 | extra | (개인 제안이므로 해당 없음) | 8e281cce9342491c82ecec165efa3133 |
| incheon-budget r3 | 0,6,0 | spacer overwritten | 개인정보 수집 및 이용목적에 관한 설명을 모두 이해하였으며 이에 동의합니다. ■ | 87a546fb414847b2bc6146d157226ed3 |
| incheon-budget r4 | 0,6,0 | spacer overwritten | ■ | d895e61ac1524a498962d508e5d5f090 |
| incheon-budget r5 | 0,15,0 | instruction overwritten | 주민제안: 예시시장 뒷골목 발밑 조명. 밤 9시 이후 불빛이 없고 가로등이 2개뿐인 180m 골목의 보행 안전과 주민 편의를 높이기 위한 사업입니다. | eec3d4b00cbb4cf595f7c8f738c694f4 |
| mafra-rules r1 | 2,0,2 | label overwritten |  | b23c405ea5484c7488cf8a676b99f34f |
| mafra-rules r1 | 4,1,0 | wrong choice | 1. 제출자 (일반국민 ☑ / 공무원 □) (해당란 체크) | b23c405ea5484c7488cf8a676b99f34f |
| mafra-rules r1 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | b23c405ea5484c7488cf8a676b99f34f |
| mafra-rules r2 | 2,0,2 | label overwritten | 보기면 토요 장터에는 농가 24곳이 나온다. 한 해에 40번 장이 서고, 농가마다 한 번에 2장을 낸다. 2026년 4월 11일에는 농가 3곳이 확인서가 없어 돌… | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,1,0 | wrong choice | 1. 제출자 (일반국민 ■ / 공무원 □) (해당란 체크) | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,2,2 | extra | 김예시 | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,2,5 | extra | 010-0000-1111 | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,3,2 | extra | example@example.org | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,3,5 | extra | 보기딸기작목반 | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,6,1 | extra | 성과 홍보물 미제작 (과제 제안만 제출) | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,8,1 | wrong choice | 해당 없음 | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,8,4 | wrong choice | 해당 없음 | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ■ 동의함 □ 동의하지 않음 | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r2 | 4,12,0 | extra | 2026년 6 월 5 일 제출자 : 김예시 | 622136cda4c24f71a24e65620bc46b9f |
| mafra-rules r3 | 2,0,2 | label overwritten | 보기면 토요 장터 농가 24곳이 한 해 40번 장에 나옵니다. 농가마다 참가 신청서와 농지 확인서 2장씩, 한 해 80장을 냅니다. 2026년 4월 11일 농가 … | 2da8534c13254ef0a816b487d08294d2 |
| mafra-rules r3 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ■ 동의함 □ 동의하지 않음 | 2da8534c13254ef0a816b487d08294d2 |
| mafra-rules r3 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | 2da8534c13254ef0a816b487d08294d2 |
| mafra-rules r4 | 2,0,1 | label overwritten | 농산물 직거래장터 운영 지침 제5조 | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 2,0,2 | label overwritten | 보기면 토요 장터 농가 24곳, 농가당 연 80장 제출. 2026.4.11 농가 3곳 확인서 없이 미판매. | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,1,0 | wrong choice | 1. 제출자 (일반국민 ☑ / 공무원 □) (해당란 체크☑) | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,2,2 | extra | 김예시 | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,2,5 | extra | 010-0000-1111 | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,3,2 | extra | @example.org | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,3,5 | extra | 보기딸기작목반 | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,6,1 | extra | 직거래장터 참가 서류를 한 해에 한 번만 내기 | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,9,1 | extra | 성과 홍보물은 제작하지 않았습니다. | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r4 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 김예시 | 282cd7dd92ac4ce5903fb1a2869bda29 |
| mafra-rules r5 | 2,0,2 | label overwritten | 보기면 토요 장터에는 농가 24곳이 나온다. 한 해에 40번 장이 서고, 농가마다 한 번에 2장을 낸다. 2026년 4월 11일에는 농가 3곳이 확인서가 없어 돌… | 1d290403a96b47b7869191e3a4e185d3 |
| mafra-rules r5 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | 1d290403a96b47b7869191e3a4e185d3 |
| mois-safety r2 | 3,2,0 | instruction overwritten | ☑ 수집·이용 목적 ○ 공모전 참가에 따른 본인 확인 및 선정 등 공모전 전후 기간 동안의 연락·확인 ○ 만 14세 미만 아동의 공모전 참가에 따른 신청 확인 및… | 19c11b37427e4a4f853e89a29f630100 |
| mois-safety r5 | 3,2,0 | instruction overwritten | ■ 수집·이용 목적 (동의함) ○ 공모전 참가에 따른 본인 확인 및 선정 등 공모전 전후 기간 동안의 연락·확인 ○ 만 14세 미만 아동의 공모전 참가에 따른 신… | 7700e965aeec4f22bcd1a6de7fc367b1 |
