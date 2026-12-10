# Phase 01 evidence · 10 December 2026

Baseline `c6a7d60` on `main`. Working tree only. Status **BLOCKED**.

## Recorded Docker runs

| Host command or stage | Observed outcome |
| --- | --- |
| `docker compose run --rm -T lock` | Resolved in the pinned Node 24.24.0 / npm 11.21.3 image on Docker Engine 26.1.5, Compose 5.1.4. Candidate and root lock match, UID/GID 1000/1000, 381 registry package records with SHA-512. [Resolver log](../artifacts/phase01-verify.9D7FEC.log) |
| `docker compose --progress plain build --no-cache dev verify` | Built both images. Strict `npm ci` installed 294 packages. Playwright 1.65.1 installed Chromium Headless Shell 159.0.8154.6, revision 1255. Verification stopped with exit 1 during workerd type generation because the system CA store was empty. [Clean build](../artifacts/phase01-verify.hkRQky.log) |
| `docker compose run --rm -T verify` after adding Debian CA certificates | Wrangler generated runtime types. Kit sync then rejected the explicit Worker entry and reported a missing TS base. Removed the manual input entry and inherited the Kit base. [Runtime log](../artifacts/phase01-verify.Av9VNd.log) |
| Same verification after correcting the adapter config | Kit sync ran. Type validation flagged missing `$app/types`. `svelte-check` reported six errors, including the obsolete `Handle` import and unresolved `#lib`. No project tests ran. [Diagnostics](../artifacts/phase01-verify.nHD5dP.log) |

## Current host run

`bash scripts/phase01.sh` built the development image, created the named development D1 volume and passed the HTTP 200 health check. In the desktop browser, the homepage displayed “The Living Invitation” and “Foundation preview”, the session URL displayed JSON `null`, and the protected route displayed “Sign-in required”. These were the development server routes. [Run log](../artifacts/phase01-verify.PrL2mH.log)

The same run passed type checking (zero errors/warnings), lint, 8 unit tests and 1 workerd/D1 integration test, including pinned schema inspection, signed-session lookup and index use. Migration 0001 applied to disposable D1, then Wrangler reported zero pending migrations. The Worker built and the scanner inspected 56 files. Two Playwright cases failed. Chromium exited with SIGTRAP and “No usable sandbox”. The HTTP case read the anonymous session successfully, then its origin-less POST received 403 before routing. The fixture now sends a same-origin request to assert 405 and an explicit foreign origin to assert 403. The offline preview logged a Request.cf fallback and Better Auth reported a shared IP rate-limit bucket. Review actual IP behavior in approved staging. The owner-approved browser-only seccomp trial adds one allow rule to the 31-rule Moby 26.1.5 baseline. Structured comparison of every other rule and the top-level configuration matched upstream. Report and dependency artifacts were owned by UID/GID 1000/1000.

## Corrections under verification

The manifest declares the Kit 3 `#lib` subpath and TypeScript includes `$app/types`. The two explicit server routes get the Worker bindings per request. The unit and D1 integration suites run independently. The build, its HTTP checks and the Chromium smoke have separate results. [Kit migration guide](https://svelte.dev/docs/kit/migrating-to-sveltekit-3#lib-is-now-lib), [adapter preview implementation](https://github.com/sveltejs/kit/pull/17521/files), [Better Auth async context](https://raw.githubusercontent.com/better-auth/better-auth/v1.7.30/packages/core/src/context/endpoint-context.ts)

In the agent sandbox, `docker compose config --quiet`, `docker compose --profile maintenance config --quiet`, `bash -n scripts/phase01.sh`, `sh -n scripts/verify.sh`, `cmp package-lock.json artifacts/package-lock.json`, and `git diff --check` exited 0. A `python3 -` probe in a temporary directory passed six verifier control-flow scenarios and three review-command scenarios using stub executables, covering failure propagation, prerequisites and stopping secret output. These exercised shell behavior only. `docker info --format '{{.ServerVersion}}'` could not connect to the Docker socket in this sandbox.

Prior isolated diagnostics passed four plain-SQLite checks for token index lookup, uniqueness, cascade deletion and fixture cleanup, nine Node assertions for config validation and five synthetic bundle path/marker checks. The host npm 9.2.0 Arborist error and sandbox browser launch could not establish application behavior. Runtime proof comes from the Docker runs.

Before creator launch, collect deployed CPU and error outcomes for auth start/callback/session, publish, guest SSR, and RSVP on approved cold and warm staging invocations with synthetic data. Hold the pilot if key routes lack headroom against the 10 ms CPU budget. [Workers limits](https://developers.cloudflare.com/workers/platform/limits/#cpu-time)
