<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SendContactMessage;
use App\Http\Requests\CreateContactMessageRequest;
use Exception;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;
use Inertia\Inertia;
use Inertia\Response;

final readonly class ContactMessageController
{
    public function create(Request $request): Response
    {
        return Inertia::render('contact-message/create', [
            'canSendMessage' => Config::string('mail.contact_address') !== '',
            'status' => $request->session()->get('contact-status'),
        ]);
    }

    public function store(CreateContactMessageRequest $request, SendContactMessage $action): RedirectResponse
    {
        $recipient = Config::string('mail.contact_address');

        if ($recipient === '') {
            return back()->withErrors(['delivery' => __('The contact form is currently unavailable. Please try again later.')]);
        }

        try {
            $action->handle($recipient, [
                'name' => $request->string('name')->value(),
                'email' => $request->string('email')->value(),
                'message' => $request->string('message')->value(),
            ]);
        } catch (Exception $exception) {
            report($exception);

            return back()
                ->withInput()
                ->withErrors(['delivery' => __('Your message could not be sent. Please try again in a moment.')]);
        }

        return to_route('contact-message.create')->with('contact-status', __('Your message was submitted.'));
    }
}
