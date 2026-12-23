#!/bin/bash
# Downloads the one form this repository may not redistribute and checks it against the sealed hash.
set -euo pipefail
cd "$(dirname "$0")"; F=files/smartcity-idea.hwpx; H=e0b4fae7ff65e7b6d9cd657391e39f86d4d41e7660bf5c7d4e07bf32f65a8d52
[ -s $F ] || curl -sfL -o $F "https://smartcity-ai.kr/forms/Track01_%EC%95%84%EC%9D%B4%EB%94%94%EC%96%B4%EC%A0%9C%EC%95%88%EC%84%9C.hwpx"
echo "$H  $F" | sha256sum -c --quiet && echo "forms ready"
