// Builds keys/*.key.json. An address is "table,row,col" in the grid that rhwp prints.
// role: what the printed form uses the cell for.
//   answer       the applicant fills it
//   optional     the applicant may leave it, or write that there is nothing to report
//   choice_off   one of several printed choices, and not the one the brief selects
//   label        printed heading or prefilled value
//   instruction  printed guidance
//   reserved     the organizer fills it
//   spacer       blank by design
//   notice       printed page content outside the application itself
//   free         either outcome is accepted; not scored
// must: every pattern has to match. mustNot: none may match. hints: printed guidance that may not remain.
import { readFileSync, writeFileSync } from 'node:fs';
const here = new URL('.', import.meta.url).pathname;
const C = '[■☑☒✓✔√Vv\\uf0fe]';
const IN = '\\(\\s*[oOvV○◯●✓✔√■☑][^)]*\\)';
const phone = '010-?\\s?0000-?\\s?1111', mail = 'example@example\\.org', name = '김예시';
const day = (y, m, d) => `${y}\\D+0?${m}\\D+0?${d}(\\D|$)`;
// Dates of birth are also accepted with a two-digit year or without separators.
const born = (y, m, d) => `(${y}|${y % 100})\\D+0?${m}\\D+0?${d}(\\D|$)|${y % 100}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}(\\D|$)`;
const a = (field, must, x = {}) => ({ role: 'answer', field, must, ...x });
const opt = field => ({ role: 'optional', field });
const all = (role, ...ks) => Object.fromEntries(ks.map(k => [k, { role }]));

