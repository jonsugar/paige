# Changelog

All notable changes to this project will be documented in this file.

This changelog follows the Keep a Changelog format. Entries are grouped as
features (Added), fixes (Fixed), and refactors, documentation, or chores (Changed).

## [Unreleased]

This initial changelog covers all 32 commits from `3fda860` through `c7172ff`,
inclusive. The repository has no release tags.

### Added

#### Features

- Establish the Laravel and React starter application, including authentication, account settings, frontend components, and development tooling. (`3fda860`)
- Add Laravel Telescope and Laravel Ray for local debugging. (`189dea2`)
- Add the parallel branch's Laravel Telescope and Laravel Ray integration for local debugging. (`945bc10`)
- Integrate Laravel Pulse with observability configuration and database migrations. (`b3dafad`)
- Add Laravel Debugbar, update observability configuration, and cover Pulse cache serialization. (`a7c0555`)
- Add Pulse and Telescope links to the user menu, share tooling availability through Inertia middleware, and expand coverage. (`85613bd`)
- Add Spatie Laravel Data and Laravel TypeScript Transformer, including transformer registration and configuration. (`22e3afb`)

### Changed

#### Refactors

- Rework Telescope integration, remove the local-only service provider, and update provider registration and configuration. (`aa30c28`)
- Refine application configuration, add PHP attribute annotations, and align test formatting with project standards. (`d3656b0`)
- Simplify configuration with shorter class imports. (`0c982fc`)
- Centralize developer tool registration and add focused coverage for the tool registry and service provider. (`96891df`)

#### Documentation

- Restructure the Inertia React skill documentation with forms, navigation, pitfalls, and v3 feature references, and track configuration rules. (`c5d176f`)
- Consolidate Inertia React skill documentation and remove outdated reference files and the backup. (`f25ad4e`)
- Overhaul the README with project details, setup commands, environment options, and tooling guidance. (`3a7e8a8`)
- Expand the README with observability guidance and environment variable examples. (`237148f`)
- Consolidate project conventions into shared rules with an index for actions, controllers, migrations, pages, and tests. (`d94d11c`)

#### Chores

- Remove deprecated configuration files and unused documentation. (`24c355f`)
- Refresh Composer dependencies and require the PDO extension. (`1baa6be`)
- Update Inertia React, the Inertia Vite plugin, and Lucide React dependencies. (`c8107e5`)
- Configure Mailpit for development email. (`aa2b546`)
- Merge the remote main branch and resolve the local-only service provider conflict. (`0ee3a76`)
- Restructure the example environment file, add missing configuration options, and update defaults. (`445e31e`)
- Remove unused example environment options and refine section headings. (`cb29dbd`)
- Refresh Radix UI dependencies and the Bun lockfile. (`ff8d2de`)
- Upgrade Vite+ and Pest tooling, align CI and quality configuration, refresh development skills, and apply formatting and lint updates. (`4552bf6`)
- Remove outdated configuration and rules, and refine agent guidance and skill documentation. (`9316136`)
- Refine Vite+ tooling configuration and remove redundant lint configuration. (`c2f9ae3`)
- Organize Pest configuration and adopt lazy database refresh for tests. (`4cdcb20`)
- Add the Composer `ai:ensure-quality` script. (`a89eece`)
- Improve developer tooling configuration, add production safeguards, and update example environment settings. (`eee58b4`)
- Refresh Composer and Bun dependencies, migrate Vite to the Vite+ 1 alias, align the CI setup action, and ignore tooling test artifacts. (`c9ccd6a`)
- Refresh Composer and Bun dependencies and lockfiles, improve README table layout, and ignore the local dependency update plan. (`c7172ff`)
