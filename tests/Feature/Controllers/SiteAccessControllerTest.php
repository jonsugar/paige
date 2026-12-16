<?php

declare(strict_types=1);

use Inertia\Testing\AssertableInertia;

beforeEach(function (): void {
    config(['app.front_door_enabled' => true]);
    config(['app.production_password' => 'correct-password']);
});

it('requires the production password before showing the site', function (): void {
    $this->app->detectEnvironment(static fn (): string => 'production');
    $csrfToken = 'production-access-token';
    $this->withSession(['_token' => $csrfToken]);

    $response = $this
        ->fromRoute('pricing.index')
        ->get(route('pricing.index'));

    $response->assertRedirectToRoute('site-access.create');

    $this->get(route('site-access.create'))->assertOk()->assertInertia(
        fn (AssertableInertia $page): AssertableInertia => $page->component('site-access/create'),
    );

    $response = $this
        ->fromRoute('site-access.create')
        ->post(route('site-access.store'), [
            '_token' => $csrfToken,
            'password' => 'correct-password',
        ]);

    $response->assertRedirectToRoute('pricing.index');

    $this->get(route('pricing.index'))->assertOk();
});

it('rejects an incorrect production password', function (): void {
    $this->app->detectEnvironment(static fn (): string => 'production');
    $csrfToken = 'production-access-token';

    $response = $this
        ->withSession(['_token' => $csrfToken])
        ->fromRoute('site-access.create')
        ->post(route('site-access.store'), [
            '_token' => $csrfToken,
            'password' => 'wrong-password',
        ]);

    $response
        ->assertRedirectToRoute('site-access.create')
        ->assertSessionHasErrors(['password' => 'The password is incorrect.']);
});

it('requires a password when opening production access', function (): void {
    $this->app->detectEnvironment(static fn (): string => 'production');
    $csrfToken = 'production-access-token';

    $response = $this
        ->withSession(['_token' => $csrfToken])
        ->fromRoute('site-access.create')
        ->post(route('site-access.store'), ['_token' => $csrfToken]);

    $response
        ->assertRedirectToRoute('site-access.create')
        ->assertSessionHasErrors(['password' => 'The password field is required.']);
});

it('rejects passwords that exceed the maximum length', function (): void {
    $this->app->detectEnvironment(static fn (): string => 'production');
    $csrfToken = 'production-access-token';

    $response = $this
        ->withSession(['_token' => $csrfToken])
        ->fromRoute('site-access.create')
        ->post(route('site-access.store'), [
            '_token' => $csrfToken,
            'password' => str_repeat('a', 256),
        ]);

    $response
        ->assertRedirectToRoute('site-access.create')
        ->assertSessionHasErrors(['password' => 'The password field must not be greater than 255 characters.']);
});

it('returns 503 in production when no password is configured', function (): void {
    $this->app->detectEnvironment(static fn (): string => 'production');
    config(['app.production_password' => null]);

    $response = $this->get(route('home'));

    $response->assertServiceUnavailable();
});

it('redirects site access to home when the production flag is not true', function (mixed $frontDoorEnabled): void {
    $this->app->detectEnvironment(static fn (): string => 'production');
    config(['app.front_door_enabled' => $frontDoorEnabled]);
    $csrfToken = 'production-access-token';
    $this->withSession(['_token' => $csrfToken]);

    $response = $this
        ->fromRoute('home')
        ->get(route('home'));

    $response->assertOk();

    $this->fromRoute('site-access.create')
        ->get(route('site-access.create'))
        ->assertRedirectToRoute('home');

    $this->fromRoute('site-access.create')
        ->post(route('site-access.store'), ['_token' => $csrfToken])
        ->assertRedirectToRoute('home');
})->with([
    'false' => false,
    'false string' => 'false',
    'zero' => 0,
    'zero string' => '0',
    'yes' => 'yes',
    'empty' => '',
    'null' => null,
]);

it('redirects site access to home when disabled outside production', function (): void {
    $this->app->detectEnvironment(static fn (): string => 'testing');
    config(['app.front_door_enabled' => false]);

    $response = $this
        ->fromRoute('site-access.create')
        ->get(route('site-access.create'));

    $response->assertRedirectToRoute('home');
});

it('does not require a password outside production', function (): void {
    $this->app->detectEnvironment(static fn (): string => 'testing');

    $response = $this
        ->fromRoute('home')
        ->get(route('home'));

    $response->assertOk();
});
