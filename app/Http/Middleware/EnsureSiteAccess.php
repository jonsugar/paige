<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final readonly class EnsureSiteAccess
{
    public const string SESSION_KEY = 'site_access_granted';

    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $frontDoorEnabled = config('app.front_door_enabled') === true;

        if (! $frontDoorEnabled && $request->routeIs('site-access.create', 'site-access.store')) {
            return to_route('home');
        }

        if (! app()->isProduction() || ! $frontDoorEnabled) {
            return $next($request);
        }

        $productionPassword = config('app.production_password');

        abort_unless(
            is_string($productionPassword) && $productionPassword !== '',
            503,
            'Site access is not configured.',
        );

        if ($request->routeIs('site-access.create', 'site-access.store')) {
            return $next($request);
        }

        if ($request->session()->get(self::SESSION_KEY) === true) {
            return $next($request);
        }

        return redirect()->guest(route('site-access.create'));
    }
}
