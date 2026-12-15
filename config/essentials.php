<?php

declare(strict_types=1);

use NunoMaduro\Essentials\Configurables\AggressivePrefetching;
use NunoMaduro\Essentials\Configurables\AutomaticallyEagerLoadRelationships;
use NunoMaduro\Essentials\Configurables\FakeSleep;
use NunoMaduro\Essentials\Configurables\ForceScheme;
use NunoMaduro\Essentials\Configurables\ImmutableDates;
use NunoMaduro\Essentials\Configurables\PreventStrayRequests;
use NunoMaduro\Essentials\Configurables\ProhibitDestructiveCommands;
use NunoMaduro\Essentials\Configurables\SetDefaultPassword;
use NunoMaduro\Essentials\Configurables\ShouldBeStrict;
use NunoMaduro\Essentials\Configurables\Unguard;

return [
    /* Vite aggressive prefetching */
    AggressivePrefetching::class => true,

    /* Automatically Eager Load Relationships (improve performance, reduce N+1 query issues) */
    AutomaticallyEagerLoadRelationships::class => true,

    /* Fake Sleep when running tests */
    FakeSleep::class => true,

    /* Force HTTPS scheme */
    ForceScheme::class => true,

    /* Immutable Carbon Dates */
    ImmutableDates::class => true,

    /* Prevent Stray Requests when running tests */
    PreventStrayRequests::class => true,

    /* Prohibit Destructive Commands */
    ProhibitDestructiveCommands::class => true,

    /* Set Default Password complexity */
    SetDefaultPassword::class => true,

    /* Model should be strict */
    ShouldBeStrict::class => true,

    /* Unguard models */
    Unguard::class => false,

    /* Per-environment overrides */
    'environments' => [
        ForceScheme::class => ['production'],
        SetDefaultPassword::class => ['production'],
    ],
];
