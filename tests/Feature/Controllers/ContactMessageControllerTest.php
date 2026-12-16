<?php

declare(strict_types=1);

use App\Mail\ContactMessageMail;
use Illuminate\Mail\PendingMail;
use Illuminate\Support\Facades\Exceptions;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia;

it('offers the public contact form when a recipient is configured', function (): void {
    config(['mail.contact_address' => 'coach@example.test']);

    $response = $this
        ->fromRoute('home')
        ->get(route('contact-message.create'));

    $response->assertOk()->assertInertia(
        fn (AssertableInertia $page): AssertableInertia => $page
            ->component('contact-message/create')
            ->where('canSendMessage', true),
    );
});

it('queues an inquiry for the configured recipient and uses the sender as the reply address', function (): void {
    config(['mail.contact_address' => 'coach@example.test']);
    Mail::fake();

    $response = $this
        ->fromRoute('contact-message.create')
        ->post(route('contact-message.store'), [
            'name' => 'Sample Creator',
            'email' => 'creator@example.test',
            'message' => 'Can I bring a video draft to discuss?',
        ]);

    $response
        ->assertRedirectToRoute('contact-message.create')
        ->assertSessionHas('contact-status', 'Your message was submitted.');

    Mail::assertQueued(ContactMessageMail::class, function (ContactMessageMail $mail): bool {
        $mail->assertHasReplyTo('creator@example.test');
        $mail->assertHasSubject('New Camcoaching101 inquiry');
        $mail->assertSeeInHtml('Sample Creator');
        $mail->assertSeeInHtml('Can I bring a video draft to discuss?');

        return $mail->hasTo('coach@example.test');
    });
});

it('rejects an incomplete inquiry without sending email', function (): void {
    config(['mail.contact_address' => 'coach@example.test']);
    Mail::fake();

    $response = $this
        ->fromRoute('contact-message.create')
        ->post(route('contact-message.store'), ['email' => 'not-an-email']);

    $response
        ->assertRedirectToRoute('contact-message.create')
        ->assertSessionHasErrors(['name', 'email', 'message']);

    Mail::assertNothingOutgoing();
});

it('declines a submission when no contact recipient is configured', function (): void {
    config(['mail.contact_address' => '']);
    Mail::fake();

    $response = $this
        ->fromRoute('contact-message.create')
        ->post(route('contact-message.store'), [
            'name' => 'Sample Creator',
            'email' => 'creator@example.test',
            'message' => 'How does live observation work?',
        ]);

    $response
        ->assertRedirectToRoute('contact-message.create')
        ->assertSessionHasErrors('delivery');

    Mail::assertNothingOutgoing();
});

it('keeps the inquiry available to retry when queuing the message fails', function (): void {
    config(['mail.contact_address' => 'coach@example.test']);
    Exceptions::fake();
    $failure = new RuntimeException('Queue unavailable');
    $pendingMail = Mockery::mock(PendingMail::class);
    $pendingMail->shouldReceive('queue')->once()->andThrow($failure);
    Mail::shouldReceive('to')->once()->with('coach@example.test')->andReturn($pendingMail);

    $response = $this
        ->fromRoute('contact-message.create')
        ->post(route('contact-message.store'), [
            'name' => 'Sample Creator',
            'email' => 'creator@example.test',
            'message' => 'How does live observation work?',
        ]);

    $response
        ->assertRedirectToRoute('contact-message.create')
        ->assertSessionHasErrors('delivery')
        ->assertSessionHasInput('message', 'How does live observation work?');

    Exceptions::assertReported(fn (RuntimeException $exception): bool => $exception === $failure);
});
