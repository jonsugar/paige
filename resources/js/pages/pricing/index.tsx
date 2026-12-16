import { Head, Link } from '@inertiajs/react';
import CoachingPricing from '@/components/marketing/coaching-pricing';
import MarketingLayout from '@/layouts/marketing-layout';
import { create as contact } from '@/routes/contact-message';

export default function PricingIndex() {
    return (
        <MarketingLayout>
            <Head title="Coaching pricing" />
            <CoachingPricing onPricingPage />
            <section
                aria-labelledby="pricing-help-title"
                className="coaching-container flex flex-col items-center gap-5 coaching-section text-center"
            >
                <h2 id="pricing-help-title" className="coaching-heading">
                    Questions about coaching?
                </h2>
                <p className="max-w-[50ch] text-lg">
                    Tell me what you are working on and what you would like help
                    with.
                </p>
                <Link
                    href={contact()}
                    className="coaching-button coaching-button-gold"
                >
                    Contact me
                </Link>
            </section>
        </MarketingLayout>
    );
}
