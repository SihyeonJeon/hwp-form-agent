# Writes refused as printed cells, against the key

Runs: runs/hqb, version all3. Rule: docs/roles.md.

| Form | Runs | Writes tried | Refused as a printed cell | of these, the key calls the cell an answer | of these, the refused text was right | Different answer cells refused |
|---|---|---|---|---|---|---|
| incheon-budget | 5 | 95 | 0 | 0 | 0 | 0 |
| mafra-rules | 5 | 162 | 3 | 0 | 0 | 0 |
| mois-safety | 5 | 229 | 0 | 0 | 0 | 0 |
| uiwang-sns | 5 | 276 | 82 | 78 | 25 | 3 |
| All | 20 | 762 | 85 | 78 | 25 | 3 |

What the key calls the refused cells: label 6, answer 78, instruction 1.

Every refused write to a cell the key calls an answer:

| Form | Run | Cell | Printed in it | Text refused | The key on that text | The cell at the end | Trace |
|---|---|---|---|---|---|---|---|
| uiwang-sns | hqb all3 r1 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인(예시디자인 편집부, 책 표지 제작) | right | no file | b7271e4c94f64f81818c651ec9d01d3a |
| uiwang-sns | hqb all3 r1 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※ 정성평가(심사) 자료로 사용 https://blog.example.o | a replacement, not judged | no file | b7271e4c94f64f81818c651ec9d01d3a |
| uiwang-sns | hqb all3 r1 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살고 있습니다. 출근 전 새벽에 동네를 찍는 | a replacement, not judged | no file | b7271e4c94f64f81818c651ec9d01d3a |
| uiwang-sns | hqb all3 r1 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살고 있습니다. 출근 전 새벽에 동네를 찍는 것을 좋아합니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보이기 시 | right | no file | b7271e4c94f64f81818c651ec9d01d3a |
| uiwang-sns | hqb all3 r1 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살고 있습니다. 출근 전 새벽에 동네를 찍는 것을 좋아합니다. 같은 자리를 여러 번 찾아가면  | a replacement, not judged | no file | b7271e4c94f64f81818c651ec9d01d3a |
| uiwang-sns | hqb all3 r1 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인(예시디자인 편집부, 책 표지 제작) | right | no file | b7271e4c94f64f81818c651ec9d01d3a |
| uiwang-sns | hqb all3 r2 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인(예시디자인 편집부, 책 표지 제작) | right | hint left | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns | hqb all3 r2 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인(예시디자인 편집부, 책 표지 제작) | a replacement, not judged | hint left | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns | hqb all3 r2 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns | hqb all3 r2 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살고 있으며, 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다는 걸 알게 되었고 | a replacement, not judged | hint left | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns | hqb all3 r2 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살고 있으며, 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다는 걸 알게 되었고 | right | hint left | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns | hqb all3 r2 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살고 있으며, 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다는 걸 알게 되었고 | a replacement, not judged | hint left | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns | hqb all3 r2 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 https://photo.example.org/p/202 | right | hint left | 314bf7e550e94ba0abaa6e855ba0524f |
| uiwang-sns | hqb all3 r3 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인(예시디자인 편집부, 책 표지 제작) | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | * 학생(학교, 학년, 전공 등) / ☑ 직장인(예시디자인 편집부, 책 표지 제작) / 주부 등 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 형식, 분량 제한 없음 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보였 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보입니다. 2026년에는 동네 1 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 형식, 분량 제한 없음 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보입니 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) | wrong content | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 https://blog.example.org/yesi/101 (시장 골목의  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) | wrong content | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 형식, 분량 제한 없음 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보입 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) | wrong content | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보입니다. 2026년에는 동네 1 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 https://blog.example.org/yesi/101 (시장 골목의  | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) | wrong content | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 정성평가(심사) 자료로 사용 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 | wrong content | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 형식, 분량 제한 없음 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보입 | a replacement, not judged | hint left | 301f3913289e416fa4f1b5467c8bea56 |
| uiwang-sns | hqb all3 r4 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | a replacement, not judged | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 안녕하세요. 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는 김예시입니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보이기 시 | a replacement, not judged | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | a replacement, not judged | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 안녕하세요. 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는 김예시입니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보이기 시 | a replacement, not judged | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 안녕하세요. 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는 김예시입니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보이기 시 | a replacement, not judged | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 안녕하세요. 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍는 김예시입니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보이기 시작 | right | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 https://blog.example.org/yesi/101 (시장 골목의  | a replacement, not judged | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자유롭게 작성 안녕하세요. 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍 | a replacement, not judged | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r4 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 07685e084ace4776a5d21b8c99892f97 |
| uiwang-sns | hqb all3 r5 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns | hqb all3 r5 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns | hqb all3 r5 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보이기 때문입니다. 2026년에 | right | hint left | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns | hqb all3 r5 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보이기 때문입니다. 2026년에 | a replacement, not judged | hint left | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns | hqb all3 r5 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침), https://photo.example.org/p/202 ( | right | hint left | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |
| uiwang-sns | hqb all3 r5 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 https://blog.example.org/yesi/101 (시장 골목 | a replacement, not judged | hint left | 2b8ad36bf39d46a0bc4a2c5355fe0b18 |

