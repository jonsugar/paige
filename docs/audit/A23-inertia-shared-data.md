---
id: A23
title: Inertia shared data
priority: low
phase: 2
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices, inertia-react-development]
---
# A23 — Explicitly select shared user fields

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A23.

`HandleInertiaRequests::share` exposes the model at `auth.user`. Trace React consumers, shared types and `User` serialisation, including settings and two-factor screens. New model fields should stay private by default.

Define a minimal explicit projection using existing project conventions. Preserve the guest null value, expected types, date formatting and unrelated shared props. Keep model-level hidden protections.

- [ ] Assert the exact authenticated key set and guest response, including exclusion of a synthetic future attribute and sensitive credentials.
- [ ] Check middleware and representative page tests plus frontend types. Verify browser behaviour if UI code changes.
