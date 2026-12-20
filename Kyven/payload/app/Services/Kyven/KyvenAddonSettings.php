<?php

namespace Pterodactyl\Services\Kyven;

use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Throwable;

class KyvenAddonSettings
{
    private const STORAGE_KEY = 'config';

    public function load(): array
    {
        $defaults = config('kyven_addons', []);
        $stored = $this->readStored();

        return array_replace_recursive(is_array($defaults) ? $defaults : [], $stored);
    }

    public function authSettings(): array
    {
        $auth = $this->load()['auth'] ?? [];

        return [
            'registration_enabled' => (bool) ($auth['registration_enabled'] ?? config('kyven_auth.registration_enabled', true)),
            'discord_enabled' => (bool) ($auth['discord_enabled'] ?? config('kyven_auth.discord.enabled', false)),
        ];
    }

    public function apply(): void
    {
        $settings = $this->load();
        config(['kyven_addons' => $settings]);

        $auth = $settings['auth'] ?? [];
        if (array_key_exists('registration_enabled', $auth)) {
            config(['kyven_auth.registration_enabled' => (bool) $auth['registration_enabled']]);
        }
        if (array_key_exists('discord_enabled', $auth)) {
            config(['kyven_auth.discord.enabled' => (bool) $auth['discord_enabled']]);
        }
    }

    public function save(array $settings): void
    {
        $this->writeStored($settings);
    }

    /** Replace one stored section while preserving the other add-on settings. */
    public function saveSection(string $section, array $settings): void
    {
        $stored = $this->readStored();
        $stored[$section] = $settings;
        $this->writeStored($stored);
        $this->apply();
    }

    /** Return only persisted settings, without copying environment defaults into storage. */
    public function stored(): array
    {
        return $this->readStored();
    }

    private function writeStored(array $settings): void
    {
        $encoded = json_encode($settings, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
        $value = Crypt::encryptString($encoded);

        DB::table('kyven_addon_settings')->updateOrInsert(
            ['key' => self::STORAGE_KEY],
            ['value' => $value, 'updated_at' => now()],
        );
    }

    private function readStored(): array
    {
        try {
            if (!Schema::hasTable('kyven_addon_settings')) {
                return [];
            }

            $value = DB::table('kyven_addon_settings')->where('key', self::STORAGE_KEY)->value('value');
            if (!is_string($value) || $value === '') {
                return [];
            }

            $decoded = json_decode(Crypt::decryptString($value), true, 512, JSON_THROW_ON_ERROR);
            return is_array($decoded) ? $decoded : [];
        } catch (Throwable) {
            // A missing table is expected during the first migration; do not expose secrets in diagnostics.
            return [];
        }
    }
}
