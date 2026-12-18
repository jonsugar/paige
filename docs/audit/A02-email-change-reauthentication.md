---
id: A02
title: Email change reauthentication
priority: high
phase: 1
agent: general
model: openai/gpt-6.1-terra
thinking: high
depends_on: []
parallel_safe: false
skills: [fortify-development, inertia-react-development, wayfinder-development]
---
# A02 — Confirm identity before changing recovery email

Read `docs/audit/README.md` and follow its delegation, verification and reporting instructions for A02.

Inspect `UpdateUserRequest`, `UpdateUser`, `UserProfileController`, `routes/web.php` and `resources/js/pages/user-profile/edit.tsx`. An authenticated session alone can replace the recovery address.

Require server-side current-password validation only for a changed address. Expose the conditional input using the shared password component. Never persist or flash it; explicitly pass only name and email to the profile Action. Keep existing verification behaviour. Flag old-address alerts or pending-address workflows as separate product decisions.

- [ ] Feature tests prove missing or wrong confirmation leaves identity and verification intact and sends no mail.
- [ ] Correct confirmation changes the address, clears verification and requests verification once. Name-only edits need no password.
- [ ] Verify the form's conditional errors and password clearing in a browser.
