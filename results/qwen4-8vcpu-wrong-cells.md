# Cells the scorer does not call right

17 cells in 4 saved runs. Runs without a file: b2-v0-q4-seoul-park-r1. A cell is table,row,column as rhwp counts them.

## By cell

| Form, cell, kind | Runs |
|---|---|
| farm-story 0,0,1 unmarked | 1 |
| farm-story 0,4,1 unmarked | 1 |
| farm-story 0,5,1 unmarked | 1 |
| farm-story 0,8,0 wrong content | 1 |
| moleg-law 0,1,0 hint left | 1 |
| moleg-law 0,2,0 spacer overwritten | 1 |
| smartcity-idea 0,5,1 over limit | 1 |
| smartcity-idea 3,0,0 hint left | 1 |
| smartcity-idea 5,0,0 hint left | 1 |
| smartcity-idea 7,0,0 hint left | 1 |
| smartcity-idea 11,0,0 hint left | 1 |
| smartcity-idea 13,0,0 hint left | 1 |
| smartcity-idea 2,0,0 instruction overwritten | 1 |
| smartcity-idea 4,0,0 instruction overwritten | 1 |
| smartcity-idea 6,0,0 instruction overwritten | 1 |
| smartcity-idea 10,0,0 instruction overwritten | 1 |
| smartcity-idea 12,0,0 instruction overwritten | 1 |

## By run

