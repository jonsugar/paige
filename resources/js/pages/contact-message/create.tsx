import { Head } from '@inertiajs/react';
import ContactForm from '@/components/marketing/contact-form';
import MarketingLayout from '@/layouts/marketing-layout';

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
                <ContactForm
                    canSendMessage={canSendMessage}
                    idPrefix="contact-page"
                    showSuccessMessage={false}
                />
            </section>
        </MarketingLayout>
    );
}
