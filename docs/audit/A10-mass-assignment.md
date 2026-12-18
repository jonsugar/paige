---
id: A10
title: Mass assignment
priority: medium
phase: 2
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: [A05]
parallel_safe: false
skills: [laravel-best-practices, fortify-development]
---
# A10 — Restrict mass assignment of user security state

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A10.

Inspect `app/Models/User.php`, `UserController::store`, user Actions and all callers writing `email_verified_at` or `remember_token`. These fields are currently fillable.

Allow-list intended registration and profile fields explicitly. Remove internal security state from general mass assignment. Write it through trusted model methods or explicit assignments within existing atomic operations. Keep password hashing and verification flows intact. Avoid global unguarding.

- [ ] Tests show extra submitted fields cannot alter verification, remember tokens or 2FA state.
- [ ] Confirm legitimate verification, email changes, resets, password hashing and remember-token rotation still persist under strict mode.
