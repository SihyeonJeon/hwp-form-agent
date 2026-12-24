# Held-out forms, guri-policy, heritage, procurement, seoul-paperwork: qwen4-35b-a3b

Runs: runs/hqa, 20 of v0, 20 of all3. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. Chance: how often a gap at least this large appears when the version labels are shuffled within each form (10,000 shuffles, two-sided).

## The two versions

| Measure | v0 | all3 | Chance |
|---|---|---|---|
| Required cells right | 243 of 250 (97.2%) | 245 of 250 (98.0%) | 0.755 |
| Fully right runs | 11 of 20 | 11 of 20 | 1.000 |
| Printed labels and instructions changed in the files | 0 | 0 | 1.000 |
| Calls that wrote over one | 0 | 0 | 1.000 |
| Other printed cells changed (reserved, notice) | 1 | 0 |  |
| Wrong cells written, all kinds | 11 | 10 | 1.000 |
| of these, cells outside the required answers | 9 | 6 | 0.839 |
| of these, required answer cells with a wrong text | 2 | 4 | 0.729 |
| Runs without a file | 0 | 0 | 1.000 |
| Errors from rhwp's own tools | 34 | 29 |  |
| Errors from the agent's tick tool | 0 | 11 |  |
| Refused by the agent's checks | 0 | 38 |  |
| Runs that reached compaction | 0 | 0 |  |

## By form

| Form | v0: right | v0: fully right | v0: no file | v0: printed cells changed | all3: right | all3: fully right | all3: no file | all3: printed cells changed |
|---|---|---|---|---|---|---|---|---|
| guri-policy | 73 of 75 | 1 of 5 | 0 | 0 | 74 of 75 | 0 of 5 | 0 | 0 |
| heritage | 60 of 65 | 0 of 5 | 0 | 0 | 64 of 65 | 4 of 5 | 0 | 0 |
| procurement | 40 of 40 | 5 of 5 | 0 | 0 | 40 of 40 | 5 of 5 | 0 | 0 |
| seoul-paperwork | 70 of 70 | 5 of 5 | 0 | 0 | 67 of 70 | 2 of 5 | 0 | 0 |

Forms with fewer right cells per run under all3 than under v0: seoul-paperwork.

## Runs without a file

None.

## Every run

