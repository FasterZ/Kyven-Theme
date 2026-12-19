import http from '@/api/http';

export interface RegisterData {
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    recaptchaData?: string | null;
}

export default ({ email, username, firstname, lastname, recaptchaData }: RegisterData): Promise<string> => {
    return new Promise((resolve, reject) => {
        http.get('/sanctum/csrf-cookie')
            .then(() =>
                http.post('/auth/register', {
                    email,
                    username,
                    firstname,
                    lastname,
                    'g-recaptcha-response': recaptchaData,
                })
            )
            .then((response) => resolve(response.data?.data?.message || 'If the details are eligible, account setup instructions have been sent by email.'))
            .catch(reject);
    });
};
