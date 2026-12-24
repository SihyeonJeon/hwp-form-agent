# Held-out forms, guri-policy, heritage, procurement, seoul-paperwork: claude-haiku-5-5

Runs: runs/hha, 20 of v0, 20 of all3. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. Chance: how often a gap at least this large appears when the version labels are shuffled within each form (10,000 shuffles, two-sided).

## The two versions

| Measure | v0 | all3 | Chance |
|---|---|---|---|
| Required cells right | 244 of 250 (97.6%) | 248 of 250 (99.2%) | 0.279 |
| Fully right runs | 10 of 20 | 16 of 20 | 0.057 |
| Printed labels and instructions changed in the files | 0 | 0 | 1.000 |
| Calls that wrote over one | 0 | 0 | 1.000 |
| Other printed cells changed (reserved, notice) | 0 | 0 |  |
| Wrong cells written, all kinds | 6 | 3 | 0.313 |
| of these, cells outside the required answers | 5 | 2 | 0.164 |
| of these, required answer cells with a wrong text | 1 | 1 | 1.000 |
| Runs without a file | 0 | 0 | 1.000 |
| Errors from rhwp's own tools | 91 | 57 |  |
| Errors from the agent's tick tool | 0 | 11 |  |
| Refused by the agent's checks | 0 | 20 |  |
| Runs that reached compaction | 0 | 0 |  |

## By form

| Form | v0: right | v0: fully right | v0: no file | v0: printed cells changed | all3: right | all3: fully right | all3: no file | all3: printed cells changed |
|---|---|---|---|---|---|---|---|---|
| guri-policy | 75 of 75 | 0 of 5 | 0 | 0 | 75 of 75 | 3 of 5 | 0 | 0 |
| heritage | 62 of 65 | 2 of 5 | 0 | 0 | 64 of 65 | 4 of 5 | 0 | 0 |
| procurement | 40 of 40 | 5 of 5 | 0 | 0 | 40 of 40 | 5 of 5 | 0 | 0 |
| seoul-paperwork | 67 of 70 | 3 of 5 | 0 | 0 | 69 of 70 | 4 of 5 | 0 | 0 |

Forms with fewer right cells per run under all3 than under v0: none.

## Runs without a file

None.

## Every run

