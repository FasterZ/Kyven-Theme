import React from 'react';
import { Form } from 'formik';
import FlashMessageRender from '@/components/FlashMessageRender';

type Props = Readonly<{
    title?: string;
    subtitle?: string;
    children: React.ReactNode;
}>;

const LoginFormContainer = ({ title, subtitle, children }: Props) => (
    <div className={'kyven-auth-shell'}>
        <header className={'kyven-auth-header'}>
            <a href={'/'} className={'kyven-auth-brand'} aria-label={'Kyven home'}>
                <img src={'/assets/kyven_logo.png'} alt={''} />
                <span>KYVEN</span>
            </a>
            <span className={'kyven-auth-tagline'}>GAME SERVER CONTROL PANEL</span>
        </header>

        <main className={'kyven-auth-main'}>
            <section className={'kyven-auth-card'} aria-labelledby={'kyven-auth-title'}>
                <div className={'kyven-auth-card-brand'}>
                    <img src={'/assets/kyven_logo.png'} alt={''} />
                    <span>KYVEN</span>
                </div>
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
            <span>&copy; 2025 - {new Date().getFullYear()} Kyven</span>
            <span>Secure game server management</span>
        </footer>
    </div>
);

export default LoginFormContainer;
