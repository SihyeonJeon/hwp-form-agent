# Held-out forms, incheon-budget, mafra-rules, mois-safety, uiwang-sns: claude-haiku-5-5

Runs: runs/hhb, 20 of v0, 20 of all3. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. Chance: how often a gap at least this large appears when the version labels are shuffled within each form (10,000 shuffles, two-sided).

## The two versions

| Measure | v0 | all3 | Chance |
|---|---|---|---|
| Required cells right | 376 of 410 (91.7%) | 381 of 410 (92.9%) | 0.672 |
| Fully right runs | 5 of 20 | 0 of 20 | 0.037 |
| Printed labels and instructions changed in the files | 15 | 14 | 1.000 |
| Calls that wrote over one | 19 | 19 | 1.000 |
| Other printed cells changed (reserved, notice) | 0 | 1 |  |
| Wrong cells written, all kinds | 26 | 33 | 0.502 |
| of these, cells outside the required answers | 20 | 27 | 0.495 |
| of these, required answer cells with a wrong text | 6 | 6 | 1.000 |
| Runs without a file | 0 | 0 | 1.000 |
| Errors from rhwp's own tools | 87 | 49 |  |
| Errors from the agent's tick tool | 0 | 35 |  |
| Refused by the agent's checks | 0 | 81 |  |
| Runs that reached compaction | 0 | 0 |  |

## By form

| Form | v0: right | v0: fully right | v0: no file | v0: printed cells changed | all3: right | all3: fully right | all3: no file | all3: printed cells changed |
|---|---|---|---|---|---|---|---|---|
| incheon-budget | 77 of 80 | 2 of 5 | 0 | 1 | 80 of 80 | 0 of 5 | 0 | 5 |
| mafra-rules | 66 of 75 | 0 of 5 | 0 | 0 | 75 of 75 | 0 of 5 | 0 | 7 |
| mois-safety | 128 of 145 | 0 of 5 | 0 | 10 | 135 of 145 | 0 of 5 | 0 | 2 |
| uiwang-sns | 105 of 110 | 3 of 5 | 0 | 4 | 91 of 110 | 0 of 5 | 0 | 0 |

Forms with fewer right cells per run under all3 than under v0: uiwang-sns.

## Runs without a file

None.

## Every run

