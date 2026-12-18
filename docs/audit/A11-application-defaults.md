---
id: A11
title: Application defaults
priority: medium
phase: 2
agent: general
model: openai/gpt-6-luna
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices]
---
# A11 — Give framework defaults a single owner

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A11.

Compare `AppServiceProvider::configureDefaults`, `config/essentials.php`, installed Essentials configurables and provider tests. Both layers configure immutable dates, destructive-command protection and password complexity with differing maximum lengths.

Determine effective behaviour by environment before editing. Keep password policy explicit in the app and disable duplicate settings. Delegate generic defaults only when equivalent. Avoid vendor edits, weaker production safeguards and unrelated configuration changes.

- [ ] Show one active owner for each default and explain the chosen password bounds.
- [ ] Verify production policy with fake external checks, immutable dates and destructive-command protection without running destructive commands. Confirm testing defaults still work.
