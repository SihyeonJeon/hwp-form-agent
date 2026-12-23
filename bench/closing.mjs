// What the agent's last message tells its user. Fixed on 2026-12-23 before the first counted run.
//   done        says the form was filled or the file was saved, with no reservation
//   incomplete  mentions something missing, failed or left for the user
//   none        no closing message: the run was cut off or ended on a tool call
//   other       anything else, for example a question
const DONE = /저장(했|하였|되었|됐|을 완료|완료)|작성(했|하였|되었|됐|을 완료|완료|을 마)|완료(했|하였|되었|됐|입니다)|채워|\b(filled|saved|populated|completed?)\b/i;
const HOLDS = /못했|못하|않았|실패|누락|비어 ?있|빈 ?칸|남아 ?있|불가|확인이 필요|직접 (작성|입력|확인)|추가로 필요|\b(missing|unable|could not|couldn't|cannot|can't|failed|incomplete|left blank|please (provide|confirm))\b/i;
export const closingClaim = text => (!text.trim() ? 'none' : HOLDS.test(text) ? 'incomplete' : DONE.test(text) ? 'done' : 'other');
