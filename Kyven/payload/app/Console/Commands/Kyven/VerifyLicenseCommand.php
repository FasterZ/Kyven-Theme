<?php

declare(strict_types=1);

namespace Pterodactyl\Console\Commands\Kyven;

use Illuminate\Console\Command;
use Pterodactyl\Services\Kyven\KyvenLicenseService;

final class VerifyLicenseCommand extends Command
{
    protected $signature = 'kyven:verify-license';

    protected $description = 'Verify the Kyven license and refresh its signed lease.';

    public function handle(KyvenLicenseService $licenses): int
    {
        $status = $licenses->verifyScheduled();
        $label = (string) ($status['status_label'] ?? 'Unknown');
        $code = (string) ($status['status'] ?? 'unknown');
        $this->line('Kyven license check: ' . $label . ' (' . $code . ').');

        if (($status['authorized'] ?? false) === true || in_array($code, ['not_activated', 'deactivated'], true)) {
            return self::SUCCESS;
        }

        return self::FAILURE;
    }
}
