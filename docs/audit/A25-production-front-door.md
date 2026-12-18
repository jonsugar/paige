---
id: A25
title: Production front door
priority: medium
phase: 2
agent: general
model: openai/gpt-6.1-terra
thinking: high
depends_on: []
parallel_safe: false
skills: [laravel-best-practices, testing-best-practices]
---
# A25 — Revoke site access on password rotation

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A25.

`EnsureSiteAccess` and `SiteAccessController` persist a Boolean grant that survives password changes. Inspect `config/app.php` and `SiteAccessControllerTest`.

Bind grants to the current secret using a purpose-specific keyed fingerprint and constant-time comparison, or an equivalent rotation-safe design. Never put the password or an unkeyed password digest in session data, logs or responses. Reject stale Boolean grants. Preserve session regeneration, rate limiting, intended redirects, disabled/local behaviour and production failure when misconfigured.

- [ ] With synthetic test config, prove an existing grant survives unchanged configuration, fails after rotation and can be renewed. Reject legacy or malformed grants safely.
- [ ] Test missing configuration, wrong password and bypass conditions. Explain rollout with cached configuration; do not rotate real secrets.
