<?php

namespace Pterodactyl\Http\Controllers\Api\Client\Servers;

use Pterodactyl\Facades\Activity;
use Pterodactyl\Http\Controllers\Api\Client\ClientApiController;
use Pterodactyl\Http\Requests\Api\Client\Servers\GetServerRequest;
use Pterodactyl\Models\Server;
use Pterodactyl\Services\Kyven\MinecraftRconService;

class KyvenRconController extends ClientApiController
{
    public function __construct(private MinecraftRconService $rcon)
    {
        parent::__construct();
    }

    public function players(GetServerRequest $request, Server $server): array
    {
        $this->requireRconPermissions($request, $server);

        return $this->rcon->listPlayers($server);
    }

    public function action(GetServerRequest $request, Server $server): array
    {
        $this->requireRconPermissions($request, $server);
        $values = $request->validate([
            'action' => ['required', 'in:kick,ban,pardon,whitelist_add,whitelist_remove,op,deop'],
            'player' => ['required', 'string', 'regex:/\A[a-zA-Z0-9_]{1,16}\z/'],
            'reason' => ['nullable', 'string', 'max:100', 'regex:/\A[^\r\n\x00"\\]*\z/'],
            'confirm' => ['required', 'accepted'],
        ]);

        $this->rcon->perform($server, $values['action'], $values['player'], $values['reason'] ?? null);
        Activity::event('server:kyven.rcon.action')
            ->subject($server)
            ->property(['action' => $values['action'], 'player' => $values['player']])
            ->log();

        return ['message' => 'RCON action sent to the Minecraft server.'];
    }

    private function requireRconPermissions(GetServerRequest $request, Server $server): void
    {
        abort_unless(config('kyven_addons.enabled') && config('kyven_addons.rcon.enabled'), 404, 'Kyven RCON is disabled by the administrator.');
        abort_unless($request->user()->can('file.read-content', $server), 403, 'Reading server.properties is required for RCON.');
        abort_unless($request->user()->can('control.console', $server), 403, 'Console control permission is required for RCON actions.');
    }
}