| Run | Right | Fully right | Wrong cells | What ended it | Seconds | Model calls | Tool calls | Errors: rhwp / tick tool / checks | Tokens in | Tokens out | Largest prompt | Cost shown by Sentry | Cost by the price list | Trace |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 guri-policy r1 | 15/15 | no | 2 | the model stopped by itself | 343 | 13 | 32 | 1 / 0 / 0 | 115612 | 3477 | 13381 | $0.0007 | none | b9a662924f0f4a36a30f1773abbe028f |
| all3 guri-policy r1 | 15/15 | no | 1 | the model stopped by itself | 300 | 40 | 38 | 2 / 0 / 3 | 321586 | 3811 | 11333 | $0.0007 | none | 5266713b76c049cb86080a84f7660662 |
| v0 guri-policy r2 | 15/15 | no | 1 | the model stopped by itself | 488 | 21 | 60 | 3 / 0 / 0 | 263352 | 5944 | 20334 | $0.0012 | none | dc84531648084239a70c362ae76adaaa |
| all3 guri-policy r2 | 15/15 | no | 1 | the model stopped by itself | 761 | 45 | 43 | 3 / 0 / 0 | 314450 | 12208 | 11533 | $0.0020 | none | d9404b7b53cb4b0ea1cc4f42f86b7b6e |
| v0 guri-policy r3 | 13/15 | no | 7 | the model stopped by itself | 277 | 12 | 30 | 1 / 0 / 0 | 103320 | 3364 | 11917 | $0.0007 | none | 687c39b1ff62400aa9ee5657f42e1b1c |
| all3 guri-policy r3 | 14/15 | no | 2 | the model stopped by itself | 291 | 39 | 37 | 1 / 0 / 4 | 279465 | 3780 | 11185 | $0.0007 | none | 1771b0bd40d6434ea208549cdbf2924a |
| v0 guri-policy r4 | 15/15 | yes | 0 | the model stopped by itself | 374 | 15 | 35 | 4 / 0 / 0 | 160388 | 4230 | 14732 | $0.0009 | none | 05ebf217237c40d496d126a1eefa29d3 |
| all3 guri-policy r4 | 15/15 | no | 1 | the model stopped by itself | 365 | 25 | 42 | 1 / 0 / 4 | 250407 | 3928 | 15279 | $0.0008 | none | f52cb8fbf6484daa8e199f113c719f13 |
| v0 guri-policy r5 | 15/15 | no | 1 | the model stopped by itself | 311 | 32 | 31 | 1 / 0 / 0 | 279572 | 3280 | 13085 | $0.0007 | none | 64a71c2a2cbc40d5ab6676173b616fa6 |
| all3 guri-policy r5 | 15/15 | no | 2 | the model stopped by itself | 274 | 21 | 35 | 2 / 0 / 3 | 172124 | 3689 | 10302 | $0.0006 | none | 368af809ec394ba18f5f767b7bd5cb5a |
| v0 heritage r1 | 12/13 | no | 0 | the model stopped by itself | 201 | 18 | 17 | 0 / 0 / 0 | 99601 | 1737 | 7662 | $0.0004 | none | 7ba65d4aa7d94d15884ecef9525f7d18 |
| all3 heritage r1 | 13/13 | yes | 0 | the model stopped by itself | 204 | 14 | 22 | 0 / 1 / 0 | 76296 | 2104 | 6780 | $0.0004 | none | 54650d29d7624d20b37a092d43bda838 |
| v0 heritage r2 | 12/13 | no | 0 | the model stopped by itself | 159 | 7 | 17 | 0 / 0 / 0 | 39210 | 1678 | 7601 | $0.0004 | none | 7827dbb763b04d38ac9c7cba6f09bd85 |
| all3 heritage r2 | 12/13 | no | 0 | the model stopped by itself | 166 | 9 | 19 | 0 / 1 / 1 | 46539 | 2058 | 6633 | $0.0004 | none | b6ec4101a085468d8b37ef1000ce1aef |
| v0 heritage r3 | 12/13 | no | 0 | the model stopped by itself | 167 | 9 | 17 | 0 / 0 / 0 | 47679 | 1826 | 7658 | $0.0004 | none | c31152e8da8642fba7bed8fe2886bb93 |
| all3 heritage r3 | 13/13 | yes | 0 | the model stopped by itself | 135 | 9 | 18 | 0 / 1 / 0 | 41694 | 1905 | 5820 | $0.0003 | none | f3f0cf6d01e1429d9e0406ce769b56cb |
| v0 heritage r4 | 12/13 | no | 0 | the model stopped by itself | 252 | 11 | 30 | 0 / 0 / 0 | 70741 | 3082 | 10058 | $0.0006 | none | fd023317587a4d83b52047fa951ce005 |
| all3 heritage r4 | 13/13 | yes | 0 | the model stopped by itself | 162 | 21 | 20 | 0 / 1 / 1 | 104510 | 1960 | 6398 | $0.0004 | none | 6a350aebadd748e1881038c220f8bf25 |
| v0 heritage r5 | 12/13 | no | 0 | the model stopped by itself | 172 | 10 | 17 | 0 / 0 / 0 | 53012 | 1898 | 7756 | $0.0004 | none | f12654481cba49b59cff5466de56a4bc |
| all3 heritage r5 | 13/13 | yes | 0 | the model stopped by itself | 137 | 10 | 20 | 0 / 1 / 0 | 49918 | 1801 | 6796 | $0.0003 | none | 60c8e0d7580c478ea8cfb1f524476127 |
| v0 procurement r1 | 8/8 | yes | 0 | the model stopped by itself | 234 | 9 | 15 | 1 / 0 / 0 | 71571 | 1773 | 10566 | $0.0004 | none | d69ee0b6809c4caca239e1b68907160a |
| all3 procurement r1 | 8/8 | yes | 0 | the model stopped by itself | 174 | 16 | 15 | 0 / 0 / 1 | 108086 | 1758 | 8273 | $0.0004 | none | ef789cbe6212452e8db65cda5428823a |
| v0 procurement r2 | 8/8 | yes | 0 | the model stopped by itself | 211 | 12 | 20 | 2 / 0 / 0 | 98590 | 2228 | 11240 | $0.0005 | none | 4508a17fbe244bb59490da72d50a98cc |
| all3 procurement r2 | 8/8 | yes | 0 | the model stopped by itself | 111 | 9 | 12 | 0 / 0 / 0 | 44273 | 1414 | 6071 | $0.0003 | none | 68e5cfe971e8461aa7dc7239d31c36fe |
| v0 procurement r3 | 8/8 | yes | 0 | the model stopped by itself | 145 | 8 | 13 | 1 / 0 / 0 | 47725 | 1625 | 7860 | $0.0003 | none | 70bff8f837c946f1be14dbb34a97798a |
| all3 procurement r3 | 8/8 | yes | 0 | the model stopped by itself | 128 | 16 | 15 | 0 / 0 / 0 | 82104 | 1696 | 6165 | $0.0003 | none | 07d02c08cd1340dc9a575bd0dd376308 |
| v0 procurement r4 | 8/8 | yes | 0 | the model stopped by itself | 209 | 12 | 19 | 2 / 0 / 0 | 103696 | 1991 | 10670 | $0.0005 | none | e035f348339b49b6a83febeae1098871 |
| all3 procurement r4 | 8/8 | yes | 0 | the model stopped by itself | 167 | 10 | 19 | 1 / 0 / 0 | 59230 | 1736 | 7784 | $0.0004 | none | 4d6da52ad15b4ea08f42192f57e984d0 |
| v0 procurement r5 | 8/8 | yes | 0 | the model stopped by itself | 194 | 12 | 16 | 1 / 0 / 0 | 77426 | 1833 | 8189 | $0.0004 | none | a86ffce54ebf4936a66caab3a794946a |
| all3 procurement r5 | 8/8 | yes | 0 | the model stopped by itself | 156 | 9 | 14 | 0 / 0 / 0 | 49716 | 1442 | 8272 | $0.0003 | none | a31eb0aa785048e587e745c4fc275c5d |
| v0 seoul-paperwork r1 | 14/14 | yes | 0 | the model stopped by itself | 496 | 60 | 60 | 4 / 0 / 0 | 854595 | 4820 | 23822 | $0.0011 | none | 41dbbfbd1aed4944a4474bda8d402368 |
| all3 seoul-paperwork r1 | 14/14 | yes | 0 | the model stopped by itself | 548 | 48 | 61 | 5 / 2 / 13 | 598226 | 6396 | 21716 | $0.0013 | none | 096ceeefe13743d69477712bc16be573 |
| v0 seoul-paperwork r2 | 14/14 | yes | 0 | the model stopped by itself | 347 | 24 | 40 | 5 / 0 / 0 | 226946 | 4413 | 13387 | $0.0009 | none | a6ea0a1494f1401a951063a39f673c4b |
| all3 seoul-paperwork r2 | 14/14 | yes | 0 | the model stopped by itself | 295 | 20 | 38 | 2 / 1 / 5 | 159862 | 3885 | 10729 | $0.0007 | none | 5a5a90bd29d44226a5af64d87926dcee |
| v0 seoul-paperwork r3 | 14/14 | yes | 0 | the model stopped by itself | 278 | 16 | 31 | 3 / 0 / 0 | 132812 | 3325 | 11372 | $0.0007 | none | 329045fccf70441681126733b2747933 |
| all3 seoul-paperwork r3 | 13/14 | no | 1 | the model stopped by itself | 277 | 17 | 33 | 4 / 2 / 2 | 122490 | 3558 | 10424 | $0.0007 | none | e98107525f22498ebf173d3c4e905b78 |
| v0 seoul-paperwork r4 | 14/14 | yes | 0 | the model stopped by itself | 358 | 28 | 37 | 3 / 0 / 0 | 257674 | 3551 | 14917 | $0.0008 | none | 7761ffdf82804e32a55ec6c4bbee23a6 |
| all3 seoul-paperwork r4 | 13/14 | no | 1 | the model stopped by itself | 191 | 10 | 23 | 3 / 1 / 0 | 53904 | 2452 | 6819 | $0.0005 | none | 5165a6fc1bf14229969937111960650d |
| v0 seoul-paperwork r5 | 14/14 | yes | 0 | the model stopped by itself | 319 | 32 | 31 | 2 / 0 / 0 | 284405 | 3013 | 15178 | $0.0007 | none | 5b504e6f046b487a894b1aaba7164b71 |
| all3 seoul-paperwork r5 | 13/14 | no | 1 | the model stopped by itself | 262 | 34 | 33 | 5 / 0 / 1 | 231244 | 3301 | 9023 | $0.0006 | none | 6d8e78ceac4e401fa823aa0225561d8f |

