<?php

declare(strict_types=1);

namespace Pterodactyl\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Pterodactyl\Services\Kyven\KyvenLicenseService;
use Symfony\Component\HttpFoundation\Response;

/** Enforce Kyven licensing only on routes explicitly assigned this middleware. */
final class KyvenLicenseMiddleware
{
    public function __construct(private readonly KyvenLicenseService $licenses)
    {
    }

    public function handle(Request $request, Closure $next): Response
    {
        $status = $this->licenses->status();
        if (($status['authorized'] ?? false) === true) {
            return $next($request);
        }

        if ($request->expectsJson() || $request->is('api/*')) {
            return response()->json([
                'message' => $status['message'] ?? 'A valid Kyven license is required.',
                'code' => 'kyven_license_required',
                'license_status' => $status['status'] ?? 'blocked',
            ], 423);
        }

        if ((bool) ($request->user()?->root_admin ?? false)) {
            return redirect()->route('admin.kyven-addons')
                ->withErrors(['license' => $status['message'] ?? 'A valid Kyven license is required.']);
        }

        return response()->view('errors.kyven-license-required', ['status' => $status], 423);
    }
}
