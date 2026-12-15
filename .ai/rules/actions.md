---
paths:
    - 'app/Actions/**'
---

# Actions

## Sensitive password parameters

Mark password parameters on Action methods with `#[SensitiveParameter]`.

## Reusable business Actions

Put business logic in reusable, composable Action classes under app/Actions. Name Actions after their operation without a suffix and expose a single `handle()` method for use from HTTP requests, jobs, commands, APIs, MCP requests, and other callers.

## Action dependencies and generation

Inject Action dependencies through constructor-promoted private properties; omit the constructor when no dependencies are required. Create Actions with `php artisan make:action "{name}" --no-interaction`; consult search-docs for API details.

## Transactional Action operations

Wrap complex operations involving multiple models in `DB::transaction()` within the Action; consult search-docs for API details.
