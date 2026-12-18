---
id: A15
title: Unit and integration tests
priority: medium
phase: 3
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [testing-best-practices]
---
# A15 — Separate isolated tests from Laravel integration tests

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A15.

Inventory `tests/Unit`, `tests/Pest.php`, `phpunit.xml` and CI filters. Identify tests requiring Laravel, real models, facades or the database. Capture baseline test IDs/counts before moving anything.

Moving database-backed Action tests to `tests/Feature/Actions` conflicts with `.ai/rules/unit-actions.md:10`; removing Unit's database setup conflicts with `.ai/rules/tests.md:10`. Obtain approval first. Move tests intact, adapt namespace/discovery and scope shared setup to dependent suites. Preserve Browser setup and isolation safeguards.

- [ ] Prove isolated Unit tests run without Laravel boot or database access.
- [ ] Confirm moved tests exercise real effects, no tests disappeared or run twice, and suite/coverage checks still pass.
