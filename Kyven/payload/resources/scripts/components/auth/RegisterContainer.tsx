import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Formik, FormikHelpers } from 'formik';
import { object, string } from 'yup';
import { useStoreState } from 'easy-peasy';
import Reaptcha from 'reaptcha';
import Field from '@/components/elements/Field';
import Button from '@/components/elements/Button';
import LoginFormContainer from '@/components/auth/LoginFormContainer';
import register from '@/api/auth/register';
import useFlash from '@/plugins/useFlash';

interface Values {
    email: string;
    username: string;
    firstname: string;
    lastname: string;
}

const RegisterContainer = () => {
    const ref = useRef<Reaptcha>(null);
    const [token, setToken] = useState('');
    const { clearFlashes, clearAndAddHttpError, addFlash } = useFlash();
    const { enabled: recaptchaEnabled, siteKey } = useStoreState((state) => state.settings.data!.recaptcha);
    const registrationEnabled = window.KyvenAuthConfig?.registrationEnabled ?? true;

    useEffect(() => {
        clearFlashes();
    }, []);

    const onSubmit = (values: Values, { setSubmitting, resetForm }: FormikHelpers<Values>) => {
        clearFlashes();

        if (recaptchaEnabled && !token) {
            ref.current!.execute().catch((error) => {
                setSubmitting(false);
                clearAndAddHttpError({ error });
            });
            return;
        }

        register({ ...values, recaptchaData: token })
            .then((message) => {
                resetForm();
                setToken('');
                if (ref.current) ref.current.reset();
                addFlash({
                    type: 'success',
                    title: 'Check your email',
                    message,
                });
            })
            .catch((error) => {
                setToken('');
                if (ref.current) ref.current.reset();
                clearAndAddHttpError({ error });
            })
            .finally(() => setSubmitting(false));
    };

    if (!registrationEnabled) {
        return (
            <Formik initialValues={{}} onSubmit={() => undefined}>
                <LoginFormContainer
                    title={'Registration is closed'}
                    subtitle={'New panel accounts are not being accepted right now.'}
                >
                    <Link to={'/auth/login'}>Return to login</Link>
                </LoginFormContainer>
            </Formik>
        );
    }

    return (
        <Formik
            onSubmit={onSubmit}
            initialValues={{ email: '', username: '', firstname: '', lastname: '' }}
            validationSchema={object().shape({
                email: string().email('Enter a valid email address.').required('An email address is required.'),
                username: string()
                    .matches(
                        /^[a-zA-Z0-9][a-zA-Z0-9_.-]*[a-zA-Z0-9]$/,
                        'Use letters, numbers, dots, dashes, or underscores; start and end with a letter or number.'
                    )
                    .min(3, 'Your username must contain at least 3 characters.')
                    .max(191, 'Your username is too long.')
                    .required('A username is required.'),
                firstname: string().trim().max(191).required('A first name is required.'),
                lastname: string().trim().max(191).required('A last name is required.'),
            })}
        >
            {({ isSubmitting, setSubmitting, submitForm }) => (
                <LoginFormContainer
                    title={'Create your account'}
                    subtitle={'We will email you a secure link to set your password.'}
                >
                    <Field light type={'email'} label={'Email Address'} name={'email'} autoComplete={'email'} disabled={isSubmitting} />
                    <Field light type={'text'} label={'Username'} name={'username'} autoComplete={'username'} disabled={isSubmitting} />
                    <Field light type={'text'} label={'First Name'} name={'firstname'} autoComplete={'given-name'} disabled={isSubmitting} />
                    <Field light type={'text'} label={'Last Name'} name={'lastname'} autoComplete={'family-name'} disabled={isSubmitting} />

                    <Button type={'submit'} size={'xlarge'} isLoading={isSubmitting} disabled={isSubmitting}>
                        Send setup email
                    </Button>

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

                    <div className={'kyven-auth-links'}>
                        <span />
                        <Link to={'/auth/login'}>Already have an account?</Link>
                    </div>
                </LoginFormContainer>
            )}
        </Formik>
    );
};

export default RegisterContainer;
