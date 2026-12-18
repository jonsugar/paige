---
id: A01
title: Production dependencies
priority: critical
phase: 1
agent: general
model: openai/gpt-6.2-sol
thinking: high
depends_on: []
parallel_safe: false
skills: [laravel-best-practices, pulse-development]
---
# A01 — Make clean production installs bootable

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A01.

Pulse is dev-only, yet `config/pulse.php:156` calls `Pulse::defaultVendorCacheKeys()` and `database/migrations/2026_07_06_112959_create_pulse_tables.php:11` extends `PulseMigration`. Disabling recording alone cannot resolve missing classes.

Inspect `composer.json`, package discovery, config loading and migration discovery. Keep diagnostics dev-only per the feature plan. Isolate optional config and migrations without losing existing migration history or editing vendor files. Check Telescope too. If modifying published migrations is unavoidable, stop for `.ai/rules/migrations.md:10` approval.

Add a production smoke job to the existing CI workflow using a clean disposable checkout and empty test database. Never remove dev packages from the working checkout.

- [ ] `composer install --no-dev --optimize-autoloader`, uncached boot, config and route caching, migration and a basic HTTP response succeed without dev packages.
- [ ] Repeat migration is safe; local diagnostic tools still boot with dev dependencies.
- [ ] Report actual smoke results and any CI-only checks still outstanding.
