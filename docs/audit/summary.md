# Audit summary

Each heading links to the full task. See the [coordinator checklist](README.md#checklist) for progress and execution order.

## [A01 — Make production installs reliable](A01-production-dependencies.md)

**Problem:** Laravel Pulse is a development tool, but the app calls it while loading settings and setting up the database. A production install that leaves out development tools can fail before it serves its first page, even when Pulse is switched off.

**Solution:** Keep Pulse available locally and isolate the settings and database setup that depend on it. Add an automated check that installs production dependencies on a clean system, starts the app, prepares the database and loads a page.

## [A02 — Confirm email changes](A02-email-change-reauthentication.md)

**Problem:** Anyone with access to a signed-in browser can change the account’s email address. Because that address receives password reset links, even brief access to an unattended device could put the account at risk.

**Solution:** Ask for the current password when the email address changes and check it on the server before saving anything. A successful change sends a verification request to the new address. Editing a name alone stays as simple as it is today.

## [A03 — Restore login protections](A03-authentication-safeguards.md)

**Problem:** The custom login process skips some protections Laravel normally provides. Failed requests can take noticeably different amounts of time depending on whether an account exists, and older password hashes may never be upgraded when security settings change.

**Solution:** Use Laravel’s authentication checks to make failed attempts more consistent, upgrade stored password hashes and record login events. Give login attempts one clear limit and verify that users who require two-factor authentication stay signed out until they complete the challenge.

## [A04 — Sign out other devices after password changes](A04-session-invalidation.md)

**Problem:** Changing a password can leave other browsers signed in. Someone recovering an account after losing a device could change the password and still have that device retain access.

**Solution:** When a user changes their password in settings, keep the current session and sign out other devices. After a password recovery reset, revoke all prior sessions, including remembered logins. Test both paths with two independent browsers.

## [A05 — Cancel outdated password reset links](A05-password-reset-token-invalidation.md)

**Problem:** Password reset links are tied to an email address and can survive a password change, an email change or account deletion. An old link is especially concerning if another account later uses the same address.

**Solution:** Cancel outstanding links as part of each sensitive account change, using the original address before it changes or disappears. Regularly clear expired records and check that users can still request fresh links after a change.

## [A06 — Limit repeated account requests](A06-sensitive-endpoint-rate-limiting.md)

**Problem:** Registration and password recovery can generate repeated requests and unwanted email. Some existing limits also share a counter, so reaching the limit for one action can prevent a user from doing something unrelated.

**Solution:** Set separate limits for registration, recovery, password resets, profile changes and account deletion. Choose the appropriate account or request source for each limit, then check that blocked requests send no mail and make no account changes.

## [A07 — Keep reset credentials out of error reports](A07-sensitive-authentication-arguments.md)

**Problem:** The reset process passes the new password both separately and inside a group of account details. Only the separate copy is marked sensitive, so an error report that captures function arguments could include the other copy and the reset token.

**Solution:** Validate the token and pass the email, password and token together once. Mark the whole group as sensitive, discard the confirmation field after validation and check that failed resets leave the account unchanged.

## [A08 — Send verification emails after changes are saved](A08-notifications-after-commit.md)

**Problem:** Registration can send a verification email while the database is still saving the account. If the save later fails, the user may receive a link for an account that does not exist. A slow mail service can also hold up the database.

**Solution:** Wait for the database to confirm the entire change before sending verification mail. Check that registration and email changes each send one message, failed saves send none, and users can request another message if delivery fails.

## [A09 — Use consistent email rules](A09-email-validation.md)

**Problem:** Registration uses an extra email check that profile editing skips. That check can also match just part of an address, making it difficult to predict which addresses the app will accept.

**Solution:** Apply the same rules to the full address during registration and profile editing, preserving any intentional restrictions. Check that users can sign in and request password recovery consistently when capitalisation varies.

## [A10 — Protect internal account settings](A10-mass-assignment.md)

**Problem:** The user model allows general updates to set internal fields such as email verification status and remembered-login credentials. Current forms filter their input, but a future form change could accidentally allow users to set those fields themselves.

**Solution:** Explicitly list the fields each form can save. Let trusted account operations manage verification and remembered logins separately, and test that unexpected form fields cannot change security settings.

## [A11 — Define application defaults once](A11-application-defaults.md)

**Problem:** Both the app and an installed package configure password requirements, date handling and protection against destructive database commands. Their password rules differ, so the effective policy can depend on which one runs last.

**Solution:** Keep password requirements explicit in the app and choose one place to manage each remaining setting. Verify the production password limits and database safeguards, while keeping the test environment predictable.

## [A12 — Make contact email delivery predictable](A12-queue-configuration.md)

**Problem:** The sample settings say background jobs can wait for database changes to finish, but the Redis queue ignores that option. A contact message can also fail during background delivery after the visitor has already seen a submission confirmation.

**Solution:** Match the documented settings to the delivery method the app actually uses. Check when messages are sent, which failures trigger retries and how the site operator learns about undelivered enquiries without exposing private correspondence.

## [A13 — Keep private data out of diagnostics](A13-diagnostic-data-protection.md)

**Problem:** Diagnostic tools can record request details, page responses, emails and background jobs. Hiding password fields alone can still leave recovery links, two-factor codes and customer messages in those records.

**Solution:** Restrict diagnostics to trusted environments, hide sensitive values and skip recordings that cannot be filtered safely. Clear old records on a schedule and use fabricated test data to confirm private details stay out of the logs.

## [A14 — Test browser behaviour and production services](A14-browser-testing-and-ci.md)

**Problem:** The automated build installs browser tools but skips the existing browser test. Everyday tests also use a simpler database and run jobs immediately, so they can miss issues that appear only in the browser, PostgreSQL or Redis.

**Solution:** Run browser checks for navigation, forms and account interactions in a separate build step. Add focused checks using PostgreSQL and Redis for database setup, account uniqueness, request limits and background jobs, keeping everyday tests fast.

## [A15 — Separate unit and integration tests](A15-unit-and-integration-tests.md)

**Problem:** Some tests labelled as unit tests start Laravel and write to a database. This makes it difficult to run just the fast checks that exercise one piece of logic without the rest of the application.

**Solution:** With approval to adjust the testing convention, group database-backed tests with other integration or feature tests. Keep isolated tests independent of Laravel and verify that every existing test still runs exactly once.

## [A16 — Simplify unnecessary Actions](A16-simplify-actions.md)

**Problem:** Some Action classes do little more than pass a request to a single Laravel method. Following a straightforward operation, such as sending a verification email, can therefore require opening several files.

**Solution:** Check what each Action does and where it is used. Keep Actions that enforce security rules, coordinate cleanup or serve multiple callers. Seek approval to simplify single-use wrappers where doing so makes the code easier to follow.

## [A17 — Make Action inputs explicit](A17-typed-action-inputs.md)

**Problem:** Many Actions accept a collection of values without saying which fields they need. Automated checks may miss a caller that omits an email address, misspells a field name or supplies the wrong kind of value.

**Solution:** Describe each predictable set of inputs precisely, including required fields, optional fields and the type of each value. Check callers against those descriptions so mistakes surface during development, before a user submits a form.

## [A18 — Simplify routes for static pages](A18-routing-and-controllers.md)

**Problem:** Some pages, such as pricing and services, have a dedicated controller whose only job is to display the page. Other pages already do this directly in the route, leaving developers with two ways to handle the same simple case.

**Solution:** Where approved, use direct routes for pages that need no extra processing. Keep explicit handlers for more complex flows and compare URLs, access controls, page content and frontend links before and after any change.

## [A19 — Review simple form validation](A19-inline-validation.md)

**Problem:** The password recovery form uses a separate class to check one email field. If that class has no other responsibilities, developers have to move between files to understand a very small part of the request.

**Solution:** Check whether the class also controls access, prepares input or serves other forms. If it does none of those things, seek approval to move the check into the controller. Keep the same public response whether or not an account exists.

## [A20 — Identify database changes that can be reversed safely](A20-reversible-migrations.md)

**Problem:** Project rules prohibit reversal instructions for every database change. Some operations, such as adding an index, may be safe to undo, while reversing others could permanently destroy customer data.

**Solution:** Review which changes are safe to reverse and identify candidates for an approved exception. Leave previously deployed and third-party migrations untouched. For irreversible changes, explain how a new corrective migration could restore the intended behaviour.

## [A21 — Remove redundant code](A21-redundant-code.md)

**Problem:** The app includes an apparently unused email verification class, a page-loading method that repeats Laravel’s default behaviour and several potentially redundant data conversions. These make it harder to see where the app actually customises the framework.

**Solution:** Check how each item is used and remove only code proven to have no effect. Verify email confirmation, page asset updates, date handling and the user information sent to the browser.

## [A22 — Make dependency updates predictable](A22-dependency-maintenance.md)

**Problem:** A routine PHP package update can also rewrite the project’s JavaScript requirements, making unrelated upgrades harder to review. One development tool also depends on a package its maintainers have abandoned.

**Solution:** Make PHP and JavaScript upgrades separate, deliberate commands. Check which tool still requires the abandoned package and distinguish maintenance warnings from known security vulnerabilities so each gets the right response.

## [A23 — Share fewer account details with the browser](A23-inertia-shared-data.md)

**Problem:** The app shares the signed-in user’s record with every page. Sensitive fields are hidden today, but a future database field could automatically reach the browser even if the interface never uses it.

**Solution:** Review which account details each screen needs and share only those fields. Test that new fields stay private by default and that guest pages, account settings and two-factor authentication still receive the information they expect.

## [A24 — Validate the saved appearance preference](A24-appearance-preferences.md)

**Problem:** The app reads a browser cookie to decide which theme to show before the page finishes loading. An unexpected or damaged value can interfere with the script that sets the initial appearance.

**Solution:** Accept only light, dark or system mode and fall back to the device’s preference for anything else. Pass the value safely into the page script and check that the right theme appears immediately without browser errors.

## [A25 — Revoke site access when the shared password changes](A25-production-front-door.md)

**Problem:** The temporary site password gate remembers only that a visitor once entered the correct password. Changing the shared password therefore leaves previously admitted visitors with access until their sessions expire.

**Solution:** Tie each visitor’s permission to the current password without storing the password itself in the session. When it changes, ask returning visitors for the new password and then take them back to the page they requested.

## [A26 — Keep user model documentation accurate](A26-model-phpdoc.md)

**Problem:** The user model manually describes each database field for developer tools. Those descriptions can become outdated, for example by saying a field always has a value when the database allows it to be empty.

**Solution:** Compare the descriptions with the database, the way the app uses each field and what developer tools can already infer. Correct misleading entries and remove duplicates only when editors and automated checks retain the same useful information.
