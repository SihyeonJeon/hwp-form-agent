#!/bin/bash
# Downloads the four forms this repository doesn't redistribute and checks them against their sealed hashes.
set -euo pipefail
cd "$(dirname "$0")/files"
get() { [ -s "$1" ] || curl -sfL -o "$1" "$3"; echo "$2  $1" | sha256sum -c --quiet; }
get smartcity-idea.hwpx e0b4fae7ff65e7b6d9cd657391e39f86d4d41e7660bf5c7d4e07bf32f65a8d52 "https://smartcity-ai.kr/forms/Track01_%EC%95%84%EC%9D%B4%EB%94%94%EC%96%B4%EC%A0%9C%EC%95%88%EC%84%9C.hwpx"
get mois-safety.hwpx 9f6b01ec54c6ed941200715b55c091f9c5a0e7c43e8580099b9bb3238301f411 "https://www.mois.go.kr/cmm/fms/FileDown.do?atchFileId=FILE_00148774Xvt4Wv5&fileSn=1"
get nonsan-foodtruck.hwp 2db468b057a245b233d8624019538bfb09afd6d52dada4a3cde6259c8739268f "https://www.nonsan.go.kr/kor/html/sub03/030101.html?mode=D&no=01ce30e233f5f6f937db6e8eeed2f455&file_id=234164&dlgt=N"
# Gangjin County's download link is issued with each view of the notice page. The server doesn't answer from every country,
# so a failure here is reported and doesn't stop the setup. Without the file only the runs on this form can't be scored again.
gangjin() {
  local p="https://www.gangjin.go.kr/www/government/news/notice?idx=669831&mode=view" t u; t=$(mktemp -d)
  curl -sfL -m 30 -c "$t/c" -o "$t/p" "$p" && u=$(grep -o "/ybscript.io/common/file_download/669831/321678/[^\"' >]*" "$t/p" | head -1) && curl -sfL -m 60 -b "$t/c" -e "$p" -o "$t/f" "https://www.gangjin.go.kr$u" \
    && echo "d9bc04f7490a040ea4205d1355dc567a4c54364bf15c0f70cf29c4b68066e54c  $t/f" | sha256sum -c --quiet && mv "$t/f" gangjin-startup.hwpx || echo "gangjin-startup.hwpx could not be downloaded from www.gangjin.go.kr"
  rm -r "$t"
}
[ -s gangjin-startup.hwpx ] || gangjin
echo "forms ready"
