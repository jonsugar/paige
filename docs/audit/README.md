# Paige audit — coordinator instructions

Coordinate the 26 findings from the 18 December 2026 Laravel audit. A01–A22 retain the report IDs. A23–A26 cover observations 9.1–9.4. This file is the progress record and shared context for every task.

**Start prompt:** “Read `docs/audit/README.md` as coordinator. Delegate the next eligible unchecked task, review the result, and record it.” Substitute an ID, phase, or “all outstanding tasks” to change scope. Pasting an individual task into a fresh session selects that task and starts the same coordinator workflow. Only an explicitly assigned worker implements changes.

## Model budget

Use the connected OpenAI account exclusively. Start the coordinator with `openai/gpt-6.1-terra#medium`. The absolute ceiling for every role, review, retry and fallback is **GPT-6.2 Sol Extra High** (`openai/gpt-6.2-sol#xhigh`). Before dispatch, verify the coordinator and worker settings against the installed OpenCode model catalog. If the coordinator is outside policy, stop and request a compliant session. A prompt cannot change the current session's model.

| Allowed model ID | Allowed `thinking` | Assignment |
|---|---|---|
| `openai/gpt-6-luna` | `low`, `medium` | Local changes with straightforward checks |
| `openai/gpt-6.1-terra` | `low`, `medium`, `high` | Framework integration, tests, policy and refactoring |
| `openai/gpt-6.2-sol` | `medium`, `high`, `xhigh` | Deployment and authentication across several components |

This is an allowlist. Reject other IDs, providers, implicit defaults, unrecognised variants and automatic escalation. Use each task's exact setting first. No initial task needs `xhigh`. If a model is unavailable or a harder problem remains after one focused correction, record the reason and request approval for a specific in-policy replacement. Never exceed the ceiling. Keep prompts short, reference files by path, send focused excerpts for corrections, and avoid repeating the whole audit or full logs.

## Coordinator workflow

1. Read the checklist, latest history and requested task header. Choose the first eligible unchecked item in checklist order within scope. `depends_on` lists hard prerequisites; checklist order expresses softer preferences. For a blocked prerequisite outside scope, report it. Do not silently expand scope. Skip completed work.
2. Inspect `git status` and identify pre-existing edits. Delegate **every** task to its own fresh `general` sub-agent via the subagent tool. Pass `agent` from YAML and set the tool's `model` argument to the literal concatenation `model#thinking` (for example `openai/gpt-6-luna#low`). Do not merely mention the model in the prompt. If delegation is unavailable, stop. The coordinator owns review and tracking; it never implements tasks itself.
3. Run sequentially in a shared checkout. `parallel_safe: true` only permits independent work in isolated worktrees with approval, disjoint files and no shared build, database or test state. Serialize integration and repository-wide checks. Never concurrently edit this README.
4. Use this dispatch prompt, substituting the selected values:

   > You are the assigned implementation worker for {id}. Read docs/audit/README.md, especially Worker instructions, and {task path}. Execute only that task. Do not delegate, edit coordination files, commit or push. Preserve existing work. Return the required completion report.

5. Wait for the completion event. Review the actual diff, acceptance evidence, rule conflicts and verification against the baseline. Send concrete corrections to the **same** worker session. If the finding no longer applies, require evidence of the current behaviour. If blocked, record the reason and continue only with independent in-scope tasks.
6. Only the coordinator checks a box, after all applicable criteria and checks pass or a verified `NOT_APPLICABLE` decision. Record actual model and effort, date, outcome and brief evidence or blocker in history. Leave `PARTIAL` and `BLOCKED` unchecked. At handoff report completed IDs, blockers and next eligible work. Resume from this file.

## Worker instructions

