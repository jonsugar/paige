# Laravel Starter Kit React

A Laravel 13 starter application with an Inertia.js 3 and React 19 interface. It includes account workflows, two-factor authentication, appearance settings, local diagnostics, and development quality checks.

The welcome page and dashboard are starter screens. The repository does not define a product-specific business domain beyond user accounts.

## Stack

| Area               | Technology                                                                                                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend            | PHP 8.5+, [Laravel 13](https://laravel.com/docs/13.x), and Laravel Fortify                                                                                       |
| Frontend           | [Inertia.js 3](https://inertiajs.com/), [React 19](https://react.dev/), TypeScript 7, and [Tailwind CSS 4](https://tailwindcss.com/docs/installation/using-vite) |
| Routes             | Laravel Wayfinder generates TypeScript helpers for Laravel routes and controller actions                                                                         |
| Build tools        | Bun, Node.js 24, Vite 8, and Vite Plus                                                                                                                           |
| Tests and analysis | Pest 5, Playwright, PHPStan/Larastan, Rector, Pint, and Vite Plus checks                                                                                         |

## Included workflows

- Account registration, sign in, sign out, email verification, password reset, and password changes.
- Profile updates and account deletion.
- Two-factor setup, login challenges, and recovery codes through Laravel Fortify.
- Light, dark, and system appearance settings.
- A dashboard that requires an authenticated user with a verified email address.
- Laravel Debugbar, Telescope, and Pulse for local diagnostics. The sample environment enables these tools.

Reusable account operations live in [Actions](app/Actions/). Controllers and validation live in [app/Http](app/Http/). Laravel routes are in [routes/web.php](routes/web.php). Inertia pages and shared React components live in [resources/js](resources/js/).

## Requirements

- [PHP 8.5 or later](https://www.php.net/supported-versions.php), with the PHP extensions required by Composer and the selected database and Redis drivers.
- [Composer 2](https://getcomposer.org/download/).
- [Bun](https://bun.sh/docs/installation) and [Node.js 24](https://nodejs.org/en/download) for frontend tooling.
- [PostgreSQL](https://www.postgresql.org/download/) and [Redis](https://redis.io/docs/latest/get-started/) for the defaults in `.env.example`.

You can use other database, cache, and queue drivers supported by Laravel. Set the matching values in `.env` before you run setup.

## Setup

Run these commands from the repository root. To set local values before setup, create `.env` from the example if the file does not already exist:

```bash
cp .env.example .env
```

Update `APP_URL` and the database, Redis, and mail settings in `.env` for your local services. The sample configures PostgreSQL, Redis, database sessions, and SMTP at `127.0.0.1:1025`. `composer setup` runs the migrations, so the configured database must be available before setup.

The setup script installs PHP and Bun dependencies, creates an application key, runs migrations, builds the frontend, and installs Playwright browsers.

```bash
composer setup
```

Start the application and its development tools:

```bash
composer dev
```

This command starts the Laravel server, queue worker, Pail log viewer, and Vite development server. Open the URL set by `APP_URL`. The sample value is `http://laravel-starter-react.test`.

## Environment configuration

The table lists the main local settings from [`.env.example`](.env.example). That file contains the full set of example values, including filesystem, logging, and local tooling settings.

| Purpose               | Sample settings                                                                                                                   | Notes                                                                            |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Application           | `APP_NAME=laravel-starter-react`, `APP_URL=http://laravel-starter-react.test`, `APP_ENV=local`, `APP_DEBUG=true`                  | Change `APP_URL` to match your local host.                                       |
| Database and sessions | `DB_CONNECTION=pgsql`, `DB_DATABASE=laravel-starter-react`, `SESSION_DRIVER=database`                                             | Set `DB_HOST`, `DB_USERNAME`, and `DB_PASSWORD` for your PostgreSQL server.      |
| Cache and queue       | `CACHE_STORE=redis`, `QUEUE_CONNECTION=redis`, `REDIS_CLIENT=phpredis`, `REDIS_HOST=127.0.0.1`, `REDIS_PORT=6379`                 | Start Redis or choose other supported drivers.                                   |
| Mail                  | `MAIL_MAILER=smtp`, `MAIL_HOST=127.0.0.1`, `MAIL_PORT=1025`, `MAIL_FROM_ADDRESS="hello@example.com"`                              | Configure a local SMTP service to test verification and password reset messages. |
| Diagnostics           | `TELESCOPE_ENABLED=true`, `TELESCOPE_PATH=o11y/telescope`, `DEBUGBAR_ENABLED=true`, `PULSE_ENABLED=true`, `PULSE_PATH=o11y/pulse` | These are sample local settings. Change the flags and paths as needed.           |

The `TOOLING_*` variables set local developer commands and labels. Adjust command paths for your local setup before you use those tools.

### Observability

#### Laravel Telescope

```ini
# Optional. true or false. Can be deleted if Telescope is not required.
TELESCOPE_ENABLED=true
# Optional. Default: telescope.
TELESCOPE_PATH=o11y/telescope
```

#### Laravel Telescope

```ini
# Optional. true or false. Can be deleted if Pulse is not required.
PULSE_ENABLED=true
# Optional. Default: pulse.
PULSE_PATH=o11y/pulse
```

## Development commands

| Command                     | Purpose                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `composer setup`            | Installs dependencies, creates `.env` when needed, generates the app key, migrates the database, builds the frontend, and installs Playwright browsers. |
| `composer dev`              | Starts the Laravel server, queue worker, Pail, and Vite development server.                                                                             |
| `composer javascript:build` | Generates Wayfinder helpers and builds the frontend.                                                                                                    |
| `bun run dev`               | Starts the Vite Plus development server by itself.                                                                                                      |
| `bun run build`             | Builds the frontend.                                                                                                                                    |
| `bun run check`             | Runs Vite Plus frontend checks.                                                                                                                         |
| `bun run types:check`       | Runs the TypeScript compiler without emitting files.                                                                                                    |
| `composer lint:check`       | Checks PHP formatting, runs Rector in dry run mode, checks PHP types, and checks the frontend.                                                          |
| `composer lint`             | Runs PHP formatting and Rector, checks PHP types, and applies frontend fixes. This command can change files.                                            |

## Tests and CI

Run the full project test and quality command with:

```bash
composer test
```

This command clears the configuration cache, checks lint rules, requires at least 100% type coverage, runs the Pest suite, and enforces exactly 100% code coverage. Tests are organized under [tests/Feature](tests/Feature/), [tests/Unit](tests/Unit/), and [tests/Browser](tests/Browser/). Browser tests use Playwright.

Tests use an in-memory SQLite database, an array cache, and a synchronous queue. They disable Telescope and Pulse. The test environment does not check the PostgreSQL and Redis settings in `.env.example`.

GitHub Actions runs [`.github/workflows/tests.yml`](.github/workflows/tests.yml) on pushes to `main` and on pull requests. The workflow uses PHP 8.5, Bun, Node.js 24, and SQLite. It runs `composer ci:setup` and `composer ci:check`.

## Project layout

| Path                                                                                                | Contents                                          |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [`app/Actions/`](app/Actions/)                                                                      | Reusable account operations.                      |
| [`app/Http/Controllers/`](app/Http/Controllers/)                                                    | HTTP request flows.                               |
| [`app/Http/Requests/`](app/Http/Requests/)                                                          | Request validation.                               |
| [`routes/web.php`](routes/web.php)                                                                  | Application web routes and middleware boundaries. |
| [`resources/js/pages/`](resources/js/pages/)                                                        | Inertia React pages.                              |
| [`resources/js/components/`](resources/js/components/)                                              | Shared React UI components.                       |
| [`resources/js/routes/`](resources/js/routes/) and [`resources/js/actions/`](resources/js/actions/) | Generated Wayfinder route and controller helpers. |
| [`database/migrations/`](database/migrations/)                                                      | User, framework, and diagnostics tables.          |
| [`tests/`](tests/)                                                                                  | Pest unit, feature, and browser tests.            |

For repository conventions, read [`AGENTS.md`](AGENTS.md) and the [project rules index](.ai/rules/index.md) and [`.github/skills/`](.github/skills/).
