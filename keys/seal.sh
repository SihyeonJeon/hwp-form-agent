#!/bin/bash
# keys/seal.sh write|check : hashes of every form, brief and key, and of the judge. Written before the first run in this repository.
# The four forms of set B were sealed by the agent that chose them, in SEAL-B.txt, those of set C in SEAL-C.txt; check reads all three lists.
cd "$(dirname "$0")/.."
list() { sha256sum forms/files/*.hwp forms/files/*.hwpx briefs/*.md keys/*.key.json bench/judge.mjs; }
case $1 in write) { echo "# sealed $(date -u +%FT%TZ)"; list; } > keys/SEAL.txt ;; check) cat keys/SEAL.txt keys/SEAL-B.txt keys/SEAL-C.txt | grep -v '^#' | sha256sum -c --quiet && echo "seal intact" ;; *) sed -n 2,3p "$0"; exit 1 ;; esac
