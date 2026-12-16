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

## Pass Action input as associative arrays

Pass groups of user attributes or credentials to Actions as associative arrays. Document each array parameter as `array<string, mixed>`.

## Declare Actions and controllers as readonly classes

Declare Actions and controllers as `readonly` classes, even when they have no properties.

## Map explicit routes to resource controller methods

Group endpoints by resource in standalone controllers. Map each HTTP verb and URI explicitly to a standard resource method, even for a single operation.

## Match Inertia page paths to controller resources

Use a singular kebab-case resource directory and the controller method name for each controller-rendered Inertia page. Match the React file path to the render name.
