<?php

declare(strict_types=1);

namespace Tests\Unit\Services\Kyven;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Pterodactyl\Services\Kyven\KyvenLicenseSettings;
use Pterodactyl\Services\Kyven\Licensing\LicenseStorageException;
use Tests\TestCase;

final class KyvenLicenseSettingsTest extends TestCase
{
    use RefreshDatabase;

    public function test_malformed_saved_installation_id_is_not_replaced(): void
    {
        $settings = app(KyvenLicenseSettings::class);
        $settings->updateState(['installation_id' => 'not-a-uuid']);

        try {
            $settings->getOrCreateInstallationId();
            self::fail('A malformed saved installation UUID must fail closed.');
        } catch (LicenseStorageException) {
            self::assertSame('not-a-uuid', $settings->load()['installation_id']);
        }
    }

    public function test_installation_id_is_stable_and_license_key_is_encrypted_at_rest(): void
    {
        $settings = app(KyvenLicenseSettings::class);
        $installationId = $settings->getOrCreateInstallationId();
        $testKey = 'KYVENTHEME-ABCD-EFGH-JKLM';

        $settings->updateState([
            'license_key' => $testKey,
            'key_hint' => 'JKLM',
        ]);

        $storedValue = (string) DB::table('kyven_addon_settings')
            ->where('key', 'kyven_license')
            ->value('value');

        self::assertMatchesRegularExpression('/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i', $installationId);
        self::assertSame($installationId, $settings->getOrCreateInstallationId());
        self::assertStringNotContainsString($testKey, $storedValue);
        self::assertSame($testKey, $settings->load()['license_key']);
        self::assertSame('JKLM', $settings->load()['key_hint']);
    }
}
