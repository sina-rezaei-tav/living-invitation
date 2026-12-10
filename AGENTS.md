# AGENTS.md — permanent engineering contract

## Mission and authority
Build a beautiful, useful, free invitation product for ordinary people. Prefer the smallest real vertical slice that validates the product. Product scope and architectural constraints live in `docs/PRODUCT.md` and `docs/ARCHITECTURE.md`. `docs/REVIEW.md` defines gates. Read those files and existing status/evidence/decisions before working. A phase prompt authorizes only that phase. Stop at its gate. Never advance based on your own approval. If instructions conflict, report the conflict and stop before the disputed action.

## Operating method
- Inspect the repository, current branch, dirty diff and lockfile before modifying anything. Do not discard owner changes or overwrite unrelated files. No reset, force push, destructive cleanup, production credentials, live migration, deployment or remote resource creation without separate human approval. No shell escalation, cloud login, analytics service, paid service or billing changes. Package install/network access only under the user's sandbox approval mechanism.
- Start each phase with the scope, acceptance criteria, expected files and test plan. For consequential logic, write a failing test or demonstrable reproduction first, implement minimally, then refactor. For visual work, design against explicit art direction and browser screenshots rather than pretending a snapshot tests beauty.
- Keep changes small, coherent and reviewable. Use strict TypeScript; no `any`, unjustified assertions, disabled lint, skipped tests, catch-all swallowing, fake data in production, hidden debug endpoints, or placeholders masquerading as features. Never claim a test, screenshot, manual check or deployed verification you did not perform.
- Use documented APIs for the exact installed versions. Pin a compatible stable stack and commit the lockfile. Do not blindly use latest, preview versions, untrusted templates, or unreviewed transitive dependencies. Do not add a dependency if platform APIs suffice. Explain additions that affect runtime, security or licensing.
- Don't create a generic enterprise framework, global stores, unnecessary service/repository classes, microservices, event buses, schema duplication, generic CRUD layers, or abstract factories. Introduce a boundary because it isolates a real rule or I/O, not because it looks architecturally impressive.
- Domain code is pure, framework-independent and testable. Route handlers own HTTP translation, not business policy. Server-only infrastructure never enters browser bundles. Validate every untrusted write server-side; derive actor identity server-side. Do not trust client-side role checks, clocks or IDs. Treat user input and URLs as hostile.
- Design: no generic gradient SaaS landing page, glassmorphism, gratuitous shadows, identical template layouts with recoloring, fake testimonials, mock counts, filler copy, emoji-as-interface, or unnecessary animation. Use intentional typography, composition, spacing, responsive behavior and editorial copy. Respect reduced motion, keyboard navigation, focus, contrast and low-end devices. Use original or redistributable assets with provenance.
- Do not silently relax requirements or move hard problems to TODOs. Mark incomplete work as PARTIAL/BLOCKED and explain impact. A local fixture is not a production feature. Avoid unrelated refactors and noisy generated documentation. Remove dead code, unused dependencies and debug UI.

## Required gate response (then STOP)
1. Phase identifier; status PASS / PARTIAL / BLOCKED; explicitly state that the next phase is not started.
2. What works, what does not, and any assumption/decision made without owner guidance.
3. Actual changed files grouped by responsibility, and concise explanation of why; summarize `git diff --stat` and flag review-critical hunks.
4. Exact commands actually executed with exit codes and test counts where applicable; failure details; separate unexecuted/manual checks. Link local evidence paths and include visual screenshot paths for UI changes.
5. Security/data/cost implications and remaining risks, including known deviations.
6. Specific human review instructions (commands, routes, sample fixture, expected behavior), 3–6 high-value checks, and proposed next gate. Do not commit unless specifically authorized.

Update `docs/STATUS.md` (current phase, open gate, next approved action, known limitations), `docs/DECISIONS.md` (only material decisions: date, choice, alternatives, rationale, reversal trigger), and `docs/EVIDENCE.md` (actual commands/results, screenshot paths, commit/revision if known) in implementation phases. Keep them short. No secrets, real guest data, or sensitive tokens in docs/screenshots/logs.
