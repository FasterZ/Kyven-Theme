declare module '*.jpg';
declare module '*.png';
declare module '*.svg';
declare module '*.css';

interface Window {
    KyvenAuthConfig?: {
        brandName?: string;
        brandLogo?: string;
        registrationEnabled?: boolean;
        discordEnabled?: boolean;
        confirmationToken?: string | null;
    };
}
