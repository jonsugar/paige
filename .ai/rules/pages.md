---
paths:
    - 'resources/js/pages/**'
---

# Pages

## Inertia Form submissions

Submit page forms with Inertia's Form component and spread the Wayfinder endpoint's `.form()` result. Use its render props for processing state and validation errors; consult search-docs for API details.

## Match Inertia page paths to controller resources

Use a singular kebab-case resource directory and the controller method name for each controller-rendered Inertia page. Match the React file path to the render name.

## Use the shared authentication and settings layouts

Wrap authentication screens in AuthLayout and supply a title and description. For settings pages, nest SettingsLayout inside AppLayout and pass breadcrumbs to AppLayout.

## Use the shared PasswordInput component

Use the shared PasswordInput component for current passwords, new passwords and password confirmation fields.
