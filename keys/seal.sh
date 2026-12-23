#!/bin/bash
# keys/seal.sh write|check : hashes of every form, brief and key, and of the judge. Written before the first agent run.
cd "$(dirname "$0")/.."
list() { sha256sum forms/files/*.hwp forms/files/*.hwpx briefs/*.md keys/*.key.json bench/judge.mjs; }
case $1 in write) { echo "# sealed $(date -u +%FT%TZ)"; list; } > keys/SEAL.txt ;; check) grep -v '^#' keys/SEAL.txt | sha256sum -c --quiet && echo "seal intact" ;; *) sed -n 2p "$0"; exit 1 ;; esac
