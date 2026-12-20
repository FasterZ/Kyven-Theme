<?php

declare(strict_types=1);

namespace Pterodactyl\Http\Controllers\Admin;

use Closure;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Services\Kyven\SeoManager;

final class SeoManagerController extends Controller
{
    public function index(Request $request, SeoManager $seo): View
    {
        $pages = $seo->pages();
        $editId = (string) $request->query('edit', '');
        $editing = $editId !== '' ? ($pages[$editId] ?? null) : null;
        $catalog = $seo->publicRouteCatalog();
        $usedRoutes = array_map(static fn (array $page): string => (string) ($page['route'] ?? ''), array_values($pages));
        $availableRoutes = [];
        foreach ($catalog as $path => $route) {
            if ($route['available'] && !in_array($path, $usedRoutes, true)) {
                $availableRoutes[$path] = $route;
            }
        }

        return view('admin.seo.index', [
            'global' => $seo->settings()['global'],
            'pages' => $pages,
            'editing' => is_array($editing) ? $editing : null,
            'routeCatalog' => $catalog,
            'availableRoutes' => $availableRoutes,
            'analysis' => $seo->analysis(),
            'robotsTxt' => $seo->robotsTxt(),
            'sitemapUrl' => $seo->sitemapUrl(),
            'sitemapEntries' => $seo->sitemapEntries(),
        ]);
    }

    public function saveSettings(Request $request, SeoManager $seo): RedirectResponse
    {
        $valid = $request->validate([
            'enabled' => ['sometimes', 'boolean'],
            'indexing_enabled' => ['sometimes', 'boolean'],
            'sitemap_enabled' => ['sometimes', 'boolean'],
            'default_title' => ['nullable', 'string', 'max:255'],
            'title_suffix' => ['nullable', 'string', 'max:100'],
            'title_separator' => ['required', Rule::in(['|', '-', '·', '—', ':'])],
            'default_description' => ['nullable', 'string', 'max:320'],
            'default_keywords' => ['nullable', 'string', 'max:1000'],
            'canonical_base_url' => [
                'nullable', 'string', 'max:2048',
                function (string $attribute, mixed $value, Closure $fail) use ($seo): void {
                    if (is_string($value) && trim($value) !== '' && !$seo->isValidCanonicalBase($value)) {
                        $fail('Enter a valid http(s) site origin without a path, query, or fragment.');
                    }
                },
            ],
            'default_image' => [
                'nullable', 'string', 'max:2048',
                function (string $attribute, mixed $value, Closure $fail) use ($seo): void {
                    if (is_string($value) && trim($value) !== '' && !$seo->isValidImageUrl($value)) {
                        $fail('Use an HTTPS image URL or a safe root-relative image path.');
                    }
                },
            ],
            'language' => ['required', 'string', 'max:35', 'regex:/\A[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*\z/'],
            'locale' => ['required', 'string', 'max:20', 'regex:/\A[a-zA-Z]{2,3}_[A-Za-z]{2}(?:_[A-Za-z0-9]+)?\z/'],
            'default_index' => ['sometimes', 'boolean'],
            'default_follow' => ['sometimes', 'boolean'],
            'robots_rules' => [
                'nullable', 'string', 'max:4000',
                function (string $attribute, mixed $value, Closure $fail) use ($seo): void {
                    try {
                        $seo->normalizeRobotsRules(is_string($value) ? $value : '');
                    } catch (\InvalidArgumentException $exception) {
                        $fail($exception->getMessage());
                    }
                },
            ],
            'global_jsonld' => [
                'nullable', 'string', 'max:30000',
                function (string $attribute, mixed $value, Closure $fail) use ($seo): void {
                    try {
                        $seo->normalizeJsonLd(is_string($value) ? $value : '');
                    } catch (\InvalidArgumentException $exception) {
                        $fail($exception->getMessage());
                    }
                },
            ],
            'google_verification' => ['nullable', 'string', 'max:255', 'regex:/\A[A-Za-z0-9_-]*\z/'],
            'bing_verification' => ['nullable', 'string', 'max:255', 'regex:/\A[A-Za-z0-9_-]*\z/'],
            'yandex_verification' => ['nullable', 'string', 'max:255', 'regex:/\A[A-Za-z0-9_-]*\z/'],
            'baidu_verification' => ['nullable', 'string', 'max:255', 'regex:/\A[A-Za-z0-9_-]*\z/'],
        ]);

        $global = [
            'enabled' => $request->boolean('enabled'),
            'indexing_enabled' => $request->boolean('indexing_enabled'),
            'sitemap_enabled' => $request->boolean('sitemap_enabled'),
            'default_title' => $this->clean($valid['default_title'] ?? ''),
            'title_suffix' => $this->clean($valid['title_suffix'] ?? ''),
            'title_separator' => (string) ($valid['title_separator'] ?? '|'),
            'default_description' => $this->clean($valid['default_description'] ?? ''),
            'default_keywords' => $this->clean($valid['default_keywords'] ?? ''),
            'canonical_base_url' => rtrim(trim((string) ($valid['canonical_base_url'] ?? '')), '/'),
            'default_image' => trim((string) ($valid['default_image'] ?? '')),
            'language' => trim((string) ($valid['language'] ?? 'en')),
            'locale' => trim((string) ($valid['locale'] ?? 'en_US')),
            'default_index' => $request->boolean('default_index'),
            'default_follow' => $request->boolean('default_follow'),
            'robots_rules' => $seo->normalizeRobotsRules(is_string($valid['robots_rules'] ?? null) ? $valid['robots_rules'] : ''),
            'global_jsonld' => $seo->normalizeJsonLd(is_string($valid['global_jsonld'] ?? null) ? $valid['global_jsonld'] : ''),
            'verification' => [
                'google' => trim((string) ($valid['google_verification'] ?? '')),
                'bing' => trim((string) ($valid['bing_verification'] ?? '')),
                'yandex' => trim((string) ($valid['yandex_verification'] ?? '')),
                'baidu' => trim((string) ($valid['baidu_verification'] ?? '')),
            ],
        ];

        $seo->saveGlobalSettings($global);

        return redirect()->route('admin.seo.index')->with('status', 'Global SEO settings saved. Metadata, robots.txt, and sitemap caches were cleared.');
    }