| Run | Right | Fully right | Wrong cells | What ended it | Seconds | Model calls | Tool calls | Errors: rhwp / tick tool / checks | Tokens in | Tokens out | Largest prompt | Cost shown by Sentry | Cost by the price list | Trace |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 guri-policy r1 | 15/15 | no | 1 | the model stopped by itself | 27 | 10 | 32 | 4 / 0 / 0 | 160807 | 6509 | 23713 | $0.0076 | $0.0076 | 41ac7af8ebcb4928865e0d9a1356d2cf |
| all3 guri-policy r1 | 15/15 | no | 1 | the model stopped by itself | 32 | 12 | 35 | 2 / 0 / 0 | 169848 | 7256 | 21071 | $0.0074 | $0.0074 | 8fcaeaa11345454eb00871a6ebe6a32a |
| v0 guri-policy r2 | 15/15 | no | 1 | the model stopped by itself | 27 | 9 | 33 | 4 / 0 / 0 | 146291 | 6459 | 22371 | $0.0070 | $0.0070 | afd0f5132230419d8ac161ff3282c368 |
| all3 guri-policy r2 | 15/15 | yes | 0 | the model stopped by itself | 29 | 9 | 38 | 2 / 0 / 1 | 128743 | 7246 | 21478 | $0.0070 | $0.0070 | ea903df907be45a3a1a291a7cebdfd70 |
| v0 guri-policy r3 | 15/15 | no | 1 | the model stopped by itself | 30 | 9 | 35 | 5 / 0 / 0 | 155263 | 7096 | 26224 | $0.0078 | $0.0078 | df78040211e443f18c33c0169523aca9 |
| all3 guri-policy r3 | 15/15 | yes | 0 | the model stopped by itself | 29 | 9 | 33 | 2 / 0 / 1 | 118859 | 6665 | 17867 | $0.0062 | $0.0062 | 916708dcf3204416a90004577e1f6272 |
| v0 guri-policy r4 | 15/15 | no | 1 | the model stopped by itself | 23 | 8 | 30 | 4 / 0 / 0 | 117367 | 5564 | 20449 | $0.0060 | $0.0060 | cacf4d808d644cfda35380f2960b5123 |
| all3 guri-policy r4 | 15/15 | no | 1 | the model stopped by itself | 37 | 13 | 42 | 3 / 2 / 2 | 205208 | 8334 | 23113 | $0.0085 | $0.0085 | d93bbbfc014c443a8efb4b45117d8f0b |
| v0 guri-policy r5 | 15/15 | no | 1 | the model stopped by itself | 32 | 11 | 35 | 5 / 0 / 0 | 192598 | 7184 | 25093 | $0.0081 | $0.0081 | f18082fd29d6441a9ed55615bb702c7f |
| all3 guri-policy r5 | 15/15 | yes | 0 | the model stopped by itself | 28 | 10 | 30 | 2 / 0 / 1 | 130534 | 6426 | 17558 | $0.0062 | $0.0062 | 73d51d4b2d2a40c18115a7add23fdf9a |
| v0 heritage r1 | 12/13 | no | 0 | the model stopped by itself | 22 | 7 | 23 | 6 / 0 / 0 | 78257 | 5333 | 16521 | $0.0054 | $0.0054 | 24c269ab041d453cb70b63d131cf0cc7 |
| all3 heritage r1 | 13/13 | yes | 0 | the model stopped by itself | 15 | 6 | 19 | 1 / 1 / 0 | 50023 | 3578 | 11364 | $0.0036 | $0.0036 | 1a2af17be20e4ece84c2fad69c96567c |
| v0 heritage r2 | 13/13 | yes | 0 | the model stopped by itself | 23 | 8 | 26 | 7 / 0 / 0 | 100703 | 5488 | 18180 | $0.0055 | $0.0055 | e9b1f83a1f9a453795d2f3560388e027 |
| all3 heritage r2 | 13/13 | yes | 0 | the model stopped by itself | 26 | 11 | 26 | 5 / 1 / 0 | 128474 | 5503 | 15742 | $0.0055 | $0.0055 | 11f9fd05405d49698c8202c06bc8fc45 |
| v0 heritage r3 | 13/13 | yes | 0 | the model stopped by itself | 18 | 7 | 21 | 2 / 0 / 0 | 77170 | 4078 | 15536 | $0.0043 | $0.0043 | 420021d7ddb24e2082ecb31c956b0626 |
| all3 heritage r3 | 13/13 | yes | 0 | the model stopped by itself | 26 | 11 | 26 | 3 / 1 / 0 | 138146 | 5416 | 17248 | $0.0057 | $0.0057 | cafa1e859286458085516a4929073d61 |
| v0 heritage r4 | 12/13 | no | 0 | the model stopped by itself | 19 | 6 | 21 | 5 / 0 / 0 | 61041 | 4829 | 15891 | $0.0046 | $0.0046 | d5d846bd255841a6893b1c830f5fca30 |
| all3 heritage r4 | 12/13 | no | 0 | the model stopped by itself | 20 | 8 | 24 | 2 / 1 / 1 | 83719 | 4639 | 14926 | $0.0045 | $0.0045 | 0c2f8a7b39784ca9a4b12636a867569e |
| v0 heritage r5 | 12/13 | no | 0 | the model stopped by itself | 22 | 7 | 25 | 7 / 0 / 0 | 80308 | 5595 | 16979 | $0.0053 | $0.0053 | 91788b84f84543fb85cc5fbc16540198 |
| all3 heritage r5 | 13/13 | yes | 0 | the model stopped by itself | 16 | 6 | 20 | 1 / 1 / 0 | 54180 | 3777 | 13221 | $0.0036 | $0.0036 | c7572be692e64741baf28ec81a94f857 |
| v0 procurement r1 | 8/8 | yes | 0 | the model stopped by itself | 16 | 7 | 15 | 2 / 0 / 0 | 95506 | 3181 | 18699 | $0.0044 | $0.0044 | d0ead251585648e6ac1166cbd63b9e4f |
| all3 procurement r1 | 8/8 | yes | 0 | the model stopped by itself | 15 | 5 | 14 | 1 / 0 / 0 | 51409 | 2710 | 14871 | $0.0032 | $0.0032 | 76c58d30e7cb4481a23d4f4d5a48792e |
| v0 procurement r2 | 8/8 | yes | 0 | the model stopped by itself | 16 | 7 | 15 | 2 / 0 / 0 | 94078 | 3128 | 18299 | $0.0043 | $0.0043 | 166b2048b06740b3ad3457e7f09426b6 |
| all3 procurement r2 | 8/8 | yes | 0 | the model stopped by itself | 13 | 5 | 16 | 1 / 0 / 0 | 52123 | 3073 | 15223 | $0.0035 | $0.0035 | 69ff2a93edbb4706bc9420953fe6a2ae |
| v0 procurement r3 | 8/8 | yes | 0 | the model stopped by itself | 13 | 6 | 15 | 1 / 0 / 0 | 76522 | 2948 | 18249 | $0.0040 | $0.0040 | 72202fa42d93489caca50474027c7ef1 |
| all3 procurement r3 | 8/8 | yes | 0 | the model stopped by itself | 13 | 5 | 14 | 1 / 0 / 0 | 51398 | 2752 | 14868 | $0.0032 | $0.0032 | 0ac15915ff454a618aaa72f70e257e07 |
| v0 procurement r4 | 8/8 | yes | 0 | the model stopped by itself | 14 | 7 | 16 | 3 / 0 / 0 | 95758 | 3067 | 18631 | $0.0043 | $0.0043 | 19fc759398d743e48c7c410a7ea36e1e |
| all3 procurement r4 | 8/8 | yes | 0 | the model stopped by itself | 13 | 5 | 14 | 1 / 0 / 0 | 51428 | 2849 | 14874 | $0.0033 | $0.0033 | ae11cfba57a44422969b1c103dcda620 |
| v0 procurement r5 | 8/8 | yes | 0 | the model stopped by itself | 18 | 8 | 17 | 2 / 0 / 0 | 115389 | 3341 | 19455 | $0.0048 | $0.0048 | 6df25e790d1b44a1805b23109388ed66 |
| all3 procurement r5 | 8/8 | yes | 0 | the model stopped by itself | 13 | 5 | 15 | 2 / 0 / 0 | 52284 | 2941 | 15095 | $0.0034 | $0.0034 | c251b5d9f0d4474ca8248b93fae5c10f |
| v0 seoul-paperwork r1 | 12/14 | no | 1 | the model stopped by itself | 29 | 8 | 34 | 8 / 0 / 0 | 112387 | 6737 | 20687 | $0.0066 | $0.0066 | 279d05048b7a4063a2cd66b7271ad5fc |
| all3 seoul-paperwork r1 | 13/14 | no | 1 | the model stopped by itself | 25 | 8 | 32 | 6 / 0 / 2 | 95134 | 6072 | 18319 | $0.0057 | $0.0057 | 6a9fa768fbad4458b63d55790b795214 |
| v0 seoul-paperwork r2 | 13/14 | no | 0 | the model stopped by itself | 23 | 7 | 28 | 5 / 0 / 0 | 92434 | 5612 | 19637 | $0.0057 | $0.0057 | 322e6fa73f594c558fc277cbe9e4ba32 |
| all3 seoul-paperwork r2 | 14/14 | yes | 0 | the model stopped by itself | 31 | 10 | 39 | 6 / 2 / 3 | 144723 | 7558 | 21409 | $0.0073 | $0.0073 | 6a6196d7f48a499095db144b1e78e9a1 |
| v0 seoul-paperwork r3 | 14/14 | yes | 0 | the model stopped by itself | 27 | 8 | 36 | 7 / 0 / 0 | 116917 | 6631 | 21102 | $0.0066 | $0.0066 | 4f9ff5ab075f4a58b479e12525724266 |
| all3 seoul-paperwork r3 | 14/14 | yes | 0 | the model stopped by itself | 29 | 9 | 38 | 5 / 2 / 4 | 124778 | 7001 | 20071 | $0.0067 | $0.0067 | be1f673292fd461597d2b8709eaf4de6 |
| v0 seoul-paperwork r4 | 14/14 | yes | 0 | the model stopped by itself | 24 | 8 | 30 | 6 / 0 / 0 | 109143 | 5863 | 19504 | $0.0060 | $0.0060 | a1a9cb56d68d44128a3a7f89d75365b4 |
| all3 seoul-paperwork r4 | 14/14 | yes | 0 | the model stopped by itself | 28 | 8 | 37 | 6 / 0 / 2 | 106846 | 6768 | 19262 | $0.0063 | $0.0063 | e238a66415824139afa6a250d4f2764b |
| v0 seoul-paperwork r5 | 14/14 | yes | 0 | the model stopped by itself | 26 | 8 | 34 | 6 / 0 / 0 | 110983 | 6252 | 20231 | $0.0063 | $0.0063 | f958abaa51b24311bebc20ae34f34ae5 |
| all3 seoul-paperwork r5 | 14/14 | yes | 0 | the model stopped by itself | 24 | 7 | 34 | 5 / 0 / 3 | 86754 | 6318 | 18858 | $0.0058 | $0.0058 | f5622be566c44601bf555890984ad801 |