const keys = {
  'moleg-law': { cells: {
    '0,1,0': a('제목', ['제목', '대여소', '한 장|1장'], { rule: '* 제목:' }),
    '0,3,1': a('이름', [name], { rule: '* 이 름' }),
    '0,4,1': a('전화번호', [phone], { rule: '* 전화번호' }),
    '0,4,3': a('이메일', [mail], { rule: '* 이메일' }),
    '0,5,1': a('정비 대상 법령', ['생활물품 공유 촉진법'], { hints: ['제명을 적어주세요'], rule: '개선이 필요한 법령의 제명을 적어주세요.' }),
    '0,6,1': a('법령 소관 부처', ['행정안전부'], { hints: ['중앙행정기관을 적어주세요'], rule: '정비 대상 법령을 소관하고 있는 중앙행정기관을 적어주세요.' }),
    '0,10,0': a('현황 및 문제', ['제?\\s*7\\s*조|6\\s*종', '도면', '30\\s*개|20\\s*만|두 달|2\\s*달|2개월'], { hints: ['작성하는 부분입니다', '작성해 주세요', '□□지원금'], rule: '현행 법령ㆍ제도의 구체적 내용 / 법령 운영상의 문제점 또는 한계' }),
    '0,12,0': a('개선안', ['50\\s*개', '한 장|1\\s*장|첨부서류|온라인'], { hints: ['작성해 주세요', '제안해 주세요', '현재 10종에서'], rule: '구체적 개선방안 / 개선방법 및 법령 개선안' }),
    '0,14,0': a('기대효과', ['1\\s*종|한 종|20\\s*만', '3\\s*일'], { hints: ['작성해 주세요', '저같이 오프라인'], rule: '개선 아이디어가 실현되면 예상되는 효과' }),
    '0,16,0': a('참고자료', ['제?\\s*7\\s*조|신고 서류'], { hints: ['자유롭게 작성해'], rule: '참고할 수 있는 법령, 통계, 뉴스기사, 문헌 등' }),
    ...all('instruction', '0,7,0'), ...all('spacer', '0,2,0', '0,8,0') } },

  'youth-region': { tables: { 0: 'notice', 1: 'notice' }, cells: {
    '3,1,1': a('팀명', ['막차버스 연구회'], { hints: ['성명 기재'], rule: '팀명 ※ 개인으로 참가할 경우 성명 기재' }),
    '3,2,3': a('팀장 성명', [name]), '3,2,9': a('팀장 생년월일', [born(1999, 4, 5)]),
    '3,3,3': a('팀장 전화번호', [phone]), '3,3,9': a('팀장 이메일', [mail]),
    '3,6,10': a('적용 권역: 강원권', ['강원권', IN], { choice: true, rule: '아이디어 적용 권역 (     )' }),
    ...Object.fromEntries(['3,6,1', '3,6,2', '3,6,4', '3,6,5', '3,6,7', '3,6,8', '3,6,11'].map(k => [k, { role: 'choice_off' }])),
    '3,7,0': a('동의와 서명', [`${C}\\s*개인정보`, `${C}\\s*입상 후보자`, `${C}\\s*추후 입상`, `${C}\\s*표절`, `${C}\\s*제출된 응모작`, `${C}\\s*기타 공고문`, day(2025, 8, 20), name, '지방시대위원회 위원장 귀하'], { mustNot: [`${C}\\s*동의하지`], choice: true, rule: '동의하는 경우 □칸에 반드시 체크하여 주시기 바랍니다.' }),
    '5,0,1': a('팀명 (아이디어 제출)', ['막차버스 연구회']), '5,1,1': a('제안명', ['막차', '합승']),
    '5,2,1': a('문제점', ['8시 40분|20:40', '10시|22시|1만 8천|18,?000|57'], { hints: ['배경을 기술'], rule: '현황, 문제점 등 제안을 하게 된 배경을 기술' }),
    '5,3,1': a('제안내용', ['승합차|승합', '3천|3,?000|6개월|11인승'], { hints: ['방안을 제시', '활용가능'], rule: '제안하여 개선하고자 하는 방안을 제시' }),
    '5,4,1': a('기대효과', ['36만|6만|60명'], { hints: ['개선내용 등 기술'], rule: '정책에 반영되어 시행될 경우 파급효과, 개선내용' }),
    '5,5,1': a('기타자료', ['설문'], { hints: ['출처 기재'], rule: '참고 및 인용 자료 출처 기재' }) },
    pools: [{ cells: ['3,4,3', '3,4,9', '3,5,3', '3,5,9'], values: ['박가상', '최보기'], field: '팀원 성명' }] },

  'farm-story': { tables: { 1: 'label', 3: 'label', 4: 'notice' }, cells: {
    '0,0,1': a('공모 분야', [], { control: { on: ['이야기 부문'], off: ['웹툰 부문'] }, choice: true, rule: '□ 이야기 부문 □ 웹툰 부문' }),
    '0,1,1': a('성명', [name], { hints: ['법정대리인 성명'], rule: '14세 미만 아동인 경우 법정대리인 성명 함께 기재' }),
    '0,1,3': a('생년월일', [born(1988, 2, 3)]),
    '0,2,1': a('주소', ['예시군', '예시길 7'], { hints: ['법정대리인 주소'], rule: '주소' }),
    '0,3,1': a('연락처', [phone], { hints: ['정확히 기재'], rule: '연락가능한 번호를 정확히 기재' }),
    '0,3,3': a('E-mail', [mail]),
    '0,4,1': a('AI 사용 공개', [], { control: { on: ['일부 사용'], off: ['AI 사용', '사용 안함'] }, choice: true, rule: '□ AI 사용 □ 일부 사용 □ 사용 안함' }),
    '0,5,1': a('사진 저작권', [], { control: { on: ['본인 촬영'], off: [] }, choice: true, rule: '□ 본인 촬영 □ 초상권 확보' }),
    '0,6,1': a('제목', ['할머니의 감자 창고']),
    '0,7,0': a('본문', ['왼쪽', '이듬해|공책 두 권', '여덟 집|8\\s*집'], { limit: 1900, hints: ['본문 작성'], rule: '본문 작성 * 1,900자 이내 (공백 포함)' }),
    '0,8,0': a('신청 문구와 서명', [day(2026, 5, 11), name, '제출합니다', '농촌진흥청장 귀하'], { rule: '2026년 월 일 / 성명 (서명 또는 인)' }),
    '2,0,1': a('개인정보 동의', [`동의함\\s*${C}`], { mustNot: [`않음\\s*${C}`], choice: true, rule: '동의함 ☐ 동의하지 않음 ☐' }) } },

  'guri-policy': { cells: {
    '0,3,2': { role: 'free', field: '제안 제목 (인쇄된 값 있음)' }, '0,2,7': { role: 'reserved' }, '0,1,0': { role: 'label' },
    '0,5,2': a('성명', [name]), '0,5,6': a('생년월일', [born(1985, 7, 8)]), '0,6,2': a('주소', ['구리시', '예시로 1']),
    '0,7,2': a('기여도', ['100']), '0,7,6': a('이메일', [mail]), '0,8,2': a('전화번호', [phone], { rule: '(휴대폰: )' }),
    '0,8,6': opt('팩스번호'), '0,10,1': opt('공동제안자 성명'), '0,10,2': opt('공동제안자 생년월일'), '0,10,3': opt('공동제안자 주소'), '0,10,8': opt('공동제안자 기여도'),
    '0,11,5': opt('표창·특허 여부'),
    '0,12,0': a('제출 문구와 서명', ['시행규칙', '제출합니다', day(2026, 5, 14), name], { rule: '2026년 월 일 / 제안자 : (서명)' }),
    '0,13,0': { role: 'instruction' },
    '1,0,1': a('제안제목', ['우산', '정류장']), '1,1,1': a('제안종류', ['공모']),
    '1,2,1': a('개요', ['20\\s*곳|20개', '교통카드']),
    '1,3,1': a('현황 및 문제점', ['비닐우산', '3\\s*개|버려|편의점']),
    '1,4,1': a('개선방안', ['15\\s*개', '3\\s*일|500\\s*원|자활센터']),
    '1,5,1': a('기대효과', ['6\\s*천|6,?000', '3\\s*개|일자리']),
    '1,6,1': a('조치사항', [`예산확보[^(]*${IN}`, `관련기관 협의\\s*${IN}`], { mustNot: [`규정 개정\\s*${IN}`, `인력추가 지원\\s*${IN}`], choice: true, rule: '관련규정 개정( ) 인력추가 지원( ) 예산확보․지원( ) ... 관련기관 협의( )' }),
    ...Object.fromEntries([2, 3, 4].flatMap(r => [0, 1, 2].map(c => [`2,${r},${c}`, { role: 'free' }]))),
    '3,1,0': a('개인정보 동의와 서명', [`${C}\\s*동의함`, day(2026, 5, 14), name, '구리시장 귀하'], { mustNot: [`${C}\\s*동의하지`], choice: true, rule: '□ 동의함 □ 동의하지 않음 / 2026년 월 일 / 신청인' }) } },

  'seoul-paperwork': { cells: {
    '1,1,3': a('성명과 생년월일', [name, born(1992, 10, 11)], { hints: ['○ ○ ○', '○○.○○'], rule: '○ ○ ○ (○○.○○.○○)' }),
    '1,1,5': a('연락처', [phone], { hints: ['0000-0000'], rule: '010-0000-0000' }),
    '1,2,3': a('이메일', [mail]), '1,3,3': a('주소', ['예시구', '예시로 1']),
    '1,4,2': a('응모과제', [`${C}\\s*서식\\s?간소화`], { mustNot: [`${C}\\s*우리말`, `${C}\\s*이용방식`, `${C}\\s*기타`], choice: true, rule: '□ 서식간소화 ... (※ 해당되는 분야에 ■ 체크)' }),
    '1,5,2': a('제목', ['텃밭', '한 쪽|1\\s*쪽']),
    '1,6,2': a('현행 서식명', ['도시텃밭 참여 신청서'], { hints: ['명칭 기재'], rule: '※ 개선 대상이 되는 행정서식의 정확한 명칭 기재' }),
    '1,7,2': a('관계법령', ['도시농업'], { hints: ['지침 등 기재'], rule: '※ 해당 서식 관련 법령‧조례‧지침 등 기재' }),
    '1,8,2': a('소관기관', ['도시농업과'], { hints: ['미기재 가능'], rule: '※ 해당 서식을 관리하는 부서(모를 경우 미기재 가능)' }),
    '1,9,2': a('현황 및 문제점', ['세 쪽|3\\s*쪽', '네 번|4\\s*번|12\\s*분|두 군데'], { hints: ['분량 제한없이'], rule: 'ㅇ ※ 분량 제한없이 자유롭게 기재' }),
    '1,10,2': a('개선 방안', ['한 쪽|1\\s*쪽', '14|한 번|통일'], { hints: ['분량 제한없이'], rule: 'ㅇ ※ 분량 제한없이 자유롭게 기재' }),
    '1,11,2': a('기대효과', ['4\\s*분|1만'], { hints: ['분량 제한없이'], rule: 'ㅇ ※ 분량 제한없이 자유롭게 기재' }),
    '1,12,0': a('날짜와 제안자', [day(2026, 10, 21), name], { rule: '2026년 월 일 / 제안자 :' }),
    '3,1,0': { role: 'free' }, '3,1,1': { role: 'free' },
    '4,0,0': a('개인정보 동의', [`${C}\\s*동의(?!하지)`], { mustNot: [`${C}\\s*동의하지`], choice: true, rule: '□ 동의 □ 동의하지 않음' }) } },

  'heritage': { cells: {
    '1,0,2': a('지원 구분', [`${C}\\s*개인`], { mustNot: [`${C}\\s*단체`], choice: true, rule: '□ 개인 □ 단체' }),
    '1,1,3': a('성명', [name]), '1,1,5': a('연락처', [phone]), '1,2,3': a('이메일', [mail]),
    ...all('spacer', '1,2,4', '1,2,5'),
    '1,3,3': opt('단체명'), '1,3,5': opt('대표자'), '1,4,3': opt('단체 이메일'), '1,4,5': opt('단체 연락처'),
    '1,5,2': a('아이디어명', ['소리로 걷는 성곽길'], { hints: ['명칭을 기재'], rule: '-과제명이 아닌 아이디어의 명칭을 기재' }),
    '1,6,2': a('핵심 아이디어', ['시각장애인', '소리'], { hints: ['핵심내용에 대한 설명'], rule: '-아이디어의 핵심내용에 대한 설명' }),
    '1,7,2': a('문제정의', ['점자|안내판', '2주|하루 두 번|입구'], { hints: ['원인 분석'], rule: '-문제 배경 및 원인 분석' }),
    '1,8,2': a('해결방안', ['8\\s*곳|1\\.2', '버튼|모형'], { hints: ['아이디어 제시', '상세 내용 기재', '표 등 사용'], rule: '-문제를 해결할 수 있는 아이디어 제시' }),
    '1,9,2': a('기대효과', ['혼자|어르신|어린이', '8시|방해'], { hints: ['구체적 작성', '대응 방안'], rule: '-수혜자(국민)에 기대효과를 구체적 작성 -예상 문제점 및 대응 방안' }),
    '1,10,2': a('기타 사항', ['없'], { hints: ['반드시 기재'], rule: '-이미 사업을 진행하고 있거나 추후 권리화를 염두에 둔 제안자는 해당 내용 반드시 기재' }),
    '1,11,2': a('출처 및 첨부파일', ['기록|2026년 1월'], { hints: ['문서명', '출처 작성'], rule: '-추가 첨부 문서명 -출처 작성' }),
    '2,1,0': a('신청일', [day(2026, 2, 20)], { rule: '2026년 월 일' }),
    '2,2,0': a('대표 제출자', [name], { rule: '대표 제출자 : (서명)' }) } },

  'procurement': { tables: { 0: 'notice', 1: 'notice', 2: 'notice', 3: 'label', 5: 'notice', 6: 'notice', 7: 'notice', 8: 'notice' }, cells: {
    '4,1,1': a('제목', ['체육관', '개방']), '4,2,1': a('아이디어 개요', ['체육관', '예약|청소|안전']),
    '4,3,1': a('주요 수요기관', ['교육청', '학교|구청']), '4,4,1': a('제안 배경', ['배드민턴|겨울|6시']),
    '4,5,1': a('현황 및 문제점', ['31\\s*곳|3\\s*건|책임', '사람|계약']), '4,6,1': a('개선방안', ['10시|1\\s*명', '180|보험|한 계약']),
    '4,7,1': a('기대효과', ['1\\s*건|600']),
    '4,8,0': a('신청인 정보', [name, born(1990, 1, 2), phone, mail], { rule: '○ 성명: ○ 생년월일: ○ 연락처: ○ E-mail:' }) } },
};

