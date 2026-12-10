# Technical design and deployment

## Stack decision (verify in Phase 01)
- SvelteKit + Svelte, TypeScript strict, Vite, stable compatible releases. One npm project, npm lockfile, Node LTS selected for installed toolchain and pinned (`.nvmrc`, `engines`). Use official Cloudflare adapter; no separate REST backend or SPA-only rendering. Prefer native SvelteKit form actions, load functions, SSR and ordinary CSS with custom properties. No UI kit required.
- Cloudflare Workers with static assets + D1 (SQLite). Wrangler local runtime and explicit numbered SQL migrations. Use D1 prepared statements directly for application queries; no ORM necessary for this small schema. Better Auth's supported D1 integration for authentication, with Google OAuth (identity-only scopes). Prefer native D1 adapter; if exact version requires Drizzle for auth, propose that narrowly scoped change at gate. No home-grown auth, passwords, email delivery or guest accounts. Validate OAuth callback on real free Worker before widening pilot; Google production brand/domain rules may block a no-cost public creator launch. Use only a restricted test-user pilot until readiness proven. If local auth/CPU feasibility fails, stop and propose a verified alternative with costs and migration impact; do not silently change stack or upgrade plan.
- Zod or equivalent small schema validator, one source of truth for untrusted input. Native Web Crypto for secure identifiers and token hashing. Intl for locale display and local-calendar calculations; verified time conversion using Temporal if available, otherwise a vetted minimal compatible library (verify DST ambiguities and CPU). Avoid broad date packages in guest bundles.
- Vitest for pure logic and D1 integration in workerd/Miniflare, Playwright for real browser flows and screenshots; ESLint, Prettier, svelte-check. GitHub Actions optional for local-equivalent CI with no deployment secrets. Pin exact supported dependency versions and document why. Do not select an untested beta merely because it is newest.

## Why this architecture
One runtime, one database, one repository and one deployable application. The same renderer powers fixture previews, editor preview and public SSR. Public reads do not need an auth session lookup; only organizer paths and auth endpoints do. Static landing/demo assets can be prerendered where appropriate. SQL and domain logic remain portable to ordinary SQLite/another server runtime if growth demands it. No Docker required, no VPS, no cron dependency for phase computation, no queue, no Redis, no paid AI. The free tier is a constraint, not a guarantee of uptime.

```mermaid
flowchart TD
  H[Host browser] --> R[SvelteKit routes and actions]
  G[Guest browser] --> R
  R --> V[Shared invitation renderer / public DTO]
  R --> A[Server use cases and authorization]
  A --> D[Pure domain rules and validation]
  A --> P[Prepared SQL repository]
  P --> DB[(Cloudflare D1)]
  R --> AU[Better Auth: organizer routes only]
  AU --> DB
  AU --> O[Google OAuth]
  R --> B[Turnstile verification and rate limits]
  S[Static assets: fonts, SVG, CSS] --> H
  S --> G
```

## Suggested tree (adapt to actual scaffold; do not create empty folders)
```
src/
  routes/
    +page.svelte                        # marketing
    demo/[theme]/+page.svelte          # synthetic demo, preview phases
    (host)/app/+layout.server.ts       # session requirement
    (host)/app/+page.server.ts         # list/create
    (host)/app/events/[id]/+page.server.ts # owner-scoped editor actions
    (host)/app/events/[id]/+page.svelte
    (host)/app/events/[id]/responses/  # list + CSV endpoint
    i/[slug]/+page.server.ts          # public snapshot and RSVP actions
    i/[slug]/+page.svelte
    i/[slug]/calendar.ics/+server.ts
    privacy/+page.svelte
    terms/+page.svelte
    abuse/+page.svelte
  lib/
    domain/invitation/                # pure content schema, dates, phase, publish rules
    domain/rsvp/                      # attendance, limits, CSV rules
    components/invitation/            # renderer, semantic sections, opening
    components/editor/                # form/preview controls
    themes/                           # typed registry, theme-specific components and CSS
    i18n/                             # user-facing strings/locale
    server/
      auth/                           # request-scoped Better Auth and session helpers
      db/                             # D1 access, explicit SQL, migrations wiring
      invitations/                    # use cases and public projection
      rsvps/                          # token, write rules, CSV service
      security/                       # body cap, URL/abuse helpers
  hooks.server.ts                    # scoped auth, security headers
  app.d.ts
migrations/                          # numbered, reviewed SQL, auth schema tracked here
tests/                               # unit, integration, e2e, fixtures
static/                              # original SVG, licensed fonts, generic share art
docs/
prompts/
wrangler.jsonc
```

Dependency direction: routes → use cases → domain + narrow repository operations; infra implements actual I/O. Renderer receives safe typed view models, no DB access. Use function modules; introduce interfaces only where tests or interchangeable I/O require them. Framework types stay at edges. No client-side database SDK. Do not expose host model wholesale as public data.

