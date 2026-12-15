<?php

/** @noinspection PhpUnhandledExceptionInspection */

declare(strict_types=1);

use Carbon\CarbonImmutable;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;

test('pulse dashboard cache payloads can be restored from serialized cache', function (): void {
    config()->set('cache.stores.pulse_serialized_test', [
        'driver' => 'array',
        'serialize' => true,
    ]);

    Cache::purge('pulse_serialized_test');

    Cache::store('pulse_serialized_test')->put('pulse-usage-card', [
        collect([
            (object) [
                'key' => 'requests',
                'latest' => CarbonImmutable::parse('2026-07-06 12:00:00'),
            ],
        ]),
        1.25,
        '2026-07-06 12:00:00',
    ]);

    $payload = Cache::store('pulse_serialized_test')->get('pulse-usage-card');

    expect(data_get($payload, '0'))->toBeInstanceOf(Collection::class)
        ->and(data_get($payload, '0.0'))->toBeInstanceOf(stdClass::class)
        ->and(data_get($payload, '0.0.latest'))->toBeInstanceOf(CarbonImmutable::class);
});
