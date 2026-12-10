# The Living Invitation — coding agent handoff

Version 1.0 · 10 December 2026 · product codename, not a cleared trademark

A two-week, zero-budget validation project for ordinary consumers. Start with weddings, two distinctive designs, and a private creator pilot. Guest access is public by possession of the link. See [the current gate](docs/STATUS.md) for what has been verified.

## Local foundation

From the repository root, run:

```sh
bash scripts/phase01.sh
```

This creates a private local auth secret on first use, builds from the lockfile, migrates the development database, and starts the app. Open [the foundation page](http://127.0.0.1:8787/) when the command prints the URL. The detached development server supports edits under `src/`. Disposable verification and browser containers then test the build and the workerd preview. The command saves output to `artifacts/phase01-verify.*.log` and exits nonzero on failure. Docker with Compose and a shell are the host prerequisites.

| Open in your browser | Expected result |
| --- | --- |
| [Home](http://127.0.0.1:8787/) | 200, “The Living Invitation” and “Foundation preview” |
| [Session](http://127.0.0.1:8787/api/auth/get-session) | 200, JSON `null` in a fresh browser |
| [Host area](http://127.0.0.1:8787/app) | 401, “Sign-in required” |

Inspect with `docker compose ps` or `docker compose logs dev`. Stop with `docker compose down`. The named development database persists across restarts. On later visits, `docker compose up -d dev` starts the app again. After changing tooling or the lockfile, use the review command above to rebuild.

### Verification and artifacts

For standalone Compose commands, set `export LOCAL_UID="$(id -u)" LOCAL_GID="$(id -g)"` and create `artifacts/` first. The review script does both automatically. Verification uses the pinned browser, an ephemeral secret and isolated D1 storage, with external network disabled.

```sh
docker compose build --no-cache dev verify e2e  # clean install check
docker compose run --rm -T verify
docker compose run --rm -T e2e
```

The verifier reports source checks, unit tests, Worker/D1 integration, two migration runs, build and bundle inspection. The e2e service runs Playwright’s HTTP and browser checks. The browser test requests the production build through the adapter’s local workerd preview. Review `artifacts/playwright-report/index.html`, `artifacts/test-results/**/foundation-360.png`, and the installed dependency graph in `artifacts/dependencies.txt`. Only the e2e service uses the owner-approved Chromium seccomp trial. Its profile adds the three namespace calls recommended by Playwright to the Moby 26.1.5 baseline. Chromium sandboxing, non-root execution, dropped capabilities, no-new-privileges and offline networking remain enabled. [Playwright Docker guidance](https://playwright.dev/docs/docker)

### Development commands

- Apply migrations explicitly with `docker compose run --rm -T dev npm run db:migrate:local`. Dev startup also applies pending local migrations.
- Run `docker compose run --rm -T dev npm run db:seed:local` twice, then inspect the disposable fixture database with `docker compose run --rm -T dev npm exec --no -- wrangler d1 execute living-invitation-local --config wrangler.jsonc --local --persist-to .wrangler/foundation-fixture --command 'SELECT id FROM verification'`. Expect one `foundation-fixture` row, including after stopping and restarting dev. `docker compose run --rm -T dev npm run db:reset:local` deletes just that synthetic row.
- To inspect the built Worker interactively, stop dev with `docker compose stop dev`, then run `docker compose run --rm --service-ports dev sh -ec 'npm run build && npm run preview:worker'`. Open the same three URLs. Ctrl-C stops this preview.
- To format app source, run `docker compose run --rm -T dev npm run format -- 'src/**/*.{ts,svelte,html}'`.

### Dependency changes

The Node 24.24.0 Bookworm image is pinned by digest and includes npm 11.21.3. Normal builds use `npm ci`. Only to bootstrap a missing lockfile or intentionally update a pin, run `docker compose build lock && docker compose run --rm -T lock </dev/null`. Review the generated `artifacts/package-lock.json` against the root lockfile before promoting it and rebuilding. Dependencies live in the image. Source-only changes reuse the browser installation layer.

### Future deployment tooling

`docker compose run --rm verify npm exec --no -- wrangler --version` checks the pinned CLI in the same project toolchain that Phase 06 will use. Phase 06 will document the owner-only networked container invocation, credential injection, and explicit remote target checks. The D1 ID in this phase is a local placeholder. Real Google OAuth and deployed CPU evidence require separate approval.

## Start here

1. Copy the contents of this folder into a new, empty Git repository (not into a repository containing unrelated work). Read `docs/PRODUCT.md` and `docs/ARCHITECTURE.md` yourself.
2. Start the agent in the repo root in read-only mode. Select your preferred GPT-6.2 high-reasoning model in the agent interface; model labels and CLI identifiers may differ. Do not guess model IDs.
3. Paste `prompts/00-start.md`. Review the output and the proposed feasibility plan. Do not authorize the remaining phases at once.
4. Open a workspace-write session for the approved implementation phase, with external network/package installation approved on request. Paste only the corresponding prompt. Review the diff, tests, rendered UI and evidence. Make a checkpoint commit yourself after acceptance (or explicitly instruct the agent to commit only that phase).
5. For each subsequent phase, repeat step 4, using a fresh session if the context is crowded. The repository documents are the source of truth; chat history is not required.
6. Production cloud operations and OAuth credentials are owner-only. Phase 06 prepares and rehearses deployment; you explicitly approve each remote operation yourself. No paid plans, purchases or DNS changes are authorized by this kit.

## Phase gates

| Phase | Days (budget) | Deliverable | Review before continuing |
|---|---|---|---|
| 00 | 1 | Read-only plan and technical risks | Scope and trade-offs accepted |
| 01 | 1–2 | Scaffold + local Worker, D1 and auth feasibility | Runtime, migrations, auth proof |
| 02 | 3–4 | Real interactive, local-fixture design prototype | Mobile visual review; reject generic UI |
| 03 | 5–7 | Authenticated editor, draft, publish, share | Isolation, persistence, full author flow |
| 04 | 8–9 | Guest RSVP, event-day and thank-you states | Security, timezone and guest usability |
| 05 | 10–11 | Hardening, accessibility, independent review | Evidence-based release decision |
| 06 | 12 | Deployment rehearsal and owner runbook | Human-approved smoke test on free plan |
| 07 | 13–14 | Pilot feedback and decision | Continue, revise, or archive |

Days overlap intentionally for planning and feedback. If a gate fails, reduce scope or extend the experiment; never pretend the gate passed. No public sign-up until real OAuth readiness, abuse handling, and privacy/deletion gates pass. A local demo or restricted pilot can be a valid two-week result.

## Files

- `AGENTS.md` — permanent agent operating rules.
- `docs/PRODUCT.md` — scope, design direction, product requirements, validation.
- `docs/ARCHITECTURE.md` — stack, boundaries, schema, security, cost and deployment design.
- `docs/REVIEW.md` — test matrix, approval template, owner checklist.
- `docs/REFERENCES.md` — official technical references and limits checked when this plan was written.
- `prompts/00-start.md` through `07-pilot.md` — copy one at a time.

The agent creates `docs/DECISIONS.md`, `docs/STATUS.md` and `docs/EVIDENCE.md` during Phase 01. These are concise living records, not duplicated planning documents.
