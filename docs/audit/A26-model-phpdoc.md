---
id: A26
title: Model PHPDoc
priority: low
phase: 4
agent: general
model: openai/gpt-6-luna
thinking: low
depends_on: [A21]
parallel_safe: false
skills: [laravel-best-practices]
---
# A26 — Retain only useful model annotations

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A26.

Review `app/Models/User.php` after cast cleanup. Compare property annotations against the users migration, casts, actual writes and installed Larastan inference. Check nullability, UUIDs, immutable timestamps and whether read-only declarations are accurate.

Correct inaccurate annotations and remove redundancy only where useful type information survives. Preserve IDE-relevant or computed properties. Do not change runtime behaviour or introduce generators.

- [ ] Compare PHPStan and type coverage before and after without suppressions. Run model tests if changed.
- [ ] Report which annotations remain necessary. If no safe change is justified, provide the evidence.
