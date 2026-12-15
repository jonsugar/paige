<?php

declare(strict_types=1);

namespace App\Providers;

use App\Enums\DeveloperTool;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\DevCommands;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

final class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->registerDeveloperTooling();
    }

    public function boot(): void
    {
        $this->configureDefaults();
    }

    private function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(
            static fn (): ?Password => app()->isProduction()
                ? Password::min(12)
                    ->mixedCase()
                    ->letters()
                    ->numbers()
                    ->symbols()
                    ->uncompromised()
                : null,
        );
    }

    private function registerDeveloperTooling(): void
    {
        if (class_exists(DevCommands::class)) {
            DevCommands::except('server', 'logs');
            DeveloperTool::registerAll();
        }
    }
}
