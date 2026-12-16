<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

final readonly class ServiceController
{
    public function index(): Response
    {
        return Inertia::render('service/index');
    }
}
