import React from 'react';
import { Form } from 'formik';
import FlashMessageRender from '@/components/FlashMessageRender';

type Props = Readonly<{
    title?: string;
    subtitle?: string;
    children: React.ReactNode;
}>;

const LoginFormContainer = ({ title, subtitle, children }: Props) => {
    const authConfig = typeof window === 'undefined' ? undefined : window.KyvenAuthConfig;
    const brandName = authConfig?.brandName || 'Kyven';
    const brandLogo = authConfig?.brandLogo || '/assets/kyven_logo.png';

    return (
        <div className={'kyven-auth-shell'}>
            <section className={'kyven-auth-panel'} aria-label={'Account sign in'}>
                <header className={'kyven-auth-header'}>
                    <a href={'/'} className={'kyven-auth-brand'} aria-label={`${brandName} home`}>
                        <img src={brandLogo} alt={''} />
                        <span>{brandName}</span>
                    </a>
                    <span className={'kyven-auth-tagline'}>GAME SERVER CONTROL PANEL</span>
                </header>

                <main className={'kyven-auth-main'}>
                    <section className={'kyven-auth-card'} aria-labelledby={'kyven-auth-title'}>
                        <p className={'kyven-auth-eyebrow'}>
                            <span className={'kyven-auth-eyebrow-mark'} aria-hidden={'true'} />
                            Secure panel access
                        </p>
                        {title && (
                            <h1 id={'kyven-auth-title'} className={'kyven-auth-title'}>
                                {title}
                            </h1>
                        )}
                        {subtitle && <p className={'kyven-auth-subtitle'}>{subtitle}</p>}
                        <FlashMessageRender className={'kyven-auth-flashes'} />
                        <Form className={'kyven-auth-form'}>{children}</Form>
                        <p className={'kyven-auth-powered'}>
                            Powered by{' '}
                            <a href={'https://pterodactyl.io'} target={'_blank'} rel={'noopener noreferrer'}>
                                Pterodactyl Software
                            </a>
                        </p>
                    </section>
                </main>

                <footer className={'kyven-auth-footer'}>
                    <span>&copy; {new Date().getFullYear()} {brandName}</span>
                    <span>Secure game server management</span>
                </footer>
            </section>

            <aside className={'kyven-auth-promo'} aria-label={'Kyven game server control panel'}>
                <div className={'kyven-auth-promo-ambient'} aria-hidden={'true'} />
                <div className={'kyven-auth-promo-gallery'} aria-hidden={'true'}>
                    <div className={'kyven-auth-promo-tile kyven-auth-promo-tile-hero'}>
                        <img src={'/assets/eggs/minecraft_banner_new.png'} alt={''} />
                        <span className={'kyven-auth-promo-tile-label'}>BUILD YOUR NEXT WORLD</span>
                    </div>
                    <div className={'kyven-auth-promo-tile kyven-auth-promo-tile-world'}>
                        <img src={'/assets/console_nether_bg.png'} alt={''} />
                        <span className={'kyven-auth-promo-tile-label'}>READY WHEN YOU ARE</span>
                    </div>
                    <div className={'kyven-auth-promo-tile kyven-auth-promo-tile-nodes'}>
                        <img src={'/assets/kyven_datacenter_art.png'} alt={''} />
                        <span className={'kyven-auth-promo-tile-label'}>POWERED BY KYVEN</span>
                    </div>
                </div>

                <div className={'kyven-auth-promo-copy'}>
                    <p className={'kyven-auth-promo-kicker'}>
                        <span aria-hidden={'true'} /> MADE FOR EVERY WORLD
                    </p>
                    <h2>
                        Your servers.
                        <br />
                        <span>One control room.</span>
                    </h2>
                    <p className={'kyven-auth-promo-description'}>
                        Manage your game worlds, console, files and backups from one secure panel.
                    </p>
                    <div className={'kyven-auth-promo-features'} aria-label={'Panel features'}>
                        <span>Live console</span>
                        <span>File manager</span>
                        <span>Backups</span>
                    </div>
                </div>
                <div className={'kyven-auth-promo-watermark'} aria-hidden={'true'}>
                    {brandName.toUpperCase()}
                </div>
            </aside>
        </div>
    );
};

export default LoginFormContainer;
