<?php

namespace Pterodactyl\Services\Kyven;

use Illuminate\Support\Facades\Log;
use Pterodactyl\Models\Server;
use Pterodactyl\Repositories\Wings\DaemonFileRepository;
use RuntimeException;
use Throwable;

class MinecraftRconService
{
    private const MAX_PACKET = 1048576;

    public function listPlayers(Server $server): array
    {
        $text = $this->execute($server, 'list');
        $text = $this->plainText($text);

        if (!preg_match('/There are\s+(\d+)\s+of a max of\s+(\d+)\s+players online(?:\s*:\s*(.*))?/i', $text, $matches)
            && !preg_match('/(\d+)\s*\/\s*(\d+)\s+players online(?:\s*:\s*(.*))?/i', $text, $matches)) {
            abort(502, 'RCON responded, but Kyven could not read the player list.');
        }

        $players = [];
        foreach (explode(',', (string) ($matches[3] ?? '')) as $name) {
            $name = trim($name);
            if (preg_match('/\A[a-zA-Z0-9_]{1,16}\z/', $name)) {
                $players[] = $name;
            }
        }

        return [
            'online' => (int) $matches[1],
            'max' => (int) $matches[2],
            'players' => array_values(array_unique($players)),
            'updated_at' => now()->toISOString(),
        ];
    }

    public function perform(Server $server, string $action, string $player, ?string $reason = null): void
    {
        abort_unless(preg_match('/\A[a-zA-Z0-9_]{1,16}\z/', $player) === 1, 422, 'Enter a valid Minecraft player name.');

        $command = match ($action) {
            'kick' => 'kick ' . $player . ($reason !== null && $reason !== '' ? ' ' . $reason : ''),
            'ban' => 'ban ' . $player . ($reason !== null && $reason !== '' ? ' ' . $reason : ''),
            'pardon' => 'pardon ' . $player,
            'whitelist_add' => 'whitelist add ' . $player,
            'whitelist_remove' => 'whitelist remove ' . $player,
            'op' => 'op ' . $player,
            'deop' => 'deop ' . $player,
            default => abort(422, 'Unsupported RCON action.'),
        };

        // Player names and reasons are separately validated by the controller; do not accept arbitrary console text here.
        $this->execute($server, $command);
    }

    private function execute(Server $server, string $command): string
    {
        $connection = $this->connection($server);
        $host = $connection['host'];
        $socketHost = str_contains($host, ':') ? '[' . $host . ']' : $host;
        $address = 'tcp://' . $socketHost . ':' . $connection['port'];
        $timeout = (float) config('kyven_addons.rcon.timeout', 3);
        $errno = 0;
        $errstr = '';
        $socket = @stream_socket_client($address, $errno, $errstr, $timeout, STREAM_CLIENT_CONNECT);

        if (!is_resource($socket)) {
            Log::warning('Kyven Minecraft RCON connection failed.', ['server_id' => $server->id, 'error_code' => $errno]);
            abort(502, 'Kyven could not connect to RCON. Check the assigned RCON allocation and node firewall.');
        }

        stream_set_timeout($socket, (int) ceil($timeout));
        stream_set_blocking($socket, true);

        try {
            $this->sendPacket($socket, 1, 3, $connection['password']);
            $authenticated = false;
            for ($i = 0; $i < 4; $i++) {
                $packet = $this->readPacket($socket);
                if ($packet['id'] === 0xFFFFFFFF) {
                    abort(502, 'The Minecraft server rejected its RCON password.');
                }
                if ($packet['id'] === 1 && $packet['type'] === 2) {
                    $authenticated = true;
                    break;
                }
            }
            abort_unless($authenticated, 502, 'The Minecraft server did not complete RCON authentication.');

            $this->sendPacket($socket, 2, 2, $command);
            for ($i = 0; $i < 4; $i++) {
                $packet = $this->readPacket($socket);
                if ($packet['id'] === 2) {
                    return $packet['body'];
                }
            }

            abort(502, 'The Minecraft server did not return an RCON response.');
        } catch (Throwable $exception) {
            if ($exception instanceof \Symfony\Component\HttpKernel\Exception\HttpExceptionInterface) {
                throw $exception;
            }
            Log::warning('Kyven Minecraft RCON request failed.', ['server_id' => $server->id, 'exception' => $exception::class]);
            abort(502, 'Kyven could not complete the RCON request. Check the server RCON configuration.');
        } finally {
            fclose($socket);
        }
    }

