import { Head, Link } from '@inertiajs/react';
import { Minus, Plus } from 'lucide-react';
import CoachingPricing from '@/components/marketing/coaching-pricing';
import {
    CoachingServices,
    CoachingServicesStrip,
} from '@/components/marketing/coaching-services';
import MarketingLayout from '@/layouts/marketing-layout';
import { create as contact } from '@/routes/contact-message';
import { index as pricing } from '@/routes/pricing';
import { index as services } from '@/routes/service';

const sessionSteps = [
    {
        title: 'Bring a goal',
        description: 'Tell your coach what you want to improve.',
    },
    {
        title: 'Create live',
        description: 'Make content while your coach watches.',
    },
    {
        title: 'Get feedback',
        description: 'Use what your coach observed to decide what to try next.',
    },
];

const sampleTestimonials = [
    { name: 'Maya', quote: 'I knew what to work on next.' },
    { name: 'Alex', quote: 'Watching me live made the feedback specific.' },
    { name: 'Jordan', quote: 'I had a clearer idea for my next stream.' },
    { name: 'Riley', quote: 'I became more thoughtful about what I share.' },
    { name: 'Morgan', quote: 'I could see what was already working.' },
    { name: 'Sam', quote: 'I left with one change to try.' },
];

const coachingQuestions = [
    [
        {
            question: 'Who is coaching for?',
            answer: 'New creators who want advice on improving their content and building safer habits online.',
        },
        {
            question: 'What is live observation?',
            answer: 'Your coach watches you create live and uses what she sees to shape your feedback.',
        },
        {
            question: 'Do you cover online safety?',
            answer: 'Yes. You can bring questions about privacy, boundaries, and building safer habits online.',
        },
    ],
    [
        {
            question: 'Can I improve my content?',
            answer: 'Yes. Your coach can help you look at what you make and decide what you could try next.',
        },
        {
            question: 'What feedback will I get?',
            answer: 'In a live observation session, your feedback is based on what your coach sees you do.',
        },
        {
            question: 'How do I choose a tier?',
            answer: 'Use the Pricing page to see the available tier information. You can also get in touch to discuss what you need.',
        },
    ],
    [
        {
            question: 'Are live sessions paid?',
            answer: 'Yes. Live observation is a paid coaching service.',
        },
        {
            question: 'Can I ask a question first?',
            answer: 'Yes. Use the contact form to ask about coaching before you choose a tier.',
        },
        {
            question: 'How do I get in touch?',
            answer: 'Use the Contact me link below to send your question.',
        },
    ],
];

