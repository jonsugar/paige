<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;
use Inertia\Middleware;

final class HandleInertiaRequests extends Middleware
{
    public const string KEY_LARAVEL_PULSE = 'laravelPulse';

    public const string KEY_LARAVEL_TELESCOPE = 'laravelTelescope';

    /**
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $laravelPulse = config('pulse.enabled') && config('app.env') === 'local'
            ? [
                self::KEY_LARAVEL_PULSE => [
                    'name' => 'Laravel Pulse',
                    'url' => route('pulse'),
                ],
            ] : [];

        $telescope = config('telescope.enabled') && config('app.env') === 'local'
            ? [
                self::KEY_LARAVEL_TELESCOPE => [
                    'name' => 'Laravel Telescope',
                    'url' => route('telescope'),
                ],
            ] : [];

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'contactFormAvailable' => Config::string('mail.contact_address') !== '',
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            ...$laravelPulse,
            ...$telescope,
        ];
    }
}