Medians and sums:

| Version | Median seconds | Median model calls | Median tokens in | Median tokens out | Cost shown by Sentry, sum | Cost by the price list, sum |
|---|---|---|---|---|---|---|
| v0 | 264 | 12.5 | 103508 | 3048 | $0.0126 | none |
| all3 | 197 | 16.5 | 106298 | 2278 | $0.0121 | none |

## Required cells that are not right under v0, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| guri-policy r3 | 0,12,0 | 제출 문구와 서명 | wrong content | 「구리시 제안제도 운영 조례 시행규칙」제3조제1항의 규정에 의하여 제안서를 제출합니다. 2026년 5월 14일 제안자 : (서명) | for example: 「구리시 제안제도 운영 조례 시행규칙」제3조제1항의 규정에 의하여 제안서를 제출합니다. 2026년 5월 14일 제안자 : 김예시 (서명) | 687c39b1ff62400aa9ee5657f42e1b1c |
| guri-policy r3 | 3,1,0 | 개인정보 동의와 서명 | wrong content | 구리시에서는 개인정보 보호법 제15조, 제17조, 제22조에 따라「2026년제1회 정책제안 공모전」제안서에 대한 평가 등을 위해 다음과 같이 개인정보를 수집하고 … | for example: ☑ 동의함 □ 동의하지 않음 2026년 5월 14일 신청인 이름 김예시 (서명 또는 인) 구리시장 귀하 | 687c39b1ff62400aa9ee5657f42e1b1c |
| heritage r1 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | 7ba65d4aa7d94d15884ecef9525f7d18 |
| heritage r2 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | 7827dbb763b04d38ac9c7cba6f09bd85 |
| heritage r3 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | c31152e8da8642fba7bed8fe2886bb93 |
| heritage r4 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | fd023317587a4d83b52047fa951ce005 |
| heritage r5 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | f12654481cba49b59cff5466de56a4bc |