export default function Welcome() {
    return (
        <MarketingLayout>
            <Head title="Creator coaching">
                <meta
                    name="description"
                    content="Paid coaching for new content creators. Improve your content, build safer habits, and get feedback based on live observation."
                />
            </Head>
            <section
                aria-labelledby="marketing-hero-title"
                className="coaching-hero relative overflow-hidden"
            >
                <div className="coaching-container flex flex-col items-center gap-6 py-[clamp(3.5rem,7.5vw,7rem)] text-center lg:gap-8">
                    <h1
                        id="marketing-hero-title"
                        className="max-w-[15ch] text-[clamp(2.65rem,7vw,6rem)] leading-[0.99] font-black tracking-[-0.04em] text-balance sm:max-w-[19ch]"
                    >
                        Make better content{' '}
                        <span className="text-coaching-purple sm:block">
                            with a coach.
                        </span>
                    </h1>
                    <p className="max-w-[52ch] text-lg leading-snug font-semibold sm:text-[clamp(1.25rem,2.4vw,2rem)]">
                        Paid coaching for new creators. Improve your content,
                        build safer habits, and get feedback on how you create
                        live.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
                        <Link
                            href={services()}
                            className="coaching-button coaching-button-gold sm:px-7 sm:py-4 sm:text-xl"
                        >
                            Explore services
                        </Link>
                        <a
                            href="#how-it-works"
                            className="coaching-button coaching-button-outline sm:px-7 sm:py-4 sm:text-xl"
                        >
                            How it works
                        </a>
                    </div>
                </div>
            </section>
            <CoachingServicesStrip />
            <CoachingServices />
            <section
                id="how-it-works"
                aria-labelledby="coaching-session-title"
                className="scroll-mt-5 coaching-section"
            >
                <div className="coaching-container flex flex-col gap-8 md:gap-11">
                    <h2
                        id="coaching-session-title"
                        className="coaching-heading"
                    >
                        What happens in a live session
                    </h2>
                    <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
                        {sessionSteps.map(({ title, description }, index) => (
                            <li
                                key={title}
                                className="flex items-start gap-4 md:not-first:border-l md:not-first:border-coaching-green/40 md:not-first:pl-6"
                            >
                                <span
                                    aria-hidden="true"
                                    className="inline-grid size-10 shrink-0 place-items-center rounded-xl bg-coaching-purple text-xl font-black text-coaching-paper sm:size-11"
                                >
                                    {index + 1}
                                </span>
                                <div className="flex flex-col gap-1.5">
                                    <h3 className="text-xl leading-tight font-black lg:text-[1.65rem]">
                                        {title}
                                    </h3>
                                    <p className="max-w-[32ch] text-base font-semibold lg:text-lg">
                                        {description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="flex flex-col gap-5 rounded-2xl bg-coaching-sage px-5 py-6 text-coaching-green sm:px-8 sm:py-8">
                        <h3 className="text-2xl font-black sm:text-3xl">
                            Example feedback
                        </h3>
                        <dl className="grid gap-3 divide-y divide-coaching-green/25 text-coaching-ink">
                            <div className="grid gap-2 pb-3 sm:grid-cols-[minmax(11rem,0.27fr)_1fr] sm:items-center sm:gap-5">
                                <dt className="w-fit rounded-lg bg-coaching-green px-3 py-1.5 font-black text-coaching-paper">
                                    What worked
                                </dt>
                                <dd>
                                    You kept a steady pace throughout the
                                    recording.
                                </dd>
                            </div>
                            <div className="grid gap-2 sm:grid-cols-[minmax(11rem,0.27fr)_1fr] sm:items-center sm:gap-5">
                                <dt className="w-fit rounded-lg bg-coaching-green px-3 py-1.5 font-black text-coaching-paper">
                                    What to try next
                                </dt>
                                <dd>
                                    Try opening with the question your video
                                    will answer.
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>
            <section
                aria-labelledby="find-coaching-title"
                className="py-[clamp(2.75rem,5vw,5rem)] text-coaching-paper coaching-emerald"
            >
                <div className="coaching-container flex flex-col items-center gap-6 text-center">
                    <h2 id="find-coaching-title" className="coaching-heading">
                        Find the right coaching for you
                    </h2>
                    <Link
                        href={pricing()}
                        className="coaching-button px-7 coaching-button-gold sm:text-xl"
                    >
                        View pricing
                    </Link>
                </div>
            </section>
            <section
                aria-labelledby="sample-testimonials-title"
                className="coaching-section"
            >
                <div className="coaching-container flex flex-col gap-8 md:gap-11">
                    <div className="flex flex-col gap-3 text-center">
                        <h2
                            id="sample-testimonials-title"
                            className="coaching-heading"
                        >
                            What coaching can feel like
                        </h2>
                        <p className="text-lg font-semibold">
                            Fictional testimonials for this concept.
                        </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {sampleTestimonials.map(({ name, quote }) => (
                            <figure
                                key={name}
                                className="flex min-h-36 flex-col justify-between gap-4 rounded-2xl border border-coaching-purple/70 p-5 even:border-coaching-green/70 sm:p-6"
                            >
                                <blockquote className="text-lg leading-tight font-extrabold sm:text-xl">
                                    “{quote}”
                                </blockquote>
                                <figcaption className="font-extrabold">
                                    — {name}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>
            <CoachingPricing />
            <section
                aria-labelledby="coaching-faq-title"
                className="coaching-section"
            >
                <div className="coaching-container flex flex-col gap-8 md:gap-10">
                    <h2 id="coaching-faq-title" className="coaching-heading">
                        Frequently asked questions
                    </h2>
                    <div className="grid gap-2 md:grid-cols-3 md:gap-7">
                        {coachingQuestions.map((column) => (
                            <div
                                key={column[0].question}
                                className="flex flex-col divide-y divide-coaching-green/30 md:not-first:border-l md:not-first:border-coaching-green/30 md:not-first:pl-6"
                            >
                                {column.map(({ question, answer }) => (
                                    <details
                                        key={question}
                                        name="coaching-faq"
                                        open={
                                            question ===
                                            coachingQuestions[0][0].question
                                        }
                                        className="group rounded-lg open:bg-coaching-sage"
                                    >
                                        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-3 py-3 text-lg leading-tight font-black [&::-webkit-details-marker]:hidden">
                                            {question}
                                            <Plus
                                                className="size-5 shrink-0 group-open:hidden"
                                                aria-hidden="true"
                                            />
                                            <Minus
                                                className="hidden size-5 shrink-0 group-open:block"
                                                aria-hidden="true"
                                            />
                                        </summary>
                                        <p className="px-3 pb-4 text-base font-semibold">
                                            {answer}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-lg font-semibold">
                        Still have a question?{' '}
                        <Link
                            href={contact()}
                            className="coaching-link text-coaching-purple"
                        >
                            Contact me
                        </Link>
                        .
                    </p>
                </div>
            </section>
        </MarketingLayout>
    );
}
