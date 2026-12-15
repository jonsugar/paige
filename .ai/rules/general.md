---
paths:
    - '**'
---

# General

## Name active skills and MCP tools

Explicitly name the skills and MCP tools you use in user-facing updates.

## Complete working-tree quality gate

Before the final user update for changes to application code, tests, configuration, or frontend code, run `composer run ai:ensure-quality` against the complete working tree. Review every failure, fix failures caused by the task, and rerun after any code modifications until the command succeeds without further changes.

## Quality failures and completion

Do not modify unrelated quality failures without user authorization or assume a failure is unrelated because the task did not change the file. Report each unresolved failure with the command, test or check name, affected file, and known cause; state that it needs user review and blocks task completion.
