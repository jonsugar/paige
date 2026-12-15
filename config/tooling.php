<?php

declare(strict_types=1);

$redisCommand = env('TOOLING_REDIS_COMPATIBLE_COMMAND');
$s3Command = env('TOOLING_S3_COMPATIBLE_COMMAND');
$queueCommand = env('TOOLING_QUEUE_COMMAND');
$laravelLogsCommand = env('TOOLING_LARAVEL_LOG_COMMAND');
$browserLogsCommand = env('TOOLING_BROWSER_LOG_COMMAND');

return [
    ...match (true) {
        filled($redisCommand) => [
            'redis-compatible' => [
                'command' => $redisCommand,
                'display_name' => env('TOOLING_REDIS_COMPATIBLE_DISPLAY_NAME', 'redis (compatible)'),
            ],
        ],
        default => [],
    },
    ...match (true) {
        filled($s3Command) => [
            's3-compatible' => [
                'command' => $s3Command,
                'display_name' => env('TOOLING_S3_COMPATIBLE_DISPLAY_NAME', 's3 (compatible)'),
            ],
        ],
        default => [],
    },
    ...match (true) {
        filled($queueCommand) => [
            'queue' => [
                'command' => $queueCommand,
                'display_name' => env('TOOLING_QUEUE_DISPLAY_NAME', 'queue'),
            ],
        ],
        default => [],
    },
    ...match (true) {
        filled($laravelLogsCommand) => [
            'laravel-logs' => [
                'command' => $laravelLogsCommand,
                'display_name' => env('TOOLING_LARAVEL_LOG_DISPLAY_NAME', 'logs (laravel)'),
            ],
        ],
        default => [],
    },
    ...match (true) {
        filled(env('TOOLING_BROWSER_LOG_COMMAND')) => [
            'browser-logs' => [
                'command' => $browserLogsCommand,
                'display_name' => env('TOOLING_BROWSER_LOG_DISPLAY_NAME', 'logs (browser)'),
            ],
        ],
        default => [],
    },
    ...match (true) {
        env('TOOLING_DESIGN_SYSTEM_ENABLED') === true => [
            'design-system' => [
                'enabled' => true,
            ],
        ],
        default => [],
    },
];
