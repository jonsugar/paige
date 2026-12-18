---
id: A19
title: Inline validation
priority: low
phase: 4
agent: general
model: openai/gpt-6-luna
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices]
---
# A19 — Evaluate one trivial Form Request

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A19.

Review `CreateUserEmailResetNotificationRequest` and its controller. Verify the request is single-use and has no authorisation, preparation, custom messages, reusable policy or other responsibilities. Leave complex requests alone.

Inline validation conflicts with `.ai/rules/http.md:10`. Seek approval before changing it. If justified, use the validated email only, preserve existing responses and remove unused references. `.ai/rules/requests.md:10` still applies to retained requests. If the abstraction earns its place, report why.

- [ ] Compare missing, malformed, registered and unknown email cases, including notification behaviour and identical public recovery status.
- [ ] Confirm no unrelated requests changed and affected tests pass.
