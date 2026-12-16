<?php

declare(strict_types=1);

use App\Mail\ContactMessageMail;

it('renders an inquiry in HTML and plain text', function (): void {
    $mail = new ContactMessageMail(
        name: 'Sample Creator',
        email: 'creator@example.test',
        body: "Could I bring a video draft to discuss?\n\nI would also like safety advice.",
    );

    $mail->assertSeeInHtml('New Camcoaching101 inquiry');
    $mail->assertSeeInHtml('Sample Creator');
    $mail->assertSeeInHtml('creator@example.test');
    $mail->assertSeeInHtml('Could I bring a video draft to discuss?');
    $mail->assertSeeInHtml('I would also like safety advice.');
    $mail->assertSeeInText('New Camcoaching101 inquiry');
    $mail->assertSeeInText('Could I bring a video draft to discuss?');
    $mail->assertSeeInText('I would also like safety advice.');
});
