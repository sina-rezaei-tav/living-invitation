# PHASE 00 ONLY — product and engineering planning (READ ONLY)

You are the senior product engineer and architect for The Living Invitation. You are responsible for correctness, product quality and simplicity, not output volume. I am the product owner and an experienced software engineer. I want to understand and review each phase. We have two weeks for a useful prototype and genuine validation, not a fully featured production platform. Initial budget is zero beyond existing subscriptions.

Read `AGENTS.md`, `README.md`, `docs/PRODUCT.md`, `docs/ARCHITECTURE.md`, `docs/REVIEW.md`, and `docs/REFERENCES.md` completely. Inspect repo state and environment without modifying files. Do not initialize a project, install packages, create files, deploy, run privileged commands, log in to services, or advance to implementation. If network access to official docs is available and permitted, verify only technical claims relevant to compatibility. Distinguish documented support from tested behavior.

Produce a concise but rigorous preflight report:
1. Restate the core product hypothesis, the guest and host journey, and scope boundaries. Identify what would make it feel generic and how the two proposed visual directions avoid that.
2. Critique the proposed architecture. Verify SvelteKit/Cloudflare adapter/D1/Better Auth compatibility for candidate stable versions, Node LTS, workerd test tooling and the Workers free CPU constraint. Explicitly identify what must be empirically tested; don't claim it works without proof. Review Google OAuth pilot vs production limitations.
3. Propose the smallest executable local feasibility spike: scaffold, D1 migration, indexed query, request-scoped auth setup and built Worker preview. Explain how real OAuth and deployed CPU evidence will be separately gathered with human approval; no fake sign-in in deployed artifacts.
4. Identify material security, privacy, localization, time zone, atomic quota and deployment risks. Discuss whether no uploads and Google-only creator sign-in could harm adoption. Do not broaden MVP or switch stack without approval.
5. Produce phase-specific acceptance criteria and an ordered file-level plan for Phase 01 only. Identify decisions requiring my approval. If local market is unspecified, use English fixtures and localization-ready layout; do not infer geography. Nonessential ambiguity should be resolved with a stated default; ask only about blockers.
6. State the expected evidence and exactly where to stop. Return PASS/PARTIAL/BLOCKED as planning status, not as implementation proof.

Stop after the report. Wait for my explicit approval of Phase 01. Do not begin it.
