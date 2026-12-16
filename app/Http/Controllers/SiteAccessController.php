<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Middleware\EnsureSiteAccess;
use App\Http\Requests\CreateSiteAccessRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

final readonly class SiteAccessController
{
    public function create(): Response
    {
        return Inertia::render('site-access/create');
    }

    public function store(CreateSiteAccessRequest $request): RedirectResponse
    {
        $submittedPassword = $request->string('password')->value();
        $productionPassword = config('app.production_password');

        if (! is_string($productionPassword) || ! hash_equals($productionPassword, $submittedPassword)) {
            return back()->withErrors(['password' => 'The password is incorrect.']);
        }

        $request->session()->regenerate();
        $request->session()->put(EnsureSiteAccess::SESSION_KEY, true);

        return redirect()->intended(route('home'));
    }
}
