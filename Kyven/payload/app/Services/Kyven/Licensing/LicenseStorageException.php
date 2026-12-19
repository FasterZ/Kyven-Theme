<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven\Licensing;

use RuntimeException;
use Throwable;

final class LicenseStorageException extends RuntimeException
{
    public function __construct(string $message, ?Throwable $previous = null)
    {
        parent::__construct($message, 0, $previous);
    }
}
