# Review matrix and approval workflow

This matrix is the minimum; record actual evidence in `docs/EVIDENCE.md`. Requirements must stay visible even when partial. Use synthetic data. Review work at each gate; do not rely on agent self-reported success alone.

| Area | Required verification | Phase |
|---|---|---|
| Reproducible build | Clean clone/install with lockfile, checks, local migrations from empty DB, local Worker preview, repeat migration | 01, 05 |
| Runtime and auth | Request-scoped D1 auth; correct redirects, real sign-in/logout, two separate hosts, free CPU evidence on deployed pilot; no bypass in production | 01, 06 |
| Design | Screenshots for both themes, all three lifecycle views, mobile and desktop, long text and RTL, keyboard/reduced motion; owner visually approves | 02, 05 |
| Domain | Valid/invalid draft, bounds, missing optional content, publish validation, date/time order, timezone and DST cases, midnight, exact start/deadline/end/expiry, overnight | 03, 04 |
| Editor/publish | Create/save/reload, edit draft does not change public, publish snapshot changes atomically, concurrent stale edit conflict, unpublish, republish, delete | 03 |
| Authz | Unauthenticated host denied; host A cannot read/edit/publish/delete/export host B objects via direct HTTP requests; no client-supplied owner or leaked private data | 03, 04, 05 |
| RSVP | Attend/decline/update, invalid party size, same-browser retries, different browsers, no list/name lookup, closed/expired/unpublished, cap under concurrent requests, publish/delete race | 04 |
| Injection | Script-like names displayed as text, SQL injection rejected/harmless, invalid URLs, CSRF, large payload, formula-safe CSV, ICS escaping/line folding | 04, 05 |
| Privacy | Generic social metadata, no guest PII on public API/page/logs, noindex, no-store, referrer policy, expired page, deletion and cleanup rehearsal | 05 |
| Abuse | Turnstile valid/invalid/replayed/failure, rate limit, atomic quotas, documented reporting/takedown and outage behavior | 04, 05 |
| Browser | Actual end-to-end creator to guest to dashboard, reload, guest no-login, share fallback, JS-off essential page/RSVP where feasible (document challenge limitation), mobile interaction, no console errors | 05 |
| Deployment | Staging/prod isolation, migration backup, smoke test, rollback rehearsal, actual free tier usage and OAuth readiness | 06 |

## Owner gate template
```
Phase: XX
Reviewed revision/diff:
Commands I ran / outputs:
Visual checks:
Outstanding defects / risks:
Decision: APPROVE / REWORK / HOLD
Scope explicitly approved for next phase:
```

## Suggested local command contract (agent implements exact scripts in Phase 01)
`npm ci`, `npm run dev`, `npm run db:migrate:local`, `npm run db:seed:local` (synthetic only), `npm run check`, `npm run lint`, `npm run test:unit`, `npm run test:integration`, `npm run test:e2e`, `npm run build`, `npm run preview:worker`, `npm run verify` (document constituent commands). No script named `verify` may conceal skipped tests or deploy remotely. Use separate explicit owner commands for staging/production. Exact flags depend on pinned versions.

## Independent review prompt (after any implementation gate; read-only session)
Read AGENTS.md, PRODUCT, ARCHITECTURE, REVIEW, STATUS and the phase acceptance criteria. Inspect the actual diff against the last owner-approved commit and relevant untouched code. Do not edit or commit. Prioritize correctness, security, race conditions, data leakage, false evidence and scope creep over style. For visual phases, inspect actual screenshots and responsive states; do not judge quality from component source alone. Give findings with severity, file:line, reproducible scenario, user impact and minimal correction. Separate verified observations from hypotheses and unexecuted tests. Check whether tests would fail on a broken implementation, not just whether they are green. Return APPROVE / REWORK / HOLD with reasons; the owner makes the final decision. If the baseline revision is unknown, say so and inspect available diff rather than guessing.
