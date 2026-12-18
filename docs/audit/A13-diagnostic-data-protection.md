---
id: A13
title: Diagnostic data protection
priority: medium
phase: 2
agent: general
model: openai/gpt-6.1-terra
thinking: high
depends_on: [A01]
parallel_safe: false
skills: [laravel-best-practices]
---
# A13 — Keep sensitive data out of diagnostics

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A13.

Inspect `config/telescope.php`, diagnostic registration, `.env.example` and `routes/console.php`. Default request masking does not cover all secrets, URLs, session data, responses, queued jobs or rendered mail.

Limit diagnostics to trusted environments. Mask current passwords, verification codes, recovery codes and tokens. Exclude sensitive routes or watchers where values appear in paths, mail, job payloads or responses. Protect contact correspondence. Schedule retention cleanup only when the package is available. Preserve A01's dev-free boot.

- [ ] Using synthetic markers in an isolated test, demonstrate sensitive values are absent from relevant recorded entries while safe diagnostics remain useful.
- [ ] Verify disabled environments, dashboard restrictions, pruning schedule and package-absent boot. Never inspect or print real user secrets.
