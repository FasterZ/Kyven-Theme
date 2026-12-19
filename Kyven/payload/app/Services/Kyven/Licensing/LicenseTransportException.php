<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven\Licensing;

use RuntimeException;
use Throwable;

final class LicenseTransportException extends RuntimeException
{
    public function __construct(string $message, public readonly string $reason = 'service_unreachable', ?Throwable $previous = null)
    {
        parent::__construct($message, 0, $previous);
    }
}
