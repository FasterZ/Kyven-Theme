<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven\Licensing;

use RuntimeException;

final class LicenseDenied extends RuntimeException
{
    public function __construct(public readonly string $reason)
    {
        parent::__construct('License validation denied: ' . $reason);
    }
}
