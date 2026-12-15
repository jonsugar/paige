<?php

declare(strict_types=1);

use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Process;
use Illuminate\Support\Sleep;
use Illuminate\Support\Str;
use Tests\TestCase;

pest()->tia()->locally();

pest()->extend(TestCase::class)->in(
    // 'Browser',
    'Feature',
    'Unit',
);

pest()->use(LazilyRefreshDatabase::class)->in(
    // 'Browser',
    'Feature',
    'Unit',
);

pest()
    ->beforeEach(function (): void {
        Str::createRandomStringsNormally();
        Str::createUuidsNormally();
        Http::preventStrayRequests();
        Process::preventStrayProcesses();
        Sleep::fake();
    })
    ->in(
        // 'Browser',
        'Feature'
    );
