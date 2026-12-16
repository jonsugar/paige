import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { store } from '@/routes/contact-message';

const inputClasses =
    'w-full rounded-lg border border-coaching-ink/45 bg-white px-3 py-2.5 text-base text-coaching-ink';

type ContactFormProps = {
    canSendMessage: boolean;
    className?: string;
    idPrefix: string;
    showSuccessMessage?: boolean;
};

export default function ContactForm({
    canSendMessage,
    className = 'flex max-w-2xl flex-col gap-5',
    idPrefix,
    showSuccessMessage = true,
}: ContactFormProps) {
    if (!canSendMessage) {
        return (
            <p className="text-lg">
                The contact form is currently unavailable. Please try again
                later.
            </p>
        );
    }

    const nameId = `${idPrefix}-name`;
    const emailId = `${idPrefix}-email`;
    const messageId = `${idPrefix}-message`;

    return (
        <Form {...store.form()} resetOnSuccess className={className}>
            {({ errors, processing, wasSuccessful }) => (
                <>
                    {showSuccessMessage && wasSuccessful && (
                        <p
                            role="status"
                            className="w-fit rounded-xl bg-coaching-sage px-4 py-3 font-extrabold text-coaching-green"
                        >
                            Your message was submitted.
                        </p>
                    )}
                    {errors.delivery && (
                        <InputError message={errors.delivery} role="alert" />
                    )}
                    <div className="flex flex-col gap-2">
                        <label htmlFor={nameId} className="font-black">
                            Name
                        </label>
                        <input
                            id={nameId}
                            name="name"
                            autoComplete="name"
                            maxLength={120}
                            required
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={
                                errors.name ? `${nameId}-error` : undefined
                            }
                            className={inputClasses}
                        />
                        <InputError
                            id={`${nameId}-error`}
                            message={errors.name}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor={emailId} className="font-black">
                            Email
                        </label>
                        <input
                            id={emailId}
                            type="email"
                            name="email"
                            autoComplete="email"
                            maxLength={254}
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                                errors.email ? `${emailId}-error` : undefined
                            }
                            className={inputClasses}
                        />
                        <InputError
                            id={`${emailId}-error`}
                            message={errors.email}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor={messageId} className="font-black">
                            Message
                        </label>
                        <textarea
                            id={messageId}
                            name="message"
                            maxLength={5000}
                            rows={7}
                            required
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={
                                errors.message
                                    ? `${messageId}-error`
                                    : undefined
                            }
                            className={inputClasses}
                        />
                        <InputError
                            id={`${messageId}-error`}
                            message={errors.message}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="coaching-button cursor-pointer coaching-button-gold disabled:cursor-wait disabled:opacity-75"
                    >
                        {processing ? 'Sending…' : 'Send message'}
                    </button>
                </>
            )}
        </Form>
    );
}
