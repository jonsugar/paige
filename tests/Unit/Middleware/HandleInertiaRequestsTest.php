<?php

declare(strict_types=1);

use App\Http\Middleware\HandleInertiaRequests;
use App\Models\User;
use Illuminate\Contracts\Routing\ResponseFactory;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Route;

it('shares app name from config', function (): void {
    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');

    $shared = $middleware->share($request);

    expect($shared)
        ->toHaveKey('name')
        ->and($shared['name'])->toBe(config('app.name'));
});

it('shares null user when guest', function (): void {
    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');

    $shared = $middleware->share($request);

    expect(data_get($shared, 'auth'))
        ->toBeArray()
        ->toHaveKey('user')
        ->and(data_get($shared, 'auth.user'))
        ->toBeNull();
});

it('shares authenticated user data', function (): void {
    $user = User::factory()->create([
        'name' => 'Test User',
        'email' => 'test@example.com',
    ]);

    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');
    $request->setUserResolver(fn () => $user);

    $shared = $middleware->share($request);

    expect(data_get($shared, 'auth.user'))
        ->toBeInstanceOf(User::class)
        ->and(data_get($shared, 'auth.user.id'))
        ->toBe($user->id)
        ->and(data_get($shared, 'auth.user.name'))
        ->toBe('Test User')
        ->and(data_get($shared, 'auth.user.email'))
        ->toBe('test@example.com');
});

it('shares developer tools in local environments', function (): void {
    $user = User::factory()->create([
        'name' => 'Test User',
        'email' => 'test@example.com',
    ]);

    config()->set('app.env', 'local');
    config()->set('pulse.enabled', true);
    config()->set('telescope.enabled', true);

    Route::middleware(['web', 'auth'])
        ->get('/_test/protected-route', fn (): ResponseFactory|Response => response('ok'))
        ->name('telescope');
    Route::getRoutes()->refreshNameLookups();

    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');
    $request->setUserResolver(fn () => $user);

    $shared = $middleware->share($request);

    expect(data_get($shared, HandleInertiaRequests::KEY_LARAVEL_PULSE.'.url'))->toBe(route('pulse'))
        ->and(data_get($shared, HandleInertiaRequests::KEY_LARAVEL_TELESCOPE.'.url'))
        ->toBe(route('telescope'));
});

it('does NOT share developer tools in non-local environments', function (): void {
    $user = User::factory()->create([
        'name' => 'Test User',
        'email' => 'test@example.com',
    ]);

    config()->set('app.env', 'prod');
    config()->set('pulse.enabled', true);
    config()->set('telescope.enabled', true);

    Route::middleware(['web', 'auth'])
        ->get('/_test/protected-route', fn (): ResponseFactory|Response => response('ok'))
        ->name('telescope');
    Route::getRoutes()->refreshNameLookups();

    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');
    $request->setUserResolver(fn () => $user);

    $shared = $middleware->share($request);

    expect($shared)->not
        ->toContain(HandleInertiaRequests::KEY_LARAVEL_PULSE)
        ->and($shared)->not->toContain(HandleInertiaRequests::KEY_LARAVEL_TELESCOPE);
});

it('defaults sidebarOpen to true when no cookie', function (): void {
    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');

    $shared = $middleware->share($request);

    expect($shared)
        ->toHaveKey('sidebarOpen')
        ->and($shared['sidebarOpen'])->toBeTrue();
});

it('sets sidebarOpen to true when cookie is true', function (): void {
    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');
    $request->cookies->set('sidebar_state', 'true');

    $shared = $middleware->share($request);

    expect($shared['sidebarOpen'])->toBeTrue();
});

it('sets sidebarOpen to false when cookie is false', function (): void {
    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');
    $request->cookies->set('sidebar_state', 'false');

    $shared = $middleware->share($request);

    expect($shared['sidebarOpen'])->toBeFalse();
});

it('includes parent shared data', function (): void {
    $middleware = new HandleInertiaRequests;

    $request = Request::create('/');

    $shared = $middleware->share($request);

    // Parent Inertia middleware shares 'errors' by default
    expect($shared)->toHaveKey('errors');
});
