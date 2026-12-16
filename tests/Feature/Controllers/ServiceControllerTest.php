<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

it('renders the public services page', function (): void {
    $response = $this
        ->fromRoute('home')
        ->get(route('service.index'));

    $response->assertOk()->assertInertia(
        fn (AssertableInertia $page): AssertableInertia => $page->component('service/index'),
    );
});
