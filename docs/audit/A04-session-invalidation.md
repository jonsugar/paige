---
id: A04
title: Session invalidation
priority: high
phase: 1
agent: general
model: openai/gpt-6.2-sol
thinking: high
depends_on: [A03]
parallel_safe: false
skills: [fortify-development, laravel-best-practices]
---
# A04 — Revoke sessions after password changes

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A04.

Review `UpdateUserPassword`, `CreateUserPassword`, `bootstrap/app.php`, `config/session.php` and protected routes. A password write alone may leave existing sessions active.

Implement revocation with Laravel's authenticated-session facilities or equivalent compatible storage. Account for sessions established before middleware activation, remember cookies and 2FA. Preserve only the initiating session on a settings change; a recovery reset must revoke all prior sessions. Avoid global session deletion.

- [ ] Test two independent sessions with real session state before and after each operation; verify protected requests and remembered authentication.
- [ ] Prove failed changes preserve sessions and other users are unaffected.
- [ ] Explain deployment behaviour for pre-existing sessions and any backend assumptions.
