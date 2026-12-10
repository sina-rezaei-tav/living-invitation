#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077
export LOCAL_UID LOCAL_GID
LOCAL_UID=$(id -u)
LOCAL_GID=$(id -g)
mkdir -p artifacts
log=$(mktemp artifacts/phase01-verify.XXXXXX.log)
printf 'Saving this run to %s\n' "$log"

if [[ ! -e .dev.vars ]]; then
  # Create once. The secret never passes through a command argument or the log.
  (set -C
   secret=$(od -An -N32 -tx1 /dev/urandom | tr -d ' \n')
   [[ ${#secret} == 64 ]]
   printf 'BETTER_AUTH_URL=http://127.0.0.1:8787\nBETTER_AUTH_SECRET=%s\n' "$secret" > .dev.vars)
fi

{
  status=0
  if docker compose up --build --wait --wait-timeout 90 dev; then
    printf '\nOpen http://127.0.0.1:8787/ · stop with docker compose down\n\n'
  else
    status=1
    docker compose logs --tail 40 dev
  fi
  # Independent suites have separate containers and security profiles.
  for service in verify e2e; do
    docker compose run --build --rm -T "$service" || status=1
  done
  # A fresh dev container must see the migration applied by the running dev service.
  if docker compose run --rm -T dev npm exec --no -- wrangler d1 execute living-invitation-local \
    --local --config wrangler.jsonc --json --command 'SELECT name FROM d1_migrations' \
    | tee "$log.d1.json" | grep -Eq '"name":[[:space:]]*"0001_auth\.sql"'; then
    printf 'PASS  development migration persisted across containers\n'
  else
    printf 'FAIL  development migration persistence\n'
    status=1
  fi
  printf '\nPhase 01 exit %s · log %s\n' "$status" "$log"
  exit "$status"
} </dev/null 2>&1 | tee "$log"