- The original baseline was Laravel 13.48, Fortify 1.45, Inertia Laravel 3.8, PHP 8.5 and Pest 5.4. Recheck installed versions, relevant files, tests and current business intent. The original 187 passing tests excluded Browser. PostgreSQL/Redis examples, SQLite/sync tests and the evolving database-backed deployment plan differ. Verify effective configuration without printing secrets. `docs/features/Plan.md` is context only.
- Follow `AGENTS.md`, the project rule index, applicable path rules and relevant skills. Use `laravel-best-practices` for PHP, `testing-best-practices` before tests, and any domain skills listed in the task. Use Boost documentation when available, otherwise inspect installed source. Read only the relevant material. Treat file references as starting points.
- **Rule conflicts:** the audit evaluated alternatives independently of `.ai/rules`. A recommendation does not waive a rule. Check cited lines against current text. Apply compatible portions. If a departure is needed, explain the exact file, line, trade-off and smallest exception to the coordinator; wait for explicit user approval. Never rewrite rules as part of these tasks. No conflict was identified unless stated in a task.
- Preserve unrelated edits and public contracts. No new dependencies, destructive operations, live mail, production changes, test deletion, commits or pushes without explicit permission. Stop for unresolved product decisions. If the finding is already resolved, provide evidence and avoid churn.
- Run targeted regression tests and relevant static checks. Use disposable services for integration tests. After PHP changes run `vendor/bin/pint --dirty --format agent`. For application, configuration, test or frontend changes run `composer run ai:ensure-quality` on the complete working tree as required by `.ai/rules/general.md:14–18`. It can rewrite files: coordinate exclusive access and safeguard unrelated work first. Review diffs, fix task-caused failures and rerun after changes. Report any outstanding failure, including command, check, file and cause; do not claim completion. Never suppress checks to pass.
- Return `COMPLETED`, `PARTIAL`, `BLOCKED` or `NOT_APPLICABLE`; include ID, files changed, concise summary, evidence for each checkbox, commands and results, conflicts, unresolved risks and follow-up. Do not edit this checklist or task files.

## Checklist

### Phase 1 — Deployment and account security

- [ ] [A01 — Production dependencies](A01-production-dependencies.md)
- [ ] [A02 — Email change reauthentication](A02-email-change-reauthentication.md)
- [ ] [A03 — Authentication safeguards](A03-authentication-safeguards.md)
- [ ] [A04 — Session invalidation](A04-session-invalidation.md)
- [ ] [A05 — Password reset token invalidation](A05-password-reset-token-invalidation.md)
- [ ] [A06 — Sensitive endpoint rate limiting](A06-sensitive-endpoint-rate-limiting.md)
- [ ] [A07 — Sensitive authentication arguments](A07-sensitive-authentication-arguments.md)

### Phase 2 — Reliability and data protection

- [ ] [A08 — Notifications after commit](A08-notifications-after-commit.md)
- [ ] [A09 — Email validation](A09-email-validation.md)
- [ ] [A10 — Mass assignment](A10-mass-assignment.md)
- [ ] [A11 — Application defaults](A11-application-defaults.md)
- [ ] [A12 — Queue configuration](A12-queue-configuration.md)
- [ ] [A13 — Diagnostic data protection](A13-diagnostic-data-protection.md)
- [ ] [A23 — Inertia shared data](A23-inertia-shared-data.md)
- [ ] [A24 — Appearance preferences](A24-appearance-preferences.md)
- [ ] [A25 — Production front door](A25-production-front-door.md)

### Phase 3 — Test confidence

- [ ] [A14 — Browser testing and CI](A14-browser-testing-and-ci.md)
- [ ] [A15 — Unit and integration tests](A15-unit-and-integration-tests.md)

### Phase 4 — Maintainability

- [ ] [A16 — Simplify Actions](A16-simplify-actions.md)
- [ ] [A17 — Typed Action inputs](A17-typed-action-inputs.md)
- [ ] [A18 — Routing and controllers](A18-routing-and-controllers.md)
- [ ] [A19 — Inline validation](A19-inline-validation.md)
- [ ] [A20 — Reversible migrations](A20-reversible-migrations.md)
- [ ] [A21 — Redundant code](A21-redundant-code.md)
- [ ] [A22 — Dependency maintenance](A22-dependency-maintenance.md)
- [ ] [A26 — Model PHPDoc](A26-model-phpdoc.md)

## Execution history

| Date | ID | Actual model#thinking | Outcome | Evidence or blocker |
|---|---|---|---|---|
