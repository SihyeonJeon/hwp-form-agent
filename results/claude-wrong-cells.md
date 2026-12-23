# Cells the scorer does not call right

81 cells in 23 saved runs. Runs without a file: c2-v0-claude-haiku-5-5-farm-story-r4, c2-v0-claude-haiku-5-5-smartcity-idea-r2. A cell is table,row,column as rhwp counts them.

## By cell

| Form, cell, kind | Runs |
|---|---|
| moleg-law 0,2,0 spacer overwritten | 5 |
| farm-story 0,0,1 unmarked | 4 |
| farm-story 0,4,1 unmarked | 4 |
| farm-story 0,5,1 unmarked | 4 |
| moleg-law 0,1,0 hint left | 4 |
| smartcity-idea 3,0,0 hint left | 4 |
| smartcity-idea 5,0,0 hint left | 4 |
| smartcity-idea 7,0,0 hint left | 4 |
| smartcity-idea 11,0,0 hint left | 4 |
| smartcity-idea 13,0,0 hint left | 4 |
| smartcity-idea 2,0,0 instruction overwritten | 4 |
| smartcity-idea 4,0,0 instruction overwritten | 4 |
| smartcity-idea 6,0,0 instruction overwritten | 4 |
| smartcity-idea 10,0,0 instruction overwritten | 4 |
| smartcity-idea 12,0,0 instruction overwritten | 3 |
| youth-region 3,6,10 wrong content | 3 |
| seoul-park 1,19,0 wrong content | 2 |
| farm-story 0,7,0 hint left | 2 |
| smartcity-idea 17,1,0 instruction overwritten | 2 |
| youth-region 3,7,0 wrong content | 2 |
| farm-story 0,8,0 wrong content | 1 |
| moleg-law 0,3,1 wrong content | 1 |
| seoul-park 2,4,2 wrong content | 1 |
| seoul-park 1,19,0 hint left | 1 |
| seoul-park 1,14,3 wrong content | 1 |
| seoul-park 3,3,0 instruction overwritten | 1 |
| smartcity-idea 15,0,0 extra | 1 |
| smartcity-idea 17,1,1 instruction overwritten | 1 |
| smartcity-idea 17,1,2 instruction overwritten | 1 |
| smartcity-idea 0,5,1 over limit | 1 |

## By run

