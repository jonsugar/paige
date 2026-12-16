import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import MarketingLayout from '@/layouts/marketing-layout';
import { store } from '@/routes/contact-message';

const inputClasses =
    'w-full rounded-lg border border-coaching-ink/45 bg-white px-3 py-2.5 text-base text-coaching-ink';

export default function ContactMessageCreate({
    canSendMessage,
    status,
}: {
    canSendMessage: boolean;
    status: string | null;
}) {
    return (
        <MarketingLayout>
            <Head title="Contact" />
            <section className="coaching-section text-coaching-paper coaching-violet">
                <div className="coaching-container flex flex-col gap-4">
                    <h1 className="coaching-heading">Contact me</h1>
                    <p className="max-w-[43ch] text-lg font-semibold sm:text-xl">
                        Tell me what you are creating or ask a question about
                        coaching.
                    </p>
                </div>
            </section>
            <section
                aria-label="Send a message"
                className="coaching-container coaching-section"
            >
                {status && (
                    <p
                        role="status"
                        className="mb-6 w-fit rounded-xl bg-coaching-sage px-4 py-3 font-extrabold text-coaching-green"
                    >
                        {status}
                    </p>
                )}
                {canSendMessage ? (
                    <Form
                        {...store.form()}
                        resetOnSuccess
                        className="flex max-w-2xl flex-col gap-5"
                    >
                        {({ errors, processing }) => (
                            <>
                                {errors.delivery && (
                                    <InputError
                                        message={errors.delivery}
                                        role="alert"
                                    />
                                )}
                                <div className="flex flex-col gap-2">
                                    <label
                                        htmlFor="contact-name"
                                        className="font-black"
                                    >
                                        Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        autoComplete="name"
                                        maxLength={120}
                                        required
                                        aria-invalid={Boolean(errors.name)}
                                        aria-describedby={
                                            errors.name
                                                ? 'contact-name-error'
                                                : undefined
                                        }
                                        className={inputClasses}
                                    />
                                    <InputError
                                        id="contact-name-error"
                                        message={errors.name}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label
                                        htmlFor="contact-email"
                                        className="font-black"
                                    >
                                        Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        maxLength={254}
                                        required
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={
                                            errors.email
                                                ? 'contact-email-error'
                                                : undefined
                                        }
                                        className={inputClasses}
                                    />
                                    <InputError
                                        id="contact-email-error"
                                        message={errors.email}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label
                                        htmlFor="contact-message"
                                        className="font-black"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        maxLength={5000}
                                        rows={7}
                                        required
                                        aria-invalid={Boolean(errors.message)}
                                        aria-describedby={
                                            errors.message
                                                ? 'contact-message-error'
                                                : undefined
                                        }
                                        className={inputClasses}
                                    />
                                    <InputError
                                        id="contact-message-error"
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
                ) : (
                    <p className="text-lg">
                        The contact form is currently unavailable. Please try
                        again later.
                    </p>
                )}
            </section>
        </MarketingLayout>
    );
}