    public function storePage(Request $request, SeoManager $seo): RedirectResponse
    {
        $valid = $this->validatePage($request, $seo);
        $catalog = $seo->publicRouteCatalog();
        $route = (string) $valid['route'];
        if (!isset($catalog[$route]) || !$catalog[$route]['available']) {
            throw ValidationException::withMessages(['route' => 'That route is not currently an eligible public page.']);
        }
        if ($seo->pageForRoute($route) !== null) {
            throw ValidationException::withMessages(['route' => 'An SEO record already exists for that route. Edit the existing record instead.']);
        }

        $now = now()->toIso8601String();
        $page = $this->pageFromInput($valid, (string) Str::uuid(), $now, $now);
        $seo->savePage($page);

        return redirect()->route('admin.seo.index', ['edit' => $page['id']])
            ->with('status', 'Page SEO record created. It is noindex until its page-level robots setting and global indexing are enabled.');
    }

    public function updatePage(Request $request, string $id, SeoManager $seo): RedirectResponse
    {
        $existing = $seo->page($id);
        abort_unless($existing, 404, 'SEO page record not found.');

        $valid = $this->validatePage($request, $seo);
        $route = (string) $valid['route'];
        $catalog = $seo->publicRouteCatalog();
        if (!isset($catalog[$route])) {
            throw ValidationException::withMessages(['route' => 'That route is not supported by the SEO manager.']);
        }
        if ($route !== ($existing['route'] ?? null) && !$catalog[$route]['available']) {
            throw ValidationException::withMessages(['route' => 'That route is not currently eligible for a new SEO record.']);
        }
        if ($seo->pageForRoute($route, $id) !== null) {
            throw ValidationException::withMessages(['route' => 'An SEO record already exists for that route.']);
        }

        $now = now()->toIso8601String();
        $page = $this->pageFromInput($valid, $id, (string) ($existing['created_at'] ?? $now), $now);
        if (!$catalog[$route]['available']) {
            // Keep a disabled registration record editable when registration/license is off,
            // but never let it become indexable or enter the sitemap.
            $page['enabled'] = false;
            $page['robots_index'] = false;
            $page['robots_follow'] = false;
        }
        $seo->savePage($page);

        return redirect()->route('admin.seo.index', ['edit' => $id])
            ->with('status', $catalog[$route]['available']
                ? 'Page SEO record saved and public metadata caches cleared.'
                : 'Page SEO record saved but remains disabled while that route is unavailable.');
    }

    public function deletePage(string $id, SeoManager $seo): RedirectResponse
    {
        abort_unless($seo->deletePage($id), 404, 'SEO page record not found.');

        return redirect()->route('admin.seo.index')->with('status', 'Page SEO record deleted; metadata, robots.txt, and sitemap caches were cleared.');
    }

