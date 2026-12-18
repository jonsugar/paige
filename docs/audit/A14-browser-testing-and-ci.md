---
id: A14
title: Browser testing and CI
priority: medium
phase: 3
agent: general
model: openai/gpt-6.1-terra
thinking: high
depends_on: []
parallel_safe: false
skills: [testing-best-practices, pest-plugin-agent]
---
# A14 — Run browser and production-service checks in CI

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A14.

Inspect `phpunit.xml`, `tests/Pest.php`, `tests/Browser/WelcomeTest.php`, `composer.json` and `.github/workflows/`. CI installs Playwright but browser discovery is disabled.

Restore Browser bootstrapping and run it once in a separate CI stage. Keep the default PHP suite fast and preserve coverage requirements. Prioritise existing navigation and JS-only behaviour in contact, authentication/2FA and settings. Assert no JS errors. Add a focused, disposable PostgreSQL/Redis job for migrations, UUIDs, email uniqueness, cache limits and actual queue/commit semantics. Check effective drivers; avoid silently exercising SQLite/sync.

- [ ] Show browser discovery, passing interactions and failure screenshot collection; avoid duplicate runs.
- [ ] Demonstrate targeted service-backed checks and unchanged default suite/coverage selection.
- [ ] Report local results separately from CI evidence. Do not claim unrun jobs passed.
