---
id: A07
title: Sensitive authentication arguments
priority: high
phase: 1
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [fortify-development, laravel-best-practices]
---
# A07 — Protect the complete password reset input

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A07.

`UserPasswordController::store` passes the password twice to `CreateUserPassword::handle`. Only one parameter is sensitive. Review `CreateUserPasswordRequest` and all callers.

Validate a string token. Pass a single `#[SensitiveParameter]` array of validated email, token and password. Keep confirmation at validation only. Use the broker callback's password and the narrowest verified return type. Preserve token consumption, event and session behaviour.

For `.ai/rules/actions.md:30` and `.ai/rules/controllers.md:26`, keep generic PHPDoc plus a precise `@phpstan-param` as in `SendContactMessage` unless an exception is approved.

- [ ] Cover successful reset, malformed token, expired/invalid token and confirmation mismatch; failed attempts leave credentials intact.
- [ ] Verify parameter redaction without printing secrets; remove duplicate arguments from tests and callers.
