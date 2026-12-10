# The Living Invitation — coding agent handoff

Version 1.0 · 10 December 2026 · product codename, not a cleared trademark

A two-week, zero-budget validation project for ordinary consumers. This kit is a specification and review workflow, not an implemented or tested application. Start with one event category (weddings), a small set of distinctive designs, and a private creator pilot. Guest access is public by possession of the link. Add birthdays and other celebrations after evidence of demand.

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
