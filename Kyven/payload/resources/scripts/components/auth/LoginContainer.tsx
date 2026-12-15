import React, { useEffect, useRef, useState } from 'react';
import { Link, RouteComponentProps } from 'react-router-dom';
import login from '@/api/auth/login';
import LoginFormContainer from '@/components/auth/LoginFormContainer';
import { useStoreState } from 'easy-peasy';
import { Formik, FormikHelpers } from 'formik';
import { object, string } from 'yup';
import Field from '@/components/elements/Field';
import Button from '@/components/elements/Button';
import Reaptcha from 'reaptcha';
import useFlash from '@/plugins/useFlash';

interface Values {
    username: string;
    password: string;
}

const discordErrorMessage = (code: string, registrationEnabled: boolean): string => {
    if (code === 'discord_not_configured') {
        return 'Discord sign-in has not been configured by the panel administrator yet.';
    }

    if (code === 'discord_cancelled') {
        return 'Discord sign-in was cancelled.';
    }

    if (code === 'discord_account_not_found') {
        return registrationEnabled
            ? 'No panel account matches this verified Discord email. Create an account with the same email first, then try Discord sign-in again.'
            : 'No panel account matches this verified Discord email. Contact the panel administrator to request access.';
    }

    if (code === 'discord_unverified') {
        return 'Discord must provide a verified email address to sign in.';
    }

    return 'Discord sign-in could not be completed. Please try again or use your panel password.';
};

const LoginContainer = ({ history, location }: RouteComponentProps) => {
    const ref = useRef<Reaptcha>(null);
    const [token, setToken] = useState('');

    const { clearFlashes, clearAndAddHttpError, addFlash } = useFlash();
    const { enabled: recaptchaEnabled, siteKey } = useStoreState((state) => state.settings.data!.recaptcha);
    const registrationEnabled = window.KyvenAuthConfig?.registrationEnabled ?? true;
    const discordEnabled = window.KyvenAuthConfig?.discordEnabled ?? false;
    const authError = new URLSearchParams(location.search).get('auth_error');

    useEffect(() => {
        clearFlashes();
    }, [clearFlashes]);

    useEffect(() => {
        if (!authError) return;

        addFlash({
            type: 'error',
            title: 'Sign-in failed',
            message: discordErrorMessage(authError, registrationEnabled),
        });
        history.replace('/auth/login');
    }, [authError, history, addFlash]);

    const onSubmit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        clearFlashes();

        // The panel's normal login client is responsible for CSRF-cookie setup,
        // optional reCAPTCHA data, the response shape, and its 2FA checkpoint.
        if (recaptchaEnabled && !token) {
            ref.current!.execute().catch((error) => {
                console.error(error);
                setSubmitting(false);
                clearAndAddHttpError({ error });
            });
            return;
        }

        login({ ...values, recaptchaData: token })
            .then((response) => {
                if (response.complete) {
                    // @ts-expect-error this is valid
                    window.location = response.intended || '/';
                    return;
                }

                history.replace('/auth/login/checkpoint', { token: response.confirmationToken });
            })
            .catch((error) => {
                console.error(error);
                setToken('');
                if (ref.current) ref.current.reset();
                setSubmitting(false);
                clearAndAddHttpError({ error });
            });
    };

    return (
        <Formik
            onSubmit={onSubmit}
            initialValues={{ username: '', password: '' }}
            validationSchema={object().shape({
                username: string().required('An email address or username is required.'),
                password: string().required('Please enter your account password.'),
            })}
        >
            {({ isSubmitting, setSubmitting, submitForm }) => (
                <LoginFormContainer title={'Welcome Back'} subtitle={'Login to your Kyven account'}>
                    <Field
                        light
                        type={'text'}
                        label={'Email Address or Username'}
                        name={'username'}
                        autoComplete={'username'}
                        disabled={isSubmitting}
                    />
                    <Field
                        light
                        type={'password'}
                        label={'Password'}
                        name={'password'}
                        autoComplete={'current-password'}
                        disabled={isSubmitting}
                    />

                    <div className={'kyven-auth-links'}>
                        <Link to={'/auth/password'}>Forgot password?</Link>
                        {registrationEnabled && <Link to={'/auth/register'}>Create an account</Link>}
                    </div>

                    <Button type={'submit'} size={'xlarge'} isLoading={isSubmitting} disabled={isSubmitting}>
                        Login <span aria-hidden={'true'}>→</span>
                    </Button>

                    {discordEnabled && (
                        <>
                            <div className={'kyven-auth-divider'}>OR</div>
                            <a href={'/auth/discord'} className={'kyven-auth-discord'}>
                                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                                </svg>
                                <span>Login with Discord</span>
                            </a>
                        </>
                    )}

                    {recaptchaEnabled && (
                        <Reaptcha
                            ref={ref}
                            size={'invisible'}
                            sitekey={siteKey || '_invalid_key'}
                            onVerify={(response) => {
                                setToken(response);
                                submitForm();
                            }}
                            onExpire={() => {
                                setSubmitting(false);
                                setToken('');
                            }}
                        />
                    )}
                </LoginFormContainer>
            )}
        </Formik>
    );
};

export default LoginContainer;
