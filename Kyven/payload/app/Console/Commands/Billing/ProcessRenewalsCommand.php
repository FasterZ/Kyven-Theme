<?php

namespace Pterodactyl\Console\Commands\Billing;

use Illuminate\Console\Command;
use Pterodactyl\Services\Billing\BillingRenewalService;
use Pterodactyl\Services\Kyven\KyvenLicenseService;

class ProcessRenewalsCommand extends Command
{
    protected $signature = 'kyven:billing-renewals';

    protected $description = 'Process Kyven wallet renewals and overdue billing actions.';

    public function handle(BillingRenewalService $renewals, KyvenLicenseService $licenses): int
    {
        if (!$licenses->isAuthorized()) {
            $this->warn('Kyven billing renewals are paused because the panel license is not currently authorized. Review /admin/kyven-addons.');
            return self::SUCCESS;
        }

        $renewals->processDue();

        return self::SUCCESS;
    }
}
