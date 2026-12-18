---
id: A20
title: Reversible migrations
priority: low
phase: 4
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: false
skills: [laravel-best-practices]
---
# A20 — Assess safe migration reversibility

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A20.

Classify `database/migrations` by ownership, deployment history and data-loss risk. Review schema operations and available history; treat unknown deployment status as immutable. Do not retrofit published or deployed migrations, drop populated structures, or create a dummy migration.

`.ai/rules/migrations.md:10` prohibits project-owned `down()` methods. Report a proposed exception for safe reversals, retaining forward fixes for irreversible changes. Only implement a demonstrably safe reversal on an eligible unshared migration with explicit approval.

- [ ] Report eligible changes, evidence and forward recovery guidance for irreversible operations. If none qualify, return `NOT_APPLICABLE` with the inventory.
- [ ] For any approved change, verify up/down/up and preservation of unrelated data on an empty disposable database with synthetic fixtures and authorised commands only.
