---
id: A03
title: Authentication safeguards
priority: high
phase: 1
agent: general
model: openai/gpt-6.2-sol
thinking: high
depends_on: []
parallel_safe: false
skills: [fortify-development, laravel-best-practices]
---
# A03 — Restore authentication safeguards

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A03.

Trace `CreateSessionRequest::validateCredentials`, `SessionController::store`, `FortifyServiceProvider`, `config/fortify.php` and effective login routes against installed `SessionGuard` and Fortify actions. Direct provider calls skip guard protections.

Use supported authentication mechanisms for timeboxed failure, rehashing, events and a single effective login limiter. Preserve intended redirects, remember preference, session rotation and the existing Inertia contract. Never establish authentication before required 2FA succeeds. Prefer keeping explicit routes; handing route ownership to Fortify may conflict with `.ai/rules/routes.md:10` and `.ai/rules/controllers.md:34`.

- [ ] Test unknown account and wrong password responses, failure events, lockout and reset of counters. Verify timeboxing via implementation evidence, avoiding flaky timing assertions.
- [ ] Test stale hash upgrade and ordinary success, including remember-me and session rotation.
- [ ] Exercise challenge, rejection and completion; verify guest status until successful completion and no duplicate routes or limiter hits.