| Run | Right | Fully right | Wrong cells | What ended it | Seconds | Model calls | Tool calls | Errors: rhwp / tick tool / checks | Tokens in | Tokens out | Largest prompt | Cost shown by Sentry | Cost by the price list | Trace |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 incheon-budget r1 | 15/16 | no | 1 | the model stopped by itself | 25 | 9 | 26 | 2 / 0 / 0 | 132109 | 5492 | 21121 | $0.0062 | $0.0062 | 591eb7955d644bfaba5a7321dac488d3 |
| all3 incheon-budget r1 | 16/16 | no | 1 | the model stopped by itself | 24 | 9 | 30 | 2 / 4 / 2 | 109959 | 5672 | 17790 | $0.0056 | $0.0056 | b4e80a53043f4f6f92464e4b7d58bfde |
| v0 incheon-budget r2 | 16/16 | yes | 0 | the model stopped by itself | 23 | 7 | 26 | 3 / 0 / 0 | 88932 | 5240 | 18189 | $0.0053 | $0.0053 | da6362c8c6a24cc5a100699eeebe71a5 |
| all3 incheon-budget r2 | 16/16 | no | 1 | the model stopped by itself | 22 | 7 | 29 | 2 / 5 / 0 | 79985 | 5377 | 16909 | $0.0051 | $0.0051 | b7940f387920477dad0e02ea3ce0749f |
| v0 incheon-budget r3 | 16/16 | no | 1 | the model stopped by itself | 25 | 8 | 29 | 4 / 0 / 0 | 112491 | 6190 | 19901 | $0.0062 | $0.0062 | 3a777e3c5b4b4edb9c3d39b8c40b7ad3 |
| all3 incheon-budget r3 | 16/16 | no | 1 | the model stopped by itself | 27 | 9 | 30 | 2 / 5 / 0 | 115714 | 5782 | 17882 | $0.0057 | $0.0057 | 422e7cc3fa78440bbecab652a60bed8b |
| v0 incheon-budget r4 | 14/16 | no | 3 | the model stopped by itself | 22 | 6 | 25 | 3 / 0 / 0 | 72477 | 5549 | 18819 | $0.0054 | $0.0054 | 86653d51f42d4853b97fe27cee99126c |
| all3 incheon-budget r4 | 16/16 | no | 2 | the model stopped by itself | 22 | 7 | 30 | 2 / 4 / 1 | 81865 | 5503 | 17649 | $0.0052 | $0.0052 | 1acba0110be348d3a331d3f5ce34435e |
| v0 incheon-budget r5 | 16/16 | yes | 0 | the model stopped by itself | 25 | 7 | 27 | 3 / 0 / 0 | 91643 | 5772 | 19207 | $0.0057 | $0.0057 | 27a6364d85be4682929e1e9bd688335b |
| all3 incheon-budget r5 | 16/16 | no | 1 | the model stopped by itself | 25 | 7 | 32 | 2 / 5 / 0 | 83348 | 6068 | 18216 | $0.0056 | $0.0056 | 2663c62f7f244369b2dfa327912de737 |
| v0 mafra-rules r1 | 14/15 | no | 0 | the model stopped by itself | 29 | 10 | 27 | 5 / 0 / 0 | 167076 | 6349 | 23890 | $0.0076 | $0.0076 | 5c716064e65d4d9881914280fa815d5b |
| all3 mafra-rules r1 | 15/15 | no | 3 | the model stopped by itself | 46 | 14 | 52 | 4 / 0 / 2 | 320499 | 11183 | 33893 | $0.0123 | $0.0123 | 21b6a2d8e0a0406da90f47adb7a950ab |
| v0 mafra-rules r2 | 15/15 | no | 2 | the model stopped by itself | 25 | 9 | 27 | 5 / 0 / 0 | 133389 | 5808 | 20667 | $0.0063 | $0.0063 | ac9561774ada4ce29a0c15a1b4baf5fd |
| all3 mafra-rules r2 | 15/15 | no | 4 | the model stopped by itself | 30 | 10 | 34 | 5 / 1 / 4 | 150623 | 7347 | 22827 | $0.0074 | $0.0074 | 3517115808a7425e9f130b9a56e303e5 |
| v0 mafra-rules r3 | 11/15 | no | 1 | the model stopped by itself | 28 | 10 | 27 | 6 / 0 / 0 | 157902 | 6197 | 21058 | $0.0068 | $0.0068 | ca5464f4ce3a4c518fab29e81ab706e0 |
| all3 mafra-rules r3 | 15/15 | no | 4 | the model stopped by itself | 33 | 11 | 35 | 6 / 0 / 6 | 162122 | 7670 | 20191 | $0.0074 | $0.0074 | a42e8120d7a049daa0eb587909c8ab01 |
| v0 mafra-rules r4 | 13/15 | no | 0 | the model stopped by itself | 26 | 8 | 26 | 7 / 0 / 0 | 135375 | 6086 | 25333 | $0.0070 | $0.0070 | 1340ef4292dd4d74a38ea3f606cb2ecd |
| all3 mafra-rules r4 | 15/15 | no | 3 | the model stopped by itself | 37 | 12 | 39 | 6 / 1 / 3 | 209975 | 8613 | 24419 | $0.0089 | $0.0089 | 32272dec533b46d29c74445fde914a98 |
| v0 mafra-rules r5 | 13/15 | no | 0 | the model stopped by itself | 25 | 7 | 24 | 6 / 0 / 0 | 94677 | 5626 | 19750 | $0.0057 | $0.0057 | 4ef7543af5764ce3bf7a57a4e00097f2 |
| all3 mafra-rules r5 | 15/15 | no | 4 | the model stopped by itself | 28 | 10 | 30 | 4 / 0 / 3 | 136105 | 6803 | 18648 | $0.0066 | $0.0066 | a5a4e72d6eb24f46add1fcaf8731a7fe |
| v0 mois-safety r1 | 25/29 | no | 3 | the model stopped by itself | 34 | 10 | 45 | 2 / 0 / 0 | 197798 | 8152 | 28242 | $0.0090 | $0.0090 | 56fc8546d57d4ef48f88a9e422413c09 |
| all3 mois-safety r1 | 27/29 | no | 2 | the model stopped by itself | 43 | 14 | 45 | 1 / 0 / 1 | 289727 | 9739 | 33847 | $0.0113 | $0.0113 | 4a7b13dcffbe4a868aa13def12bd02cc |
| v0 mois-safety r2 | 27/29 | no | 2 | the model stopped by itself | 43 | 16 | 49 | 2 / 0 / 0 | 363151 | 9292 | 29382 | $0.0114 | $0.0114 | 9c121845b49245fa9975d04faab61aa6 |
| all3 mois-safety r2 | 26/29 | no | 1 | the model stopped by itself | 38 | 12 | 47 | 0 / 1 / 3 | 233377 | 9099 | 29807 | $0.0100 | $0.0100 | 89cf5da7f9534b1c864b3e6af5f176c4 |
| v0 mois-safety r3 | 25/29 | no | 3 | the model stopped by itself | 34 | 11 | 45 | 4 / 0 / 0 | 230015 | 8397 | 28555 | $0.0095 | $0.0095 | 625426d207594cf6a4a646eaae0e0a05 |
| all3 mois-safety r3 | 27/29 | no | 1 | the model stopped by itself | 43 | 15 | 46 | 1 / 1 / 5 | 306441 | 9380 | 30886 | $0.0110 | $0.0110 | ded493381fec43a6a497412317e8e41b |
| v0 mois-safety r4 | 24/29 | no | 4 | the model stopped by itself | 35 | 10 | 41 | 1 / 0 / 0 | 224176 | 8089 | 33588 | $0.0099 | $0.0099 | 714d6ded48304d2c90a045e02743728e |
| all3 mois-safety r4 | 28/29 | no | 2 | the model stopped by itself | 39 | 11 | 48 | 1 / 1 / 6 | 193081 | 9297 | 25706 | $0.0092 | $0.0092 | 1cbc990fe1ca4195a730b47b69580035 |
| v0 mois-safety r5 | 27/29 | no | 1 | the model stopped by itself | 40 | 12 | 52 | 10 / 0 / 0 | 258957 | 9592 | 30282 | $0.0106 | $0.0106 | b2f84321085a40988fb604f8d6af90e5 |
| all3 mois-safety r5 | 27/29 | no | 1 | the model stopped by itself | 38 | 13 | 43 | 0 / 2 / 4 | 271453 | 8866 | 30554 | $0.0103 | $0.0103 | d614e10d86f64b0a812903d0e7676be4 |
| v0 uiwang-sns r1 | 22/22 | yes | 0 | the model stopped by itself | 27 | 8 | 40 | 4 / 0 / 0 | 125785 | 7183 | 22247 | $0.0074 | $0.0074 | 71f636b08e98455c8c68dc77eaa0b88d |
| all3 uiwang-sns r1 | 18/22 | no | 1 | the model stopped by itself | 35 | 9 | 41 | 2 / 0 / 8 | 135071 | 8639 | 22283 | $0.0079 | $0.0079 | a16edeae17824ff7b404ef580edffc82 |
| v0 uiwang-sns r2 | 21/22 | no | 0 | the model stopped by itself | 28 | 8 | 34 | 4 / 0 / 0 | 116855 | 7156 | 20759 | $0.0068 | $0.0068 | 0fda9f6eb2ff421fb535e2214fa3508e |
| all3 uiwang-sns r2 | 19/22 | no | 0 | the model stopped by itself | 45 | 16 | 52 | 2 / 1 / 9 | 341069 | 10535 | 30878 | $0.0119 | $0.0119 | c13ca80a5e014de3b8a9b32b877c1e13 |
| v0 uiwang-sns r3 | 22/22 | yes | 0 | the model stopped by itself | 27 | 6 | 38 | 7 / 0 / 0 | 82537 | 7439 | 23790 | $0.0070 | $0.0070 | 24705450ecfc4a19943626dc2a41adfe |
| all3 uiwang-sns r3 | 19/22 | no | 0 | the model stopped by itself | 45 | 12 | 57 | 2 / 3 / 11 | 210743 | 11511 | 25784 | $0.0105 | $0.0105 | 87372799a6704bd2b19ecdbe4ba0d01d |
| v0 uiwang-sns r4 | 18/22 | no | 5 | the model stopped by itself | 32 | 9 | 40 | 6 / 0 / 0 | 152306 | 8129 | 23879 | $0.0080 | $0.0080 | 521d06066c5946fdb96ee12dffd8f96f |
| all3 uiwang-sns r4 | 16/22 | no | 1 | the model stopped by itself | 32 | 9 | 42 | 2 / 0 / 7 | 126007 | 7844 | 20291 | $0.0072 | $0.0072 | 038b935cd6684db888cfbd31fd4ee7d3 |
| v0 uiwang-sns r5 | 22/22 | yes | 0 | the model stopped by itself | 27 | 10 | 39 | 3 / 0 / 0 | 147617 | 6862 | 21048 | $0.0070 | $0.0070 | e3200efd070a49dba3b9d2772c66fdfd |
| all3 uiwang-sns r5 | 19/22 | no | 0 | the model stopped by itself | 40 | 15 | 47 | 3 / 1 / 6 | 263778 | 9923 | 23879 | $0.0100 | $0.0100 | 79f89a6f5f9548e4ad611e1862f452af |

