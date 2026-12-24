#!/bin/bash
# bash run.sh [KILL_AFTER_SECONDS] : needs pi 1.11.0, @sentry/pi 0.1.0 at $SENTRY_PI (its dist/index.mjs) and SENTRY_PI_DSN
cd "$(dirname "$0")"; export PI_CODING_AGENT_DIR=$(mktemp -d) SENTRY_PI_ENVIRONMENT=${SENTRY_PI_ENVIRONMENT:-repro}
cat > "$PI_CODING_AGENT_DIR/models.json" <<J
{"providers":{"local":{"baseUrl":"http://127.0.0.1:8099/v1","api":"openai-completions","apiKey":"none","models":[{"id":"qwen4-35b-a3b","contextWindow":32768,"maxTokens":8192,"cost":{"input":0,"output":0,"cacheRead":0,"cacheWrite":0}}]}}}
J
DELAY=${1:+60000} node server.mjs & S=$!; sleep 1
${1:+timeout -s KILL $1} pi --mode json --no-builtin-tools -e ./tool.mjs -e "$SENTRY_PI" --session-id "repro-$(date +%s)${1:+-killed}" --session-dir "$PI_CODING_AGENT_DIR/s" --model local/qwen4-35b-a3b --approve "Fill in row 99." | grep -o '"type":"[a-z_]*end"' | sort | uniq -c
kill $S
