---
id: A21
title: Redundant code
priority: low
phase: 4
agent: general
model: openai/gpt-6-luna
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices]
---
# A21 — Remove proven redundancies

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A21.

Search references to `UpdateEmailVerificationRequest`, compare `HandleInertiaRequests::version` with its installed parent and inspect `User::casts()` against actual framework behaviour and tests. Remove only unused declarations or equivalent overrides. Keep hashing, verification dates, UUID semantics and all casts with observable effects.

Avoid blanket style changes. Propertyless `readonly` classes are required by `.ai/rules/actions.md:34` and `.ai/rules/controllers.md:30`; retain them unless separately authorised.

- [ ] Report evidence for each removal or retention, including indirect class references.
- [ ] Verify email verification, Inertia asset versioning, dates, serialisation and PHPStan. Preserve existing test cases.
