<?php

declare(strict_types=1);

namespace App\Actions;

use App\Mail\ContactMessageMail;
use Illuminate\Support\Facades\Mail;

final readonly class SendContactMessage
{
    /**
     * @param  array<string, mixed>  $message
     *
     * @phpstan-param array{name: string, email: string, message: string} $message
     */
    public function handle(string $recipient, array $message): void
    {
        Mail::to($recipient)->queue(new ContactMessageMail(
            name: $message['name'],
            email: $message['email'],
            body: $message['message'],
        ));
    }
}
