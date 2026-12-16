import { Link } from '@inertiajs/react';
import {
    ChevronRight,
    Clapperboard,
    MonitorPlay,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { index as services } from '@/routes/service';

export const coachingServices = [
    {
        id: 'live-observation',
        title: 'Live observation',
        icon: MonitorPlay,
        description:
            'Your coach watches you create live and uses what she sees to shape your feedback.',
        detail: 'Bring something you are working on and a question you want to explore. Your coach observes you live and uses what she notices to help you decide what to try next.',
    },
    {
        id: 'content-improvement',
        title: 'Content improvement',
        icon: Clapperboard,
        description:
            'Get an experienced creator’s perspective on what you make and what you could try next.',
        detail: 'Bring an idea, a draft, or a format you already use. Talk through what you want the content to do and where it could be clearer or more engaging.',
    },
    {
        id: 'online-safety',
        title: 'Online safety',
        icon: ShieldCheck,
        description:
            'Talk through privacy, boundaries, and safer habits for creating and sharing online.',
        detail: 'Discuss what you share publicly, the boundaries you want to set with your audience, and the safety questions that come up as you create.',
    },
];

const coachingTopics = [
    ...coachingServices,
    {
        id: 'how-it-works',
        title: 'How coaching works',
        description:
            'Bring a goal, create live with your coach observing, and use the feedback to plan your next step.',
    },
];

export function CoachingServicesStrip() {
    return (
        <div className="bg-coaching-sage/55">
            <ul className="coaching-container grid grid-cols-3 py-5 text-center text-sm font-black sm:py-7 sm:text-base lg:text-xl">
                {coachingServices.map(({ id, title, icon: Icon }) => (
                    <li
                        key={id}
                        className="flex flex-col items-center justify-center gap-2 px-2 not-first:border-l not-first:border-coaching-green/40 sm:flex-row sm:gap-3"
                    >
                        <Icon
                            className="size-6 shrink-0 lg:size-8"
                            aria-hidden="true"
                        />
                        {title}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function CoachingServices() {
    const [activeTopic, setActiveTopic] = useState(coachingTopics[0]);

    return (
        <section
            aria-labelledby="coaching-services-title"
            className="coaching-section text-coaching-paper coaching-violet"
        >
            <div className="coaching-container flex flex-col gap-8 md:gap-10">
                <h2 id="coaching-services-title" className="coaching-heading">
                    Coaching for the way you create
                </h2>
                <div className="grid items-start gap-6 md:grid-cols-[1fr_0.8fr_1.25fr] md:gap-8">
                    <div
                        role="group"
                        aria-label="Coaching topics"
                        className="flex flex-col gap-1"
                    >
                        {coachingTopics.map((topic) => (
                            <button
                                key={topic.id}
                                type="button"
                                aria-pressed={activeTopic.id === topic.id}
                                onClick={() => setActiveTopic(topic)}
                                className="flex min-h-13 cursor-pointer items-center justify-between gap-3 rounded-xl border border-transparent px-4 py-2 text-left text-lg font-extrabold hover:border-coaching-paper/60 aria-pressed:bg-coaching-gold aria-pressed:text-coaching-ink"
                            >
                                {topic.title}
                                <ChevronRight
                                    className="size-5 shrink-0"
                                    aria-hidden="true"
                                />
                            </button>
                        ))}
                    </div>
                    <div
                        className="flex flex-col gap-5 md:border-l md:border-white/35 md:pl-6"
                        aria-live="polite"
                    >
                        <p className="text-lg leading-snug font-bold sm:text-xl lg:text-2xl">
                            {activeTopic.description}
                        </p>
                        {activeTopic.id === 'how-it-works' ? (
                            <a
                                href="#how-it-works"
                                className="w-fit coaching-link"
                            >
                                See how sessions work
                            </a>
                        ) : (
                            <Link
                                href={`${services().url}#${activeTopic.id}`}
                                className="w-fit coaching-link"
                            >
                                Service details
                            </Link>
                        )}
                    </div>
                    <figure className="relative overflow-hidden rounded-2xl bg-coaching-ink">
                        <img
                            src="/camcoaching101-live-observation.webp"
                            alt="A creator preparing to record in front of a ring light"
                            width="800"
                            height="1199"
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover object-[50%_42%] md:aspect-[5/4]"
                        />
                        <figcaption className="absolute right-3 bottom-3 rounded-md bg-coaching-ink/90 px-2 py-1 text-xs">
                            Illustrative photo
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
