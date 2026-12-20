<?php

declare(strict_types=1);

namespace Tests\Unit\Services\Kyven;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use InvalidArgumentException;
use Pterodactyl\Http\Middleware\AdminAuthenticate;
use Pterodactyl\Http\Middleware\RequireTwoFactorAuthentication;
use Pterodactyl\Services\Kyven\KyvenAddonSettings;
use Pterodactyl\Services\Kyven\SeoManager;
use Tests\TestCase;

final class SeoManagerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Cache::flush();
        config([
            'app.name' => 'Kyven Panel',
            'app.url' => 'https://panel.example.test',
            'kyven_auth.registration_enabled' => false,
        ]);
    }

    protected function tearDown(): void
    {
        Cache::flush();
        parent::tearDown();
    }

    public function test_seo_settings_persist_in_the_existing_encrypted_addon_configuration(): void
    {
        $addons = app(KyvenAddonSettings::class);
        $addons->save(['enabled' => true, 'hangar' => ['enabled' => false]]);

        app(SeoManager::class)->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'default_title' => 'Kyven public sign-in',
        ]));

        $saved = $addons->load();
        self::assertTrue($saved['enabled']);
        self::assertFalse($saved['hangar']['enabled']);
        self::assertSame('Kyven public sign-in', $saved['seo']['global']['default_title']);
        $encryptedConfig = (string) DB::table('kyven_addon_settings')->where('key', 'config')->value('value');
        self::assertStringNotContainsString('Kyven public sign-in', $encryptedConfig);
        self::assertFalse(Schema::hasTable('kyven_seo_settings'));
    }

    public function test_page_record_crud_persists_changes_and_invalidates_cache(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings(['enabled' => true]));
        $id = '55555555-5555-4555-8555-555555555555';
        $page = $this->page($id, '/auth/login', false);

        $seo->savePage($page);
        self::assertSame('Kyven Login', $seo->page($id)['title']);
        self::assertSame('noindex, nofollow', $seo->metadataForPath('/auth/login')['robots']);

        $page['enabled'] = true;
        $page['robots_index'] = true;
        $page['title'] = 'Updated Login';
        $seo->savePage($page);
        self::assertSame('Updated Login', $seo->metadataForPath('/auth/login')['title']);
        self::assertTrue($seo->deletePage($id));
        self::assertNull($seo->page($id));
        self::assertFalse($seo->deletePage($id));
    }

    public function test_initial_html_contains_server_rendered_metadata_for_the_public_login_route(): void
    {
        app(SeoManager::class)->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'default_index' => true,
            'default_follow' => true,
            'default_title' => 'Kyven Sign In',
            'title_suffix' => 'Control Panel',
            'default_description' => 'Secure access to the game server panel.',
            'canonical_base_url' => 'https://panel.example.test',
            'verification' => ['google' => 'test-google-token'],
        ]));

        $response = $this->get('/auth/login');
        $response->assertOk();
        $html = $response->getContent();

        self::assertStringContainsString('<title>Kyven Sign In | Control Panel</title>', $html);
        self::assertStringContainsString('<meta name="description" content="Secure access to the game server panel.">', $html);
        self::assertStringContainsString('<link rel="canonical" href="https://panel.example.test/auth/login">', $html);
        self::assertStringContainsString('<meta name="robots" content="index, follow">', $html);
        self::assertStringContainsString('<meta name="google-site-verification" content="test-google-token">', $html);
        self::assertSame(1, preg_match_all('/<title\b/i', $html));
        self::assertSame(1, preg_match_all('/<meta\s+name="robots"/i', $html));
    }

    public function test_protected_and_unknown_routes_cannot_receive_seo_overrides(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'default_index' => true,
            'canonical_base_url' => 'https://panel.example.test',
            'global_jsonld' => '{"@context":"https://schema.org","@type":"Organization","name":"Kyven"}',
        ]));
        $protectedRecord = $this->page('66666666-6666-4666-8666-666666666666', '/admin', true);
        $protectedRecord['title'] = 'Protected metadata must not leak';
        $seo->savePage($protectedRecord);

        foreach (['/', '/admin/seo', '/account', '/server/secret', '/api/client', '/auth/password/reset/token'] as $path) {
            $meta = $seo->metadataForPath($path);
            self::assertSame('noindex, nofollow', $meta['robots'], $path);
            self::assertNull($meta['canonical_url'], $path);
            self::assertNull($meta['json_ld'], $path);
            self::assertFalse($meta['public_route'], $path);
        }
        self::assertNotSame('Protected metadata must not leak', $seo->metadataForPath('/admin')['title']);
    }

    public function test_sitemap_contains_only_enabled_indexable_allowlisted_pages_and_omits_lastmod(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'sitemap_enabled' => true,
            'default_index' => false,
            'canonical_base_url' => 'https://panel.example.test',
        ]));
        $seo->savePage($this->page('11111111-1111-4111-8111-111111111111', '/auth/login', true));
        $seo->savePage($this->page('22222222-2222-4222-8222-222222222222', '/auth/register', true));

        $xml = $seo->sitemapXml();
        self::assertStringContainsString('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', $xml);
        self::assertStringContainsString('<loc>https://panel.example.test/auth/login</loc>', $xml);
        self::assertStringNotContainsString('/auth/register', $xml);
        self::assertStringNotContainsString('<lastmod>', $xml);
        self::assertStringNotContainsString('/admin', $xml);
    }

    public function test_stored_page_metadata_is_escaped_in_the_initial_html_response(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'default_index' => true,
            'canonical_base_url' => 'https://panel.example.test',
        ]));
        $page = $this->page('33333333-3333-4333-8333-333333333333', '/auth/login', true);
        $page['title'] = '<script>alert(1)</script>Kyven';
        $page['description'] = 'Safe" onmouseover="alert(1)';
        $seo->savePage($page);

        $html = $this->get('/auth/login')->assertOk()->getContent();
        self::assertStringNotContainsString('<script>alert(1)</script>', $html);
        self::assertStringContainsString('content="Safe&quot; onmouseover=&quot;alert(1)"', $html);
        self::assertSame(1, preg_match_all('/<meta\s+name="description"/i', $html));
    }

    public function test_invalid_legacy_canonical_cannot_point_a_public_page_at_a_protected_route(): void
    {
        $seo = app(SeoManager::class);
        $base = 'https://panel.example.test';
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'sitemap_enabled' => true,
            'default_index' => false,
            'canonical_base_url' => $base,
        ]));
        $page = $this->page('44444444-4444-4444-8444-444444444444', '/auth/login', true);
        $page['canonical_url'] = $base . '/admin';
        $seo->savePage($page);

        self::assertNull($seo->metadataForPath('/auth/login')['canonical_url']);
        self::assertSame([], $seo->sitemapEntries());
    }

    public function test_canonical_urls_must_stay_on_the_configured_origin_and_selected_public_path(): void
    {
        $seo = app(SeoManager::class);
        $base = 'https://panel.example.test';

        self::assertTrue($seo->isValidCanonicalBase($base));
        self::assertTrue($seo->isValidCanonicalUrl($base . '/auth/login', $base, '/auth/login'));
        self::assertFalse($seo->isValidCanonicalUrl('https://other.example.test/auth/login', $base, '/auth/login'));
        self::assertFalse($seo->isValidCanonicalUrl($base . '/admin', $base, '/auth/login'));
        self::assertFalse($seo->isValidCanonicalUrl($base . '/auth/register', $base, '/auth/login'));
        self::assertFalse($seo->isValidCanonicalUrl($base . '/auth/login', '', '/auth/login'));
        self::assertTrue($seo->isValidImageUrl('/assets/share.png'));
        self::assertFalse($seo->isValidImageUrl('//outside.example/share.png'));
        self::assertFalse($seo->isValidImageUrl('javascript:alert(1)'));
    }

    public function test_sitemap_omits_pages_blocked_by_wildcard_robots_rules(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'sitemap_enabled' => true,
            'default_index' => true,
            'canonical_base_url' => 'https://panel.example.test',
            'robots_rules' => "User-agent: *\nDisallow: /auth/login",
        ]));

        self::assertSame([], $seo->sitemapEntries());
        self::assertStringContainsString('Disallow: /auth/login', $seo->robotsTxt());
    }

    public function test_global_indexing_disable_returns_empty_sitemap_and_keeps_public_noindex_pages_crawlable(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => false,
            'sitemap_enabled' => true,
            'default_index' => true,
            'canonical_base_url' => 'https://panel.example.test',
        ]));

        self::assertSame([], $seo->sitemapEntries());
        $robots = $seo->robotsTxt();
        self::assertStringContainsString('Disallow: /admin', $robots);
        self::assertStringNotContainsString("Disallow: /\n", $robots);
        self::assertStringNotContainsString('Sitemap:', $robots);
        self::assertSame('noindex, nofollow', $seo->metadataForPath('/auth/login')['robots']);
    }

    public function test_robots_rules_reject_allow_directives_for_protected_routes(): void
    {
        $seo = app(SeoManager::class);

        $this->expectException(InvalidArgumentException::class);
        $seo->normalizeRobotsRules("User-agent: *\nAllow: /admin");
    }

    public function test_robots_allow_rules_reject_percent_encoded_paths(): void
    {
        $seo = app(SeoManager::class);

        $this->expectException(InvalidArgumentException::class);
        $seo->normalizeRobotsRules("User-agent: *\nAllow: /%2Fadmin");
    }

    public function test_invalid_saved_robots_rules_fail_closed_without_breaking_the_public_endpoint(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'robots_rules' => 'not a valid directive',
        ]));

        $robots = $seo->robotsTxt();
        self::assertStringContainsString('Disallow: /admin', $robots);
        self::assertStringContainsString('Disallow: /api', $robots);
    }

    public function test_json_ld_is_validated_and_script_sensitive_characters_are_escaped(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'default_index' => true,
            'canonical_base_url' => 'https://panel.example.test',
            'global_jsonld' => '{"@context":"https://schema.org","@type":"Organization","name":"</script><script>alert(1)</script>"}',
        ]));

        $meta = $seo->metadataForPath('/auth/login');
        self::assertNotNull($meta['json_ld']);
        self::assertStringNotContainsString('</script><script>', $meta['json_ld']);
        self::assertStringContainsString('\u003C/script\u003E', $meta['json_ld']);

        try {
            $seo->normalizeJsonLd('{"@context":"https://schema.org","@type":"Review","reviewBody":"not allowed"}');
            self::fail('Unknown structured data types must be rejected.');
        } catch (InvalidArgumentException $exception) {
            self::assertStringContainsString('allowed schema type', $exception->getMessage());
        }
    }

    public function test_metadata_and_sitemap_cache_are_invalidated_immediately_after_a_save(): void
    {
        $seo = app(SeoManager::class);
        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'sitemap_enabled' => true,
            'default_index' => true,
            'default_title' => 'First title',
            'canonical_base_url' => 'https://panel.example.test',
        ]));
        self::assertSame('First title', $seo->metadataForPath('/auth/login')['title']);
        self::assertCount(1, $seo->sitemapEntries());
        self::assertStringContainsString('/auth/login', $seo->sitemapXml());
        self::assertStringContainsString('Sitemap: https://panel.example.test/sitemap.xml', $seo->robotsTxt());

        $seo->saveGlobalSettings($this->globalSettings([
            'enabled' => true,
            'indexing_enabled' => true,
            'sitemap_enabled' => true,
            'default_index' => true,
            'default_title' => 'Updated title',
            'canonical_base_url' => 'https://panel.example.test',
            'robots_rules' => "User-agent: *\nDisallow: /auth/login",
        ]));
        self::assertSame('Updated title', $seo->metadataForPath('/auth/login')['title']);
        self::assertSame([], $seo->sitemapEntries());
        self::assertStringNotContainsString('/auth/login', $seo->sitemapXml());
        self::assertStringContainsString('Disallow: /auth/login', $seo->robotsTxt());
    }

    public function test_seo_admin_routes_have_session_csrf_two_factor_and_root_admin_middleware(): void
    {
        foreach (['admin.seo.index', 'admin.seo.settings', 'admin.seo.pages.store', 'admin.seo.pages.update', 'admin.seo.pages.delete', 'admin.seo.pages.duplicate'] as $name) {
            $route = Route::getRoutes()->getByName($name);
            self::assertNotNull($route, $name);
            $declared = (array) $route->getAction('middleware');
            self::assertContains('web', $declared, $name);
            self::assertContains('auth', $declared, $name);
            self::assertContains('auth.session', $declared, $name);
            self::assertContains(RequireTwoFactorAuthentication::class, $declared, $name);
            self::assertContains(AdminAuthenticate::class, $route->gatherMiddleware(), $name);
        }
    }

    public function test_unauthenticated_visitors_cannot_open_the_seo_admin_page(): void
    {
        $this->get('/admin/seo')->assertRedirect();
    }

    public function test_admin_layout_is_noindex_nofollow(): void
    {
        $layout = file_get_contents(resource_path('views/layouts/admin.blade.php'));
        self::assertIsString($layout);
        self::assertStringContainsString('<meta name="robots" content="noindex, nofollow">', $layout);
    }

    public function test_public_crawler_endpoints_return_the_expected_content_types(): void
    {
        $robots = $this->get('/robots.txt');
        $robots->assertOk();
        $robots->assertHeader('Content-Type', 'text/plain; charset=UTF-8');

        $sitemap = $this->get('/sitemap.xml');
        $sitemap->assertOk();
        $sitemap->assertHeader('Content-Type', 'application/xml; charset=UTF-8');
        self::assertStringContainsString('<urlset', $sitemap->getContent());
    }

    /** @return array<string, mixed> */
    private function globalSettings(array $overrides = []): array
    {
        return array_replace_recursive(app(SeoManager::class)->defaults()['global'], $overrides);
    }

    /** @return array<string, mixed> */
    private function page(string $id, string $route, bool $index): array
    {
        return [
            'id' => $id,
            'page_name' => $route === '/auth/login' ? 'Login' : 'Registration',
            'route' => $route,
            'enabled' => true,
            'title' => 'Kyven ' . ucfirst(basename($route)),
            'description' => 'Secure Kyven panel access.',
            'keywords' => '',
            'canonical_url' => '',
            'robots_index' => $index,
            'robots_follow' => true,
            'og_title' => '',
            'og_description' => '',
            'og_image' => '',
            'twitter_card' => 'summary_large_image',
            'twitter_title' => '',
            'twitter_description' => '',
            'twitter_image' => '',
            'json_ld' => '',
            'created_at' => '2026-12-14T00:00:00+00:00',
            'updated_at' => '2026-12-14T00:00:00+00:00',
        ];
    }
}
