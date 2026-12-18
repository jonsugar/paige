---
id: A12
title: Queue configuration
priority: medium
phase: 2
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices]
---
# A12 — Align queue settings and contact delivery guarantees

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A12.

Compare `.env.example`'s `REDIS_QUEUE_AFTER_COMMIT` with `config/queue.php:75`. Inspect `SendContactMessage`, `ContactMessageMail`, `ContactMessageController` and current delivery plans. A submission exception handler cannot observe later worker failures.

Wire supported settings through config or remove obsolete example settings. Verify the intended database/Redis defaults. If mail remains queued, check bounded retry/backoff and terminal failure reporting without logging message contents. If deferred, assess its actual failure path. Do not change delivery architecture or store enquiries without approval.

- [ ] Demonstrate effective settings for defaults and overrides, including cached config in isolation.
- [ ] Test submission success and dispatch failure; verify how later failures reach operators without real mail.
- [ ] Report delivery guarantees and any operational monitoring work outside the repo.
