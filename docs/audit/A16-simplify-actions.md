---
id: A16
title: Simplify Actions
priority: medium
phase: 4
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices, testing-best-practices]
---
# A16 — Review single-call Actions

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A16.

Trace callers and tests for `CreateUserEmailResetNotification`, `CreateUserEmailVerificationNotification`, `DeleteUser` and `SendContactMessage`. Earlier work may have added important cleanup or delivery policies.

Keep reusable operations and policy boundaries. Consider inlining only a single-use framework delegation with no independent responsibility. Check `.ai/rules/actions.md:14` and `.ai/rules/controllers.md:22` before moving logic; request an exception where needed. Preserve meaningful test coverage and secure approval for any test removal.

- [ ] Record a concise keep/inline reason for each candidate. If all are justified, return evidence and avoid churn.
- [ ] Verify affected callers, notification counts, non-disclosing recovery response, cleanup and delivery tests. No stale imports or obsolete bindings remain.
