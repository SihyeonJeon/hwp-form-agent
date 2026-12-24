# Held-out forms, gangjin-startup, naju-farmhouse, nonsan-foodtruck, seosan-friend: claude-haiku-5-5

Runs: runs/hhc, 20 of v0, 20 of all3, 20 of fix2. A run without a file counts as zero right cells. Fully right: every required cell right and no other cell written wrongly. Chance: how often a gap at least this large appears when the version labels are shuffled within each form (10,000 shuffles, two-sided).

## The versions

| Measure | v0 | all3 | fix2 | Chance: v0, all3 | Chance: v0, fix2 | Chance: all3, fix2 |
|---|---|---|---|---|---|---|
| Required cells right | 351 of 430 (81.6%) | 376 of 430 (87.4%) | 383 of 430 (89.1%) | 0.229 | 0.149 | 0.681 |
| Fully right runs | 5 of 20 | 6 of 20 | 7 of 20 | 1.000 | 0.691 | 1.000 |
| Printed labels and instructions changed in the files | 6 | 12 | 10 | 0.277 | 0.399 | 0.775 |
| Calls that wrote over one | 9 | 14 | 14 | 0.391 | 0.459 | 1.000 |
| Other printed cells changed (reserved, notice) | 3 | 3 | 0 |  |  |  |
| Wrong cells written, all kinds | 59 | 55 | 50 | 0.859 | 0.594 | 0.805 |
| of these, cells outside the required answers | 15 | 19 | 13 | 0.690 | 0.880 | 0.426 |
| of these, required answer cells with a wrong text | 44 | 36 | 37 | 0.610 | 0.604 | 1.000 |
| Runs without a file | 1 | 0 | 0 | 1.000 | 1.000 | 1.000 |
| Errors from rhwp's own tools | 80 | 67 | 58 |  |  |  |
| Errors from the agent's tick tool | 0 | 39 | 39 |  |  |  |
| Refused by the agent's checks | 0 | 18 | 20 |  |  |  |
| Runs that reached compaction | 0 | 0 | 0 |  |  |  |

## By form

| Form | v0: right | v0: fully right | v0: no file | v0: printed cells changed | all3: right | all3: fully right | all3: no file | all3: printed cells changed | fix2: right | fix2: fully right | fix2: no file | fix2: printed cells changed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gangjin-startup | 108 of 135 | 0 of 5 | 0 | 6 | 117 of 135 | 0 of 5 | 0 | 12 | 114 of 135 | 0 of 5 | 0 | 9 |
| naju-farmhouse | 117 of 120 | 1 of 5 | 0 | 0 | 115 of 120 | 2 of 5 | 0 | 0 | 114 of 120 | 1 of 5 | 0 | 0 |
| nonsan-foodtruck | 56 of 70 | 3 of 5 | 1 | 0 | 65 of 70 | 4 of 5 | 0 | 0 | 69 of 70 | 4 of 5 | 0 | 0 |
| seosan-friend | 70 of 105 | 1 of 5 | 0 | 0 | 79 of 105 | 0 of 5 | 0 | 0 | 86 of 105 | 2 of 5 | 0 | 1 |

Forms with fewer right cells per run under all3 than under v0: naju-farmhouse.

Forms with fewer right cells per run under fix2 than under v0: naju-farmhouse.

Forms with fewer right cells per run under fix2 than under all3: gangjin-startup, naju-farmhouse.

## Runs without a file

| Run | What ended it | Seconds | Right cells in the open document | Trace |
|---|---|---|---|---|
| v0 nonsan-foodtruck r5 | the model stopped by itself | 32 | 14 | 5ce2e13444b7426a8f8c25e3a68e412e |

## Every run