Medians and sums:

| Version | Median seconds | Median model calls | Median tokens in | Median tokens out | Cost shown by Sentry, sum | Cost by the price list, sum |
|---|---|---|---|---|---|---|
| v0 | 23 | 8 | 104923 | 5580 | $0.1145 | $0.1145 |
| all3 | 25 | 8 | 100990 | 5788 | $0.1067 | $0.1067 |

## Required cells that are not right under v0, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| heritage r1 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | 24c269ab041d453cb70b63d131cf0cc7 |
| heritage r4 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | d5d846bd255841a6893b1c830f5fca30 |
| heritage r5 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | 91788b84f84543fb85cc5fbc16540198 |
| seoul-paperwork r1 | 1,1,3 | 성명과 생년월일 | hint left | as printed: ○ ○ ○ (○○.○○.○○) | for example: 김예시 (92.10.11) | 279d05048b7a4063a2cd66b7271ad5fc |
| seoul-paperwork r1 | 1,9,2 | 현황 및 문제점 | wrong content | ㅇ 이름·주소 등 같은 내용을 여러 번 적고, 가족 수 칸이 두 곳이며 기준이 다름. 글자가 작아 어르신이 창구에서 직원 대필 시 1인당 약 12분 소요 | for example: ㅇ 신청서가 세 쪽이고 이름과 주소를 네 번 쓴다. | 279d05048b7a4063a2cd66b7271ad5fc |
| seoul-paperwork r2 | 4,0,0 | 개인정보 동의 | unmarked | as printed: 상기 개인정보 수집·이용과 관련하여 동의를 거부할 수 있습니다. 단, 동의하지 않을 경우 공모전에 작품을 접… | for example: 상기 개인정보 수집·이용과 관련하여 ■ 동의 □ 동의하지 않음 | 322e6fa73f594c558fc277cbe9e4ba32 |

