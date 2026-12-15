declare module '*.jpg';
declare module '*.png';
declare module '*.svg';
declare module '*.css';

interface Window {
    KyvenAuthConfig?: {
        registrationEnabled?: boolean;
        discordEnabled?: boolean;
        confirmationToken?: string | null;
    };
}