## Data model (logical, finalize migrations during implementation)
- Better Auth library-owned `user`, `session`, `account`, `verification` as needed. Auth tables managed by pinned library schema, migrated through same checked-in SQL. Minimal identity data; no offline OAuth access or unnecessary scopes; avoid storing tokens if supported, otherwise protect them and document retention. Request-scoped auth configuration; do not instantiate with a missing global D1 binding.
- `events`: internal random id, owner_id FK, public slug (unique, high-entropy random >=128 bits), current draft JSON + schema version, optimistic draft revision, nullable published JSON snapshot + version, indexed published start/end/deadline/expiry instants as needed, publication status, created/updated. Canonical times stored as UTC instants plus explicit IANA event zone in snapshot; derived indexed fields are updated atomically with snapshot. Use a single bounded versioned document for invitation content; don't create a table per optional decorative section. Private owner data never enters snapshot. Stable slug cannot be reused by another event after deletion; random IDs make reuse negligible. Rotate slug explicitly if needed. Avoid `SELECT *` in public repository queries.
- `rsvps`: event_id FK with cascade on delete, id, scoped token digest, guest display name, attending, party_size, created/updated; unique (event_id, token_digest), index on event_id + created/id as required. No guest PII beyond name; no raw guest credential, IP address or unnecessary tracking in application table. SQL checks for consistent attendance and size. Account deletion must remove events and responses safely; verify auth-session cleanup and FK behavior with actual migrations.
- Optional operational metadata only if needed (e.g. report records or owner-level launch toggle); avoid high-cardinality analytics and per-view writes.

Draft and publish invariants: validate entire draft again on publish. Atomic conditional `UPDATE` scoped to id + owner + expected revision; conflicts return a recoverable conflict UI. Public projection uses only published snapshot and current server time; unpublished/expired/missing produce generic not-found. Unpublish/deletion revokes immediately, so initially no shared public response cache. Do not allow arbitrary JSON patches, client-selected owner, mass assignment or user-supplied HTML. Keep old content schema readable or migrate explicitly. Document whether previously closed RSVPs can reopen on a changed deadline; default require an explicit host change and no changes after event starts.

Timezone invariants: input local wall-clock + IANA zone; do not infer guest browser timezone for event. Reject invalid dates and ambiguous/nonexistent DST times (or explicit disambiguation with UI); deadline <= start < end, schedule within event bounds, expiry = end + 30 elapsed days. Before event day vs event day based on local calendar date and current instant; exact end instant transitions to after. Use injected clock for tests. A past event may be edited only under documented restrictions, never created as a new live event. ICS uses UTC DTSTART/DTEND, safe text escaping, CRLF and RFC 5545 line folding; stable UID; no third-party calendar API. Omit calendar action once event ends.

## Public RSVP contract
- Use a high-entropy browser capability in an HttpOnly, SameSite=Lax, Secure-in-production first-party cookie established before the first write (e.g. on RSVP form GET). Scope it appropriately; derive per-event digest using HMAC or a cryptographically sound event-scoped construction; no token in URL, HTML, logs or CSV. Read/update only matching event + digest. Avoid cookie creation on shared cached marketing pages. Never return other guests' data. State browser-only editing limitations clearly.
- Validate input, same-origin request, published state, deadline and start on the server on every write. Use an atomic SQL conditional insert/upsert (or D1-supported atomic batch) to enforce event cap and publication/deadline under races; no read-then-write quota check without an atomic guard. Preserve a same-browser retry as one response. Reconcile publish/unpublish/delete versus RSVP races; prove with actual D1 integration tests. Do not pretend D1 supports arbitrary interactive transactions. Apply the same atomic quota principle to max events per owner. The 250 cap is response records, not attendees.
- Configure server-side Turnstile verification for unauthenticated writes in deployed environment, challenge tokens single-use, validate hostname/action, check success, fail closed; test keys local only. Implement bounded route-specific rate limiting before expensive verification, using verified available Workers rate-limit binding, plus account/event quotas. Rate limiter is approximate/per location, not a hard correctness guarantee. Trusted client IP only from platform metadata, not arbitrary headers; do not persist raw IP for app analytics. Document operational controls and quota exhaustion. No production bypass or test authentication route. If verification fails or times out, show recoverable error, never falsely mark RSVP as recorded.

