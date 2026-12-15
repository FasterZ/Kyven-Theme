<?php

namespace Pterodactyl\Console\Commands\Billing;

use Illuminate\Console\Command;
use Pterodactyl\Services\Billing\BillingRenewalService;

class ProcessRenewalsCommand extends Command
{
    protected $signature = 'kyven:billing-renewals';

    protected $description = 'Process Kyven wallet renewals and overdue billing actions.';

    public function handle(BillingRenewalService $renewals): int
    {
        $renewals->processDue();
        return self::SUCCESS;
    }
}
