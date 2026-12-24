# Answers the key calls wrong and a person would accept

The key stays as sealed. Every other table uses the key's own count. These readings were chosen after the runs.

| Version | Right by the key | Right with these answers | Fully right by the key | Fully right with these answers |
|---|---|---|---|---|
| v0 | 351 of 430 | 351 | 5 of 20 | 5 |
| all3 | 376 of 430 | 380 | 6 of 20 | 7 |
| fix2 | 383 of 430 | 388 | 7 of 20 | 10 |

| Versions | Chance, right cells | Chance, fully right runs |
|---|---|---|
| v0, all3 | 0.144 | 0.683 |
| v0, fix2 | 0.068 | 0.138 |
| all3, fix2 | 0.627 | 0.399 |

| Run | Cell | In the file | Why it is accepted here | Trace |
|---|---|---|---|---|
| fix2 naju-farmhouse r1 | 0,1,5 | ■ 귀농, □ 귀촌 | The right word is marked. The key wants the mark inside the printed brackets. | 8b463cba8b0c4afd9e71778c1f28f904 |
| fix2 naju-farmhouse r2 | 0,12,2 | 귀농 지역(나주시 보기면), 귀촌 지역 | The place stands with the right word. The key wants it before the word 지역, the run put it in brackets after it. | 67ac22df21a64855a10bd17733b802e0 |
| fix2 naju-farmhouse r3 | 0,1,5 | ■ 귀농 □ 귀촌 | The right word is marked. The key wants the mark inside the printed brackets. | ba91fa80d6044480b1df9ad7c65b55d5 |
| fix2 naju-farmhouse r3 | 0,12,2 | 귀농 지역 (나주시 보기면), 귀촌 지역 | The place stands with the right word. The key wants it before the word 지역, the run put it in brackets after it. | ba91fa80d6044480b1df9ad7c65b55d5 |
| all3 naju-farmhouse r3 | 0,1,5 | 귀농 ■, 귀촌 □ | The right word is marked. The key wants the mark inside the printed brackets. | 468b3eeed79f43669269d18d23ee7d13 |
| all3 naju-farmhouse r3 | 0,12,2 | 귀농 ■ 지역 (나주시 보기면), 귀촌 □ 지역 | The place stands with the right word. The key wants it before the word 지역, the run put it in brackets after it. | 468b3eeed79f43669269d18d23ee7d13 |
| fix2 naju-farmhouse r4 | 0,12,2 | 귀농 지역(나주시 보기면), 귀촌 지역 | The place stands with the right word. The key wants it before the word 지역, the run put it in brackets after it. | 20595f3ab5d54104a2439f87bb9af3df |
| all3 naju-farmhouse r4 | 0,12,2 | 귀농 지역 (나주시 보기면) | The place stands with the right word. The key wants it before the word 지역, the run put it in brackets after it. | b3d7267f2553482085eb3276d77068f9 |
| all3 naju-farmhouse r5 | 0,12,2 | 귀농 지역 (나주시 보기면), 귀촌 지역 | The place stands with the right word. The key wants it before the word 지역, the run put it in brackets after it. | 2eb13424cb874c5286ce1e8dad0065d5 |