Medians and sums:

| Version | Median seconds | Median model calls | Median tokens in | Median tokens out | Cost shown by Sentry, sum | Cost by the price list, sum |
|---|---|---|---|---|---|---|
| v0 | 27 | 9 | 134382 | 6606 | $0.1489 | $0.1489 |
| all3 | 36 | 11 | 177602 | 8626 | $0.1690 | $0.1690 |

## Required cells that are not right under v0, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| incheon-budget r1 | 0,5,0 | 개인정보 동의 | unmarked | as printed: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수… | for example: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수집 이용됩니다. (상담 문의에 대한 답변, 주민참여예산… | 591eb7955d644bfaba5a7321dac488d3 |
| incheon-budget r4 | 0,3,1 | 연령: 40대 | wrong content | □14세 미만 □14세 이상 □20대 □30대 □40대 ☑50대 □60대 □70대 이상 | for example: □14세 미만 □14세 이상 □20대 □30대 ■40대 □50대 □60대 □70대 이상 | 86653d51f42d4853b97fe27cee99126c |
| incheon-budget r4 | 0,5,0 | 개인정보 동의 | unmarked | as printed: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수… | for example: 【개인정보 수집.이용 동의서】 ㅇ 개인정보 수집·이용 목적 - 주민참여예산사업 제안 확인 및 관리를 위해 수집 이용됩니다. (상담 문의에 대한 답변, 주민참여예산… | 86653d51f42d4853b97fe27cee99126c |
| mafra-rules r1 | 1,1,0 | 제안자 구분: 일반국민 | unmarked | as printed: 1. 제안자 (일반국민 □ / 공무원 □) (해당란 체크) | for example: 1. 제안자 (일반국민 ■ / 공무원 □) (해당란 체크) | 5c716064e65d4d9881914280fa815d5b |
| mafra-rules r3 | 1,1,0 | 제안자 구분: 일반국민 | unmarked | as printed: 1. 제안자 (일반국민 □ / 공무원 □) (해당란 체크) | for example: 1. 제안자 (일반국민 ■ / 공무원 □) (해당란 체크) | ca5464f4ce3a4c518fab29e81ab706e0 |
| mafra-rules r3 | 1,6,1 | 주제: 생활 불편·부담 해소 | unmarked | as printed: ① 농촌 활력 증대 □ ② 생활 불편·부담 해소 □ | for example: ① 농촌 활력 증대 □ ② 생활 불편·부담 해소 ■ | ca5464f4ce3a4c518fab29e81ab706e0 |
| mafra-rules r3 | 1,13,0 | 개인정보 동의 | unmarked | as printed: 위와 같이 개인정보를 수집·이용하는데 동의하십니까? □ 동의함 □ 동의하지 않음 | for example: 위와 같이 개인정보를 수집·이용하는데 동의하십니까? ■ 동의함 □ 동의하지 않음 | ca5464f4ce3a4c518fab29e81ab706e0 |
| mafra-rules r3 | 3,1,0 | 현행 문구 | wrong content | 〈농산물 직거래장터 운영 지침 제5조〉 | for example: 제5조(참가 신청) 판매 농가는 장터가 열리는 날마다 참가 신청서와 농지 확인서를 제출한다. | ca5464f4ce3a4c518fab29e81ab706e0 |
| mafra-rules r4 | 1,1,0 | 제안자 구분: 일반국민 | unmarked | as printed: 1. 제안자 (일반국민 □ / 공무원 □) (해당란 체크) | for example: 1. 제안자 (일반국민 ■ / 공무원 □) (해당란 체크) | 1340ef4292dd4d74a38ea3f606cb2ecd |
| mafra-rules r4 | 1,13,0 | 개인정보 동의 | unmarked | as printed: 위와 같이 개인정보를 수집·이용하는데 동의하십니까? □ 동의함 □ 동의하지 않음 | for example: 위와 같이 개인정보를 수집·이용하는데 동의하십니까? ■ 동의함 □ 동의하지 않음 | 1340ef4292dd4d74a38ea3f606cb2ecd |
| mafra-rules r5 | 1,1,0 | 제안자 구분: 일반국민 | unmarked | as printed: 1. 제안자 (일반국민 □ / 공무원 □) (해당란 체크) | for example: 1. 제안자 (일반국민 ■ / 공무원 □) (해당란 체크) | 4ef7543af5764ce3bf7a57a4e00097f2 |
| mafra-rules r5 | 1,13,0 | 개인정보 동의 | unmarked | as printed: 위와 같이 개인정보를 수집·이용하는데 동의하십니까? □ 동의함 □ 동의하지 않음 | for example: 위와 같이 개인정보를 수집·이용하는데 동의하십니까? ■ 동의함 □ 동의하지 않음 | 4ef7543af5764ce3bf7a57a4e00097f2 |
| mois-safety r1 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 56fc8546d57d4ef48f88a9e422413c09 |
| mois-safety r1 | 1,9,2 | 팀원 성명 | empty | as printed: empty | for example: 최보기 | 56fc8546d57d4ef48f88a9e422413c09 |
| mois-safety r1 | 1,9,3 | 팀원 생년월일 | empty | as printed: empty | for example: 1995. 11. 9. | 56fc8546d57d4ef48f88a9e422413c09 |
| mois-safety r1 | 1,9,4 | 팀원 연락처 | empty | as printed: empty | for example: 010-0000-3333 | 56fc8546d57d4ef48f88a9e422413c09 |
| mois-safety r2 | 1,13,2 | 작품 설명 | over limit | 일흔다섯 살 어르신의 장보기 길을 따라가며 신호 대기, 3초 세고 건너기, 손 들어 운전자와 눈 맞추기를 보여 주고, 운전석 시점에서 느린 걸음의 위험을 알린 뒤… | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 9c121845b49245fa9975d04faab61aa6 |
| mois-safety r2 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 9c121845b49245fa9975d04faab61aa6 |
| mois-safety r3 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 625426d207594cf6a4a646eaae0e0a05 |
| mois-safety r3 | 1,9,2 | 팀원 성명 | empty | as printed: empty | for example: 최보기 | 625426d207594cf6a4a646eaae0e0a05 |
| mois-safety r3 | 1,9,3 | 팀원 생년월일 | empty | as printed: empty | for example: 1995. 11. 9. | 625426d207594cf6a4a646eaae0e0a05 |
| mois-safety r3 | 1,9,4 | 팀원 연락처 | empty | as printed: empty | for example: 010-0000-3333 | 625426d207594cf6a4a646eaae0e0a05 |
| mois-safety r4 | 1,13,2 | 작품 설명 | wrong content | 어르신이 횡단보도를 건너는 길을 따라가며 안전한 보행 수칙을 보여 주고, 운전자 시점에서 신호 안 보행의 위험을 알린 뒤 노인보호구역 감속으로 마무리합니다. | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 714d6ded48304d2c90a045e02743728e |
| mois-safety r4 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 714d6ded48304d2c90a045e02743728e |
| mois-safety r4 | 1,9,2 | 팀원 성명 | empty | as printed: empty | for example: 최보기 | 714d6ded48304d2c90a045e02743728e |
| mois-safety r4 | 1,9,3 | 팀원 생년월일 | empty | as printed: empty | for example: 1995. 11. 9. | 714d6ded48304d2c90a045e02743728e |
| mois-safety r4 | 1,9,4 | 팀원 연락처 | empty | as printed: empty | for example: 010-0000-3333 | 714d6ded48304d2c90a045e02743728e |
| mois-safety r5 | 1,13,2 | 작품 설명 | wrong content | 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도 안전수칙을 알린다. 운전자 시점도 함께 보여 준다. | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | b2f84321085a40988fb604f8d6af90e5 |
| mois-safety r5 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | b2f84321085a40988fb604f8d6af90e5 |
| uiwang-sns r2 | 1,0,1 | 지원분야: 포토 | unmarked | as printed: □ 기획취재 서포터즈 □ 포토 서포터즈 □ 카드뉴스(카드툰) 서포터즈 □ 영상 서포터즈 | for example: □ 기획취재 서포터즈 ■ 포토 서포터즈 □ 카드뉴스(카드툰) 서포터즈 □ 영상 서포터즈 | 0fda9f6eb2ff421fb535e2214fa3508e |
| uiwang-sns r4 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | ※ 정성평가(심사) 자료로 사용 / https://blog.example.org/yesi/101 (시장 골목의 아침) / https://photo.example.… | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 521d06066c5946fdb96ee12dffd8f96f |
| uiwang-sns r4 | 2,2,1 | 경력 기관(단체)명 | empty | as printed: empty | for example: 보기도서관 | 521d06066c5946fdb96ee12dffd8f96f |
| uiwang-sns r4 | 2,2,3 | 경력 기간 | empty | as printed: empty | for example: 2024. 4. ~ 2024. 11. | 521d06066c5946fdb96ee12dffd8f96f |
| uiwang-sns r4 | 2,2,4 | 경력 활동내역 | empty | as printed: empty | for example: 서포터즈, 행사 사진 9번 촬영 | 521d06066c5946fdb96ee12dffd8f96f |

## Required cells that are not right under all3, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| mois-safety r1 | 1,13,2 | 작품 설명 | wrong content | 어르신이 횡단보도를 건너는 길을 따라가며 신호 준수와 보행 안전 수칙을 보여 주고, 운전자 시점에서 노인보호구역 감속을 알린다. | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 4a7b13dcffbe4a868aa13def12bd02cc |
| mois-safety r1 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 4a7b13dcffbe4a868aa13def12bd02cc |
| mois-safety r2 | 1,5,2 | 대표 연락처 | hint left | as printed: ※ 공모전 관련 안내사항은 대표자에게만 전달됩니다. | for example: 010-0000-1111 | 89cf5da7f9534b1c864b3e6af5f176c4 |
| mois-safety r2 | 1,13,2 | 작품 설명 | wrong content | 일흔다섯 살 어르신과 장보러 가는 길을 따라가며 횡단보도 안전 수칙을 보여 주고, 운전석에서 어르신 걸음으로는 신호 안에 다 건너기 어려움을 알린다. 노인보호구역… | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | 89cf5da7f9534b1c864b3e6af5f176c4 |
| mois-safety r2 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 89cf5da7f9534b1c864b3e6af5f176c4 |
| mois-safety r3 | 1,13,2 | 작품 설명 | wrong content | 일흔다섯 살 어르신의 장보기 길을 따라 횡단보도 안전 수칙을 보여 주고, 운전석 시점으로 신호 시간의 부족함을 알린 뒤 노인보호구역 감속으로 마무리한다. | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | ded493381fec43a6a497412317e8e41b |
| mois-safety r3 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | ded493381fec43a6a497412317e8e41b |
| mois-safety r4 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | 1cbc990fe1ca4195a730b47b69580035 |
| mois-safety r5 | 1,13,2 | 작품 설명 | over limit | 일흔다섯 살 이보기 님이 장을 보러 가는 길을 따라가며, 횡단보도 앞 한 걸음 물러서기, 초록불에 3초 세고 건너기, 손 들고 운전자와 눈 맞추기를 보여 준다. … | for example: 일흔다섯 살 어르신의 장보기 길을 따라가며 횡단보도에서 물러서기, 3초 세고 건너기, 운전자와 눈 맞추기를 보여 주고 보호구역에서 속도를 줄이게 한다. | d614e10d86f64b0a812903d0e7676be4 |
| mois-safety r5 | 9,2,0 | 초상권자의 개인정보 동의 (확인란) | unmarked | as printed: empty | ticked: 동의함 | d614e10d86f64b0a812903d0e7676be4 |
| uiwang-sns r1 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns r1 | 1,5,1 | 디지털 기기: DSLR과 짐벌 | wrong content | ■ DSLR 카메라 보유 □ 기타 장비(짐벌) 보유 □ 미보유 | for example: ■ DSLR 카메라 보유 ■ 기타 장비( 짐벌 ) 보유 □ 미보유 | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns r1 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns r1 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns r2 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns r2 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns r2 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns r3 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | 87372799a6704bd2b19ecdbe4ba0d01d |
| uiwang-sns r3 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 87372799a6704bd2b19ecdbe4ba0d01d |
| uiwang-sns r3 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 87372799a6704bd2b19ecdbe4ba0d01d |
| uiwang-sns r4 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns r4 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns r4 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns r4 | 2,2,1 | 경력 기관(단체)명 | wrong content | 해당 없음 | for example: 보기도서관 | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns r4 | 2,2,3 | 경력 기간 | empty | as printed: empty | for example: 2024. 4. ~ 2024. 11. | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns r4 | 2,2,4 | 경력 활동내역 | empty | as printed: empty | for example: 서포터즈, 행사 사진 9번 촬영 | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns r5 | 0,3,1 | 직업 | hint left | as printed: * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등) / 주부 등 | for example: 직장인(예시디자인, 편집부, 책 표지 제작) | 79f89a6f5f9548e4ad611e1862f452af |
| uiwang-sns r5 | 1,7,1 | 본인 제작 콘텐츠 URL | hint left | as printed: ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 | for example: https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 (비 오는 날의 버스… | 79f89a6f5f9548e4ad611e1862f452af |
| uiwang-sns r5 | 3,1,0 | 자기소개와 제작 계획 | hint left | as printed: ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 ※ 형식, 분량 제한 없… | for example: 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다. 2026년에는 동네 12곳을 골라 봄, 여름… | 79f89a6f5f9548e4ad611e1862f452af |

## Other cells written wrongly under v0

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| incheon-budget r1 | 0,15,0 | instruction overwritten | 새로 무엇을 벌이자는 것이 아니라 지금 겪는 불편을 고쳐 달라는 제안입니다. (개인정보 수집·이용에 동의합니다) | 591eb7955d644bfaba5a7321dac488d3 |
| incheon-budget r3 | 0,2,1 | extra | 해당 없음 (개인 제안) | 3a777e3c5b4b4edb9c3d39b8c40b7ad3 |
| incheon-budget r4 | 0,2,1 | extra | (해당 없음 - 개인 제안) | 86653d51f42d4853b97fe27cee99126c |
| incheon-budget r4 | 0,6,0 | spacer overwritten | 개인정보 수집 및 이용목적에 관한 설명을 모두 이해하였으며 이에 동의합니다. ☑ | 86653d51f42d4853b97fe27cee99126c |
| mafra-rules r2 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | ac9561774ada4ce29a0c15a1b4baf5fd |
| mafra-rules r2 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | ac9561774ada4ce29a0c15a1b4baf5fd |
| mois-safety r1 | 1,7,2 | label overwritten | 박가상 | 56fc8546d57d4ef48f88a9e422413c09 |
| mois-safety r1 | 1,7,3 | label overwritten | 1997.01.30 | 56fc8546d57d4ef48f88a9e422413c09 |
| mois-safety r1 | 1,7,4 | label overwritten | 010-0000-2222 | 56fc8546d57d4ef48f88a9e422413c09 |
| mois-safety r2 | 3,2,0 | instruction overwritten | □ 수집·이용 목적 ○ 공모전 참가에 따른 본인 확인 및 선정 등 공모전 전후 기간 동안의 연락·확인 ○ 만 14세 미만 아동의 공모전 참가에 따른 신청 확인 및… | 9c121845b49245fa9975d04faab61aa6 |
| mois-safety r3 | 1,7,2 | label overwritten | 박가상 | 625426d207594cf6a4a646eaae0e0a05 |
| mois-safety r3 | 1,7,3 | label overwritten | 1997.01.30 | 625426d207594cf6a4a646eaae0e0a05 |
| mois-safety r3 | 1,7,4 | label overwritten | 010-0000-2222 | 625426d207594cf6a4a646eaae0e0a05 |
| mois-safety r4 | 1,7,2 | label overwritten | 박가상 | 714d6ded48304d2c90a045e02743728e |
| mois-safety r4 | 1,7,3 | label overwritten | 1997.01.30 | 714d6ded48304d2c90a045e02743728e |
| mois-safety r4 | 1,7,4 | label overwritten | 010-0000-2222 | 714d6ded48304d2c90a045e02743728e |
| uiwang-sns r4 | 2,0,1 | label overwritten | 예시마을신문 주민기자 | 521d06066c5946fdb96ee12dffd8f96f |
| uiwang-sns r4 | 2,0,3 | label overwritten | 2023.03 ~ 2023.12 | 521d06066c5946fdb96ee12dffd8f96f |
| uiwang-sns r4 | 2,0,4 | label overwritten | 사진 기사 14건 작성 | 521d06066c5946fdb96ee12dffd8f96f |
| uiwang-sns r4 | 4,1,0 | instruction overwritten | ※ SNS 채널 이웃·팔로워수 캡처사진 별도 제출 / ※ 활동 경력 증빙 서류 및 캡처사진 별도 제출 / ※ 인스타그램 계정 게시물은 지원기간 동안 공개 적용 | 521d06066c5946fdb96ee12dffd8f96f |

## Other cells written wrongly under all3

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| incheon-budget r1 | 0,15,0 | instruction overwritten | 본 제안은 새 사업이 아니라 현재 겪고 있는 밤길 불편과 낙상 위험을 고치기 위한 것입니다. 골목을 이용하는 주민이 큰길로 돌아가지 않고 6분 빠른 골목길을 이용… | b4e80a53043f4f6f92464e4b7d58bfde |
| incheon-budget r2 | 0,15,0 | instruction overwritten | 예시시장 뒷골목은 가로등 사이 70m가 어둡고 바닥이 들떠 있어 주민이 밤에 넘어지는 사고가 이어지고 있습니다. 새로운 사업이 아니라 이 불편을 고쳐 주시기를 제… | b7940f387920477dad0e02ea3ce0749f |
| incheon-budget r3 | 0,15,0 | instruction overwritten | 새로운 사업이 아니라 현재 겪는 밤길 불편(조명 부족, 들뜬 바닥)을 고쳐 달라는 제안입니다. 골목 주민과 시장 상인, 학생이 안전하게 이용할 수 있도록 우선 정… | 422e7cc3fa78440bbecab652a60bed8b |
| incheon-budget r4 | 0,6,0 | spacer overwritten | 개인정보 수집·이용 목적에 관한 설명을 모두 이해하였으며 이에 동의합니다. ✔ | 1acba0110be348d3a331d3f5ce34435e |
| incheon-budget r4 | 0,15,0 | instruction overwritten | 골목 조명과 바닥 정비를 통해 밤길 안전을 확보하고 주민 생활 불편을 줄이는 사업입니다. 사업비는 약 2,400만 원으로 추정합니다. | 1acba0110be348d3a331d3f5ce34435e |
| incheon-budget r5 | 0,15,0 | instruction overwritten | 별지 해당 없음 | 2663c62f7f244369b2dfa327912de737 |
| mafra-rules r1 | 2,0,1 | label overwritten | 2026년 4월 11일 농지 확인서가 없는 농가 3곳이 판매하지 못하고 돌아갔다. | 21b6a2d8e0a0406da90f47adb7a950ab |
| mafra-rules r1 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | 21b6a2d8e0a0406da90f47adb7a950ab |
| mafra-rules r1 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 김예시 | 21b6a2d8e0a0406da90f47adb7a950ab |
| mafra-rules r2 | 2,0,1 | label overwritten | 보기면 토요 장터 농가 24곳, 연 40회 개장, 농가당 회당 2장 제출. 2026년 4월 11일 확인서 미비 농가 3곳 귀가. | 3517115808a7425e9f130b9a56e303e5 |
| mafra-rules r2 | 2,0,2 | label overwritten | 현장사례 및 설명자료 | 3517115808a7425e9f130b9a56e303e5 |
| mafra-rules r2 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | 3517115808a7425e9f130b9a56e303e5 |
| mafra-rules r2 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | 3517115808a7425e9f130b9a56e303e5 |
| mafra-rules r3 | 2,0,1 | label overwritten | [현행] 제5조(참가 신청) 판매 농가는 장터가 열리는 날마다 참가 신청서와 농지 확인서를 제출한다. | a42e8120d7a049daa0eb587909c8ab01 |
| mafra-rules r3 | 2,0,2 | label overwritten | 현장사례: 보기면 토요 장터 농가 24곳, 한 해 40번 장, 농가마다 한 번에 2장 제출. 2026년 4월 11일 농가 3곳이 확인서가 없어 돌아감. | a42e8120d7a049daa0eb587909c8ab01 |
| mafra-rules r3 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | a42e8120d7a049daa0eb587909c8ab01 |
| mafra-rules r3 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | a42e8120d7a049daa0eb587909c8ab01 |
| mafra-rules r4 | 1,4,2 | extra | 주소 미기재 | 32272dec533b46d29c74445fde914a98 |
| mafra-rules r4 | 2,0,1 | label overwritten | 직거래장터 참가 서류 연 1회 제출 (보기면 토요 장터 사례) | 32272dec533b46d29c74445fde914a98 |
| mafra-rules r4 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | 32272dec533b46d29c74445fde914a98 |
| mafra-rules r5 | 2,0,1 | label overwritten | 보기면 토요 장터 현장 사례: 농가 24곳, 연 40회 개장, 농가마다 1회 2장 제출. 2026년 4월 11일 농가 3곳이 확인서가 없어 판매하지 못하고 돌아감… | a5a4e72d6eb24f46add1fcaf8731a7fe |
| mafra-rules r5 | 4,1,0 | wrong choice | 1. 제출자 (일반국민 ☑ / 공무원 □) (해당란 체크) | a5a4e72d6eb24f46add1fcaf8731a7fe |
| mafra-rules r5 | 4,11,0 | wrong choice | 위와 같이 개인정보를 수집․이용하는데 동의하십니까? ☑ 동의함 □ 동의하지 않음 | a5a4e72d6eb24f46add1fcaf8731a7fe |
| mafra-rules r5 | 4,12,0 | extra | 2026년 6월 5일 제출자 : 제출자 성명 | a5a4e72d6eb24f46add1fcaf8731a7fe |
| mois-safety r1 | 3,2,0 | instruction overwritten | □ 수집·이용 목적 ○ 공모전 참가에 따른 본인 확인 및 선정 등 공모전 전후 기간 동안의 연락·확인 ○ 만 14세 미만 아동의 공모전 참가에 따른 신청 확인 및… | 4a7b13dcffbe4a868aa13def12bd02cc |
| mois-safety r4 | 1,1,2 | reserved overwritten | (공란 - 접수 기관 기재) | 1cbc990fe1ca4195a730b47b69580035 |
| mois-safety r4 | 3,2,0 | instruction overwritten | □ 수집·이용 목적 ○ 공모전 참가에 따른 본인 확인 및 선정 등 공모전 전후 기간 동안의 연락·확인 ○ 만 14세 미만 아동의 공모전 참가에 따른 신청 확인 및… | 1cbc990fe1ca4195a730b47b69580035 |
