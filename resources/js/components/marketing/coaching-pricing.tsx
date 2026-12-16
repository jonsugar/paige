import { Link } from '@inertiajs/react';
import { ContactSheetTrigger } from '@/components/marketing/contact-sheet';
import { cn } from '@/lib/utils';
import { index as pricing } from '@/routes/pricing';

const tierPlaceholders = ['Tier A', 'Tier B', 'Tier C'];

export default function CoachingPricing({
    onPricingPage = false,
}: {
    onPricingPage?: boolean;
}) {
    return (
        <section
            aria-labelledby="coaching-pricing-title"
            className="coaching-section text-coaching-paper coaching-violet"
        >
            <div className="coaching-container flex flex-col items-center gap-8 text-center md:gap-11">
                <div className="flex flex-col gap-3">
                    {onPricingPage ? (
                        <h1
                            id="coaching-pricing-title"
                            className="coaching-heading"
                        >
                            Compare coaching tiers
                        </h1>
                    ) : (
                        <h2
                            id="coaching-pricing-title"
                            className="coaching-heading"
                        >
                            Compare coaching tiers
                        </h2>
                    )}
                    <p className="text-lg font-semibold sm:text-xl">
                        Illustrative layout. Tier details to be confirmed.
                    </p>
                </div>
                <div className="grid w-full gap-4 sm:grid-cols-3 lg:gap-6">
                    {tierPlaceholders.map((title, index) => {
                        const id = title.toLowerCase().replace(' ', '-');

                        return (
                            <article
                                key={title}
                                id={onPricingPage ? id : undefined}
                                className="flex min-w-0 scroll-mt-5 flex-col items-center gap-4 rounded-2xl bg-coaching-paper px-4 py-7 text-coaching-ink ring-coaching-gold target:ring-4 sm:px-6 lg:py-9"
                            >
                                <h3 className="text-2xl font-black lg:text-3xl">
                                    {title}
                                </h3>
                                <p>Details to be confirmed</p>
                                {onPricingPage ? (
                                    <ContactSheetTrigger
                                        className={cn(
                                            'coaching-button',
                                            index === 1
                                                ? 'coaching-button-outline'
                                                : 'coaching-button-gold',
                                        )}
                                        aria-label="Ask about coaching"
                                    >
                                        Ask about coaching
                                    </ContactSheetTrigger>
                                ) : (
                                    <Link
                                        href={`${pricing().url}#${id}`}
                                        className={cn(
                                            'coaching-button',
                                            index === 1
                                                ? 'coaching-button-outline'
                                                : 'coaching-button-gold',
                                        )}
                                        aria-label={`View ${title}`}
                                    >
                                        View tier
                                    </Link>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
