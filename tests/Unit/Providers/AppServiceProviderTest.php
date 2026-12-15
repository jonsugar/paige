<?php

declare(strict_types=1);

use App\Providers\AppServiceProvider;
use Illuminate\Support\Facades\Date;
use Illuminate\Validation\Rules\Password;

it('uses immutable dates and strict password rules in production', function (): void {
    $originalEnvironment = app()->environment();
    app()->instance('env', 'production');

    try {
        new AppServiceProvider(app())->boot();

        expect(Date::now()->isMutable())->toBeFalse()
            ->and(Password::default()->appliedRules())->toMatchArray([
                'min' => 12,
                'mixedCase' => true,
                'letters' => true,
                'numbers' => true,
                'symbols' => true,
                'uncompromised' => true,
            ]);
    } finally {
        app()->instance('env', $originalEnvironment);
        new AppServiceProvider(app())->boot();
    }
});