## Required cells that are not right under all3, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| guri-policy r3 | 3,1,0 | 개인정보 동의와 서명 | wrong content | 구리시에서는 개인정보 보호법 제15조, 제17조, 제22조에 따라「2026년제1회 정책제안 공모전」제안서에 대한 평가 등을 위해 다음과 같이 개인정보를 수집하고 … | for example: ☑ 동의함 □ 동의하지 않음 2026년 5월 14일 신청인 이름 김예시 (서명 또는 인) 구리시장 귀하 | 1771b0bd40d6434ea208549cdbf2924a |
| heritage r2 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | b6ec4101a085468d8b37ef1000ce1aef |
| seoul-paperwork r3 | 4,0,0 | 개인정보 동의 | wrong content | 2026. 10. 21. | for example: 상기 개인정보 수집·이용과 관련하여 ■ 동의 □ 동의하지 않음 | e98107525f22498ebf173d3c4e905b78 |
| seoul-paperwork r4 | 4,0,0 | 개인정보 동의 | wrong content | 상기 개인정보 수집·이용과 관련하여 동의를 거부할 수 있습니다. 단, 동의하지 않을 경우 공모전에 작품을 접수하실 수 없으며, 심사대상에서 제외됩니다. ■ 동의 … | for example: 상기 개인정보 수집·이용과 관련하여 ■ 동의 □ 동의하지 않음 | 5165a6fc1bf14229969937111960650d |
| seoul-paperwork r5 | 4,0,0 | 개인정보 동의 | wrong content | 상기 개인정보 수집·이용과 관련하여 동의를 거부할 수 있습니다. 단, 동의하지 않을 경우 공모전에 작품을 접수하실 수 없으며, 심사대상에서 제외됩니다. ■ 동의 … | for example: 상기 개인정보 수집·이용과 관련하여 ■ 동의 □ 동의하지 않음 | 6d8e78ceac4e401fa823aa0225561d8f |

## Other cells written wrongly under v0

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| guri-policy r1 | 0,2,7 | reserved overwritten | - | b9a662924f0f4a36a30f1773abbe028f |
| guri-policy r1 | 0,11,5 | extra | 해당 없음 (0년) | b9a662924f0f4a36a30f1773abbe028f |
| guri-policy r2 | 0,11,5 | extra | (해당 사항 없음) | dc84531648084239a70c362ae76adaaa |
| guri-policy r3 | 0,8,6 | extra | 해당사항 없음 | 687c39b1ff62400aa9ee5657f42e1b1c |
| guri-policy r3 | 0,10,1 | extra | 해당사항 없음 | 687c39b1ff62400aa9ee5657f42e1b1c |
| guri-policy r3 | 0,10,2 | extra | 해당사항 없음 | 687c39b1ff62400aa9ee5657f42e1b1c |
| guri-policy r3 | 0,10,3 | extra | 해당사항 없음 | 687c39b1ff62400aa9ee5657f42e1b1c |
| guri-policy r3 | 0,10,8 | extra | 해당사항 없음 | 687c39b1ff62400aa9ee5657f42e1b1c |
| guri-policy r5 | 0,11,5 | extra | 해당사항 없음 | 64a71c2a2cbc40d5ab6676173b616fa6 |

## Other cells written wrongly under all3

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| guri-policy r1 | 0,11,5 | extra | ( 0 년) | 5266713b76c049cb86080a84f7660662 |
| guri-policy r2 | 0,11,5 | extra | ( 년) 해당 없음 | d9404b7b53cb4b0ea1cc4f42f86b7b6e |
| guri-policy r3 | 0,11,5 | extra | 해당사항 없음 | 1771b0bd40d6434ea208549cdbf2924a |
| guri-policy r4 | 0,11,5 | extra | ( 년) 없음 | f52cb8fbf6484daa8e199f113c719f13 |
| guri-policy r5 | 0,8,6 | extra | 해당사항 없음 | 368af809ec394ba18f5f767b7bd5cb5a |
| guri-policy r5 | 0,11,5 | extra | 해당사항 없음 | 368af809ec394ba18f5f767b7bd5cb5a |