    public function duplicatePage(Request $request, string $id, SeoManager $seo): RedirectResponse
    {
        $source = $seo->page($id);
        abort_unless($source, 404, 'SEO page record not found.');

        $valid = $request->validate([
            'target_route' => ['required', Rule::in(array_keys($seo->availablePublicRoutes()))],
        ]);
        $route = (string) $valid['target_route'];
        if ($seo->pageForRoute($route) !== null) {
            throw ValidationException::withMessages(['target_route' => 'An SEO record already exists for the selected route.']);
        }

        $catalog = $seo->publicRouteCatalog();
        $page = $seo->duplicatePage($source, $route, $catalog[$route]['label']);

        return redirect()->route('admin.seo.index', ['edit' => $page['id']])
            ->with('status', 'Metadata copied to a disabled draft. Review its canonical URL and robots settings before enabling it.');
    }

    /** @return array<string, mixed> */
    private function validatePage(Request $request, SeoManager $seo): array
    {
        return $request->validate([
            'route' => ['required', 'string', Rule::in(array_keys($seo->publicRouteCatalog()))],
            'page_name' => ['required', 'string', 'max:120'],
            'enabled' => ['sometimes', 'boolean'],
            'title' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:320'],
            'keywords' => ['nullable', 'string', 'max:1000'],
            'canonical_url' => [
                'nullable', 'string', 'max:2048',
                function (string $attribute, mixed $value, Closure $fail) use ($seo, $request): void {
                    if (is_string($value) && trim($value) !== ''
                        && !$seo->isValidCanonicalUrl(
                            $value,
                            (string) ($seo->settings()['global']['canonical_base_url'] ?? ''),
                            is_string($request->input('route')) ? $request->input('route') : '',
                        )) {
                        $fail('Use a valid http(s) canonical URL on the configured site origin and the selected public route.');
                    }
                },
            ],
            'robots_index' => ['sometimes', 'boolean'],
            'robots_follow' => ['sometimes', 'boolean'],
            'og_title' => ['nullable', 'string', 'max:255'],
            'og_description' => ['nullable', 'string', 'max:320'],
            'og_image' => [
                'nullable', 'string', 'max:2048',
                function (string $attribute, mixed $value, Closure $fail) use ($seo): void {
                    if (is_string($value) && trim($value) !== '' && !$seo->isValidImageUrl($value)) {
                        $fail('Use an HTTPS image URL or a safe root-relative image path.');
                    }
                },
            ],
            'twitter_card' => ['required', Rule::in(['summary', 'summary_large_image'])],
            'twitter_title' => ['nullable', 'string', 'max:255'],
            'twitter_description' => ['nullable', 'string', 'max:320'],
            'twitter_image' => [
                'nullable', 'string', 'max:2048',
                function (string $attribute, mixed $value, Closure $fail) use ($seo): void {
                    if (is_string($value) && trim($value) !== '' && !$seo->isValidImageUrl($value)) {
                        $fail('Use an HTTPS image URL or a safe root-relative image path.');
                    }
                },
            ],
            'json_ld' => [
                'nullable', 'string', 'max:30000',
                function (string $attribute, mixed $value, Closure $fail) use ($seo): void {
                    try {
                        $seo->normalizeJsonLd(is_string($value) ? $value : '');
                    } catch (\InvalidArgumentException $exception) {
                        $fail($exception->getMessage());
                    }
                },
            ],
        ]);
    }

    /** @param array<string, mixed> $valid @return array<string, mixed> */
    private function pageFromInput(array $valid, string $id, string $createdAt, string $updatedAt): array
    {
        return [
            'id' => $id,
            'page_name' => $this->clean($valid['page_name'] ?? ''),
            'route' => (string) ($valid['route'] ?? ''),
            'enabled' => (bool) ($valid['enabled'] ?? false),
            'title' => $this->clean($valid['title'] ?? ''),
            'description' => $this->clean($valid['description'] ?? ''),
            'keywords' => $this->clean($valid['keywords'] ?? ''),
            'canonical_url' => trim((string) ($valid['canonical_url'] ?? '')),
            'robots_index' => (bool) ($valid['robots_index'] ?? false),
            'robots_follow' => (bool) ($valid['robots_follow'] ?? false),
            'og_title' => $this->clean($valid['og_title'] ?? ''),
            'og_description' => $this->clean($valid['og_description'] ?? ''),
            'og_image' => trim((string) ($valid['og_image'] ?? '')),
            'twitter_card' => (string) ($valid['twitter_card'] ?? 'summary'),
            'twitter_title' => $this->clean($valid['twitter_title'] ?? ''),
            'twitter_description' => $this->clean($valid['twitter_description'] ?? ''),
            'twitter_image' => trim((string) ($valid['twitter_image'] ?? '')),
            'json_ld' => app(SeoManager::class)->normalizeJsonLd(is_string($valid['json_ld'] ?? null) ? $valid['json_ld'] : ''),
            'created_at' => $createdAt,
            'updated_at' => $updatedAt,
        ];
    }

    private function clean(mixed $value): string
    {
        return is_string($value) ? trim(strip_tags($value)) : '';
    }
}