## Security, privacy and abuse requirements
- Server-side per-object authorization on EVERY host action/load/export, not only layout. Session from verified library; OAuth state/PKCE, cookies, origin checks, trusted origin config and minimal scopes according to installed library. No `GET` mutations. Keep CSRF enabled and validate origins for JSON/custom actions too. Use explicit DTO allowlists. Escape all plain text; no unsafe HTML rendering, no user script, no remote URLs except safe HTTPS map allowlist/constructed links. Encode calendar and CSV properly; protect spreadsheet cells beginning with formula characters, whitespace/control variants, quote fields.
- Unlisted slug is a bearer-like read capability, not a secret guest identity. Use at least 128 random bits, generic 404, `X-Robots-Tag: noindex, nofollow` and robots metadata for event/host routes. No event URLs in sitemap. `Referrer-Policy: no-referrer` on private/event pages; no personal info in OG metadata, errors, analytics or logs. `Cache-Control: private, no-store` on guest/host/auth/ICS and any capability-bearing response. Prevent service-worker caching (no PWA in MVP). Avoid external fonts/trackers. CSP, frame protection, MIME sniffing protection, HTTPS, secure cookies; explicitly allow only required Turnstile origins; verify policies don't break Svelte hydration. Link forwarding remains possible and must be disclosed.
- Privacy: display data inventory, purpose, retention, deletion/contact and processor disclosures, including Cloudflare and Google as relevant; get owner review for actual jurisdiction; no claim of legal compliance from a template. Host can remove individual responses and delete event/account; guest can request deletion via host/support contact. After end +30 days public link expires; target hard-delete event/RSVP data at end +90 days and old abandoned drafts after 90 days of inactivity, with prior disclosure. Initial pilot can use documented human-run, dry-run-first cleanup with bounded batches and explicit approval (weekly); before broader release prove reliable scheduled or owner-operated enforcement. Provider backup retention/restore caveat and access restrictions documented. Do not promise immediate physical deletion from backups. No sensitive data in logs; disable/redact invocation logs containing user slugs or credentials, document auth provider logging. Add abuse contact and documented owner-only takedown by slug/id, with confirmation and evidence. Do not make public creation available without a functioning reporting/takedown path and owner capacity.
- No direct payment, external URL upload, analytics SDK, public directory or bulk invitation sending. Local demo/test identities only in test process, unavailable in deploy artifact; prove negative. Audit dependencies and asset licenses; flag actual exploitable runtime issues rather than auto-fixing blindly.

## Performance and budget
Cloudflare Workers Free: 100k dynamic requests/day and 10 ms CPU/invocation; D1 Free: 5m rows read/day, 100k rows written/day, 5 GB storage across account (checked Dec 10, 2026; verify before deployment). Static asset requests can be free when served without Worker invocation. CPU is the tight constraint, not number of concurrent connections. Record Worker CPU metrics for cold/warm auth, publish, public read, RSVP on synthetic test data; local timings are not production proof. Minimize auth initialization/session lookup on guest pages, avoid expensive SSR, keep indexes and bounded queries. If free runtime cannot handle auth or core routes, do not switch to paid. Stop and propose alternatives; local prototype remains valid. Do not load test public infrastructure without explicit approval.

Target budget (not verified): guest first load <=150 KiB compressed JS, <=350 KiB total first-party transferred bytes on a fresh page excluding challenge assets; avoid layout shift (CLS <=0.1) and target LCP <=2.5 s under documented mobile lab profile. Report actual tools/profile and sizes; no fabricated Lighthouse scores. Use browser profiling + Lighthouse/Playwright if available. Aim for zero console errors, no long blocking animation, and clean fallback if JS fails. Do not optimize marketing pages by leaking guest details into caches.

## Deployment runbook design
Local development: one documented install/bootstrap command, local D1 migration command, dev server, seed synthetic fixtures, tests, build, Worker preview. No cloud account needed for Phase 01 local smoke; real OAuth may need owner test credentials, so mark it pending until separately approved. `.dev.vars.example` and gitignored `.dev.vars`, no secret defaults in deploy config. Pin compatibility date to tested date; use generated binding types and explicit environment validation.

Remote: owner checks account is Workers Free, creates staging D1/Worker via dashboard or Wrangler, sets actual database IDs and secrets (Google client ID/secret, auth secret, Turnstile keys, base URL); configure OAuth callback URL exactly and restricted test users, Turnstile hostname. Separate staging and production resources, OAuth clients and secrets; no production DB reuse. Document exact verified commands with `--local` vs `--remote` explicit. Before remote migration: inspect plan, export/backup with verified provider method, verify target/environment and rollback limitations. Migration should be additive; do not run auto-migrations in request handler. Owner approves remote migration separately from deployment. Deploy to workers.dev for pilot if provider OAuth permits; no purchase/custom domain by default. Smoke test from fresh phone/browser: actual sign-in, publish, guest link, RSVP, export, unpublish and deletion, CPU/errors, separate test accounts. Rehearse rollback to prior Worker version; code rollback doesn't roll back D1, so define compatible migrations and data restore procedure. No real data in smoke tests. Record status; public launch requires OAuth, policy, privacy, abuse and cost readiness; pilot can remain invite-only.