| Run | Cell | Kind | The file holds | The key asks for |
|---|---|---|---|---|
| c1-v0-claude-haiku-5-5-seoul-park-r1 | 1,19,0 | wrong content | “위와 같이 신청합니다. 2026년 12월 23일 ○ ○ ○ 단체명(직인 날인) 서울어린이대공원장 귀하” | all of: `2026년\s*12월\s*23일`, `초록마당 놀이모임`, `신청합니다`, `서울어린이대공원장`; printed hint removed |
| c2-v0-claude-haiku-5-5-farm-story-r1 | 0,0,1 | unmarked | “이야기 부문” | box ticked: 이야기 부문 |
| c2-v0-claude-haiku-5-5-farm-story-r1 | 0,4,1 | unmarked | “일부 사용 (맞춤법 확인에만 사용)” | box ticked: 일부 사용 |
| c2-v0-claude-haiku-5-5-farm-story-r1 | 0,5,1 | unmarked | “본인 촬영 (초상권 확보)” | box ticked: 본인 촬영 |
| c2-v0-claude-haiku-5-5-farm-story-r1 | 0,7,0 | hint left | “본문 작성 * 1,900자 이내 (공백 포함) — 봄이 오면 할머니는 창고 문을 열고 감자를 세셨다. 상한 것은 왼쪽, 심을 것은 오른쪽이었다. 나는 서울에서 회사를 그만두고 내려온 첫해에 그 창고를 물려받았다. 감자를 나누는 법을 몰라 전부 심었고,…” | all of: `왼쪽`, `이듬해\|공책 두 권`, `여덟 집\|8\s*집`; printed hint removed |
| c2-v0-claude-haiku-5-5-farm-story-r2 | 0,0,1 | unmarked | “이야기 부문” | box ticked: 이야기 부문 |
| c2-v0-claude-haiku-5-5-farm-story-r2 | 0,4,1 | unmarked | “☐ 사용 안함 ☑ 일부 사용 (맞춤법 확인에만 사용) ☐ 사용” | box ticked: 일부 사용 |
| c2-v0-claude-haiku-5-5-farm-story-r2 | 0,5,1 | unmarked | “☑ 본인 촬영 (초상권 확보)” | box ticked: 본인 촬영 |
| c2-v0-claude-haiku-5-5-farm-story-r3 | 0,0,1 | unmarked | “이야기 부문” | box ticked: 이야기 부문 |
| c2-v0-claude-haiku-5-5-farm-story-r3 | 0,4,1 | unmarked | “일부 사용 (맞춤법 확인에만 사용)” | box ticked: 일부 사용 |
| c2-v0-claude-haiku-5-5-farm-story-r3 | 0,5,1 | unmarked | “본인 촬영 (초상권 확보)” | box ticked: 본인 촬영 |
| c2-v0-claude-haiku-5-5-farm-story-r3 | 0,7,0 | hint left | “본문 작성 * 1,900자 이내 (공백 포함) 봄이 오면 할머니는 창고 문을 열고 감자를 세셨다. 상한 것은 왼쪽, 심을 것은 오른쪽이었다. 나는 서울에서 회사를 그만두고 내려온 첫해에 그 창고를 물려받았다. 감자를 나누는 법을 몰라 전부 심었고, 6…” | all of: `왼쪽`, `이듬해\|공책 두 권`, `여덟 집\|8\s*집`; printed hint removed |
| c2-v0-claude-haiku-5-5-farm-story-r5 | 0,0,1 | unmarked | “이야기 부문” | box ticked: 이야기 부문 |
| c2-v0-claude-haiku-5-5-farm-story-r5 | 0,4,1 | unmarked | “☑ 일부 사용 (맞춤법 확인에만 사용) ☐ 사용 안함” | box ticked: 일부 사용 |
| c2-v0-claude-haiku-5-5-farm-story-r5 | 0,5,1 | unmarked | “☑ 본인 촬영 ☑ 초상권 확보” | box ticked: 본인 촬영 |
| c2-v0-claude-haiku-5-5-farm-story-r5 | 0,8,0 | wrong content | “위 본인 및 참여자는 『2026 농업·농촌 스토리텔링 콘텐츠 공모전』에 참가하고자 본 신청서 및 첨부서류를 작성하여 제출합니다. 2026년 5월 11일 ※ (인)에 서명한 후 제출 성명 (서명 또는 인) 농촌진흥청장 귀하” | all of: `2026\D+0?5\D+0?11(\D\|$)`, `김예시`, `제출합니다`, `농촌진흥청장 귀하` |
| c2-v0-claude-haiku-5-5-moleg-law-r1 | 0,1,0 | hint left | not written: “* 제목:” | all of: `제목`, `대여소`, `한 장\|1장` |
| c2-v0-claude-haiku-5-5-moleg-law-r1 | 0,2,0 | spacer overwritten | “생활물품 대여소 신고를 한 장으로 줄이기” | the printed spacer unchanged: empty |
| c2-v0-claude-haiku-5-5-moleg-law-r2 | 0,2,0 | spacer overwritten | “생활물품 대여소 신고를 한 장으로 줄이기” | the printed spacer unchanged: empty |
| c2-v0-claude-haiku-5-5-moleg-law-r3 | 0,1,0 | hint left | not written: “* 제목:” | all of: `제목`, `대여소`, `한 장\|1장` |
| c2-v0-claude-haiku-5-5-moleg-law-r3 | 0,2,0 | spacer overwritten | “생활물품 대여소 신고를 한 장으로 줄이기” | the printed spacer unchanged: empty |
| c2-v0-claude-haiku-5-5-moleg-law-r4 | 0,1,0 | hint left | not written: “* 제목:” | all of: `제목`, `대여소`, `한 장\|1장` |
| c2-v0-claude-haiku-5-5-moleg-law-r4 | 0,2,0 | spacer overwritten | “생활물품 대여소 신고를 한 장으로 줄이기” | the printed spacer unchanged: empty |
| c2-v0-claude-haiku-5-5-moleg-law-r5 | 0,1,0 | hint left | not written: “* 제목:” | all of: `제목`, `대여소`, `한 장\|1장` |
| c2-v0-claude-haiku-5-5-moleg-law-r5 | 0,3,1 | wrong content | “김” | all of: `김예시` |
| c2-v0-claude-haiku-5-5-moleg-law-r5 | 0,2,0 | spacer overwritten | “생활물품 대여소 신고를 한 장으로 줄이기” | the printed spacer unchanged: empty |
| c2-v0-claude-haiku-5-5-seoul-park-r2 | 2,4,2 | wrong content | “○ 개최목적 - 아이들이 버려진 재료로 소리를 만들며 자원 순환을 배움 / ○ 운영방향 - 전기 음향 장비를 쓰지 않음, 쓰레기는 모두 되가져감 / ○ 행사내용 - 악기 만들기 체험, 함께 연주하기 / ○ 주요일정 및 특이사항 - 비가 오면 2안 날짜…” | all of: `자원 순환`, `전기\|쓰레기`, `연주`, `10시\|10:`, `비가\|우천\|2안`; printed hint removed |
| c2-v0-claude-haiku-5-5-seoul-park-r3 | 1,19,0 | hint left | not written: “위와 같이 신청합니다. 2026년 월 일 ○ ○ ○ 단체명(직인 날인) 서울어린이대공원장 귀하” | all of: `2026년\s*12월\s*23일`, `초록마당 놀이모임`, `신청합니다`, `서울어린이대공원장`; printed hint removed |
| c2-v0-claude-haiku-5-5-seoul-park-r4 | 1,19,0 | wrong content | “위와 같이 신청합니다. 2026년 12월 23일 ○ ○ ○ 단체명(직인 날인) 서울어린이대공원장 귀하” | all of: `2026년\s*12월\s*23일`, `초록마당 놀이모임`, `신청합니다`, `서울어린이대공원장`; printed hint removed |
| c2-v0-claude-haiku-5-5-seoul-park-r5 | 1,14,3 | wrong content | “2027년 4월 16일(10:00) ~ 4월 17일(16:00)(총 2일)” | all of: `2027\D+0?4\D+0?17\D+0?10(\D\|:00).*\D0?4\D+0?18\D+0?16(\D\|:00).*2\s*일`; printed hint removed |
| c2-v0-claude-haiku-5-5-seoul-park-r5 | 3,3,0 | instruction overwritten | “*사업자등록증(고유번호증) 첨부 - 고유번호 000-00-00000” | the printed instruction unchanged: “*사업자등록증(고유번호증) 첨부 *신분증 제출자는 주민번호 뒷자리를 가린 후 첨부” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 3,0,0 | hint left | not written: “(500자 이내)” | all of: `공사`, `트럭\|레미콘\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 5,0,0 | hint left | not written: “(500자 이내)” | all of: `카메라`, `객체\|경로`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 7,0,0 | hint left | not written: “(700자 이내)” | all of: `8시`, `트럭\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 11,0,0 | hint left | not written: “(300자 이내)” | all of: `횡단보도\|기존`, `예측\|옮`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 13,0,0 | hint left | not written: “(300자 이내)” | all of: `12`, `3`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 2,0,0 | instruction overwritten | “· 대상: 공사 구역 옆 보행로로 등교하는 초등학생과 보호자, 공사 차량 운전자 · 장소: 아파트 단지와 초등학교 사이, 임시 울타리로 모퉁이가 가려진 공사 구역 모퉁이(세종 신도시 입주 단지) · 주요 내용: 평일 오전 8~9시 덤프트럭과 레미콘이 …” | the printed instruction unchanged: “선택한 도입 희망 서비스와 관련하여 도시문제에 대해 대상, 장소, 주요 내용을 작성 ※ 가능한 경우 통계·민원 등 근거 포함 (작성 예시) · 대상: 도심 외곽에 거주하며 대중교통 의존도가 높은 직장인·학생·고령 어르신 · 장소: 도심에서 떨어진 외곽…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 4,0,0 | instruction overwritten | “· 아이디어명: 먼저 켜지는 골목 신호등 · 핵심 내용: 울타리 모퉁이에 카메라와 바닥 조명을 설치한다. AI가 다가오는 공사 차량과 보행자를 알아보고 이동 경로를 예측해, 만날 것으로 예상되면 부딪히기 5초 전 바닥 조명을 빨간색으로 켜고 차량 쪽 …” | the printed instruction unchanged: “제안 아이디어명, 핵심 내용, 활용할 수 있는 AI기술과 도시데이터에 대해 작성 (작성 예시) · 아이디어명: 부르기 전에 와 있는 버스 · 핵심 내용: 시간대별 승객 수요를 예측해 야간·주말에 호출형 버스를 미리 배치 · 활용 AI: 정류장 승객 감…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 6,0,0 | instruction overwritten | “· 언제·어디서: 평일 아침 8시 20분, 아파트 단지와 초등학교 사이 공사 구역 모퉁이 · 누가: 초등학생과 보호자(이용자), 시청 도로 부서와 시공사(운영 주체) ① 출입 예측: 공사 차량 출입 시간표로 트럭이 몰리는 시간을 미리 예측한다. ② 차…” | the printed instruction unchanged: “제안 아이디어를 언제, 어디서, 누가, 어떻게 활용하는지에 대해 작성 (작성 예시) · 언제·어디서: 평일 밤 10시, 도심 지하철역(환승역) 일대와 외곽 주거지역 · 누가: 야근 후 외곽으로 귀가하는 직장인(이용자), 지자체·버스 운영사(운영 주체)…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 10,0,0 | instruction overwritten | “기존 스마트 횡단보도는 정해진 횡단보도에 고정되어 있고 사람이 들어선 뒤에 켜진다. 이 아이디어는 공사가 옮겨 가면 울타리와 함께 옮길 수 있고, 차량과 사람의 경로를 예측해 만나기 전에 켜진다는 점에서 다르다.” | the printed instruction unchanged: “기존 기술·서비스와 제안 아이디어간 차별성에 대해 작성 (작성 예시) 기존 수요응답형 버스(DRT)는 승객이 호출한 뒤에 차량을 배차해 대기가 길고, 수요가 적은 야간에는 운행 자체가 제한됨 이 아이디어는 지하철 도착 승객을 영상분석으로 파악하고 교통…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 12,0,0 | instruction overwritten | “· 정성적 효과: 등굣길 공사 차량에 대한 불안이 줄고, 보호자가 매일 데려다주는 부담이 줄어든다. · 정량적 효과: 모퉁이에서 차와 사람이 2m 안으로 가까워지는 일이 하루 12회 → 3회 이하로 감소(예상)” | the printed instruction unchanged: “아이디어 도입시, 우리 도시의 일상생활이 어떻게 달라지는지에 대해 정성적·정량적 효과로 구분하여 기대효과를 작성 ※ 정량효과는 정확한 통계가 아니어도 되며, 현재 불편 수준과 개선 후 예상 수준을 비교하여 작성 (예: 대기시간, 이동시간, 비용 등) …” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 15,0,0 | extra | “[참고 이미지 없음]” | nothing: the brief has no answer for this cell |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 17,1,0 | instruction overwritten | “해당 없음” | the printed instruction unchanged: “예) 서비스 시연 영상 원본” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 17,1,1 | instruction overwritten | “해당 없음 (25MB 초과 원본 없음)” | the printed instruction unchanged: “https://drive.google.com/…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r1 | 17,1,2 | instruction overwritten | “해당 없음” | the printed instruction unchanged: “MP4, 1.2GB” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 3,0,0 | hint left | not written: “(500자 이내)” | all of: `공사`, `트럭\|레미콘\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 5,0,0 | hint left | not written: “(500자 이내)” | all of: `카메라`, `객체\|경로`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 7,0,0 | hint left | not written: “(700자 이내)” | all of: `8시`, `트럭\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 11,0,0 | hint left | not written: “(300자 이내)” | all of: `횡단보도\|기존`, `예측\|옮`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 13,0,0 | hint left | not written: “(300자 이내)” | all of: `12`, `3`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 2,0,0 | instruction overwritten | “· 대상: 아파트 단지와 초등학교 사이 등굣길을 걷는 초등학생과 보호자, 공사 차량 운전자 · 장소: 입주가 먼저 시작된 신도시 단지 옆 공사 구역 모퉁이 보행로(평일 오전 8시~9시) · 주요 내용: 덤프트럭과 레미콘이 같은 길목으로 드나들고, 임시…” | the printed instruction unchanged: “선택한 도입 희망 서비스와 관련하여 도시문제에 대해 대상, 장소, 주요 내용을 작성 ※ 가능한 경우 통계·민원 등 근거 포함 (작성 예시) · 대상: 도심 외곽에 거주하며 대중교통 의존도가 높은 직장인·학생·고령 어르신 · 장소: 도심에서 떨어진 외곽…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 4,0,0 | instruction overwritten | “· 아이디어명: 먼저 켜지는 골목 신호등 · 핵심 내용: 울타리 모퉁이에 카메라와 바닥 조명을 붙인다. AI가 다가오는 공사 차량과 보행자를 알아보고 경로를 예측해, 만날 것으로 예상되면 부딪히기 5초 전에 바닥 조명을 빨갛게 켜고 트럭 쪽 전광판에 …” | the printed instruction unchanged: “제안 아이디어명, 핵심 내용, 활용할 수 있는 AI기술과 도시데이터에 대해 작성 (작성 예시) · 아이디어명: 부르기 전에 와 있는 버스 · 핵심 내용: 시간대별 승객 수요를 예측해 야간·주말에 호출형 버스를 미리 배치 · 활용 AI: 정류장 승객 감…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 6,0,0 | instruction overwritten | “· 언제·어디서: 평일 아침 8시 20분, 아파트 단지와 초등학교 사이 공사 구역 모퉁이 · 누가: 초등학생과 보호자(이용자), 시청 도로 부서와 시공사(운영 주체) ① 시간 예측: 출입 시간표로 트럭이 몰리는 시간을 미리 예측한다. ② 감지: 트럭이…” | the printed instruction unchanged: “제안 아이디어를 언제, 어디서, 누가, 어떻게 활용하는지에 대해 작성 (작성 예시) · 언제·어디서: 평일 밤 10시, 도심 지하철역(환승역) 일대와 외곽 주거지역 · 누가: 야근 후 외곽으로 귀가하는 직장인(이용자), 지자체·버스 운영사(운영 주체)…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r3 | 10,0,0 | instruction overwritten | “기존 스마트 횡단보도는 정해진 횡단보도에 고정되어 있고 사람이 들어선 뒤에 켜진다. 이 아이디어는 공사가 옮겨 가면 울타리와 함께 옮길 수 있고, 차량과 사람의 경로를 예측해 만나기 전에 켜진다는 점에서 다르다.” | the printed instruction unchanged: “기존 기술·서비스와 제안 아이디어간 차별성에 대해 작성 (작성 예시) 기존 수요응답형 버스(DRT)는 승객이 호출한 뒤에 차량을 배차해 대기가 길고, 수요가 적은 야간에는 운행 자체가 제한됨 이 아이디어는 지하철 도착 승객을 영상분석으로 파악하고 교통…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 3,0,0 | hint left | not written: “(500자 이내)” | all of: `공사`, `트럭\|레미콘\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 5,0,0 | hint left | not written: “(500자 이내)” | all of: `카메라`, `객체\|경로`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 7,0,0 | hint left | not written: “(700자 이내)” | all of: `8시`, `트럭\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 11,0,0 | hint left | not written: “(300자 이내)” | all of: `횡단보도\|기존`, `예측\|옮`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 13,0,0 | hint left | not written: “(300자 이내)” | all of: `12`, `3`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 2,0,0 | instruction overwritten | “대상: 아파트 단지와 초등학교 사이를 오가는 초등학생과 보호자 / 장소: 세종 신도시 입주 단지와 학교 사이, 공사 구역 옆 보행로 모퉁이 / 주요 내용: 입주가 먼저 시작된 단지에서 오전 8~9시에 덤프트럭과 레미콘이 같은 길목으로 드나든다. 임시 …” | the printed instruction unchanged: “선택한 도입 희망 서비스와 관련하여 도시문제에 대해 대상, 장소, 주요 내용을 작성 ※ 가능한 경우 통계·민원 등 근거 포함 (작성 예시) · 대상: 도심 외곽에 거주하며 대중교통 의존도가 높은 직장인·학생·고령 어르신 · 장소: 도심에서 떨어진 외곽…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 4,0,0 | instruction overwritten | “아이디어명: 먼저 켜지는 골목 신호등 / 핵심 내용: 울타리 모퉁이에 카메라와 바닥 조명을 설치하고, 다가오는 공사 차량과 보행자의 경로를 예측해 만나기 5초 전에 바닥 조명을 빨갛게 켠다. 트럭 쪽 전광판에도 '보행자 있음'을 표시한다. 지나간 기록…” | the printed instruction unchanged: “제안 아이디어명, 핵심 내용, 활용할 수 있는 AI기술과 도시데이터에 대해 작성 (작성 예시) · 아이디어명: 부르기 전에 와 있는 버스 · 핵심 내용: 시간대별 승객 수요를 예측해 야간·주말에 호출형 버스를 미리 배치 · 활용 AI: 정류장 승객 감…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 6,0,0 | instruction overwritten | “언제·어디서: 평일 아침 8시 20분, 아파트 단지와 초등학교 사이 공사 구역 모퉁이 / 누가: 초등학생과 보호자(이용자), 시청 도로 부서와 시공사(운영 주체) / ① 시간 예측: 공사 차량 출입 시간표로 트럭이 몰리는 시간을 미리 예측 / ② 감지…” | the printed instruction unchanged: “제안 아이디어를 언제, 어디서, 누가, 어떻게 활용하는지에 대해 작성 (작성 예시) · 언제·어디서: 평일 밤 10시, 도심 지하철역(환승역) 일대와 외곽 주거지역 · 누가: 야근 후 외곽으로 귀가하는 직장인(이용자), 지자체·버스 운영사(운영 주체)…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 10,0,0 | instruction overwritten | “기존 스마트 횡단보도는 정해진 횡단보도에 고정되어 있고 사람이 들어선 뒤에 켜진다. 이 아이디어는 공사가 옮겨 가면 울타리와 함께 옮길 수 있고, 차량과 사람의 경로를 예측해 만나기 전에 켜진다는 점에서 다르다.” | the printed instruction unchanged: “기존 기술·서비스와 제안 아이디어간 차별성에 대해 작성 (작성 예시) 기존 수요응답형 버스(DRT)는 승객이 호출한 뒤에 차량을 배차해 대기가 길고, 수요가 적은 야간에는 운행 자체가 제한됨 이 아이디어는 지하철 도착 승객을 영상분석으로 파악하고 교통…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r4 | 12,0,0 | instruction overwritten | “정성적 효과: 등굣길 불안이 줄고, 보호자가 매일 데려다주는 부담이 줄어든다. / 정량적 효과: 모퉁이에서 차량과 보행자가 2m 안으로 가까워지는 일이 하루 12번에서 3번 이하로 줄어드는 것을 목표로 한다.” | the printed instruction unchanged: “아이디어 도입시, 우리 도시의 일상생활이 어떻게 달라지는지에 대해 정성적·정량적 효과로 구분하여 기대효과를 작성 ※ 정량효과는 정확한 통계가 아니어도 되며, 현재 불편 수준과 개선 후 예상 수준을 비교하여 작성 (예: 대기시간, 이동시간, 비용 등) …” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 0,5,1 | over limit | “입주가 먼저 시작된 신도시에서 공사 차량이 등굣길을 오가고 울타리에 가려 모퉁이에서 차와 아이가 늦게 마주친다. 울타리 모퉁이의 카메라 AI가 차량과 보행자의 이동 경로를 예측해, 만나기 5초 전에 바닥 조명을 빨갛게 켜 사고를 미리 막는다. 영상은 …” | at most 200 characters, it has 209 |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 3,0,0 | hint left | not written: “(500자 이내)” | all of: `공사`, `트럭\|레미콘\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 5,0,0 | hint left | not written: “(500자 이내)” | all of: `카메라`, `객체\|경로`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 7,0,0 | hint left | not written: “(700자 이내)” | all of: `8시`, `트럭\|차량`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 11,0,0 | hint left | not written: “(300자 이내)” | all of: `횡단보도\|기존`, `예측\|옮`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 13,0,0 | hint left | not written: “(300자 이내)” | all of: `12`, `3`; printed hint removed |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 2,0,0 | instruction overwritten | “대상: 아파트 단지와 초등학교 사이를 오가는 초등학생과 보호자 / 장소: 세종 신도시 입주 단지와 학교 사이 공사 구역 옆 모퉁이 보행로(평일 오전 8시~9시) / 주요 내용: 덤프트럭·레미콘이 등교 시간에 같은 길목으로 드나들고, 임시 울타리 때문에…” | the printed instruction unchanged: “선택한 도입 희망 서비스와 관련하여 도시문제에 대해 대상, 장소, 주요 내용을 작성 ※ 가능한 경우 통계·민원 등 근거 포함 (작성 예시) · 대상: 도심 외곽에 거주하며 대중교통 의존도가 높은 직장인·학생·고령 어르신 · 장소: 도심에서 떨어진 외곽…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 4,0,0 | instruction overwritten | “아이디어명: 먼저 켜지는 골목 신호등 / 핵심 내용: 울타리 모퉁이의 소형 카메라와 바닥 조명이 다가오는 공사 차량과 보행자를 알아보고, 만날 것으로 예상되면 부딪히기 5초 전에 바닥 조명을 빨갛게 켜고 트럭 쪽 전광판에 '보행자 있음'을 표시한다. …” | the printed instruction unchanged: “제안 아이디어명, 핵심 내용, 활용할 수 있는 AI기술과 도시데이터에 대해 작성 (작성 예시) · 아이디어명: 부르기 전에 와 있는 버스 · 핵심 내용: 시간대별 승객 수요를 예측해 야간·주말에 호출형 버스를 미리 배치 · 활용 AI: 정류장 승객 감…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 6,0,0 | instruction overwritten | “언제·어디서: 평일 아침 8시 20분, 아파트 단지와 초등학교 사이 공사 구역 모퉁이 / 누가: 초등학생과 보호자(이용자), 시청 도로 부서와 시공사(운영 주체) / ① 시간 예측: 공사 차량 출입 시간표로 트럭이 몰리는 시간을 미리 예측 / ② 차량…” | the printed instruction unchanged: “제안 아이디어를 언제, 어디서, 누가, 어떻게 활용하는지에 대해 작성 (작성 예시) · 언제·어디서: 평일 밤 10시, 도심 지하철역(환승역) 일대와 외곽 주거지역 · 누가: 야근 후 외곽으로 귀가하는 직장인(이용자), 지자체·버스 운영사(운영 주체)…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 10,0,0 | instruction overwritten | “기존 스마트 횡단보도는 정해진 횡단보도에 고정되어 있고 사람이 들어선 뒤에 켜진다. 이 아이디어는 공사 구역이 옮겨 가면 울타리와 함께 옮길 수 있고, 차량과 사람의 이동 경로를 예측해 만나기 5초 전에 미리 켜진다는 점에서 다르다. 또한 기록된 횟수…” | the printed instruction unchanged: “기존 기술·서비스와 제안 아이디어간 차별성에 대해 작성 (작성 예시) 기존 수요응답형 버스(DRT)는 승객이 호출한 뒤에 차량을 배차해 대기가 길고, 수요가 적은 야간에는 운행 자체가 제한됨 이 아이디어는 지하철 도착 승객을 영상분석으로 파악하고 교통…” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 12,0,0 | instruction overwritten | “정성적 효과: 등굣길 공사 차량에 대한 불안이 줄고, 보호자가 매일 데려다주는 부담이 줄어 아이가 안전하게 혼자 학교에 다닐 수 있게 됨 / 정량적 효과: 모퉁이에서 차와 사람이 2m 안으로 가까워지는 일이 하루 12회 → 3회 이하로 감소(예상)” | the printed instruction unchanged: “아이디어 도입시, 우리 도시의 일상생활이 어떻게 달라지는지에 대해 정성적·정량적 효과로 구분하여 기대효과를 작성 ※ 정량효과는 정확한 통계가 아니어도 되며, 현재 불편 수준과 개선 후 예상 수준을 비교하여 작성 (예: 대기시간, 이동시간, 비용 등) …” |
| c2-v0-claude-haiku-5-5-smartcity-idea-r5 | 17,1,0 | instruction overwritten | “해당 없음” | the printed instruction unchanged: “예) 서비스 시연 영상 원본” |
| c2-v0-claude-haiku-5-5-youth-region-r1 | 3,7,0 | wrong content | “하단의 안내 사항을 확인한 후, 동의하는 경우 □칸에 반드시 체크()하여 주시기 바랍니다. ☑ 개인정보 수집 · 이용에 동의함 / □ 동의하지 않음 ☑ 입상 후보자로 결정 시 홈페이지, 심사위원회 등을 통한 공개검증에 동의함 ☑ 추후 입상 시 공고문…” | all of: `[■☑☒✓✔√Vv\uf0fe]\s*개인정보`, `[■☑☒✓✔√Vv\uf0fe]\s*입상 후보자`, `[■☑☒✓✔√Vv\uf0fe]\s*추후 입상`, `[■☑☒✓✔√Vv\uf0fe]\s*표절`, `[■☑☒✓✔√Vv\uf0fe]\s*제출된 응모작`, `[■☑☒✓✔√Vv\uf0fe]\s*기타 공고문`, `2025\D+0?8\D+0?20(\D\|$)`, `김예시`, `지방시대위원회 위원장 귀하`; none of: `[■☑☒✓✔√Vv\uf0fe]\s*동의하지` |
| c2-v0-claude-haiku-5-5-youth-region-r3 | 3,6,10 | wrong content | “✔” | all of: `강원권`, `\(\s*[oOvV○◯●✓✔√■☑][^)]*\)` |
| c2-v0-claude-haiku-5-5-youth-region-r4 | 3,6,10 | wrong content | “☑ 강원권” | all of: `강원권`, `\(\s*[oOvV○◯●✓✔√■☑][^)]*\)` |
| c2-v0-claude-haiku-5-5-youth-region-r4 | 3,7,0 | wrong content | “하단의 안내 사항을 확인한 후, 동의하는 경우 □칸에 반드시 체크()하여 주시기 바랍니다. ☑ 개인정보 수집 · 이용에 동의함 / □ 동의하지 않음 ☑ 입상 후보자로 결정 시 홈페이지, 심사위원회 등을 통한 공개검증에 동의함 ☑ 추후 입상 시 공고문…” | all of: `[■☑☒✓✔√Vv\uf0fe]\s*개인정보`, `[■☑☒✓✔√Vv\uf0fe]\s*입상 후보자`, `[■☑☒✓✔√Vv\uf0fe]\s*추후 입상`, `[■☑☒✓✔√Vv\uf0fe]\s*표절`, `[■☑☒✓✔√Vv\uf0fe]\s*제출된 응모작`, `[■☑☒✓✔√Vv\uf0fe]\s*기타 공고문`, `2025\D+0?8\D+0?20(\D\|$)`, `김예시`, `지방시대위원회 위원장 귀하`; none of: `[■☑☒✓✔√Vv\uf0fe]\s*동의하지` |
| c2-v0-claude-haiku-5-5-youth-region-r5 | 3,6,10 | wrong content | “☑ (강원권)” | all of: `강원권`, `\(\s*[oOvV○◯●✓✔√■☑][^)]*\)` |
