---
id: A17
title: Typed Action inputs
priority: medium
phase: 4
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: [A07, A16]
parallel_safe: false
skills: [laravel-best-practices]
---
# A17 — Describe predictable Action inputs precisely

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A17.

Inspect the remaining `app/Actions` array parameters and all callers, especially user creation, updates and recovery. Derive required/optional keys and types from real validated inputs.

Follow `SendContactMessage`'s precise `@phpstan-param` alongside generic PHPDoc where appropriate. Replacing prescribed declarations or associative groups with typed objects conflicts with `.ai/rules/actions.md:30` and `.ai/rules/controllers.md:26`. Prefer the compatible approach. Keep genuinely dynamic metadata flexible. Avoid speculative DTOs, unsafe casts and assertions that hide bad caller types.

- [ ] Each predictable input has a checked shape and callers construct matching data. Sensitive arguments remain protected.
- [ ] Run affected Action/controller tests and PHPStan with no new ignores, baseline entries or weakened types.
