---
id: A05
title: Password reset token invalidation
priority: high
phase: 1
agent: general
model: openai/gpt-6.1-terra
thinking: high
depends_on: [A02]
parallel_safe: false
skills: [fortify-development, laravel-best-practices]
---
# A05 — Revoke stale recovery links

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A05.

Inspect `UpdateUser`, `DeleteUser`, `UpdateUserPassword`, `config/auth.php` and `routes/console.php`. Database recovery tokens follow email addresses and can outlive identity changes.

Use the configured password broker to revoke outstanding links on password changes, address changes and deletion. Capture the original identity before mutation and keep related database work atomic where possible. Schedule expired-token cleanup once if appropriate for the driver. Coordinate with A04's session handling.

- [ ] Issue real test tokens and prove each successful change invalidates old links, including address reuse after deletion or change.
- [ ] Failed validation and name-only edits preserve valid links. Fresh recovery still works.
- [ ] Verify cleanup scheduling and scope; never clear active tokens globally.
