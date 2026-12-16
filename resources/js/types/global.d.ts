import type { Auth } from '@/types/auth';
import type { DeveloperTool } from '@/types/tooling';
import type { FlashToast } from '@/types/ui';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        flashDataType: {
            toast?: FlashToast;
        };
        sharedPageProps: {
            name: string;
            auth: Auth;
            sidebarOpen: boolean;
            contactFormAvailable: boolean;
            [key: string]: unknown;
            laravelPulse: DeveloperTool;
            laravelTelescope: DeveloperTool;
        };
    }
}