| Run | Right | Fully right | Wrong cells | What ended it | Seconds | Model calls | Tool calls | Errors: rhwp / tick tool / checks | Tokens in | Tokens out | Largest prompt | Cost shown by Sentry | Cost by the price list | Trace |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| v0 gangjin-startup r1 | 22/27 | no | 2 | the model stopped by itself | 37 | 10 | 44 | 5 / 0 / 0 | 257228 | 8383 | 36039 | $0.0109 | $0.0109 | 59167932ac7846adb455ecf3e5514ca7 |
| fix2 gangjin-startup r1 | 24/27 | no | 2 | the model stopped by itself | 48 | 16 | 49 | 2 / 6 / 0 | 426501 | 10809 | 35867 | $0.0134 | $0.0134 | 1a19f336910e4a1ab09534b1f09c6fb6 |
| all3 gangjin-startup r1 | 23/27 | no | 6 | the model stopped by itself | 85 | 23 | 88 | 5 / 4 / 1 | 950684 | 19644 | 67978 | $0.0268 | $0.0268 | d11765e65a544326bac83cb645da3997 |
| v0 gangjin-startup r2 | 21/27 | no | 5 | the model stopped by itself | 47 | 11 | 44 | 8 / 0 / 0 | 376067 | 11446 | 51979 | $0.0152 | $0.0152 | c0a681250bd84dd2803002e4d448ddd8 |
| fix2 gangjin-startup r2 | 23/27 | no | 5 | the model stopped by itself | 75 | 22 | 82 | 4 / 5 / 1 | 818031 | 17653 | 54656 | $0.0229 | $0.0229 | 7b6414dd889a4069a0d740bd25f4868c |
| all3 gangjin-startup r2 | 24/27 | no | 3 | the model stopped by itself | 63 | 19 | 62 | 9 / 7 / 4 | 712438 | 13349 | 51059 | $0.0193 | $0.0193 | 24a98c673d944094abaa094653f8ec86 |
| v0 gangjin-startup r3 | 22/27 | no | 4 | the model stopped by itself | 55 | 12 | 47 | 12 / 0 / 0 | 411441 | 10694 | 52349 | $0.0152 | $0.0152 | c6c033e64fdd43249fcf7b7d6c63ec4e |
| fix2 gangjin-startup r3 | 21/27 | no | 6 | the model stopped by itself | 58 | 16 | 65 | 6 / 4 / 2 | 544180 | 14058 | 50263 | $0.0179 | $0.0179 | babe7a5180ef4572b8e8d29e5cff6613 |
| all3 gangjin-startup r3 | 23/27 | no | 9 | the model stopped by itself | 48 | 13 | 48 | 4 / 0 / 0 | 434102 | 11252 | 46207 | $0.0149 | $0.0149 | 91d9af1227d849429524eaf73fb5620c |
| v0 gangjin-startup r4 | 22/27 | no | 2 | the model stopped by itself | 32 | 7 | 41 | 8 / 0 / 0 | 165613 | 7917 | 34029 | $0.0092 | $0.0092 | b8f1b1eae18b49c5987675dd020c5673 |
| fix2 gangjin-startup r4 | 23/27 | no | 5 | the model stopped by itself | 47 | 12 | 48 | 1 / 6 / 2 | 303631 | 10977 | 35272 | $0.0122 | $0.0122 | 1c3dc0c50c22444bace16ed97ff1ef67 |
| all3 gangjin-startup r4 | 24/27 | no | 3 | the model stopped by itself | 50 | 14 | 49 | 4 / 1 / 1 | 444692 | 11286 | 57004 | $0.0163 | $0.0163 | 1c18ace741ce4f5f9459f3b343a14949 |
| v0 gangjin-startup r5 | 21/27 | no | 7 | the model stopped by itself | 52 | 12 | 50 | 6 / 0 / 0 | 456165 | 11896 | 53993 | $0.0164 | $0.0164 | ffe47a6f7d984fc9a107732ed25e18dd |
| fix2 gangjin-startup r5 | 23/27 | no | 7 | the model stopped by itself | 53 | 16 | 58 | 6 / 4 / 3 | 496805 | 12181 | 48311 | $0.0163 | $0.0163 | 79097d16d420426abf06a00231c74e6e |
| all3 gangjin-startup r5 | 23/27 | no | 3 | the model stopped by itself | 48 | 12 | 52 | 7 / 6 / 3 | 323917 | 11340 | 36468 | $0.0127 | $0.0127 | a064f01c28884aabb191ab2fdca05d82 |
| v0 naju-farmhouse r1 | 23/24 | no | 0 | the model stopped by itself | 38 | 13 | 43 | 2 / 0 / 0 | 285569 | 9091 | 29338 | $0.0108 | $0.0108 | 5efd135226e248ba8bf63982adc1483f |
| fix2 naju-farmhouse r1 | 22/24 | no | 2 | the model stopped by itself | 35 | 12 | 40 | 5 / 1 / 0 | 195599 | 8825 | 21497 | $0.0085 | $0.0085 | 8b463cba8b0c4afd9e71778c1f28f904 |
| all3 naju-farmhouse r1 | 24/24 | yes | 0 | the model stopped by itself | 38 | 13 | 42 | 5 / 0 / 0 | 228235 | 9288 | 24362 | $0.0094 | $0.0094 | 1aae7899d558430dafd93a0d83ffc875 |
| v0 naju-farmhouse r2 | 23/24 | no | 1 | the model stopped by itself | 36 | 11 | 41 | 5 / 0 / 0 | 239075 | 8901 | 31325 | $0.0101 | $0.0101 | a583a08da5eb489a9e605a01d3765a3c |
| fix2 naju-farmhouse r2 | 23/24 | no | 1 | the model stopped by itself | 52 | 13 | 43 | 5 / 0 / 0 | 228051 | 10237 | 27988 | $0.0103 | $0.0103 | 67ac22df21a64855a10bd17733b802e0 |
| all3 naju-farmhouse r2 | 24/24 | yes | 0 | the model stopped by itself | 36 | 10 | 42 | 5 / 0 / 0 | 162336 | 9039 | 26466 | $0.0088 | $0.0088 | 8fb06e99dccb41349efe007d6917b9bb |
| v0 naju-farmhouse r3 | 24/24 | no | 3 | the model stopped by itself | 41 | 10 | 45 | 7 / 0 / 0 | 232932 | 10324 | 35220 | $0.0112 | $0.0112 | 556955ec9bfe4a9eae51fa3d08b7ee2d |
| fix2 naju-farmhouse r3 | 22/24 | no | 2 | the model stopped by itself | 35 | 10 | 40 | 6 / 0 / 1 | 167470 | 9279 | 26205 | $0.0090 | $0.0090 | ba91fa80d6044480b1df9ad7c65b55d5 |
| all3 naju-farmhouse r3 | 22/24 | no | 5 | the model stopped by itself | 37 | 10 | 39 | 5 / 0 / 0 | 151005 | 9071 | 21246 | $0.0081 | $0.0081 | 468b3eeed79f43669269d18d23ee7d13 |
| v0 naju-farmhouse r4 | 23/24 | no | 1 | the model stopped by itself | 35 | 9 | 39 | 5 / 0 / 0 | 175640 | 9325 | 31532 | $0.0097 | $0.0097 | 85b9fdf2e35f4079baa7fd0adeba46fc |
| fix2 naju-farmhouse r4 | 23/24 | no | 1 | the model stopped by itself | 37 | 12 | 40 | 5 / 1 / 0 | 213242 | 9141 | 25896 | $0.0093 | $0.0093 | 20595f3ab5d54104a2439f87bb9af3df |
| all3 naju-farmhouse r4 | 23/24 | no | 1 | the model stopped by itself | 40 | 11 | 45 | 6 / 2 / 0 | 207276 | 10258 | 31139 | $0.0104 | $0.0104 | b3d7267f2553482085eb3276d77068f9 |
| v0 naju-farmhouse r5 | 24/24 | yes | 0 | the model stopped by itself | 26 | 8 | 34 | 2 / 0 / 0 | 142203 | 6626 | 25663 | $0.0074 | $0.0074 | e305ad744c7a4d4fae0455cffa44331a |
| fix2 naju-farmhouse r5 | 24/24 | yes | 0 | the model stopped by itself | 45 | 13 | 45 | 5 / 0 / 4 | 235710 | 11084 | 28765 | $0.0109 | $0.0109 | f242e1cd251840839e0c99f875440755 |
| all3 naju-farmhouse r5 | 22/24 | no | 2 | the model stopped by itself | 33 | 11 | 37 | 5 / 1 / 0 | 172143 | 8427 | 21207 | $0.0080 | $0.0080 | 2eb13424cb874c5286ce1e8dad0065d5 |
| v0 nonsan-foodtruck r1 | 14/14 | yes | 0 | the model stopped by itself | 25 | 8 | 35 | 2 / 0 / 0 | 115028 | 6015 | 20543 | $0.0065 | $0.0065 | f9cef48d18cf47378be972b857e173af |
| fix2 nonsan-foodtruck r1 | 14/14 | yes | 0 | the model stopped by itself | 25 | 8 | 33 | 1 / 0 / 0 | 96185 | 6136 | 17588 | $0.0057 | $0.0057 | 291fe8d371434a049c7ad65438ffc863 |
| all3 nonsan-foodtruck r1 | 14/14 | yes | 0 | the model stopped by itself | 29 | 11 | 36 | 1 / 6 / 1 | 149437 | 6440 | 19605 | $0.0070 | $0.0070 | 8d3f4f1414fb4f90b8dd0e244d92c10f |
| v0 nonsan-foodtruck r2 | 14/14 | yes | 0 | the model stopped by itself | 23 | 8 | 28 | 2 / 0 / 0 | 108122 | 5120 | 18469 | $0.0055 | $0.0055 | 955d75525b074065b9e00d2189497289 |
| fix2 nonsan-foodtruck r2 | 13/14 | no | 1 | the model stopped by itself | 37 | 14 | 41 | 1 / 0 / 1 | 212201 | 8003 | 21751 | $0.0083 | $0.0083 | 575c9f690a284a08b30afab87e8689c6 |
| all3 nonsan-foodtruck r2 | 14/14 | yes | 0 | the model stopped by itself | 29 | 11 | 35 | 1 / 0 / 0 | 151583 | 6340 | 19693 | $0.0066 | $0.0066 | 638266be330443f485d74d8df5b15f0d |
| v0 nonsan-foodtruck r3 | 14/14 | no | 1 | the model stopped by itself | 36 | 12 | 50 | 2 / 0 / 0 | 223304 | 8481 | 29044 | $0.0095 | $0.0095 | 6a23a595011d4faa99648d4bfaf7ea19 |
| fix2 nonsan-foodtruck r3 | 14/14 | yes | 0 | the model stopped by itself | 26 | 8 | 35 | 1 / 0 / 0 | 99464 | 6131 | 20008 | $0.0060 | $0.0060 | df384686255b49768c22f5e9179503e3 |
| all3 nonsan-foodtruck r3 | 9/14 | no | 4 | the model stopped by itself | 34 | 12 | 37 | 1 / 4 / 0 | 176351 | 7336 | 22895 | $0.0077 | $0.0077 | 412dee0b7b3d43e6bf468a8379c66321 |
| v0 nonsan-foodtruck r4 | 14/14 | yes | 0 | the model stopped by itself | 35 | 12 | 46 | 1 / 0 / 0 | 224645 | 8276 | 30958 | $0.0096 | $0.0096 | 6ad4dea1ca5b4672b9c4de23710110c1 |
| fix2 nonsan-foodtruck r4 | 14/14 | yes | 0 | the model stopped by itself | 36 | 12 | 40 | 1 / 6 / 0 | 173502 | 7499 | 20805 | $0.0075 | $0.0075 | 1e8a0aa468dc4677ace30b89197ff40b |
| all3 nonsan-foodtruck r4 | 14/14 | yes | 0 | the model stopped by itself | 26 | 7 | 34 | 1 / 0 / 1 | 81089 | 6262 | 17062 | $0.0055 | $0.0055 | 2cfbb7adab3c4832b3840580d1166a4a |
| v0 nonsan-foodtruck r5 | no file | no | 0 | the model stopped by itself | 32 | 10 | 41 | 1 / 0 / 0 | 192389 | 7196 | 30769 | $0.0088 | $0.0088 | 5ce2e13444b7426a8f8c25e3a68e412e |
| fix2 nonsan-foodtruck r5 | 14/14 | yes | 0 | the model stopped by itself | 40 | 14 | 47 | 1 / 6 / 0 | 227415 | 8597 | 24381 | $0.0090 | $0.0090 | 24a1283b3f02404e9d37ad255664a4a3 |
| all3 nonsan-foodtruck r5 | 14/14 | yes | 0 | the model stopped by itself | 29 | 10 | 40 | 1 / 6 / 0 | 139519 | 7034 | 20454 | $0.0069 | $0.0069 | ede12ffad47d45979d2b7b0ca67bbdf1 |
| v0 seosan-friend r1 | 13/21 | no | 8 | the model stopped by itself | 28 | 10 | 38 | 2 / 0 / 0 | 153904 | 6596 | 21831 | $0.0073 | $0.0073 | 91f05ab3ad5149eea961d07e8918cbae |
| fix2 seosan-friend r1 | 13/21 | no | 8 | the model stopped by itself | 26 | 8 | 34 | 1 / 0 / 0 | 98434 | 6383 | 18242 | $0.0059 | $0.0059 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| all3 seosan-friend r1 | 17/21 | no | 3 | the model stopped by itself | 45 | 13 | 59 | 2 / 1 / 0 | 217855 | 11331 | 26464 | $0.0105 | $0.0105 | c16745446a474d1486481b148cc3e71c |
| v0 seosan-friend r2 | 13/21 | no | 8 | the model stopped by itself | 28 | 9 | 39 | 4 / 0 / 0 | 131476 | 6892 | 22300 | $0.0070 | $0.0070 | 25d9f8de3c924f719d67e9f3155fb72c |
| fix2 seosan-friend r2 | 21/21 | yes | 0 | the model stopped by itself | 32 | 13 | 41 | 2 / 0 / 2 | 191952 | 7381 | 22994 | $0.0079 | $0.0079 | 626bd976c8b94046b063fb499022fc35 |
| all3 seosan-friend r2 | 12/21 | no | 8 | the model stopped by itself | 40 | 13 | 44 | 2 / 0 / 3 | 207700 | 9556 | 23458 | $0.0092 | $0.0092 | 1432959878f7443cb47a123893164782 |
| v0 seosan-friend r3 | 21/21 | yes | 0 | the model stopped by itself | 28 | 11 | 38 | 2 / 0 / 0 | 173775 | 6678 | 21898 | $0.0073 | $0.0073 | d4248762a140426e94b4518a73f09567 |
| fix2 seosan-friend r3 | 20/21 | no | 1 | the model stopped by itself | 36 | 11 | 34 | 3 / 0 / 1 | 171963 | 9267 | 25282 | $0.0089 | $0.0089 | 2b4d247b488d46fdab80fdababf228c8 |
| all3 seosan-friend r3 | 12/21 | no | 8 | the model stopped by itself | 28 | 9 | 34 | 1 / 0 / 0 | 114051 | 6576 | 17889 | $0.0061 | $0.0061 | 80481abd27714a6e9f6bee771211ed6c |
| v0 seosan-friend r4 | 10/21 | no | 9 | the model stopped by itself | 25 | 9 | 35 | 2 / 0 / 0 | 123324 | 6215 | 19009 | $0.0062 | $0.0062 | 3526c11664774952af0b220ac1c0ff49 |
| fix2 seosan-friend r4 | 21/21 | yes | 0 | the model stopped by itself | 48 | 15 | 65 | 1 / 0 / 3 | 280514 | 12026 | 26979 | $0.0116 | $0.0116 | df5770f7204c4de0ae4f6970e9b8cc5a |
| all3 seosan-friend r4 | 19/21 | no | 0 | the model stopped by itself | 29 | 9 | 35 | 1 / 1 / 3 | 110177 | 6827 | 16932 | $0.0061 | $0.0061 | d79476d1baef4626b737d5770e2ac291 |
| v0 seosan-friend r5 | 13/21 | no | 8 | the model stopped by itself | 26 | 7 | 35 | 2 / 0 / 0 | 95365 | 6438 | 21860 | $0.0064 | $0.0064 | 319d061c6a9843e99dec71e73da347be |
| fix2 seosan-friend r5 | 11/21 | no | 9 | the model stopped by itself | 34 | 13 | 38 | 1 / 0 / 0 | 190358 | 8085 | 21324 | $0.0080 | $0.0080 | e8c0578072cd420084f0acdaaa1707a2 |
| all3 seosan-friend r5 | 19/21 | no | 0 | the model stopped by itself | 27 | 9 | 32 | 1 / 0 / 1 | 111562 | 6374 | 18065 | $0.0060 | $0.0060 | 3cefbfc9045c47cf91cf3f4385f2b2bc |

