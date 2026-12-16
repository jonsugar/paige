<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

it('renders the public pricing page', function (): void {
    $response = $this
        ->fromRoute('home')
        ->get(route('pricing.index'));

    $response->assertOk()->assertInertia(
        fn (AssertableInertia $page): AssertableInertia => $page->component('pricing/index'),
    );
});
