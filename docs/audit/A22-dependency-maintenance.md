---
id: A22
title: Dependency maintenance
priority: low
phase: 4
agent: general
model: openai/gpt-6.1-terra
thinking: medium
depends_on: []
parallel_safe: true
skills: [laravel-best-practices]
---
# A22 — Make dependency maintenance predictable

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A22.

Inspect `composer.json` scripts, stability constraints, lockfiles and CI. Trace the abandoned `symplify/rule-doc-generator-contracts` dependency with `composer why`. Check current advisories separately from abandoned packages.

Move automatic `composer bump` and `npm-check-updates -u` out of the normal Composer update lifecycle into explicit, independently selectable maintenance commands. Preserve unrelated hooks. Evaluate stable resolution including `roave/security-advisories` without changing dependencies or lockfiles. Propose an audit policy that surfaces abandoned packages without concealing advisories.

- [ ] Verify script wiring and `composer validate`; report `composer audit --locked` and `bun audit` results separately.
- [ ] Explain any remaining upstream or stability blockers. Confirm no dependency versions or JS requirements changed. Do not run mutating upgrade commands.
