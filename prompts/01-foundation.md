# PHASE 01 ONLY — reproducible foundation and feasibility spike

Read AGENTS.md, README.md, all docs, and the approved Phase 00 decisions. Inspect current diff. Implement only a minimal stable SvelteKit/TypeScript scaffold with Cloudflare adapter, Wrangler config, D1 local binding and checked-in migrations, request-scoped Better Auth integration skeleton, local development and test scripts. Use the approved versions and exact documented APIs; pin versions and lockfile. A real auth-provider integration may require owner credentials; do not request them in chat or invent success. No product features or complete editor yet.

Acceptance criteria:
- Fresh install via lockfile, type checking, lint, tests and build; document exact commands and actual outcomes. Worker preview runs locally in workerd, not only Vite/Node.
- D1 migration applies to an empty local DB; repeated command is safe; prepared/indexed query works through Worker binding. Auth schema generated/inspected for pinned Better Auth adapter, migrations checked in; demonstrate auth endpoint initialization and anonymous rejection. Real OAuth flow remains explicitly pending until human-approved credentials/remote verification; tests use injected local-only fixture identity or provider simulation in test process, not a production test route.
- Separate unit and Worker/D1 integration tests. Playwright minimal smoke. No test-only credentials, local identity bypass or private env in deploy build. Verify bundle and runtime compatibility; capture actual errors. Identify CPU cost risk and plan deployed free-tier check before creator launch.
- `.dev.vars.example`, gitignore, documented local seed/reset commands scoped only to local test data. Remote resource IDs are placeholders; no cloud login or deploy. Provide minimal README local bootstrap and expected scripts.
- Create concise `docs/STATUS.md`, `docs/DECISIONS.md`, `docs/EVIDENCE.md`. Record pinned versions, commands, output, actual deviations. Keep baseline small. No UI beyond minimal smoke page.

If stack or auth fails locally, diagnose a bounded spike, then mark BLOCKED and present alternatives with trade-offs. Do not substitute framework or paid services. Follow gate report in AGENTS.md. Stop; I review the diff before Phase 02.