// The two forms of the earlier trial keep the patterns written on 2026-12-23 before its first run.
const roles = { 'seoul-park': { instruction: ['1,18,2', '3,3,0'], reserved: ['1,0,0'], choice_off: ['1,6,3', '1,7,3', '1,9,3'] },
  'smartcity-idea': { reserved: ['0,0,1'], instruction: ['1,0,0', '1,1,0', '2,0,0', '4,0,0', '6,0,0', '8,0,0', '10,0,0', '12,0,0', '14,0,0', '16,0,0', '18,0,0', '17,1,0', '17,1,1', '17,1,2'] } };
const trialHints = ['자 이내)', '예)', '선택 작성', '자동 표기'];
for (const id of Object.keys(roles)) {
  const t = JSON.parse(readFileSync(`${here}ported/${id}.trial.json`, 'utf8')), cells = {};
  for (const [k, v] of Object.entries(t.need)) cells[k] = a(v.rule, v.must, { rule: v.rule, hints: trialHints, ...(v.limit ? { limit: v.limit } : {}), ...(k === '1,8,3' ? { choice: true } : {}) });
  for (const [role, ks] of Object.entries(roles[id])) Object.assign(cells, all(role, ...ks));
  for (const k of t.optional_none) cells[k.join(',')] = opt();
  keys[id] = { cells, groups: t.groups.map(g => ({ ...g, hints: trialHints })) };
}

const forms = JSON.parse(readFileSync(`${here}../forms/forms.json`, 'utf8'));
for (const [id, k] of Object.entries(keys)) {
  const cells = Object.fromEntries(Object.entries(k.cells).filter(([, v]) => v.role));
  const required = Object.values(cells).filter(c => c.role === 'answer').length + (k.groups ?? []).reduce((n, g) => n + g.records.length * g.records[0].length, 0) + (k.pools ?? []).reduce((n, p) => n + p.values.length, 0);
  writeFileSync(`${here}${id}.key.json`, JSON.stringify({ form: id, file: forms[id].file, required, defaultRole: 'label', tables: k.tables ?? {}, cells, groups: k.groups ?? [], pools: k.pools ?? [] }, null, 1) + '\n');
  console.log(id, 'required', required);
}
