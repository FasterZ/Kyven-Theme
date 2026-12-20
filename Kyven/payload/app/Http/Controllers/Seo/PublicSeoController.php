<?php

declare(strict_types=1);

namespace Pterodactyl\Http\Controllers\Seo;

use Illuminate\Http\Response;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Services\Kyven\SeoManager;

final class PublicSeoController extends Controller
{
    public function sitemap(SeoManager $seo): Response
    {
        return response($seo->sitemapXml(), 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
            'Cache-Control' => 'public, max-age=300, stale-while-revalidate=60',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    public function robots(SeoManager $seo): Response
    {
        return response($seo->robotsTxt(), 200, [
            'Content-Type' => 'text/plain; charset=UTF-8',
            'Cache-Control' => 'public, max-age=300, stale-while-revalidate=60',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
