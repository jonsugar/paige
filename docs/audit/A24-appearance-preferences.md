---
id: A24
title: Appearance preferences
priority: low
phase: 2
agent: general
model: openai/gpt-6-luna
thinking: low
depends_on: []
parallel_safe: true
skills: [laravel-best-practices, pest-plugin-agent]
---
# A24 — Validate appearance preferences before rendering

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A24.

`HandleAppearance` shares an unencrypted cookie directly with `resources/views/app.blade.php`. Strictly accept `light`, `dark` and `system`; fall back to `system` otherwise. Use Laravel's JavaScript-safe encoding for the initial appearance value and preserve early dark-mode rendering.

- [ ] Extend `HandleAppearanceTest` for all supported values, missing and unexpected input.
- [ ] Verify rendered initial theme and no JavaScript errors with valid and malformed preferences. Keep unrelated styling unchanged.
