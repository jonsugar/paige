import { Head, Link } from '@inertiajs/react';
import { coachingServices } from '@/components/marketing/coaching-services';
import MarketingLayout from '@/layouts/marketing-layout';
import { index as pricing } from '@/routes/pricing';

export default function ServiceIndex() {
    return (
        <MarketingLayout>
            <Head title="Coaching services" />
            <section className="coaching-section text-coaching-paper coaching-violet">
                <div className="coaching-container flex flex-col gap-4">
                    <h1 className="coaching-heading">Coaching services</h1>
                    <p className="max-w-[48ch] text-lg font-semibold sm:text-xl">
                        Get help with the content you make, the way you create
                        live, and how you stay safer online.
                    </p>
                </div>
            </section>
            <section
                aria-label="Available coaching services"
                className="coaching-container coaching-section"
            >
                <div className="grid gap-8 divide-y divide-coaching-green/30">
                    {coachingServices.map(
                        ({ id, title, icon: Icon, description, detail }) => (
                            <article
                                key={id}
                                id={id}
                                className="grid scroll-mt-6 gap-3 pb-7 sm:grid-cols-[minmax(13rem,0.45fr)_1fr] sm:gap-8"
                            >
                                <h2 className="flex items-start gap-3 text-2xl leading-tight font-black">
                                    <Icon
                                        className="size-7 shrink-0 text-coaching-green"
                                        aria-hidden="true"
                                    />
                                    {title}
                                </h2>
                                <div className="flex max-w-[62ch] flex-col gap-3 text-lg">
                                    <p className="font-bold">{description}</p>
                                    <p>{detail}</p>
                                </div>
                            </article>
                        ),
                    )}
                </div>
                <Link
                    href={pricing()}
                    className="mt-6 coaching-button coaching-button-gold"
                >
                    View pricing
                </Link>
            </section>
        </MarketingLayout>
    );
}
