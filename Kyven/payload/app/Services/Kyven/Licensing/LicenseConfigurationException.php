<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven\Licensing;

use RuntimeException;

final class LicenseConfigurationException extends RuntimeException
{
    public function __construct(string $message, public readonly string $reason = 'configuration_error')
    {
        parent::__construct($message);
    }
}
