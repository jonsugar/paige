---
paths:
    - 'app/Http/Controllers/**'
---

# Controllers

## Typed scalar request input

Read scalar request input with typed request getters. Extract strings with `$request->string(...)->value()`.

## Authenticated user injection

Inject the authenticated user into controller methods with `#[CurrentUser] User $user`.

## Controller Action injection

Inject Action dependencies into the controller methods that call them.

## Delegate business logic to Actions

Put business logic in reusable, composable Action classes under app/Actions and call their `handle()` method from controllers.