    private function connection(Server $server): array
    {
        abort_unless(config('kyven_addons.enabled') && config('kyven_addons.rcon.enabled'), 404, 'Kyven RCON is disabled by the administrator.');

        try {
            $text = app(DaemonFileRepository::class)->setServer($server)->getContent('/server.properties', 65536);
        } catch (Throwable $exception) {
            abort(422, 'Kyven needs permission to read this server’s server.properties file.');
        }

        $properties = [];
        foreach (preg_split('/\r?\n/', $text) ?: [] as $line) {
            $line = trim($line);
            if ($line === '' || str_starts_with($line, '#')) {
                continue;
            }
            $separator = strpos($line, '=');
            if ($separator === false) {
                continue;
            }
            $properties[trim(substr($line, 0, $separator))] = trim(substr($line, $separator + 1));
        }

        abort_unless(strtolower((string) ($properties['enable-rcon'] ?? 'false')) === 'true', 422, 'Enable RCON in server.properties, set a strong rcon.password, and restart the server.');
        $password = (string) ($properties['rcon.password'] ?? '');
        abort_unless($password !== '' && strlen($password) <= 512 && !str_contains($password, "\0"), 422, 'Set a non-empty RCON password in server.properties.');
        $port = filter_var($properties['rcon.port'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 65535]]);
        abort_unless($port !== false, 422, 'Set a valid rcon.port in server.properties.');

        $allocation = $server->allocations()->where('port', $port)->first();
        abort_unless($allocation, 422, 'Assign the same RCON port as an additional server allocation, then allow the panel host to reach it through the node firewall.');
        $host = strtolower(trim((string) ($allocation->ip_alias ?: $allocation->ip), '[] .'));
        $isIp = filter_var($host, FILTER_VALIDATE_IP) !== false;
        $isHostname = preg_match('/\A(?=.{1,253}\z)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\z/i', $host) === 1;
        abort_unless(($isIp || $isHostname) && !in_array($host, ['0.0.0.0', '::'], true), 422, 'The RCON allocation must use a node IP address or hostname that the panel can reach.');

        return ['host' => $host, 'port' => (int) $allocation->port, 'password' => $password];
    }

    private function sendPacket($socket, int $id, int $type, string $body): void
    {
        abort_if(strlen($body) > 65536 || str_contains($body, "\0"), 422, 'The RCON request is too large or contains invalid data.');
        $packet = pack('V', strlen($body) + 10) . pack('V', $id) . pack('V', $type) . $body . "\0\0";
        $offset = 0;
        while ($offset < strlen($packet)) {
            $written = fwrite($socket, substr($packet, $offset));
            if ($written === false || $written === 0) {
                throw new RuntimeException('RCON socket write failed.');
            }
            $offset += $written;
        }
    }

    private function readPacket($socket): array
    {
        $length = unpack('Vlength', $this->readExact($socket, 4))['length'];
        if ($length < 10 || $length > self::MAX_PACKET) {
            throw new RuntimeException('Invalid RCON packet length.');
        }

        $packet = $this->readExact($socket, $length);
        $id = unpack('Vid', substr($packet, 0, 4))['id'];
        $type = unpack('Vtype', substr($packet, 4, 4))['type'];

        return ['id' => $id, 'type' => $type, 'body' => substr($packet, 8, $length - 10)];
    }

    private function readExact($socket, int $length): string
    {
        $result = '';
        while (strlen($result) < $length) {
            $chunk = fread($socket, $length - strlen($result));
            if ($chunk === false || $chunk === '') {
                $metadata = stream_get_meta_data($socket);
                throw new RuntimeException(($metadata['timed_out'] ?? false) ? 'RCON socket timed out.' : 'RCON socket closed early.');
            }
            $result .= $chunk;
        }

        return $result;
    }

    private function plainText(string $text): string
    {
        $text = preg_replace('/\xC2\xA7[0-9a-fk-or]/i', '', $text) ?? $text;
        $text = preg_replace('/\x1b\[[0-9;]*m/', '', $text) ?? $text;

        return trim($text);
    }
}
