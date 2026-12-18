---
id: A09
title: Email validation
priority: medium
phase: 2
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices, fortify-development]
---
# A09 — Apply one account email policy

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A09.

Compare `CreateUserRequest`, `UpdateUserRequest`, `ValidEmail` and `tests/Unit/Rules/ValidEmailTest.php`. Registration uses an unanchored regex absent from profile edits. Audit login and recovery lookups for case-sensitive storage.

Use shared built-in validation where possible. Preserve deliberate restrictions and clarify ambiguous address formats before relaxing them. Apply consistent case handling and length bounds, keeping per-operation uniqueness rules. Leave contact addresses and existing stored data alone.

- [ ] Run the same representative address dataset against registration and profile edits, including subdomains, mixed case, malformed values, non-strings and length boundaries.
- [ ] Verify duplicate rejection, retaining one's own address, and login/recovery consistency.
- [ ] Explain any changed acceptance behaviour; preserve useful existing tests.
