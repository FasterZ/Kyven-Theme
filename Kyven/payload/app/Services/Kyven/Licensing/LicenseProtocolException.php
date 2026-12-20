<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven\Licensing;

use RuntimeException;

final class LicenseProtocolException extends RuntimeException
{
    public function __construct(string $message, public readonly string $reason = 'invalid_response')
    {
        parent::__construct($message);
    }
}
