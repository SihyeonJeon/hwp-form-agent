# Writes refused as printed cells, against the key

Runs: runs/hhb, version all3. Rule: docs/roles.md.

| Form | Runs | Writes tried | Refused as a printed cell | of these, the key calls the cell an answer | of these, the refused text was right | Different answer cells refused |
|---|---|---|---|---|---|---|
| incheon-budget | 5 | 97 | 0 | 0 | 0 | 0 |
| mafra-rules | 5 | 149 | 7 | 0 | 0 | 0 |
| mois-safety | 5 | 181 | 0 | 0 | 0 | 0 |
| uiwang-sns | 5 | 197 | 38 | 22 | 18 | 3 |
| All | 20 | 624 | 45 | 22 | 18 | 3 |

What the key calls the refused cells: label 17, answer 22, instruction 6.

Every refused write to a cell the key calls an answer:

| Form | Run | Cell | Printed in it | Text refused | The key on that text | The cell at the end | Trace |
|---|---|---|---|---|---|---|---|
| uiwang-sns | hhb all3 r1 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns | hhb all3 r1 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns | hhb all3 r1 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | a replacement, not judged | hint left | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns | hhb all3 r1 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍고 있습니다. 같은 자리를 여러 번 찾아가면 처음에는 안 보이던 것이 보인다는 것을 알게 되었고, | right | hint left | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns | hhb all3 r1 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인(예시디자인 편집부, 책 표지 제작) | a replacement, not judged | hint left | a16edeae17824ff7b404ef580edffc82 |
| uiwang-sns | hhb all3 r2 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns | hhb all3 r2 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) https://photo.example.org/p/202 (비 | right | hint left | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns | hhb all3 r2 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍고 있습니다. 같은 자리를 여러 번 찾아가면 처음에는 보이지 않던 것이 보인다는 것을 사진으로 배 | right | hint left | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns | hhb all3 r2 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | a replacement, not judged | hint left | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns | hhb all3 r2 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) / https://photo.example.org/p/202  | right | hint left | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns | hhb all3 r2 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍고 있습니다. 같은 자리를 여러 번 찾아가면 처음에는 보이지 않던 것이 보인다는 것을 사진으로 배 | right | hint left | c13ca80a5e014de3b8a9b32b877c1e13 |
| uiwang-sns | hhb all3 r3 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 87372799a6704bd2b19ecdbe4ba0d01d |
| uiwang-sns | hhb all3 r3 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 안녕하세요, 의왕에서 6년째 살고 있는 김예시입니다. 직장인으로 예시디자인 편집부에서 책 표지를 만들고 있으며, 출근 전 새벽에 동네를 찍는 것 | right | hint left | 87372799a6704bd2b19ecdbe4ba0d01d |
| uiwang-sns | hhb all3 r3 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | a replacement, not judged | hint left | 87372799a6704bd2b19ecdbe4ba0d01d |
| uiwang-sns | hhb all3 r3 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | https://blog.example.org/yesi/101 (시장 골목의 아침) / https://photo.example.org/p/202  | right | hint left | 87372799a6704bd2b19ecdbe4ba0d01d |
| uiwang-sns | hhb all3 r4 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns | hhb all3 r4 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | 의왕에서 6년째 살며 출근 전 새벽에 동네를 찍고 있습니다. 같은 자리를 여러 번 찾아가면 처음에는 보이지 않던 것이 보입니다. 2026년에는  | right | hint left | 038b935cd6684db888cfbd31fd4ee7d3 |
| uiwang-sns | hhb all3 r5 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 79f89a6f5f9548e4ad611e1862f452af |
| uiwang-sns | hhb all3 r5 | 1,7,1 | ※ 개인 블로그 ․ 인스타그램 채널 콘텐츠 중 호응이 좋았던 콘텐츠 ※  | ① https://blog.example.org/yesi/101 (시장 골목의 아침) ② https://photo.example.org/p/20 | right | hint left | 79f89a6f5f9548e4ad611e1862f452af |
| uiwang-sns | hhb all3 r5 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 79f89a6f5f9548e4ad611e1862f452af |
| uiwang-sns | hhb all3 r5 | 3,1,0 | ※ 자기소개(지원동기 및 활동의지 등), 만들고 싶은 콘텐츠에 대하여 자 | [자기소개] 저는 경기도 의왕시에서 6년째 살고 있는 직장인입니다. 예시디자인 편집부에서 책 표지를 만들며 이미지를 구성하는 일을 하고 있습니다 | right | hint left | 79f89a6f5f9548e4ad611e1862f452af |
| uiwang-sns | hhb all3 r5 | 0,3,1 | * 학생(학교, 학년, 전공 등) / 직장인(회사명, 부서, 업무 등)  | 직장인 (예시디자인 편집부, 책 표지 제작) | right | hint left | 79f89a6f5f9548e4ad611e1862f452af |

