---
id: A06
title: Sensitive endpoint rate limiting
priority: high
phase: 1
agent: general
model: openai/gpt-6.1-terra
thinking: high
depends_on: []
parallel_safe: false
skills: [fortify-development, laravel-best-practices]
---
# A06 — Limit sensitive requests independently

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A06.

Inspect `routes/web.php`, `FortifyServiceProvider`, `config/auth.php` and effective middleware. Registration, recovery requests, reset submissions, account deletion and profile changes need deliberate budgets. Unprefixed numeric limits can share counters.

Define named, operation-specific limits based on authenticated ID or IP with normalised identity where useful. Document thresholds in the report. Preserve generic recovery messages, broker throttling, existing login and 2FA limits. Avoid exposing raw identifiers in keys or enabling account-wide lockouts.

- [ ] Feature tests exercise the last allowed request, first rejected request and recovery after expiry using controlled time.
- [ ] Show unrelated endpoints and users retain independent budgets; equivalent identifiers receive consistent treatment.
- [ ] Verify throttled requests do not mutate data or dispatch mail.
