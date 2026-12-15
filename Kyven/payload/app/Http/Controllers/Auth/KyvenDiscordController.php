<?php

namespace Pterodactyl\Http\Controllers\Auth;

use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Pterodactyl\Events\Auth\DirectLogin;
use Pterodactyl\Facades\Activity;
use Pterodactyl\Models\User;
use Throwable;

class KyvenDiscordController
{
    private const STATE_SESSION_KEY = 'kyven_discord_oauth_state';

    public function redirect(Request $request): RedirectResponse
    {
        if (!$this->isConfigured()) {
            return $this->loginError('discord_not_configured');
        }

        $state = Str::random(64);
        $request->session()->put(self::STATE_SESSION_KEY, $state);

        $query = http_build_query([
            'client_id' => (string) config('kyven_auth.discord.client_id'),
            'redirect_uri' => $this->redirectUri(),
            'response_type' => 'code',
            'scope' => 'identify email',
            'state' => $state,
        ], '', '&', PHP_QUERY_RFC3986);

        return redirect()->away('https://discord.com/oauth2/authorize?' . $query);
    }

    public function callback(Request $request): RedirectResponse
    {
        $expectedState = $request->session()->pull(self::STATE_SESSION_KEY);
        $providedState = $request->query('state');

        if (!is_string($expectedState) || !is_string($providedState) || !hash_equals($expectedState, $providedState)) {
            return $this->loginError('discord_failed');
        }

        if ($request->query('error')) {
            return $this->loginError('discord_cancelled');
        }

        $code = $request->query('code');
        if (!is_string($code) || $code === '') {
            return $this->loginError('discord_failed');
        }

        if (!$this->isConfigured()) {
            return $this->loginError('discord_not_configured');
        }

        try {
            $tokenResponse = Http::withHeaders(['User-Agent' => 'Kyven-PterodactylAuth/1.0'])
                ->asForm()
                ->acceptJson()
                ->timeout(10)
                ->post('https://discord.com/api/v10/oauth2/token', [
                    'client_id' => (string) config('kyven_auth.discord.client_id'),
                    'client_secret' => (string) config('kyven_auth.discord.client_secret'),
                    'grant_type' => 'authorization_code',
                    'code' => $code,
                    'redirect_uri' => $this->redirectUri(),
                ]);

            $accessToken = $tokenResponse->json('access_token');
            if (!$tokenResponse->successful() || !is_string($accessToken) || $accessToken === '') {
                return $this->loginError('discord_failed');
            }

            $profileResponse = Http::withToken($accessToken)
                ->withHeaders(['User-Agent' => 'Kyven-PterodactylAuth/1.0'])
                ->acceptJson()
                ->timeout(10)
                ->get('https://discord.com/api/v10/users/@me');

            if (!$profileResponse->successful()) {
                return $this->loginError('discord_failed');
            }

            $profile = $profileResponse->json();
            if (!is_array($profile) || ($profile['verified'] ?? false) !== true) {
                return $this->loginError('discord_unverified');
            }

            $email = $profile['email'] ?? null;
            if (!is_string($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
                return $this->loginError('discord_unverified');
            }

            // Discord's verified email is used only to match an existing panel account.
            // Registration remains on the panel's /auth/register form and its reCAPTCHA middleware.
            $normalizedEmail = mb_strtolower(trim($email));
            $user = User::query()
                ->whereRaw('LOWER(email) = ?', [$normalizedEmail])
                ->first();

            if (!$user) {
                return $this->loginError('discord_account_not_found');
            }

            return $this->completeLogin($request, $user);
        } catch (Throwable $exception) {
            // Keep logs useful without recording provider responses, tokens, codes, or emails.
            logger()->warning('Kyven Discord OAuth request failed.', [
                'exception_type' => get_class($exception),
            ]);

            return $this->loginError('discord_failed');
        }
    }

    private function completeLogin(Request $request, User $user): RedirectResponse
    {
        if ($user->use_totp) {
            Activity::event('auth:checkpoint')->withRequestMetadata()->subject($user)->log();

            $request->session()->put('auth_confirmation_token', [
                'user_id' => $user->id,
                'token_value' => $token = Str::random(64),
                'expires_at' => CarbonImmutable::now()->addMinutes(5),
            ]);

            return redirect('/auth/login/checkpoint');
        }

        $request->session()->remove('auth_confirmation_token');
        $request->session()->regenerate();
        Auth::guard()->login($user, true);
        Event::dispatch(new DirectLogin($user, true));

        return redirect('/');
    }

    private function isConfigured(): bool
    {
        return (bool) config('kyven_auth.discord.enabled', false)
            && filled(config('kyven_auth.discord.client_id'))
            && filled(config('kyven_auth.discord.client_secret'))
            && filled($this->redirectUri());
    }

    private function redirectUri(): string
    {
        return (string) config('kyven_auth.discord.redirect_uri', url('/auth/discord/callback'));
    }

    private function loginError(string $code): RedirectResponse
    {
        return redirect('/auth/login?auth_error=' . rawurlencode($code));
    }
}
