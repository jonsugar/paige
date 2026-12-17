<?php

declare(strict_types=1);

namespace App\Enums;

use Illuminate\Foundation\DevCommands;
use Illuminate\Support\Facades\Config;

enum DeveloperTool: string
{
    case Queue = 'queue';
    case LaravelLogs = 'laravel-logs';
    case BrowserLogs = 'browser-logs';
    // case RedisCompatible = 'redis-compatible';
    // case S3Compatible = 's3-compatible';

    public static function registerAll(): void
    {
        foreach (self::cases() as $tool) {
            $configKey = "tooling.{$tool->value}";
            if (! Config::has("{$configKey}.command")) {
                continue;
            }

            $command = config()->string("{$configKey}.command");
            $name = config()->string("{$configKey}.display_name");

            if (in_array($tool, [self::Queue, self::LaravelLogs], true)) {
                DevCommands::artisan(command: $command, name: $name);

                continue;
            }

            DevCommands::register(command: $command, name: $name);
        }
    }
}
