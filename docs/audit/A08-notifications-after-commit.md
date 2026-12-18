---
id: A08
title: Notifications after commit
priority: medium
phase: 2
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices, fortify-development]
---
# A08 — Send verification mail only after commit

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A08.

`CreateUser` dispatches `Registered` inside a transaction. Inspect actual listeners and `UpdateUser` verification delivery. Avoid mail during open transactions, including a caller's outer transaction.

Use an explicit after-commit mechanism appropriate to the installed version. Preserve other event listeners and avoid duplicate delivery. Check failure handling for an already committed account and the existing resend path. Do not assume a global queue flag delays synchronous notifications.

- [ ] Exercise commit and rollback with notification fakes and real transaction boundaries; account for Pest's transaction wrapper.
- [ ] Successful creation and email change each notify once; rollback and unchanged email notify nobody.
- [ ] Report whether delivery is synchronous or queued and how a failed send can be retried.
