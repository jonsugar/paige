<?php

declare(strict_types=1);

it('renders the home page and lets visitors explore coaching topics and services', function (): void {
    $page = visit('/');

    $page->assertSee('Make better content')
        ->click('button:has-text("Content improvement")')
        ->assertSee('Get an experienced creator’s perspective')
        ->assertNoJavaScriptErrors()
        ->click('Service details')
        ->assertPathIs('/services')
        ->assertSee('Coaching services')
        ->assertNoJavaScriptErrors();
});
