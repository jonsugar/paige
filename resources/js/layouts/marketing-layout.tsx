import { Link, usePage } from '@inertiajs/react';
import { Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import MarketingContactSheet, {
    ContactSheetTrigger,
} from '@/components/marketing/contact-sheet';
import { dashboard, home, login } from '@/routes';
import { index as pricing } from '@/routes/pricing';
import { index as services } from '@/routes/service';

const marketingLinks = [
    { label: 'Services', href: services().url },
    { label: 'How it works', href: `${home().url}#how-it-works` },
    { label: 'Pricing', href: pricing().url },
];

function Wordmark() {
    return (
        <Link
            href={home()}
            className="inline-flex items-start gap-0.5 text-xl leading-none font-black tracking-[-0.035em] sm:text-2xl lg:text-[1.7rem]"
        >
            Camcoaching101
            <Sparkles
                className="size-4 shrink-0 text-coaching-gold sm:size-5"
                aria-hidden="true"
            />
        </Link>
    );
}

function MarketingFooter() {
    return (
        <footer className="coaching-container">
            <div className="flex flex-wrap items-center justify-between gap-5 border-t border-coaching-purple/65 py-7">
                <Wordmark />
                <nav
                    aria-label="Footer navigation"
                    className="flex flex-wrap gap-x-6 gap-y-3 font-extrabold"
                >
                    {marketingLinks.map(({ label, href }) => (
                        <Link
                            key={label}
                            href={href}
                            className="hover:underline"
                        >
                            {label}
                        </Link>
                    ))}
                    <ContactSheetTrigger className="cursor-pointer hover:underline">
                        Contact
                    </ContactSheetTrigger>
                </nav>
            </div>
        </footer>
    );
}

export default function MarketingLayout({ children }: { children: ReactNode }) {
    const { auth, contactFormAvailable } = usePage().props;

    return (
        <MarketingContactSheet canSendMessage={contactFormAvailable}>
            <div className="coaching-site min-h-screen bg-coaching-paper font-coaching text-coaching-ink">
                <a
                    href="#main-content"
                    className="sr-only z-20 rounded-md bg-coaching-gold p-3 font-extrabold focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
                >
                    Skip to content
                </a>
                <header>
                    <div className="coaching-container flex flex-wrap items-center gap-x-8 gap-y-3 py-4 lg:gap-x-10">
                        <Wordmark />
                        <nav
                            aria-label="Main navigation"
                            className="order-last flex w-full flex-wrap items-center gap-x-5 gap-y-1 font-extrabold sm:order-0 sm:w-auto lg:gap-x-8"
                        >
                            {marketingLinks.map(({ label, href }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    className="py-2 hover:underline"
                                >
                                    {label}
                                </Link>
                            ))}
                        </nav>
                        <div className="ml-auto flex items-center gap-4 font-extrabold lg:gap-6">
                            <Link
                                href={auth.user ? dashboard() : login()}
                                className="py-2 hover:underline"
                            >
                                {auth.user ? 'Dashboard' : 'Log in'}
                            </Link>
                            <Link
                                href={services()}
                                className="coaching-button hidden coaching-button-gold lg:inline-flex"
                            >
                                Explore services
                            </Link>
                        </div>
                    </div>
                </header>
                <main id="main-content" tabIndex={-1}>
                    {children}
                </main>
                <MarketingFooter />
            </div>
        </MarketingContactSheet>
    );
}
