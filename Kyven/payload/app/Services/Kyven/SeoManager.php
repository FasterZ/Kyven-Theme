<?php

declare(strict_types=1);

namespace Pterodactyl\Services\Kyven;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use InvalidArgumentException;
use JsonException;
use Pterodactyl\Services\Theme\PanelTheme;
use Throwable;

/**
 * Persistent SEO settings and the strict public-route boundary for Kyven.
 *
 * The panel is a client-side application. This service supplies metadata to the
 * Blade wrapper before the React bundle runs, and deliberately refuses to apply
 * page records to any path outside the two known guest-facing views.
 */
final class SeoManager
{
    private const SETTINGS_CACHE = 'kyven.seo.settings.v1';
    private const SITEMAP_CACHE = 'kyven.seo.sitemap.v1';
    private const ROBOTS_CACHE = 'kyven.seo.robots.v1';
    private const CACHE_SECONDS = 300;

    /** @var list<string> */
    private const SCHEMA_TYPES = ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'SoftwareApplication'];

    /** @var list<string> */
    private const PRIVATE_PATHS = [
        '/admin',
        '/api',
        '/account',
        '/server',
        '/billing',
        '/support/tickets',
        '/auth/password',
        '/auth/login/checkpoint',
        '/auth/discord',
        '/auth/kyven',
    ];

    public function __construct(private readonly KyvenAddonSettings $addonSettings)
    {
    }

    /** @return array{global: array<string, mixed>, pages: array<string, array<string, mixed>>} */
    public function defaults(): array
    {
        return [
            'global' => [
                'enabled' => false,
                'indexing_enabled' => false,
                'sitemap_enabled' => true,
                'default_title' => (string) config('app.name', 'Pterodactyl'),
                'title_suffix' => '',
                'title_separator' => '|',
                'default_description' => '',
                'default_keywords' => '',
                'canonical_base_url' => '',
                'default_image' => '',
                'language' => (string) config('app.locale', 'en'),
                'locale' => 'en_US',
                'default_index' => false,
                'default_follow' => true,
                'robots_rules' => '',
                'global_jsonld' => '',
                'verification' => [
                    'google' => '',
                    'bing' => '',
                    'yandex' => '',
                    'baidu' => '',
                ],
            ],
            'pages' => [],
        ];
    }

    /** @return array{global: array<string, mixed>, pages: array<string, array<string, mixed>>} */
    public function settings(): array
    {
        return Cache::remember(self::SETTINGS_CACHE, self::CACHE_SECONDS, function (): array {
            $stored = $this->addonSettings->load()['seo'] ?? [];
            if (!is_array($stored)) {
                $stored = [];
            }

            $defaults = $this->defaults();
            $settings = array_replace_recursive($defaults, $stored);
            $global = $settings['global'] ?? null;
            if (!is_array($global)) {
                $global = $defaults['global'];
            } else {
                $global = array_replace_recursive($defaults['global'], $global);
            }

            foreach (['enabled', 'indexing_enabled', 'sitemap_enabled', 'default_index', 'default_follow'] as $key) {
                if (!is_bool($global[$key] ?? null)) {
                    $global[$key] = $defaults['global'][$key];
                }
            }
            foreach ([
                'default_title', 'title_suffix', 'title_separator', 'default_description', 'default_keywords',
                'canonical_base_url', 'default_image', 'language', 'locale', 'robots_rules', 'global_jsonld',
            ] as $key) {
                if (!is_string($global[$key] ?? null)) {
                    $global[$key] = $defaults['global'][$key];
                }
            }
            if (!in_array($global['title_separator'], ['|', '-', '·', '—', ':'], true)) {
                $global['title_separator'] = '|';
            }
            if (!is_array($global['verification'] ?? null)) {
                $global['verification'] = $defaults['global']['verification'];
            } else {
                $global['verification'] = array_replace($defaults['global']['verification'], $global['verification']);
                foreach ($global['verification'] as $key => $token) {
                    if (!is_string($token)) {
                        $global['verification'][$key] = '';
                    }
                }
            }

            $pageRecords = is_array($settings['pages'] ?? null) ? $settings['pages'] : [];
            $pages = [];
            foreach ($pageRecords as $id => $page) {
                $id = (string) $id;
                if (!Str::isUuid($id) || !is_array($page)) {
                    continue;
                }
                $page['id'] = $id;
                foreach ([
                    'page_name', 'route', 'title', 'description', 'keywords', 'canonical_url', 'og_title',
                    'og_description', 'og_image', 'twitter_card', 'twitter_title', 'twitter_description',
                    'twitter_image', 'json_ld', 'created_at', 'updated_at',
                ] as $key) {
                    if (!is_string($page[$key] ?? null)) {
                        $page[$key] = '';
                    }
                }
                foreach (['enabled', 'robots_index', 'robots_follow'] as $key) {
                    if (!is_bool($page[$key] ?? null)) {
                        $page[$key] = false;
                    }
                }
                if (!in_array($page['twitter_card'], ['summary', 'summary_large_image'], true)) {
                    $page['twitter_card'] = 'summary';
                }
                $pages[$id] = $page;
            }

            $settings['global'] = $global;
            $settings['pages'] = $pages;

            return $settings;
        });
    }

    /** @return array<string, array{label: string, available: bool, reason: ?string}> */
    public function publicRouteCatalog(): array
    {
        $registrationAvailable = $this->registrationRouteAvailable();

        return [
            '/auth/login' => [
                'label' => 'Sign-in page',
                'available' => true,
                'reason' => null,
            ],
            '/auth/register' => [
                'label' => 'Registration page',
                'available' => $registrationAvailable,
                'reason' => $registrationAvailable ? null : 'Public registration is disabled or its local Kyven license is not active.',
            ],
        ];
    }

    /** @return array<string, array{label: string, available: bool, reason: ?string}> */
    public function availablePublicRoutes(): array
    {
        return array_filter($this->publicRouteCatalog(), static fn (array $route): bool => $route['available']);
    }

    /** @return array<string, array<string, mixed>> */
    public function pages(): array
    {
        $pages = $this->settings()['pages'];
        ksort($pages, SORT_STRING);

        return $pages;
    }

    /** @return array<string, mixed>|null */
    public function page(string $id): ?array
    {
        $page = $this->pages()[$id] ?? null;

        return is_array($page) ? $page : null;
    }

    /** @return array<string, mixed>|null */
    public function pageForRoute(string $path, ?string $exceptId = null): ?array
    {
        $path = $this->normalizeRoutePath($path);
        foreach ($this->pages() as $id => $page) {
            if ($exceptId !== null && hash_equals($exceptId, (string) $id)) {
                continue;
            }
            if ($this->normalizeRoutePath((string) ($page['route'] ?? '')) === $path) {
                return $page;
            }
        }

        return null;
    }

    /** Persist global settings inside the existing encrypted Kyven settings row. */
    public function saveGlobalSettings(array $global): void
    {
        $settings = $this->settings();
        $settings['global'] = array_replace($this->defaults()['global'], $global);
        $this->persist($settings);
    }

    /** Persist a page record keyed by its opaque UUID. */
    public function savePage(array $page): void
    {
        $id = (string) ($page['id'] ?? '');
        if (!Str::isUuid($id)) {
            throw new InvalidArgumentException('SEO page records require a valid UUID.');
        }

        $settings = $this->settings();
        $settings['pages'][$id] = $page;
        $this->persist($settings);
    }

    public function deletePage(string $id): bool
    {
        $settings = $this->settings();
        if (!isset($settings['pages'][$id])) {
            return false;
        }

        unset($settings['pages'][$id]);
        $this->persist($settings);

        return true;
    }

    /** @param array<string, mixed> $page @return array<string, mixed> */
    public function duplicatePage(array $page, string $targetRoute, string $targetLabel): array
    {
        $copy = $page;
        $copy['id'] = (string) Str::uuid();
        $copy['route'] = $this->normalizeRoutePath($targetRoute);
        $copy['page_name'] = $targetLabel;
        // A duplicate is deliberately inert until an administrator reviews it.
        $copy['enabled'] = false;
        $copy['robots_index'] = false;
        $copy['canonical_url'] = '';
        $copy['created_at'] = now()->toIso8601String();
        $copy['updated_at'] = $copy['created_at'];

        $this->savePage($copy);

        return $copy;
    }

    /**
     * Resolve metadata for the initial HTML response. Non-public routes always
     * receive noindex/nofollow, regardless of stored settings or request state.
     *
     * @return array<string, mixed>
     */
    public function metadataForRequest(Request $request): array
    {
        return $this->metadataForPath($request->getPathInfo());
    }

    /** @return array<string, mixed> */
    public function metadataForPath(string $requestPath): array
    {
        $path = $this->normalizeRoutePath($requestPath);
        $routeAvailable = $path === '/auth/login'
            || ($path === '/auth/register' && $this->registrationRouteAvailable());
        if (!$routeAvailable) {
            return $this->privateMetadata();
        }

        $settings = $this->settings();
        $global = $settings['global'];
        $page = $this->pageForRoute($path);
        $pageActive = $page === null || (bool) ($page['enabled'] ?? false);
        $seoEnabled = (bool) ($global['enabled'] ?? false) && $pageActive;
        $baseTitle = $this->firstText(
            $pageActive ? ($page['title'] ?? '') : '',
            $global['default_title'] ?? '',
            $this->brandName(),
        );
        $title = $seoEnabled
            ? $this->formatTitle($baseTitle, (string) ($global['title_suffix'] ?? ''), (string) ($global['title_separator'] ?? '|'))
            : $this->fallbackTitle($path);

        if (!$seoEnabled) {
            return [
                'seo_enabled' => false,
                'public_route' => true,
                'route_available' => true,
                'indexable' => false,
                'title' => $title,
                'description' => null,
                'keywords' => null,
                'canonical_url' => null,
                'robots' => 'noindex, nofollow',
                'og_type' => null,
                'og_title' => null,
                'og_description' => null,
                'og_image' => null,
                'og_url' => null,
                'og_site_name' => null,
                'twitter_card' => null,
                'twitter_title' => null,
                'twitter_description' => null,
                'twitter_image' => null,
                'json_ld' => null,
                'verification' => [],
                'language' => $this->safeLanguage((string) ($global['language'] ?? 'en')),
                'locale' => $this->safeLocale((string) ($global['locale'] ?? 'en_US')),
            ];
        }

        $globalIndexing = (bool) ($global['indexing_enabled'] ?? false);
        $robotsIndex = $globalIndexing && $pageActive && (bool) ($page['robots_index'] ?? $global['default_index'] ?? false);
        $robotsFollow = $globalIndexing && $pageActive && (bool) ($page['robots_follow'] ?? $global['default_follow'] ?? false);
        $robots = ($robotsIndex ? 'index' : 'noindex') . ', ' . ($robotsFollow ? 'follow' : 'nofollow');
        $description = $this->firstText(
            $pageActive ? ($page['description'] ?? '') : '',
            $global['default_description'] ?? '',
        );
        $keywords = $this->firstText(
            $pageActive ? ($page['keywords'] ?? '') : '',
            $global['default_keywords'] ?? '',
        );
        $baseUrl = $this->normalizeCanonicalBase((string) ($global['canonical_base_url'] ?? ''));
        $canonical = $pageActive
            ? $this->canonicalForPath($path, $page, $baseUrl)
            : null;
        $ogTitle = $this->firstText($pageActive ? ($page['og_title'] ?? '') : '', $title);
        $ogDescription = $this->firstText($pageActive ? ($page['og_description'] ?? '') : '', $description);
        $ogImage = $this->absoluteImageUrl(
            $pageActive ? (string) ($page['og_image'] ?? '') : '',
            (string) ($global['default_image'] ?? ''),
            $baseUrl,
        );
        $twitterTitle = $this->firstText($pageActive ? ($page['twitter_title'] ?? '') : '', $ogTitle);
        $twitterDescription = $this->firstText($pageActive ? ($page['twitter_description'] ?? '') : '', $ogDescription);
        $twitterImage = $this->absoluteImageUrl(
            $pageActive ? (string) ($page['twitter_image'] ?? '') : '',
            (string) ($global['default_image'] ?? ''),
            $baseUrl,
        ) ?? $ogImage;
        $verification = is_array($global['verification'] ?? null) ? $global['verification'] : [];

        return [
            'seo_enabled' => true,
            'public_route' => true,
            'route_available' => true,
            'indexable' => $robotsIndex,
            'title' => $title,
            'description' => $description !== '' ? $description : null,
            'keywords' => $keywords !== '' ? $keywords : null,
            'canonical_url' => $canonical,
            'robots' => $globalIndexing ? $robots : 'noindex, nofollow',
            'og_type' => 'website',
            'og_title' => $ogTitle !== '' ? $ogTitle : null,
            'og_description' => $ogDescription !== '' ? $ogDescription : null,
            'og_image' => $ogImage,
            'og_url' => $canonical,
            'og_site_name' => $this->brandName(),
            'twitter_card' => in_array(($page['twitter_card'] ?? 'summary'), ['summary', 'summary_large_image'], true)
                ? (string) ($page['twitter_card'] ?? 'summary')
                : 'summary',
            'twitter_title' => $twitterTitle !== '' ? $twitterTitle : null,
            'twitter_description' => $twitterDescription !== '' ? $twitterDescription : null,
            'twitter_image' => $twitterImage,
            'json_ld' => $this->encodedJsonLd(
                (string) ($global['global_jsonld'] ?? ''),
                $pageActive ? (string) ($page['json_ld'] ?? '') : '',
            ),
            'verification' => [
                'google' => $this->verificationValue($verification['google'] ?? ''),
                'bing' => $this->verificationValue($verification['bing'] ?? ''),
                'yandex' => $this->verificationValue($verification['yandex'] ?? ''),
                'baidu' => $this->verificationValue($verification['baidu'] ?? ''),
            ],
            'language' => $this->safeLanguage((string) ($global['language'] ?? 'en')),
            'locale' => $this->safeLocale((string) ($global['locale'] ?? 'en_US')),
        ];
    }

    /** Parse and normalize JSON-LD; arbitrary HTML, script and unknown schema types are rejected. */
    public function normalizeJsonLd(?string $value): string
    {
        $value = trim((string) $value);
        if ($value === '') {
            return '';
        }

        try {
            $decoded = json_decode($value, true, 64, JSON_THROW_ON_ERROR);
        } catch (JsonException $exception) {
            throw new InvalidArgumentException('Structured data must be valid JSON.', 0, $exception);
        }

        if (!is_array($decoded) || $decoded === [] || array_is_list($decoded)) {
            throw new InvalidArgumentException('Structured data must be one JSON object, not an array.');
        }
        if (!in_array($decoded['@context'] ?? null, ['https://schema.org', 'http://schema.org'], true)) {
            throw new InvalidArgumentException('Structured data @context must be https://schema.org.');
        }
        if (!in_array($decoded['@type'] ?? null, self::SCHEMA_TYPES, true)) {
            throw new InvalidArgumentException('Use an allowed schema type: Organization, WebSite, WebPage, BreadcrumbList, or SoftwareApplication.');
        }

        try {
            return json_encode($decoded, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
        } catch (JsonException $exception) {
            throw new InvalidArgumentException('Structured data could not be normalized.', 0, $exception);
        }
    }

    public function isValidCanonicalBase(string $value): bool
    {
        return $this->normalizeCanonicalBase($value) !== '';
    }

    public function isValidCanonicalUrl(string $value, string $canonicalBase = '', ?string $expectedPath = null): bool
    {
        $url = trim($value);
        if ($url === '' || !$this->validAbsoluteHttpUrl($url, false)) {
            return false;
        }

        // An explicit canonical must be tied to the administrator-configured
        // origin. This prevents records from canonically pointing at arbitrary
        // third-party or protected panel URLs when the base is unset.
        $base = $this->normalizeCanonicalBase($canonicalBase);
        if ($base === '' || !$this->sameOrigin($base, $url)) {
            return false;
        }

        if ($expectedPath !== null) {
            $urlPath = parse_url($url, PHP_URL_PATH);
            if (!is_string($urlPath) || $this->normalizeRoutePath($urlPath) !== $this->normalizeRoutePath($expectedPath)) {
                return false;
            }
        }

        return true;
    }

    public function isValidImageUrl(string $value): bool
    {
        $url = trim($value);
        if ($url === '') {
            return true;
        }
        if (str_starts_with(strtolower($url), 'https://')) {
            return $this->validAbsoluteHttpUrl($url, true);
        }
        if (!str_starts_with($url, '/') || str_starts_with($url, '//') || str_contains($url, '\\')) {
            return false;
        }

        $path = parse_url($url, PHP_URL_PATH);
        if (!is_string($path) || preg_match('/[\x00-\x20<>"\']/', $url)) {
            return false;
        }
        foreach (explode('/', $path) as $part) {
            if ($part === '..' || $part === '.') {
                return false;
            }
        }

        return true;
    }

    /** Validate and canonicalize the custom robots directives from the admin editor. */
    public function normalizeRobotsRules(?string $value): string
    {
        $value = str_replace(["\r\n", "\r"], "\n", (string) $value);
        $normalized = [];
        $hasAgent = false;

        foreach (explode("\n", $value) as $lineNumber => $rawLine) {
            $line = trim($rawLine);
            if ($line === '' || str_starts_with($line, '#')) {
                continue;
            }
            if (!preg_match('/\A(User-agent|Allow|Disallow|Crawl-delay)\s*:\s*(.*?)\z/i', $line, $matches)) {
                throw new InvalidArgumentException('Robots rule line ' . ($lineNumber + 1) . ' is invalid. Use User-agent, Allow, Disallow, or Crawl-delay.');
            }

            $directive = strtolower($matches[1]);
            $ruleValue = trim($matches[2]);
            if ($directive === 'user-agent') {
                if (!preg_match('/\A(?:\*|[A-Za-z0-9._-]{1,100})\z/', $ruleValue)) {
                    throw new InvalidArgumentException('Robots User-agent values may contain only letters, numbers, dot, underscore, and hyphen.');
                }
                $normalized[] = 'User-agent: ' . $ruleValue;
                $hasAgent = true;
                continue;
            }

            if (!$hasAgent) {
                $normalized[] = 'User-agent: *';
                $hasAgent = true;
            }

            if ($directive === 'crawl-delay') {
                if (!preg_match('/\A(?:0|[1-9][0-9]{0,2})(?:\.[0-9])?\z/', $ruleValue) || (float) $ruleValue > 120) {
                    throw new InvalidArgumentException('Crawl-delay must be a number between 0 and 120 seconds.');
                }
                $normalized[] = 'Crawl-delay: ' . $ruleValue;
                continue;
            }

            $allow = $directive === 'allow';
            $pattern = $allow
                ? '/\A\/[A-Za-z0-9._~\/-]*\z/'
                : '/\A\/[A-Za-z0-9._~%$*\/-]*\z/';
            if ($ruleValue === '' || !preg_match($pattern, $ruleValue) || str_contains($ruleValue, '//')) {
                throw new InvalidArgumentException('Allow and Disallow values must be safe paths beginning with one slash.');
            }
            foreach (explode('/', $ruleValue) as $part) {
                if ($part === '..' || $part === '.') {
                    throw new InvalidArgumentException('Robots rules cannot contain dot-segment paths.');
                }
            }
            if ($allow && $this->allowCouldExposePrivatePath($ruleValue)) {
                throw new InvalidArgumentException('Allow rules cannot target protected panel routes or use wildcards.');
            }

            $label = $allow ? 'Allow' : 'Disallow';
            $normalized[] = $label . ': ' . $ruleValue;
        }

        if (strlen(implode("\n", $normalized)) > 4000) {
            throw new InvalidArgumentException('Robots rules are too long.');
        }

        return implode("\n", $normalized);
    }

    /** @return list<array{severity: string, code: string, route: ?string, message: string}> */
    public function analysis(): array
    {
        $global = $this->settings()['global'];
        $items = [];
        if (!(bool) ($global['enabled'] ?? false)) {
            $items[] = $this->issue('info', 'seo-disabled', null, 'SEO output is disabled. Public HTML remains noindex until you enable it.');
        }
        if (!(bool) ($global['indexing_enabled'] ?? false)) {
            $items[] = $this->issue('info', 'indexing-disabled', null, 'Search indexing is disabled globally; eligible public HTML is marked noindex/nofollow and the sitemap is empty. Crawlers may still fetch those pages to observe the directive.');
        }
        if (trim((string) ($global['canonical_base_url'] ?? '')) === '') {
            $items[] = $this->issue('warning', 'canonical-base-missing', null, 'Set the canonical base URL before publishing canonical links or a populated sitemap.');
        } elseif (!$this->isValidCanonicalBase((string) $global['canonical_base_url'])) {
            $items[] = $this->issue('error', 'canonical-base-invalid', null, 'The saved canonical base URL is invalid; canonical URLs and sitemap entries are suppressed.');
        }
        if (!is_bool($global['default_index'] ?? null) || !is_bool($global['default_follow'] ?? null)) {
            $items[] = $this->issue('error', 'robots-config-invalid', null, 'Default robots directives are invalid. Save the Global settings again to normalize them.');
        }
        try {
            $this->normalizeRobotsRules((string) ($global['robots_rules'] ?? ''));
        } catch (InvalidArgumentException) {
            $items[] = $this->issue('error', 'robots-config-invalid', null, 'Custom robots.txt rules are invalid; the generated response falls back to safe protected-route rules.');
        }

        $seenTitles = [];
        $seenDescriptions = [];
        foreach ($this->publicRouteCatalog() as $path => $route) {
            if (!$route['available']) {
                continue;
            }

            $page = $this->pageForRoute($path);
            if ($page !== null && !(bool) ($page['enabled'] ?? false)) {
                $items[] = $this->issue('warning', 'page-disabled', $path, 'This SEO record is disabled. The route stays noindex and is excluded from the sitemap.');
                continue;
            }

            $title = $this->formatTitle(
                $this->firstText($page['title'] ?? '', $global['default_title'] ?? '', $this->brandName()),
                (string) ($global['title_suffix'] ?? ''),
                (string) ($global['title_separator'] ?? '|'),
            );
            $description = $this->firstText($page['description'] ?? '', $global['default_description'] ?? '');
            if ($title === '') {
                $items[] = $this->issue('warning', 'missing-title', $path, 'Add a title for this page or set a global default title.');
            } elseif (mb_strlen($title) > 60) {
                $items[] = $this->issue('warning', 'title-length', $path, 'Title is ' . mb_strlen($title) . ' characters; keep it near 60 characters for a concise search snippet.');
            }
            if ($description === '') {
                $items[] = $this->issue('warning', 'missing-description', $path, 'Add a meta description for this page or set a global default description.');
            } elseif (mb_strlen($description) > 160) {
                $items[] = $this->issue('warning', 'description-length', $path, 'Description is ' . mb_strlen($description) . ' characters; keep it near 160 characters for a concise snippet.');
            }

            $image = $this->firstText($page['og_image'] ?? '', $global['default_image'] ?? '', $page['twitter_image'] ?? '');
            if ($image === '') {
                $items[] = $this->issue('warning', 'missing-social-image', $path, 'Add an Open Graph image or a global default image for link previews.');
            } elseif (!$this->isValidImageUrl($image)) {
                $items[] = $this->issue('error', 'social-image-invalid', $path, 'The saved social image URL is invalid and will not be rendered.');
            }

            $canonical = trim((string) ($page['canonical_url'] ?? ''));
            if ($canonical !== '' && !$this->isValidCanonicalUrl($canonical, (string) ($global['canonical_base_url'] ?? ''), $path)) {
                $items[] = $this->issue('error', 'canonical-invalid', $path, 'The page canonical URL is invalid or points outside the configured site origin.');
            }

            if ($page !== null && (!is_bool($page['robots_index'] ?? null) || !is_bool($page['robots_follow'] ?? null))) {
                $items[] = $this->issue('error', 'robots-config-invalid', $path, 'This page has invalid robots directives. Save the record again to normalize them.');
            }
            if ((bool) ($global['indexing_enabled'] ?? false)
                && $page !== null
                && !(bool) ($page['robots_index'] ?? false)) {
                $items[] = $this->issue('info', 'noindex-conflict', $path, 'This page is noindex while global indexing is enabled; it will not be included in the sitemap.');
            }
            if ((bool) ($global['indexing_enabled'] ?? false) && $this->isBlockedByWildcardRobotsRule($path, (string) ($global['robots_rules'] ?? ''))) {
                $items[] = $this->issue('warning', 'robots-sitemap-conflict', $path, 'A custom robots.txt Disallow rule blocks this otherwise indexable route; crawlers may not fetch its metadata.');
            }

            $normalizedTitle = mb_strtolower(trim($title));
            if ($normalizedTitle !== '') {
                if (isset($seenTitles[$normalizedTitle])) {
                    $items[] = $this->issue('warning', 'duplicate-title', $path, 'This title duplicates the title on ' . $seenTitles[$normalizedTitle] . '.');
                } else {
                    $seenTitles[$normalizedTitle] = $path;
                }
            }
            $normalizedDescription = mb_strtolower(trim($description));
            if ($normalizedDescription !== '') {
                if (isset($seenDescriptions[$normalizedDescription])) {
                    $items[] = $this->issue('warning', 'duplicate-description', $path, 'This description duplicates the description on ' . $seenDescriptions[$normalizedDescription] . '.');
                } else {
                    $seenDescriptions[$normalizedDescription] = $path;
                }
            }

            $indexable = (bool) ($global['enabled'] ?? false)
                && (bool) ($global['indexing_enabled'] ?? false)
                && (bool) ($page['robots_index'] ?? $global['default_index'] ?? false);
            $jsonLd = $this->firstText($page['json_ld'] ?? '', $global['global_jsonld'] ?? '');
            if ($indexable && $jsonLd === '') {
                $items[] = $this->issue('info', 'missing-structured-data', $path, 'No structured data is configured. Schema is optional; add only accurate, applicable facts.');
            }
        }

        return $items;
    }

    /** Cached, standards-compliant XML. No lastmod is emitted because this panel has no content timestamp. */
    public function sitemapXml(): string
    {
        return Cache::remember(self::SITEMAP_CACHE, self::CACHE_SECONDS, function (): string {
            $entries = $this->sitemapEntries();
            $lines = [
                '<?xml version="1.0" encoding="UTF-8"?>',
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ];
            foreach ($entries as $entry) {
                $lines[] = '  <url><loc>' . $this->xmlEscape($entry) . '</loc></url>';
            }
            $lines[] = '</urlset>';

            return implode("\n", $lines) . "\n";
        });
    }

    /** Cached robots.txt output with hard-coded safe exclusions for sensitive panel routes. */
    public function robotsTxt(): string
    {
        return Cache::remember(self::ROBOTS_CACHE, self::CACHE_SECONDS, function (): string {
            $global = $this->settings()['global'];
            if (!(bool) ($global['enabled'] ?? false) || !(bool) ($global['indexing_enabled'] ?? false)) {
                $lines = ['User-agent: *'];
                foreach (self::PRIVATE_PATHS as $path) {
                    $lines[] = 'Disallow: ' . $path;
                }

                // Let crawlers fetch public pages to observe the server-rendered
                // noindex directive; robots.txt is not a de-indexing mechanism.
                return implode("\n", $lines) . "\n";
            }

            try {
                $custom = $this->normalizeRobotsRules((string) ($global['robots_rules'] ?? ''));
            } catch (InvalidArgumentException) {
                // Bad legacy values fail closed to hard-coded safe rules, not a 500.
                $custom = '';
            }
            $groups = ['*' => []];
            $currentAgent = '*';
            foreach (explode("\n", $custom) as $line) {
                if ($line === '') {
                    continue;
                }
                if (str_starts_with($line, 'User-agent: ')) {
                    $currentAgent = trim(substr($line, strlen('User-agent: ')));
                    $groups[$currentAgent] ??= [];
                    continue;
                }
                $groups[$currentAgent][] = $line;
            }

            $lines = [];
            foreach ($groups as $agent => $directives) {
                $lines[] = 'User-agent: ' . $agent;
                foreach (self::PRIVATE_PATHS as $path) {
                    $lines[] = 'Disallow: ' . $path;
                }
                foreach ($directives as $directive) {
                    $lines[] = $directive;
                }
                $lines[] = '';
            }

            $base = $this->normalizeCanonicalBase((string) ($global['canonical_base_url'] ?? ''));
            if ((bool) ($global['sitemap_enabled'] ?? false) && $base !== '') {
                $lines[] = 'Sitemap: ' . $base . '/sitemap.xml';
            }

            return rtrim(implode("\n", $lines)) . "\n";
        });
    }

    /** @return list<string> */
    public function sitemapEntries(): array
    {
        $settings = $this->settings();
        $global = $settings['global'];
        if (!(bool) ($global['enabled'] ?? false)
            || !(bool) ($global['indexing_enabled'] ?? false)
            || !(bool) ($global['sitemap_enabled'] ?? false)) {
            return [];
        }

        $base = $this->normalizeCanonicalBase((string) ($global['canonical_base_url'] ?? ''));
        if ($base === '') {
            return [];
        }

        $urls = [];
        $seen = [];
        foreach ($this->publicRouteCatalog() as $path => $route) {
            if (!$route['available']) {
                continue;
            }
            $page = $this->pageForRoute($path);
            if ($page !== null && !(bool) ($page['enabled'] ?? false)) {
                continue;
            }
            $index = (bool) ($page['robots_index'] ?? $global['default_index'] ?? false);
            if (!$index || $this->isBlockedByWildcardRobotsRule($path, (string) ($global['robots_rules'] ?? ''))) {
                continue;
            }

            $canonical = $this->canonicalForPath($path, $page, $base);
            if ($canonical === null || isset($seen[$canonical])) {
                continue;
            }
            $seen[$canonical] = true;
            $urls[] = $canonical;
        }

        return $urls;
    }

    public function sitemapUrl(): string
    {
        $base = $this->normalizeCanonicalBase((string) ($this->settings()['global']['canonical_base_url'] ?? ''));

        return $base === '' ? '' : $base . '/sitemap.xml';
    }

    public function clearCache(): void
    {
        Cache::forget(self::SETTINGS_CACHE);
        Cache::forget(self::SITEMAP_CACHE);
        Cache::forget(self::ROBOTS_CACHE);
    }

    private function persist(array $settings): void
    {
        $this->addonSettings->saveSection('seo', $settings);
        $this->clearCache();
    }

    /** @return array<string, mixed> */
    private function privateMetadata(): array
    {
        return [
            'seo_enabled' => false,
            'public_route' => false,
            'route_available' => false,
            'indexable' => false,
            'title' => $this->brandName(),
            'description' => null,
            'keywords' => null,
            'canonical_url' => null,
            'robots' => 'noindex, nofollow',
            'og_type' => null,
            'og_title' => null,
            'og_description' => null,
            'og_image' => null,
            'og_url' => null,
            'og_site_name' => null,
            'twitter_card' => null,
            'twitter_title' => null,
            'twitter_description' => null,
            'twitter_image' => null,
            'json_ld' => null,
            'verification' => [],
            'language' => $this->safeLanguage((string) config('app.locale', 'en')),
            'locale' => 'en_US',
        ];
    }

    private function fallbackTitle(string $path): string
    {
        return str_starts_with($path, '/auth/')
            ? $this->brandName() . ' · Secure panel access'
            : $this->brandName();
    }

    private function brandName(): string
    {
        try {
            $theme = app(PanelTheme::class)->get();
            $name = trim((string) ($theme['name'] ?? ''));
            if ($name !== '') {
                return $name;
            }
        } catch (Throwable) {
            // The default panel name remains safe if theme settings are unavailable.
        }

        return trim((string) config('app.name', 'Pterodactyl')) ?: 'Pterodactyl';
    }

    private function formatTitle(string $title, string $suffix, string $separator): string
    {
        $title = trim(strip_tags($title));
        $suffix = trim(strip_tags($suffix));
        if ($title === '') {
            return $this->brandName();
        }
        if ($suffix === '' || str_ends_with(mb_strtolower($title), mb_strtolower($suffix))) {
            return $title;
        }

        $separator = trim($separator);
        if (!in_array($separator, ['|', '-', '·', '—', ':'], true)) {
            $separator = '|';
        }

        return $title . ' ' . $separator . ' ' . $suffix;
    }

    private function firstText(mixed ...$values): string
    {
        foreach ($values as $value) {
            if (is_string($value)) {
                $text = trim(strip_tags($value));
                if ($text !== '') {
                    return $text;
                }
            }
        }

        return '';
    }

    private function canonicalForPath(string $path, ?array $page, string $base): ?string
    {
        $explicit = trim((string) ($page['canonical_url'] ?? ''));
        if ($explicit !== '') {
            if ($this->isValidCanonicalUrl($explicit, $base, $path)) {
                return $explicit;
            }
            return null;
        }
        if ($base === '') {
            return null;
        }

        return rtrim($base, '/') . $this->normalizeRoutePath($path);
    }

    private function absoluteImageUrl(string $pageImage, string $defaultImage, string $base): ?string
    {
        $image = $this->firstText($pageImage, $defaultImage);
        if ($image === '' || !$this->isValidImageUrl($image)) {
            return null;
        }
        if (str_starts_with(strtolower($image), 'https://')) {
            return $image;
        }
        if ($base === '') {
            return null;
        }

        return rtrim($base, '/') . $image;
    }

    private function encodedJsonLd(string $globalJsonLd, string $pageJsonLd): ?string
    {
        $graph = [];
        foreach ([$globalJsonLd, $pageJsonLd] as $json) {
            if (trim($json) === '') {
                continue;
            }
            try {
                $object = json_decode($this->normalizeJsonLd($json), true, 64, JSON_THROW_ON_ERROR);
            } catch (Throwable) {
                continue;
            }
            unset($object['@context']);
            $graph[] = $object;
        }
        if ($graph === []) {
            return null;
        }

        try {
            return json_encode(
                ['@context' => 'https://schema.org', '@graph' => $graph],
                JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
            );
        } catch (JsonException) {
            return null;
        }
    }

    private function normalizeCanonicalBase(string $value): string
    {
        $value = trim($value);
        if ($value === '' || !$this->validAbsoluteHttpUrl($value, false)) {
            return '';
        }
        $parts = parse_url($value);
        if (!is_array($parts) || !in_array(strtolower((string) ($parts['scheme'] ?? '')), ['http', 'https'], true)) {
            return '';
        }
        if (isset($parts['query']) || isset($parts['fragment']) || (isset($parts['path']) && !in_array($parts['path'], ['', '/'], true))) {
            return '';
        }

        return rtrim($value, '/');
    }

    private function validAbsoluteHttpUrl(string $url, bool $allowQuery): bool
    {
        if (preg_match('/[\x00-\x20<>"\']/', $url) || str_contains($url, '\\')) {
            return false;
        }
        $parts = parse_url($url);
        if (!is_array($parts)
            || !in_array(strtolower((string) ($parts['scheme'] ?? '')), ['http', 'https'], true)
            || !isset($parts['host'])
            || !$this->validHost((string) $parts['host'])
            || isset($parts['user'])
            || isset($parts['pass'])
            || isset($parts['fragment'])
            || (!$allowQuery && isset($parts['query']))) {
            return false;
        }

        return true;
    }

    private function validHost(string $host): bool
    {
        if (filter_var($host, FILTER_VALIDATE_IP)) {
            return true;
        }
        if (strlen($host) > 253 || $host === '') {
            return false;
        }

        return (bool) preg_match('/\A(?=.{1,253}\z)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))*\z/', $host);
    }

    private function sameOrigin(string $base, string $candidate): bool
    {
        $left = parse_url($base);
        $right = parse_url($candidate);
        if (!is_array($left) || !is_array($right)) {
            return false;
        }
        $scheme = strtolower((string) ($left['scheme'] ?? ''));
        $rightScheme = strtolower((string) ($right['scheme'] ?? ''));
        $leftPort = $left['port'] ?? ($scheme === 'https' ? 443 : 80);
        $rightPort = $right['port'] ?? ($rightScheme === 'https' ? 443 : 80);

        return $scheme === $rightScheme
            && strtolower((string) ($left['host'] ?? '')) === strtolower((string) ($right['host'] ?? ''))
            && $leftPort === $rightPort;
    }

    private function normalizeRoutePath(string $path): string
    {
        $parsed = parse_url($path, PHP_URL_PATH);
        $path = is_string($parsed) ? rawurldecode($parsed) : $path;
        $path = '/' . trim($path, '/');

        return $path === '//' ? '/' : $path;
    }

    private function safeLanguage(string $language): string
    {
        return preg_match('/\A[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*\z/', $language) ? $language : 'en';
    }

    private function safeLocale(string $locale): string
    {
        return preg_match('/\A[a-zA-Z]{2,3}_[A-Za-z]{2}(?:_[A-Za-z0-9]+)?\z/', $locale) ? $locale : 'en_US';
    }

    private function verificationValue(mixed $value): string
    {
        if (!is_string($value)) {
            return '';
        }

        return preg_match('/\A[A-Za-z0-9_-]{1,255}\z/', $value) ? $value : '';
    }

    private function xmlEscape(string $value): string
    {
        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }

    private function issue(string $severity, string $code, ?string $route, string $message): array
    {
        return compact('severity', 'code', 'route', 'message');
    }

    private function allowCouldExposePrivatePath(string $path): bool
    {
        if (str_contains($path, '*') || str_contains($path, '$')) {
            return true;
        }
        foreach (self::PRIVATE_PATHS as $private) {
            if (str_starts_with(strtolower($path), strtolower($private))) {
                return true;
            }
        }

        return false;
    }

    private function isBlockedByWildcardRobotsRule(string $path, string $rules): bool
    {
        try {
            $normalized = $this->normalizeRobotsRules($rules);
        } catch (InvalidArgumentException) {
            return false;
        }

        $currentAgent = '*';
        $bestLength = -1;
        $bestAllows = false;
        foreach (explode("\n", $normalized) as $line) {
            if (str_starts_with($line, 'User-agent: ')) {
                $currentAgent = trim(substr($line, strlen('User-agent: ')));
                continue;
            }
            if ($currentAgent !== '*' || !preg_match('/\A(Allow|Disallow):\s*(.*?)\z/', $line, $matches)) {
                continue;
            }
            $pattern = $matches[2];
            if ($pattern === '' || !$this->robotsPatternMatches($pattern, $path)) {
                continue;
            }
            $specificity = strlen(str_replace(['*', '$'], '', $pattern));
            $allow = $matches[1] === 'Allow';
            if ($specificity > $bestLength || ($specificity === $bestLength && $allow)) {
                $bestLength = $specificity;
                $bestAllows = $allow;
            }
        }

        return $bestLength >= 0 && !$bestAllows;
    }

    private function robotsPatternMatches(string $pattern, string $path): bool
    {
        $regex = preg_quote($pattern, '/');
        $regex = str_replace('\*', '.*', $regex);
        if (str_ends_with($pattern, '$')) {
            $regex = rtrim($regex, '\$') . '$';
        } else {
            $regex .= '.*';
        }

        return (bool) preg_match('/\A' . $regex . '\z/i', $path);
    }

    private function registrationRouteAvailable(): bool
    {
        return (bool) config('kyven_auth.registration_enabled', true)
            && $this->hasAuthorizedRegistrationLicense();
    }

    private function hasAuthorizedRegistrationLicense(): bool
    {
        try {
            // Avoid creating an installation UUID as a side effect of sitemap/robots reads.
            $state = app(KyvenLicenseSettings::class)->load();
            if (!is_string($state['installation_id'] ?? null) || trim($state['installation_id']) === '') {
                return false;
            }

            return app(KyvenLicenseService::class)->isAuthorized();
        } catch (Throwable) {
            return false;
        }
    }
}
