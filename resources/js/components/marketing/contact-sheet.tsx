import {
    createContext,
    useContext,
    useState,
    type ButtonHTMLAttributes,
    type ReactNode,
} from 'react';
import ContactForm from '@/components/marketing/contact-form';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
} from '@/components/ui/sheet';

type MarketingContactContextValue = {
    openContactSheet: () => void;
};

const MarketingContactContext =
    createContext<MarketingContactContextValue | null>(null);

export function useMarketingContact(): MarketingContactContextValue {
    const context = useContext(MarketingContactContext);

    if (!context) {
        throw new Error(
            'useMarketingContact must be used within MarketingContactSheet.',
        );
    }

    return context;
}

export function ContactSheetTrigger({
    className,
    children,
    ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'>) {
    const { openContactSheet } = useMarketingContact();

    return (
        <button
            {...props}
            type="button"
            onClick={openContactSheet}
            className={className}
        >
            {children}
        </button>
    );
}

export default function MarketingContactSheet({
    canSendMessage,
    children,
}: {
    canSendMessage: boolean;
    children: ReactNode;
}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <MarketingContactContext.Provider
            value={{ openContactSheet: () => setIsOpen(true) }}
        >
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                {children}
                <SheetContent
                    side="right"
                    className="coaching-site h-full max-h-screen w-[min(32rem,100vw)] max-w-none overflow-y-auto bg-coaching-paper font-coaching text-coaching-ink"
                >
                    <div className="flex flex-col gap-5 p-6 sm:p-8">
                        <div className="flex flex-col gap-1.5 text-left">
                            <SheetTitle className="coaching-heading">
                                Contact me
                            </SheetTitle>
                            <SheetDescription className="text-base font-semibold text-coaching-ink">
                                Tell me what you are creating or ask a question
                                about coaching.
                            </SheetDescription>
                        </div>
                        <ContactForm
                            canSendMessage={canSendMessage}
                            className="flex flex-col gap-5"
                            idPrefix="contact-sheet"
                        />
                    </div>
                </SheetContent>
            </Sheet>
        </MarketingContactContext.Provider>
    );
}
