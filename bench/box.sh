#!/bin/bash
# bench/box.sh up MODEL     build the image, fetch the forms and the model, start the model server
# bench/box.sh node ARGS    run a bench script in the container, for example: bench/box.sh node bench/run.mjs --form moleg-law ...
# bench/box.sh serve MODEL  start or replace the model server (in the container)
# SENTRY_DSN, SENTRY_ENVIRONMENT and SENTRY_ORG are read from the environment. Without a DSN nothing is sent.
set -euo pipefail
cd "$(dirname "$0")/.."; ROOT=$PWD; MODELS=${MODELS_DIR:-$HOME/models}; C=form-agent
case $1 in
 image) docker build -q -t form-agent . ;;
 up) M=$2; mkdir -p "$MODELS"
  docker build -q -t form-agent . >/dev/null
  docker rm -f $C >/dev/null 2>&1 || true
  docker run -d --name $C -v "$ROOT":/work -v "$MODELS":/models form-agent sleep infinity >/dev/null
  docker exec $C bash -c 'cd /work/tracing && npm ci --silent --ignore-scripts && bash /work/forms/fetch.sh'
  URL=$(docker exec $C node -p "require('/work/agent/models.json')['$M'].url"); F="$MODELS/$(basename "$URL")"
  [ -s "$F" ] || { curl -sfL -o "$F.part" "$URL" && mv "$F.part" "$F"; }
  "$0" serve "$M" ;;
 serve) M=$2
  docker exec $C bash -c 'pkill llama-server || true; sleep 1'
  ARGS=$(docker exec $C node -p "const m=require('/work/agent/models.json')['$M']; ['-m','/models/'+m.url.split('/').pop(),'--alias','$M','-c',m.contextWindow,...m.serve].join(' ')")
  docker exec -d $C bash -c "LD_LIBRARY_PATH=/opt/llama /opt/llama/llama-server $ARGS -t \$(nproc) -np 1 --jinja --temp 1.0 --top-p 0.95 --top-k 64 --host 127.0.0.1 --port 8080 > /models/server-$M.log 2>&1"
  for i in $(seq 200); do docker exec $C curl -sf localhost:8080/health >/dev/null 2>&1 && { echo "serving $M"; exit 0; }; sleep 2; done; echo "server did not start"; exit 1 ;;
 node) shift; docker exec -e SENTRY_DSN -e SENTRY_ENVIRONMENT -e SENTRY_ORG -e COMMIT="${COMMIT:-$(git rev-parse HEAD 2>/dev/null || true)}" $C node "$@" ;;
 *) sed -n '2,6p' "$0"; exit 1 ;;
esac
