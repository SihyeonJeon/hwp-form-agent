#!/bin/bash
# bench/box.sh run MODEL FORM  everything from a clean clone: image, forms, model, server, one v0 run
# bench/box.sh rescore      build the image and score every saved run again, without a model
# bench/box.sh up MODEL     build the image, fetch the forms and the model, start the model server
# bench/box.sh node ARGS    run a bench script in the container, for example: bench/box.sh node bench/run.mjs --form moleg-law ...
# bench/box.sh tools        the same without a model, for a hosted endpoint or for scoring only
# bench/box.sh serve MODEL  start or replace the model server (in the container)
# SENTRY_DSN, SENTRY_ENVIRONMENT and SENTRY_ORG are read from the environment. Without a DSN nothing is sent.
set -euo pipefail
cd "$(dirname "$0")/.."; ROOT=$PWD; MODELS=${MODELS_DIR:-$HOME/models}; C=form-agent
case $1 in
 run) "$0" up "$2"; "$0" node bench/run.mjs --version v0 --model "$2" --form "$3" ;;
 rescore) "$0" tools; "$0" node bench/score.mjs --check ;;
 up) M=$2; "$0" tools; "$0" fetch "$M"; "$0" serve "$M" ;;
 tools) mkdir -p "$MODELS"
  docker build -q -t form-agent . >/dev/null
  docker rm -f $C >/dev/null 2>&1 || true
  docker run -d --name $C -v "$ROOT":/work -v "$MODELS":/models form-agent sleep infinity >/dev/null
  docker exec $C bash -c 'cd /work/tracing && npm ci --silent --ignore-scripts && bash /work/forms/fetch.sh' ;;
 fetch) M=$2; REPO=$(docker exec $C node -p "require('/work/agent/models.json')['$M'].repo"); FILES=$(docker exec $C node -p "require('/work/agent/models.json')['$M'].files.join(' ')")
  docker run --rm -v "$MODELS":/m python:3.13-slim sh -c "pip -q install --root-user-action=ignore huggingface_hub hf_xet 2>/dev/null && hf download $REPO $FILES --local-dir /m/$(basename "$REPO")" >/dev/null ;;
 serve) M=$2
  docker exec $C bash -c 'pkill llama-server || true; sleep 1'
  ARGS=$(docker exec $C node -p "const m=require('/work/agent/models.json')['$M']; ['-m','/models/'+m.repo.split('/').pop()+'/'+m.files[0],'--alias','$M','-c',m.contextWindow,...m.serve].join(' ')")
  docker exec -d $C bash -c "LD_LIBRARY_PATH=/opt/llama /opt/llama/llama-server $ARGS -t \$(nproc) -np 1 --jinja --host 127.0.0.1 --port 8080 > /models/server-$M.log 2>&1"
  for i in $(seq 200); do docker exec $C curl -sf localhost:8080/health >/dev/null 2>&1 && { echo "serving $M"; exit 0; }; sleep 2; done; echo "server did not start"; exit 1 ;;
 node) shift; docker exec -e SENTRY_DSN -e SENTRY_ENVIRONMENT -e SENTRY_ORG -e MODEL_URL -e MODEL_KEY -e ANTHROPIC_API_KEY -e MODEL_ID -e MODEL_PROVIDER -e SERVING -e RATE_PER_MINUTE -e RATE_PER_DAY -e TIME_LIMIT -e COMMIT="${COMMIT:-$(git rev-parse HEAD 2>/dev/null || true)}" $C node "$@" ;;
 *) sed -n '2,9p' "$0"; exit 1 ;;
esac