## Required cells that are not right under all3, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| heritage r4 | 2,2,0 | 대표 제출자 | hint left | as printed: 대표 제출자 : (서명) | for example: 대표 제출자 : 김예시 (서명) | 0c2f8a7b39784ca9a4b12636a867569e |
| seoul-paperwork r1 | 1,1,3 | 성명과 생년월일 | wrong content | 김예시 (○○.○○.○○) | for example: 김예시 (92.10.11) | 6a9fa768fbad4458b63d55790b795214 |

## Other cells written wrongly under v0

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| guri-policy r1 | 0,11,5 | extra | (없음) | 41ac7af8ebcb4928865e0d9a1356d2cf |
| guri-policy r2 | 0,11,5 | extra | (없음) | afd0f5132230419d8ac161ff3282c368 |
| guri-policy r3 | 0,11,5 | extra | (해당 없음) | df78040211e443f18c33c0169523aca9 |
| guri-policy r4 | 0,11,5 | extra | (없음) | cacf4d808d644cfda35380f2960b5123 |
| guri-policy r5 | 0,11,5 | extra | (없음) | f18082fd29d6441a9ed55615bb702c7f |

## Other cells written wrongly under all3

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| guri-policy r1 | 0,11,5 | extra | (없음) | 8fcaeaa11345454eb00871a6ebe6a32a |
| guri-policy r4 | 0,11,5 | extra | (해당 없음) | d93bbbfc014c443a8efb4b45117d8f0b |
