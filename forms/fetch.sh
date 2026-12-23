#!/bin/bash
# Downloads the two forms this repository may not redistribute and checks them against their sealed hashes.
set -euo pipefail
cd "$(dirname "$0")/files"
get() { [ -s "$1" ] || curl -sfL -o "$1" "$3"; echo "$2  $1" | sha256sum -c --quiet; }
get smartcity-idea.hwpx e0b4fae7ff65e7b6d9cd657391e39f86d4d41e7660bf5c7d4e07bf32f65a8d52 "https://smartcity-ai.kr/forms/Track01_%EC%95%84%EC%9D%B4%EB%94%94%EC%96%B4%EC%A0%9C%EC%95%88%EC%84%9C.hwpx"
get mois-safety.hwpx 9f6b01ec54c6ed941200715b55c091f9c5a0e7c43e8580099b9bb3238301f411 "https://www.mois.go.kr/cmm/fms/FileDown.do?atchFileId=FILE_00148774Xvt4Wv5&fileSn=1"
echo "forms ready"