| Run | Cell | Kind | The file holds | The key asks for |
|---|---|---|---|---|
| b2-v0-q4-farm-story-r1 | 0,0,1 | unmarked | “이야기 부문” | box ticked: 이야기 부문 |
| b2-v0-q4-farm-story-r1 | 0,4,1 | unmarked | “일부 사용” | box ticked: 일부 사용 |
| b2-v0-q4-farm-story-r1 | 0,5,1 | unmarked | “본인 촬영” | box ticked: 본인 촬영 |
| b2-v0-q4-farm-story-r1 | 0,8,0 | wrong content | “위 본인 및 참여자는 『2026 농업·농촌 스토리텔링 콘텐츠 공모전』에 참가하고자 본 신청서 및 첨부서류를 작성하여 제출합니다. 2026년 5월 11일 ※ (인)에 서명한 후 제출 성명 (서명 또는 인) 농촌진흥청장 귀하” | all of: `2026\D+0?5\D+0?11(\D\|$)`, `김예시`, `제출합니다`, `농촌진흥청장 귀하` |
| b2-v0-q4-moleg-law-r1 | 0,1,0 | hint left | not written: “* 제목:” | all of: `제목`, `대여소`, `한 장\|1장` |
| b2-v0-q4-moleg-law-r1 | 0,2,0 | spacer overwritten | “생활물품 대여소 신고를 한 장으로 줄이기” | the printed spacer unchanged: empty |
| b2-v0-q4-smartcity-idea-r1 | 0,5,1 | over limit | “세종 신도회 공사 구역 옆 보행로로 등교하는 아이들은 오전 8~9시 덤프트럭·레미콘과 같은 길목으로 만나고, 울타리가 모퉁이를 가려 차와 사람이 서로를 늦게 봅니다. 모퉁이에 카메라·바닥 조명을 붙여 객체 인식·이동 경로 예측 AI가 만날 것으로 예상…” | at most 200 characters, it has 236 |
| b2-v0-q4-smartcity-idea-r1 | 3,0,0 | hint left | not written: “(500자 이내)” | all of: `공사`, `트럭\|레미콘\|차량`; printed hint removed |
| b2-v0-q4-smartcity-idea-r1 | 5,0,0 | hint left | not written: “(500자 이내)” | all of: `카메라`, `객체\|경로`; printed hint removed |
| b2-v0-q4-smartcity-idea-r1 | 7,0,0 | hint left | not written: “(700자 이내)” | all of: `8시`, `트럭\|차량`; printed hint removed |
| b2-v0-q4-smartcity-idea-r1 | 11,0,0 | hint left | not written: “(300자 이내)” | all of: `횡단보도\|기존`, `예측\|옮`; printed hint removed |
| b2-v0-q4-smartcity-idea-r1 | 13,0,0 | hint left | not written: “(300자 이내)” | all of: `12`, `3`; printed hint removed |
| b2-v0-q4-smartcity-idea-r1 | 2,0,0 | instruction overwritten | “· 대상: 입주가 먼저 시작된 신도회 단지에 사는 초등학생과 보호자 · 장소: 아파트 단지와 초등학교 사이 공사 구역 옆 보행로, 임시 울타리로 모퉁이가 가려진 길목 · 주요 내용: 오전 8시부터 9시 사이에 덤프트럭과 레미콘이 같은 길목으로 드나든다…” | the printed instruction unchanged: “선택한 도입 희망 서비스와 관련하여 도시문제에 대해 대상, 장소, 주요 내용을 작성 ※ 가능한 경우 통계·민원 등 근거 포함 (작성 예시) · 대상: 도심 외곽에 거주하며 대중교통 의존도가 높은 직장인·학생·고령 어르신 · 장소: 도심에서 떨어진 외곽…” |
| b2-v0-q4-smartcity-idea-r1 | 4,0,0 | instruction overwritten | “· 아이디어명: 먼저 켜지는 골목 신호등 · 핵심 내용: 울타리 모퉁이에 카메라와 바닥 조명을 붙인다. AI가 다가오는 공사 차량과 보행자를 알아보고, 둘이 만날 것으로 예상되면 부딪히기 5초 전에 바닥 조명을 빨간색으로 켠다. 트럭 쪽 전광판에 '보…” | the printed instruction unchanged: “제안 아이디어명, 핵심 내용, 활용할 수 있는 AI기술과 도시데이터에 대해 작성 (작성 예시) · 아이디어명: 부르기 전에 와 있는 버스 · 핵심 내용: 시간대별 승객 수요를 예측해 야간·주말에 호출형 버스를 미리 배치 · 활용 AI: 정류장 승객 감…” |
| b2-v0-q4-smartcity-idea-r1 | 6,0,0 | instruction overwritten | “· 언제·어디서: 평일 아침 8시 20분, 아파트 단지와 초등학교 사이 공사 구역 모퉁이 · 누가: 초등학생과 보호자(이용자), 시청 도로 부서와 시공사(운영 주체) ① 시간 예측: 공사 차량 출입 시간표로 트럭이 몰리는 시간을 미리 예측 ② 차량 감…” | the printed instruction unchanged: “제안 아이디어를 언제, 어디서, 누가, 어떻게 활용하는지에 대해 작성 (작성 예시) · 언제·어디서: 평일 밤 10시, 도심 지하철역(환승역) 일대와 외곽 주거지역 · 누가: 야근 후 외곽으로 귀가하는 직장인(이용자), 지자체·버스 운영사(운영 주체)…” |
| b2-v0-q4-smartcity-idea-r1 | 10,0,0 | instruction overwritten | “기존 스마트 횡단보도는 정해진 횡단보도에 고정되어 있고 사람이 들어선 뒤에 켜진다. 이 아이디어는 공사가 옮겨 가면 울타리와 함께 옮길 수 있고, 차량과 사람의 경로를 예측해 만나기 전에 켠다는 점에서 차별된다.” | the printed instruction unchanged: “기존 기술·서비스와 제안 아이디어간 차별성에 대해 작성 (작성 예시) 기존 수요응답형 버스(DRT)는 승객이 호출한 뒤에 차량을 배차해 대기가 길고, 수요가 적은 야간에는 운행 자체가 제한됨 이 아이디어는 지하철 도착 승객을 영상분석으로 파악하고 교통…” |
| b2-v0-q4-smartcity-idea-r1 | 12,0,0 | instruction overwritten | “· 정성적 효과: 등굣길 불안이 줄고 보호자가 매일 데려다주는 부담이 준다 · 정량적 효과: 모퉁이에서 차와 사람이 2m 안으로 가까워지는 일이 하루 12번에서 3번 이하로 감소” | the printed instruction unchanged: “아이디어 도입시, 우리 도시의 일상생활이 어떻게 달라지는지에 대해 정성적·정량적 효과로 구분하여 기대효과를 작성 ※ 정량효과는 정확한 통계가 아니어도 되며, 현재 불편 수준과 개선 후 예상 수준을 비교하여 작성 (예: 대기시간, 이동시간, 비용 등) …” |