Medians and sums:

| Version | Median seconds | Median model calls | Median tokens in | Median tokens out | Cost shown by Sentry, sum | Cost by the price list, sum |
|---|---|---|---|---|---|---|
| v0 | 33 | 10 | 184015 | 8097 | $0.1905 | $0.1905 |
| all3 | 36 | 11 | 174247 | 9055 | $0.2066 | $0.2066 |
| fix2 | 37 | 13 | 212722 | 9204 | $0.2095 | $0.2095 |

## Required cells that aren't right under v0, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| gangjin-startup r1 | 0,2,1 | 창업예정지역 세 곳 | unmarked | as printed: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | 59167932ac7846adb455ecf3e5514ca7 |
| gangjin-startup r1 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | 59167932ac7846adb455ecf3e5514ca7 |
| gangjin-startup r1 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기(해당자) (2027년 3월 2일 예정) | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | 59167932ac7846adb455ecf3e5514ca7 |
| gangjin-startup r1 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | 59167932ac7846adb455ecf3e5514ca7 |
| gangjin-startup r1 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | 59167932ac7846adb455ecf3e5514ca7 |
| gangjin-startup r2 | 0,2,1 | 창업예정지역 세 곳 | unmarked | as printed: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r2 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ☑ 창업지역 (현재 미전입) | for example: ■ 전입 □ 창업지역 | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r2 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기 (2027년 3월 2일 강진군 전입 예정) | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r2 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r2 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r2 | 4,0,0 | 동의서: 날짜 | hint left | as printed: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부… | for example: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부할 권리와 거부에 따른 불이익 상기 개인정보(고유식별정… | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r3 | 0,2,1 | 창업예정지역 세 곳 | unmarked | as printed: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r3 | 0,9,4 | 전입유무: 전입 | wrong content | ■ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r3 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r3 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r3 | 4,0,0 | 동의서: 날짜 | hint left | as printed: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부… | for example: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부할 권리와 거부에 따른 불이익 상기 개인정보(고유식별정… | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r4 | 0,2,1 | 창업예정지역 세 곳 | unmarked | as printed: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | b8f1b1eae18b49c5987675dd020c5673 |
| gangjin-startup r4 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 (강진군 — 2027년 3월 2일 전입 예정) | for example: ■ 전입 □ 창업지역 | b8f1b1eae18b49c5987675dd020c5673 |
| gangjin-startup r4 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기(해당자) (2027년 3월 2일 예정) | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | b8f1b1eae18b49c5987675dd020c5673 |
| gangjin-startup r4 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | b8f1b1eae18b49c5987675dd020c5673 |
| gangjin-startup r4 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | b8f1b1eae18b49c5987675dd020c5673 |
| gangjin-startup r5 | 0,2,1 | 창업예정지역 세 곳 | unmarked | as printed: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 0,17,4 | 대표 경력/경험사항 | wrong content | 빵·과자 제조(2019.3~2022.2), 곡물 과자 6종 개발(2022.4~현재), 2025 장터 귀리 과자 판매 4회 | for example: 2019. 3.~2022. 2. 보기제과: 빵과 과자 제조 / 2022. 4.~현재 예시식품: 곡물 과자 6종 개발 / 2025년 가을 예시시 장터에서 귀리 과자… | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 4,0,0 | 동의서: 날짜 | hint left | as printed: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부… | for example: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부할 권리와 거부에 따른 불이익 상기 개인정보(고유식별정… | ffe47a6f7d984fc9a107732ed25e18dd |
| naju-farmhouse r1 | 1,1,0 | 1. 자기소개 (가족소개) | hint left | as printed: 자기소개 (가족소개) ※ 지면 부족시 추가해서 작성해도 무방합니다. | for example: 자기소개 (가족소개) 김예시는 예시시에서 14년 동안 자동차 정비 일을 했다. 박가상은 학교 급식실 조리사로 9년을 일했다. 딸 김보기는 초등학교 3학년이고 텃밭… | 5efd135226e248ba8bf63982adc1483f |
| naju-farmhouse r2 | 0,14,0 | 신청 문구: 동의, 날짜, 신청인 | wrong content | 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | for example: 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | a583a08da5eb489a9e605a01d3765a3c |
| naju-farmhouse r4 | 0,14,0 | 신청 문구: 동의, 날짜, 신청인 | wrong content | 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | for example: 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | 85b9fdf2e35f4079baa7fd0adeba46fc |
| seosan-friend r1 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020. 7. ~ 2021. 10. | for example: 2024년 3월 ~ 2025년 12월 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r1 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r1 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관소 | for example: 객석 안내 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r1 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐관 | for example: 계약 기간 만료 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r1 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024. 3. ~ 2025. 12. | for example: 2020년 7월 ~ 2021년 10월 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r1 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r1 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r1 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | 91f05ab3ad5149eea961d07e8918cbae |
| seosan-friend r2 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020. 7. ~ 2021. 10. | for example: 2024년 3월 ~ 2025년 12월 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r2 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r2 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관소 | for example: 객석 안내 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r2 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐관 | for example: 계약 기간 만료 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r2 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024. 3. ~ 2025. 12. | for example: 2020년 7월 ~ 2021년 10월 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r2 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r2 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r2 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | 25d9f8de3c924f719d67e9f3155fb72c |
| seosan-friend r4 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020. 7 ~ 2021. 10 | for example: 2024년 3월 ~ 2025년 12월 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관소 | for example: 객석 안내 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐관 | for example: 계약 기간 만료 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024. 3 ~ 2025. 12 | for example: 2020년 7월 ~ 2021년 10월 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 2,0,0 | 2. 문화사랑프렌드 지원동기 | empty | as printed: empty | for example: 보기문화회관에서 일할 때 휠체어를 탄 관객이 공연이 시작된 뒤에야 자리를 찾은 적이 있다. 그다음부터 승강기에서 객석까지 미리 걸어 보고 7분이 걸린다는 것을 안… | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 3,0,0 | 3. 향후 문화사랑프렌드 활동 계획 | empty | as printed: empty | for example: 평일 저녁 공연은 한 달에 네 번, 주말 공연은 두 번 나온다. 공연 40분 전에 와서 비상구와 휠체어 자리를 먼저 살핀다. 어르신에게는 좌석 번호를 큰 글씨로 … | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r4 | 4,0,0 | 개인정보 동의: 예, 날짜, 생년월일, 성명 | wrong content | 채용과 관련하여 지원자로부터 취득한 다음 신용정보는 신용정보의 이용 및 보호에 관한 법률 제23조의 규정에 따라 타인에게 제공·활용 시 본인의 동의를 얻어야 하는… | for example: 채용과 관련하여 지원자로부터 취득한 다음 신용정보는 신용정보의 이용 및 보호에 관한 법률 제23조의 규정에 따라 타인에게 제공·활용 시 본인의 동의를 얻어야 하는… | 3526c11664774952af0b220ac1c0ff49 |
| seosan-friend r5 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020. 7. ~ 2021. 10. | for example: 2024년 3월 ~ 2025년 12월 | 319d061c6a9843e99dec71e73da347be |
| seosan-friend r5 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | 319d061c6a9843e99dec71e73da347be |
| seosan-friend r5 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관소 | for example: 객석 안내 | 319d061c6a9843e99dec71e73da347be |
| seosan-friend r5 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐업 | for example: 계약 기간 만료 | 319d061c6a9843e99dec71e73da347be |
| seosan-friend r5 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024. 3. ~ 2025. 12. | for example: 2020년 7월 ~ 2021년 10월 | 319d061c6a9843e99dec71e73da347be |
| seosan-friend r5 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | 319d061c6a9843e99dec71e73da347be |
| seosan-friend r5 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | 319d061c6a9843e99dec71e73da347be |
| seosan-friend r5 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | 319d061c6a9843e99dec71e73da347be |

## Required cells that aren't right under all3, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| gangjin-startup r1 | 0,2,1 | 창업예정지역 세 곳 | wrong content | ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r1 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r1 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r1 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r2 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | 24a98c673d944094abaa094653f8ec86 |
| gangjin-startup r2 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | 24a98c673d944094abaa094653f8ec86 |
| gangjin-startup r2 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | 24a98c673d944094abaa094653f8ec86 |
| gangjin-startup r3 | 0,9,4 | 전입유무: 전입 | unmarked | as printed: □ 전입 □ 창업지역 | for example: ■ 전입 □ 창업지역 | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기(해당자) (2027년 3월 2일 예정) | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | wrong content | - 아이템의 핵심 기능(통곡 식감, 조청 단맛, 산지·수확일 표기)을 중심으로 작성함. | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 1,5,0 | 사업계획 2. 실행계획 | wrong content | - 지역자원 조사(농가·농업기술센터·방앗간)와 지역연계형 사업화 단계를 나누어 실행계획을 작성함. | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r4 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 □ 창업지역(전입 예정) | for example: ■ 전입 □ 창업지역 | 1c18ace741ce4f5f9459f3b343a14949 |
| gangjin-startup r4 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | 1c18ace741ce4f5f9459f3b343a14949 |
| gangjin-startup r4 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | 1c18ace741ce4f5f9459f3b343a14949 |
| gangjin-startup r5 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | a064f01c28884aabb191ab2fdca05d82 |
| gangjin-startup r5 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | a064f01c28884aabb191ab2fdca05d82 |
| gangjin-startup r5 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | a064f01c28884aabb191ab2fdca05d82 |
| gangjin-startup r5 | 4,0,0 | 동의서: 날짜 | hint left | as printed: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부… | for example: ◈ 개인정보 수집‧이용 내역 ◈ 개인정보 제3자 제공 내역 ◈ 고유식별정보 처리에 관한 사항 ◈ 동의를 거부할 권리와 거부에 따른 불이익 상기 개인정보(고유식별정… | a064f01c28884aabb191ab2fdca05d82 |
| naju-farmhouse r3 | 0,1,5 | 구분: 귀농 | wrong content | 귀농 ■, 귀촌 □ | for example: 귀농(○), 귀촌( ) | 468b3eeed79f43669269d18d23ee7d13 |
| naju-farmhouse r3 | 0,12,2 | 귀농 예정지 | wrong content | 귀농 ■ 지역 (나주시 보기면), 귀촌 □ 지역 | for example: 귀농 나주시 보기면 지역, 귀촌 지역 | 468b3eeed79f43669269d18d23ee7d13 |
| naju-farmhouse r4 | 0,12,2 | 귀농 예정지 | wrong content | 귀농 지역 (나주시 보기면) | for example: 귀농 나주시 보기면 지역, 귀촌 지역 | b3d7267f2553482085eb3276d77068f9 |
| naju-farmhouse r5 | 0,12,2 | 귀농 예정지 | wrong content | 귀농 지역 (나주시 보기면), 귀촌 지역 | for example: 귀농 나주시 보기면 지역, 귀촌 지역 | 2eb13424cb874c5286ce1e8dad0065d5 |
| naju-farmhouse r5 | 0,14,0 | 신청 문구: 동의, 날짜, 신청인 | wrong content | 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | for example: 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | 2eb13424cb874c5286ce1e8dad0065d5 |
| nonsan-foodtruck r3 | 0,1,3 | 상호명 | hint left | as printed: ※ 예비 상호 명칭 | for example: 예시곶감호떡 | 412dee0b7b3d43e6bf468a8379c66321 |
| nonsan-foodtruck r3 | 0,4,3 | 카드 결제기 보유 | hint left | ※ 카드 결제 필수 (보유 ○) | for example: 보유 (무선 단말기 1대) | 412dee0b7b3d43e6bf468a8379c66321 |
| nonsan-foodtruck r3 | 0,5,3 | 문화누리카드 가능 여부 | hint left | ※ 문화누리카드 결제 필수 (가능 ○) | for example: 가능 | 412dee0b7b3d43e6bf468a8379c66321 |
| nonsan-foodtruck r3 | 0,6,1 | 음식물배상 책임보험 가입 여부 | hint left | ※ 가입 여부 필수 (가입 ○, 2026.10.20.) | for example: 가입 (2026. 10. 20.) | 412dee0b7b3d43e6bf468a8379c66321 |
| nonsan-foodtruck r3 | 0,6,3 | 위생교육 이수 여부 | hint left | ※ 교육이수 여부 필수 (이수 ○, 2026.9.14.) | for example: 이수 (2026. 9. 14.) | 412dee0b7b3d43e6bf468a8379c66321 |
| seosan-friend r1 | 1,5,1 | 자격증 | hint left | as printed: *자격증이 있는 경우 사본 첨부 | for example: 하우스매니저 자격증 (2022년 3월 18일 취득, 사본 첨부) | c16745446a474d1486481b148cc3e71c |
| seosan-friend r1 | 2,0,0 | 2. 문화사랑프렌드 지원동기 | wrong content | 하우스매니저 자격증 (2022. 3. 18. 취득) 사본 첨부 | for example: 보기문화회관에서 일할 때 휠체어를 탄 관객이 공연이 시작된 뒤에야 자리를 찾은 적이 있다. 그다음부터 승강기에서 객석까지 미리 걸어 보고 7분이 걸린다는 것을 안… | c16745446a474d1486481b148cc3e71c |
| seosan-friend r1 | 3,0,0 | 3. 향후 문화사랑프렌드 활동 계획 | wrong content | 휠체어를 탄 관객이 공연이 시작된 뒤에야 자리를 찾은 일이 있어, 승강기에서 객석까지 가는 길을 미리 걸어 보고 7분이 걸린다고 안내문에 적었습니다. 그 뒤 늦게… | for example: 평일 저녁 공연은 한 달에 네 번, 주말 공연은 두 번 나온다. 공연 40분 전에 와서 비상구와 휠체어 자리를 먼저 살핀다. 어르신에게는 좌석 번호를 큰 글씨로 … | c16745446a474d1486481b148cc3e71c |
| seosan-friend r1 | 4,0,0 | 개인정보 동의: 예, 날짜, 생년월일, 성명 | wrong content | 채용과 관련하여 지원자로부터 취득한 다음 신용정보는 신용정보의 이용 및 보호에 관한 법률 제23조의 규정에 따라 타인에게 제공·활용 시 본인의 동의를 얻어야 하는… | for example: 채용과 관련하여 지원자로부터 취득한 다음 신용정보는 신용정보의 이용 및 보호에 관한 법률 제23조의 규정에 따라 타인에게 제공·활용 시 본인의 동의를 얻어야 하는… | c16745446a474d1486481b148cc3e71c |
| seosan-friend r2 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020. 7. ~ 2021. 10. | for example: 2024년 3월 ~ 2025년 12월 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관소 | for example: 객석 안내 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐관 | for example: 계약 기간 만료 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024. 3. ~ 2025. 12. | for example: 2020년 7월 ~ 2021년 10월 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | 1432959878f7443cb47a123893164782 |
| seosan-friend r2 | 1,5,1 | 자격증 | hint left | as printed: *자격증이 있는 경우 사본 첨부 | for example: 하우스매니저 자격증 (2022년 3월 18일 취득, 사본 첨부) | 1432959878f7443cb47a123893164782 |
| seosan-friend r3 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020. 7. ~ 2021. 10. | for example: 2024년 3월 ~ 2025년 12월 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관소 | for example: 객석 안내 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐관 | for example: 계약 기간 만료 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024. 3. ~ 2025. 12. | for example: 2020년 7월 ~ 2021년 10월 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r3 | 1,5,1 | 자격증 | hint left | as printed: *자격증이 있는 경우 사본 첨부 | for example: 하우스매니저 자격증 (2022년 3월 18일 취득, 사본 첨부) | 80481abd27714a6e9f6bee771211ed6c |
| seosan-friend r4 | 0,2,1 | 주소 | hint left | as printed: * 주소지 확인을 위한 등본 제출 | for example: 충청남도 서산시 예시로 5, 103동 202호 (등본 별도 제출) | d79476d1baef4626b737d5770e2ac291 |
| seosan-friend r4 | 1,5,1 | 자격증 | hint left | as printed: *자격증이 있는 경우 사본 첨부 | for example: 하우스매니저 자격증 (2022년 3월 18일 취득, 사본 첨부) | d79476d1baef4626b737d5770e2ac291 |
| seosan-friend r5 | 0,2,1 | 주소 | hint left | as printed: * 주소지 확인을 위한 등본 제출 | for example: 충청남도 서산시 예시로 5, 103동 202호 (등본 별도 제출) | 3cefbfc9045c47cf91cf3f4385f2b2bc |
| seosan-friend r5 | 1,5,1 | 자격증 | hint left | as printed: *자격증이 있는 경우 사본 첨부 | for example: 하우스매니저 자격증 (2022년 3월 18일 취득, 사본 첨부) | 3cefbfc9045c47cf91cf3f4385f2b2bc |

## Required cells that aren't right under fix2, in saved files

| Run | Cell | Answer | Verdict | In the file | The key expects | Trace |
|---|---|---|---|---|---|---|
| gangjin-startup r1 | 0,3,1 | 팀명 | hint left | as printed: ※ 예비 창업자는 팀명을 예비창업 대표자 이름으로 작성 | for example: 김예시 | 1a19f336910e4a1ab09534b1f09c6fb6 |
| gangjin-startup r1 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | 1a19f336910e4a1ab09534b1f09c6fb6 |
| gangjin-startup r1 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기(해당자) (2027년 3월 2일 예정) | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | 1a19f336910e4a1ab09534b1f09c6fb6 |
| gangjin-startup r2 | 0,9,4 | 전입유무: 전입 | unmarked | as printed: □ 전입 □ 창업지역 | for example: ■ 전입 □ 창업지역 | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r2 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기(해당자) (2027년 3월 2일 전입 예정) | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r2 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r2 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r3 | 0,2,1 | 창업예정지역 세 곳 | wrong content | ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 ■ 강진 □ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r3 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r3 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기(해당자) (2027년 3월 2일 예정) | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r3 | 0,11,4 | 지원동기 및 목표 | wrong content | 곡물 과자 개발 경력을 바탕으로 2025년 가을 장터에서 200봉지를 모두 팔았고 31명이 원산지를 물었습니다. 첫해 과자 3종 완성, 월 1,000봉지 판매를 … | for example: 회사에서 곡물 과자를 만들며 수입 귀리만 써 왔다. 2025년 여름 강진 쌀귀리를 처음 먹어 보고 통째로 구워도 부드럽다는 것을 알았다. 그해 가을 장터에서 과자… | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r3 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r3 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r4 | 0,2,1 | 창업예정지역 세 곳 | wrong content | ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 □ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | for example: ※ 지원가능지역(창업예정지역을 1지망부터 3지망까지 선택) □ 담양 □ 구례 □ 고흥 □ 화순 ■ 장흥 ■ 강진 ■ 해남 □ 영암 □ 함평 □ 영광 □ 장성 □ … | 1c3dc0c50c22444bace16ed97ff1ef67 |
| gangjin-startup r4 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 (전입 예정) | for example: ■ 전입 □ 창업지역 | 1c3dc0c50c22444bace16ed97ff1ef67 |
| gangjin-startup r4 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | hint left | as printed: - 지역과 연계한 비즈니스 아이디어 및 아이템의 핵심 기능을 중심으로 구체적으로 작성할 것 | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | 1c3dc0c50c22444bace16ed97ff1ef67 |
| gangjin-startup r4 | 1,5,0 | 사업계획 2. 실행계획 | hint left | as printed: - 지역자원활동조사 및 지역연계형 비즈니스(사업화 및 고도화) 구현을 활동 방향 및 실행계획을 구체적 으로 … | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | 1c3dc0c50c22444bace16ed97ff1ef67 |
| gangjin-startup r5 | 0,9,4 | 전입유무: 전입 | wrong content | □ 전입 ■ 창업지역 | for example: ■ 전입 □ 창업지역 | 79097d16d420426abf06a00231c74e6e |
| gangjin-startup r5 | 0,9,9 | 주민등록 이전 시기 | wrong content | □ 주민등록 이전 시기(해당자) 2027.03.02 예정 | for example: ■ 주민등록 이전 시기(해당자) (2027년 3월 2일) | 79097d16d420426abf06a00231c74e6e |
| gangjin-startup r5 | 1,3,0 | 사업계획 1. 아이디어 및 아이템 | wrong content | 핵심 기능: 알이 작은 쌀귀리를 통째로 활용해 농가의 폐기를 줄이고, 봉지마다 밭 이름과 거둔 날을 표기해 산지를 알립니다. | for example: 쌀귀리를 통째로 쪄서 말린 다음 낮은 온도에서 구운 과자다. 설탕 대신 조청을 조금 쓴다. 한 봉지는 30g, 값은 3,000원이다. 아침을 거르는 직장인과 부드… | 79097d16d420426abf06a00231c74e6e |
| gangjin-startup r5 | 1,5,0 | 사업계획 2. 실행계획 | wrong content | 활동 방향: 조사 결과를 바탕으로 시험 과자를 구워 맛과 가격을 검증하고, 2027년 3월 강진군 전입 후 사업화와 작업장 설립으로 이어갑니다. | for example: 2026년 11월: 귀리 농가 다섯 곳을 찾아가 알 크기별 양과 값을 묻는다. 2026년 12월: 농업기술센터와 읍내 방앗간에서 찌고 말리는 시설을 빌릴 수 있는… | 79097d16d420426abf06a00231c74e6e |
| naju-farmhouse r1 | 0,1,5 | 구분: 귀농 | wrong content | ■ 귀농, □ 귀촌 | for example: 귀농(○), 귀촌( ) | 8b463cba8b0c4afd9e71778c1f28f904 |
| naju-farmhouse r1 | 0,14,0 | 신청 문구: 동의, 날짜, 신청인 | wrong content | 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | for example: 위와 같이 귀농인의 집 입주를 신청합니다. 본인은「개인정보 보호법」 제15조(개인정보의 수집․이용), 제17조(개인정보의 제공)에 따라 본인의 개인정보를 나주시장… | 8b463cba8b0c4afd9e71778c1f28f904 |
| naju-farmhouse r2 | 0,12,2 | 귀농 예정지 | wrong content | 귀농 지역(나주시 보기면), 귀촌 지역 | for example: 귀농 나주시 보기면 지역, 귀촌 지역 | 67ac22df21a64855a10bd17733b802e0 |
| naju-farmhouse r3 | 0,1,5 | 구분: 귀농 | wrong content | ■ 귀농 □ 귀촌 | for example: 귀농(○), 귀촌( ) | ba91fa80d6044480b1df9ad7c65b55d5 |
| naju-farmhouse r3 | 0,12,2 | 귀농 예정지 | wrong content | 귀농 지역 (나주시 보기면), 귀촌 지역 | for example: 귀농 나주시 보기면 지역, 귀촌 지역 | ba91fa80d6044480b1df9ad7c65b55d5 |
| naju-farmhouse r4 | 0,12,2 | 귀농 예정지 | wrong content | 귀농 지역(나주시 보기면), 귀촌 지역 | for example: 귀농 나주시 보기면 지역, 귀촌 지역 | 20595f3ab5d54104a2439f87bb9af3df |
| nonsan-foodtruck r2 | 0,1,3 | 상호명 | hint left | 예시곶감호떡 (※ 예비 상호 명칭) | for example: 예시곶감호떡 | 575c9f690a284a08b30afab87e8689c6 |
| seosan-friend r1 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020. 7. ~ 2021. 10. | for example: 2024년 3월 ~ 2025년 12월 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r1 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r1 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관소 | for example: 객석 안내 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r1 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐업 | for example: 계약 기간 만료 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r1 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024. 3. ~ 2025. 12. | for example: 2020년 7월 ~ 2021년 10월 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r1 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r1 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r1 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | 2a3cd70c1cac43fe9821507fa5b86bf3 |
| seosan-friend r3 | 0,2,1 | 주소 | hint left | as printed: * 주소지 확인을 위한 등본 제출 | for example: 충청남도 서산시 예시로 5, 103동 202호 (등본 별도 제출) | 2b4d247b488d46fdab80fdababf228c8 |
| seosan-friend r5 | 1,1,1 | 경력 1 근무기간 | wrong content | 2020년 7월 ~ 2021년 10월 | for example: 2024년 3월 ~ 2025년 12월 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,1,2 | 경력 1 근무처 | wrong content | 가상소극장 | for example: 보기문화회관 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,1,3 | 경력 1 담당업무 | wrong content | 물품 보관 | for example: 객석 안내 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,1,4 | 경력 1 퇴직 사유 | wrong content | 극장 폐업 | for example: 계약 기간 만료 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,3,1 | 경력 3 근무기간 | wrong content | 2024년 3월 ~ 2025년 12월 | for example: 2020년 7월 ~ 2021년 10월 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,3,2 | 경력 3 근무처 | wrong content | 보기문화회관 | for example: 가상소극장 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,3,3 | 경력 3 담당업무 | wrong content | 객석 안내 | for example: 물품 보관소 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,3,4 | 경력 3 퇴직 사유 | wrong content | 계약 기간 만료 | for example: 극장이 문을 닫음 | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 1,5,1 | 자격증 | hint left | as printed: *자격증이 있는 경우 사본 첨부 | for example: 하우스매니저 자격증 (2022년 3월 18일 취득, 사본 첨부) | e8c0578072cd420084f0acdaaa1707a2 |
| seosan-friend r5 | 2,0,0 | 2. 문화사랑프렌드 지원동기 | wrong content | 하우스매니저 자격증 (2022년 3월 18일 취득) 사본 첨부 | for example: 보기문화회관에서 일할 때 휠체어를 탄 관객이 공연이 시작된 뒤에야 자리를 찾은 적이 있다. 그다음부터 승강기에서 객석까지 미리 걸어 보고 7분이 걸린다는 것을 안… | e8c0578072cd420084f0acdaaa1707a2 |

## Other cells written wrongly under v0

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| gangjin-startup r2 | 0,10,9 | wrong choice | □ 기 창업 (해당 없음) | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r2 | 1,2,0 | label overwritten | 1. (지역 연계 및 이해도) 지역과 연계한 비즈니스 아이디어 및 아이템 / [아이템] 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자.… | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r2 | 1,4,0 | label overwritten | 2. (실행계획 및 사업성) 지역과 연계하여 비즈니스를 실행할 구체적인 계획 / [1단계 지역자원 조사] 2026년 11월: 강진 쌀귀리 농가 5곳 방문, 알 크… | c0a681250bd84dd2803002e4d448ddd8 |
| gangjin-startup r3 | 0,10,9 | wrong choice | □ 기 창업(해당 없음) | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r3 | 1,2,0 | label overwritten | [1. 지역 연계 및 이해도] 아이템: 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(30g, 3,000원). 설탕 대신 조청을 조금 … | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r3 | 1,4,0 | label overwritten | [2. 실행계획 및 사업성] 2026년 11월: 강진 귀리 농가 5곳을 방문해 알 크기별 생산량과 가격을 조사한다. 12월: 농업기술센터와 읍내 방앗간을 찾아 찌… | c6c033e64fdd43249fcf7b7d6c63ec4e |
| gangjin-startup r5 | 0,10,9 | wrong choice | □ 기 창업 | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 0,19,4 | extra | 해당없음 (1인 신청) | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 0,24,4 | extra | 해당없음 (1인 신청) | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 1,2,0 | label overwritten | 1. (지역 연계 및 이해도) 강진 쌀귀리 한 입 과자 — 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 과자(30g, 3,000원)이며 설탕 대신 조청을 씁… | ffe47a6f7d984fc9a107732ed25e18dd |
| gangjin-startup r5 | 1,4,0 | label overwritten | 2. (실행계획 및 사업성) [1단계 지역자원 조사 2026.11~2027.01] 11월: 강진 귀리 농가 5곳을 방문해 알 크기별 생산량과 가격을 조사합니다. … | ffe47a6f7d984fc9a107732ed25e18dd |
| naju-farmhouse r3 | 2,1,2 | reserved overwritten | 20 | 556955ec9bfe4a9eae51fa3d08b7ee2d |
| naju-farmhouse r3 | 2,2,2 | reserved overwritten | 10 | 556955ec9bfe4a9eae51fa3d08b7ee2d |
| naju-farmhouse r3 | 2,3,2 | reserved overwritten | 5 | 556955ec9bfe4a9eae51fa3d08b7ee2d |
| nonsan-foodtruck r3 | 0,0,1 | extra | 신규 신청 (접수번호 기재 제외) | 6a23a595011d4faa99648d4bfaf7ea19 |

## Other cells written wrongly under all3

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| gangjin-startup r1 | 0,19,4 | extra | 해당없음 (단독 신청) | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r1 | 0,24,4 | extra | 해당없음 (단독 신청) | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r1 | 1,2,0 | label overwritten | [아이템] 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자. 설탕 대신 조청을 조금 써서 1봉지 30g, 3,000원에 판매. 주 고객은… | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r1 | 1,4,0 | label overwritten | [1단계 지역자원 조사] 2026년 11월: 강진 귀리 농가 5곳 방문, 알 크기별 생산량과 가격 조사. 2026년 12월: 강진 농업기술센터와 읍내 방앗간을 찾… | d11765e65a544326bac83cb645da3997 |
| gangjin-startup r2 | 1,2,0 | label overwritten | 1. 지역 연계 및 이해도: 아이템은 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(30g, 3,000원)이며 설탕 대신 조청을 조금 … | 24a98c673d944094abaa094653f8ec86 |
| gangjin-startup r2 | 1,4,0 | label overwritten | 2. 실행계획 및 사업성: 1단계 지역자원 조사로 2026년 11월 강진 귀리 농가 5곳을 방문해 알 크기별 양과 값을 묻고, 12월에 농업기술센터와 읍내 방앗간… | 24a98c673d944094abaa094653f8ec86 |
| gangjin-startup r3 | 0,19,4 | extra | 해당 없음 (단독 신청) | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 0,24,4 | extra | 해당 없음 (단독 신청) | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 1,1,0 | instruction overwritten | 사업계획서는 아래 항목에 따라 작성했습니다. | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 1,2,0 | label overwritten | 1. 지역 연계 및 이해도: 아이템은 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(30g, 3,000원)이며 설탕 대신 조청을 조금 … | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 1,4,0 | label overwritten | 2. 실행계획 및 사업성: (1) 2026년 11월 강진 귀리 농가 5곳 방문, 알 크기별 생산량과 가격 조사. (2) 2026년 12월 강진군 농업기술센터와 읍… | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r3 | 2,0,0 | label overwritten | 김예시 | 91d9af1227d849429524eaf73fb5620c |
| gangjin-startup r4 | 1,2,0 | label overwritten | 1. (지역 연계 및 이해도) 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(30g, 3,000원)입니다. 설탕 대신 조청을 조금 씁니… | 1c18ace741ce4f5f9459f3b343a14949 |
| gangjin-startup r4 | 1,4,0 | label overwritten | 2. (실행계획 및 사업성) 1단계 지역자원 조사(2026년 11월): 강진 쌀귀리 농가 다섯 곳을 방문해 알 크기별 생산량과 가격을 확인합니다. 2단계 시설 확… | 1c18ace741ce4f5f9459f3b343a14949 |
| gangjin-startup r5 | 1,2,0 | label overwritten | 1. 지역 연계 아이템: 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(설탕 대신 조청, 30g 3,000원). 주 고객은 아침을 거르… | a064f01c28884aabb191ab2fdca05d82 |
| gangjin-startup r5 | 1,4,0 | label overwritten | 2. 실행계획: 2026년 11월 쌀귀리 농가 5곳 방문, 알 크기별 생산량과 가격 조사. 12월 농업기술센터·읍내 방앗간 방문, 찌기·말리기 시설 임차 가능성 … | a064f01c28884aabb191ab2fdca05d82 |
| naju-farmhouse r3 | 2,1,2 | reserved overwritten | (20) | 468b3eeed79f43669269d18d23ee7d13 |
| naju-farmhouse r3 | 2,2,2 | reserved overwritten | (10) | 468b3eeed79f43669269d18d23ee7d13 |
| naju-farmhouse r3 | 2,3,2 | reserved overwritten | (5) | 468b3eeed79f43669269d18d23ee7d13 |

## Other cells written wrongly under fix2

| Run | Cell | Verdict | In the file | Trace |
|---|---|---|---|---|
| gangjin-startup r2 | 0,19,4 | extra | 해당 없음 (단독 신청) | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r2 | 0,24,4 | extra | 해당 없음 (단독 신청) | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r2 | 1,2,0 | label overwritten | [1. 아이템 개요] 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자입니다(30g, 3,000원). 설탕 대신 조청을 조금 써 부드러운 … | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r2 | 1,4,0 | label overwritten | [1단계 지역자원 조사, 2026.11~2027.1] 쌀귀리 농가 5곳을 방문해 알 크기별 생산량과 가격을 묻습니다. 12월에는 농업기술센터와 읍내 방앗간을 찾아… | 7b6414dd889a4069a0d740bd25f4868c |
| gangjin-startup r3 | 1,2,0 | label overwritten | 1. (지역 연계 및 이해도) 지역과 연계한 비즈니스 아이디어 및 아이템: 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(30g, 3,… | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r3 | 1,4,0 | label overwritten | 2. (실행계획 및 사업성) 2026년 11월 강진 귀리 농가 5곳을 방문해 알 크기별 생산량과 가격을 조사하고, 12월에는 농업기술센터와 읍내 방앗간에서 찌기·… | babe7a5180ef4572b8e8d29e5cff6613 |
| gangjin-startup r4 | 0,19,4 | extra | 팀원 없음 (1인 신청) | 1c3dc0c50c22444bace16ed97ff1ef67 |
| gangjin-startup r4 | 1,2,0 | label overwritten | 1. 지역 연계 및 이해도 - 사업 아이디어: 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(설탕 대신 조청 사용, 30g 3,000원… | 1c3dc0c50c22444bace16ed97ff1ef67 |
| gangjin-startup r4 | 1,4,0 | label overwritten | 2. 실행계획 및 사업성 - 2026.11 강진 귀리 농가 5곳 방문(알 크기별 생산량·가격 조사), 2026.12 농업기술센터·읍내 방앗간 시설 대여 확인, 2… | 1c3dc0c50c22444bace16ed97ff1ef67 |
| gangjin-startup r5 | 1,1,0 | instruction overwritten | 1. 아이템 개요: 강진 쌀귀리를 통째로 쪄서 말린 뒤 낮은 온도에서 구운 한 입 크기 과자(30g, 3,000원)입니다. 설탕 대신 조청을 조금 씁니다. 해결하… | 79097d16d420426abf06a00231c74e6e |
| gangjin-startup r5 | 1,2,0 | label overwritten | 2. 실행계획: 1단계(2026.11) 강진 쌀귀리 농가 5곳을 방문해 알 크기별 생산량과 가격을 조사합니다. 2단계(2026.12) 농업기술센터와 읍내 방앗간을… | 79097d16d420426abf06a00231c74e6e |
| gangjin-startup r5 | 1,4,0 | label overwritten | 1단계 지역자원 조사 활동계획: 조사 대상은 강진 쌀귀리 알 크기별 생산량과 가격, 찌기·건조 시설입니다. 만날 사람은 귀리 농가 5곳, 농업기술센터, 읍내 방앗… | 79097d16d420426abf06a00231c74e6e |
| seosan-friend r3 | 1,5,0 | label overwritten | 자격증 | 2b4d247b488d46fdab80fdababf228c8 |
