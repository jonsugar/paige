<?php

declare(strict_types=1);

use App\Enums\DeveloperTool;
use Illuminate\Foundation\DevCommands;

it('registers configured tools that follow an unconfigured tool', function (): void {
    config()->set('tooling', [
        'browser-logs' => [
            'command' => 'tail -f storage/logs/browser.log',
            'display_name' => 'browser logs after missing tools',
        ],
        'redis-compatible' => [
            'command' => 'valkey-server',
            'display_name' => 'configured Redis-compatible server',
        ],
        's3-compatible' => [
            'command' => 'minio server ./mnt/minio',
            'display_name' => 'configured S3-compatible server',
        ],
    ]);

    DeveloperTool::registerAll();

    expect(array_column(DevCommands::commands(), 'name'))
        ->toContain(
            'browser logs after missing tools',
            'configured Redis-compatible server',
            'configured S3-compatible server',
        );
});

it('registers every configured artisan tool', function (): void {
    config()->set('tooling', [
        'queue' => [
            'command' => 'queue:work',
            'display_name' => 'configured queue',
        ],
        'laravel-logs' => [
            'command' => 'pail',
            'display_name' => 'configured Laravel logs',
        ],
        'browser-logs' => [
            'command' => 'tail -f storage/logs/browser.log',
            'display_name' => 'configured browser logs',
        ],
        'redis-compatible' => [
            'command' => 'valkey-server',
            'display_name' => 'configured Redis-compatible server',
        ],
        's3-compatible' => [
            'command' => 'minio server ./mnt/minio',
            'display_name' => 'configured S3-compatible server',
        ],
    ]);

    DeveloperTool::registerAll();

    expect(array_column(DevCommands::commands(), 'name'))
        ->toContain(
            'configured queue',
            'configured Laravel logs',
            'configured browser logs',
            'configured Redis-compatible server',
            'configured S3-compatible server',
        );
});
