#!/bin/sh
set -eu

failed=0
check() {
  if "$@"; then
    printf 'PASS  %s\n' "$*"
  else
    code=$?
    printf 'FAIL  %s (exit %s)\n' "$*" "$code" >&2
    failed=1
    return 1
  fi
}

node --version
npm --version
# Keep the full graph for inspection without dumping thousands of lines to the terminal.
check npm ls --all > artifacts/dependencies.txt || :
for script in check lint test:unit test:integration; do
  check npm run "$script" || :
done

if check npm run db:migrate:local; then
  check npm run db:migrate:local || :
fi
if check npm run build; then
  check npm run check:bundle || :
else
  printf 'SKIP  bundle inspection requires a successful build\n'
fi
exit "$failed"
