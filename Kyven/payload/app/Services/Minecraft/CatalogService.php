<?php

namespace Pterodactyl\Services\Minecraft;

use Illuminate\Support\Facades\Http;

class CatalogService
{
    public const AGENT = 'KyvenPanel/1.5';

    public function json(string $url, array $query = []): array
    {
        $response = Http::withHeaders(['User-Agent' => self::AGENT, 'Accept' => 'application/json'])
            ->connectTimeout(5)
            ->timeout(20)
            ->get($url, $query);

        abort_unless($response->successful(), 502, 'The download provider is unavailable. Please try again.');
        $data = $response->json();
        abort_unless(is_array($data), 502, 'Invalid response from download provider.');

        return $data;
    }

    public function softwareVersions(string $kind): array
    {
        return cache()->remember('mc-catalog-versions:' . $kind, 300, function () use ($kind): array {
            if ($kind === 'paper') {
                $data = $this->json('https://fill.papermc.io/v3/projects/paper');

                return array_values(array_filter(
                    array_merge(...array_values($data['versions'] ?? [])),
                    fn ($version) => preg_match('/^\d+(?:\.\d+){1,2}$/', $version),
                ));
            }

            if ($kind === 'purpur') {
                return array_reverse($this->json('https://api.purpurmc.org/v2/purpur')['versions'] ?? []);
            }

            if ($kind === 'vanilla') {
                $versions = $this->json('https://piston-meta.mojang.com/mc/game/version_manifest_v2.json')['versions'] ?? [];

                return array_values(array_map(
                    fn ($version) => $version['id'],
                    array_filter($versions, fn ($version) => ($version['type'] ?? '') === 'release'),
                ));
            }

            if ($kind === 'fabric') {
                $versions = $this->json('https://meta.fabricmc.net/v2/versions/game');

                return array_values(array_column(array_filter($versions, fn ($version) => $version['stable'] ?? false), 'version'));
            }

            abort(422, 'Unknown server software.');
        });
    }

    public function resolveSoftware(string $kind, string $version): array
    {
        abort_unless(in_array($version, $this->softwareVersions($kind), true), 422, 'Choose an available stable version.');

        if ($kind === 'paper') {
            $builds = $this->json('https://fill.papermc.io/v3/projects/paper/versions/' . rawurlencode($version) . '/builds');
            $build = collect($builds)->first(fn ($item) => in_array(strtoupper($item['channel'] ?? ''), ['STABLE', 'RECOMMENDED'], true)
                && isset($item['downloads']['server:default']['url']));
            abort_unless($build, 422, 'No stable build is available for this version.');
            $download = $build['downloads']['server:default'];

            return [
                'url' => $download['url'],
                'filename' => $download['name'],
                'version' => $version,
                'build' => (string) $build['id'],
                'sha256' => $download['checksums']['sha256'] ?? null,
            ];
        }

        if ($kind === 'purpur') {
            $latest = $this->json('https://api.purpurmc.org/v2/purpur/' . rawurlencode($version) . '/latest');
            abort_unless(isset($latest['build']), 502, 'No Purpur build is available.');

            return [
                'url' => 'https://api.purpurmc.org/v2/purpur/' . rawurlencode($version) . '/' . rawurlencode((string) $latest['build']) . '/download',
                'filename' => 'purpur-' . $version . '-' . $latest['build'] . '.jar',
                'version' => $version,
                'build' => (string) $latest['build'],
            ];
        }

        if ($kind === 'vanilla') {
            $manifest = $this->json('https://piston-meta.mojang.com/mc/game/version_manifest_v2.json');
            $release = collect($manifest['versions'] ?? [])->firstWhere('id', $version);
            abort_unless(is_array($release) && isset($release['url']), 422, 'The selected Minecraft release is not available.');
            $this->allowUrl($release['url'], ['piston-meta.mojang.com', 'launchermeta.mojang.com']);
            $download = $this->json($release['url'])['downloads']['server'] ?? null;
            abort_unless(is_array($download) && isset($download['url']), 422, 'No server download is available for this release.');

            return [
                'url' => $download['url'],
                'filename' => 'vanilla-' . $version . '.jar',
                'version' => $version,
                'build' => 'release',
                'sha1' => $download['sha1'] ?? null,
            ];
        }

        $loaders = $this->json('https://meta.fabricmc.net/v2/versions/loader/' . rawurlencode($version));
        $loader = collect($loaders)->first(fn ($item) => $item['loader']['stable'] ?? false)['loader']['version'] ?? null;
        $installers = $this->json('https://meta.fabricmc.net/v2/versions/installer');
        $installer = collect($installers)->first(fn ($item) => $item['stable'] ?? false)['version'] ?? null;
        abort_unless($loader && $installer, 422, 'No stable Fabric loader is available for this version.');

        return [
            'url' => 'https://meta.fabricmc.net/v2/versions/loader/' . rawurlencode($version) . '/' . rawurlencode($loader) . '/' . rawurlencode($installer) . '/server/jar',
            'filename' => 'fabric-' . $version . '-' . $loader . '.jar',
            'version' => $version,
            'build' => $loader,
        ];
    }

    public function pluginSearch(string $query, string $loader, string $version, int $offset, string $provider = 'modrinth'): array
    {
        if ($provider === 'hangar') {
            return $this->hangarSearch($query, $version, $offset);
        }

        abort_unless($provider === 'modrinth', 422, 'Choose a supported plugin catalog.');
        $loaders = $loader === 'paper' ? ['paper', 'spigot', 'bukkit'] : ($loader === 'spigot' ? ['spigot', 'bukkit'] : [$loader]);
        $facets = [[in_array($loader, ['forge', 'fabric', 'neoforge'], true) ? 'project_type:mod' : 'project_type:plugin'], array_map(fn ($item) => 'categories:' . $item, $loaders), ['versions:' . $version]];
        $data = $this->json('https://api.modrinth.com/v2/search', [
            'query' => $query,
            'facets' => json_encode($facets),
            'limit' => 12,
            'offset' => $offset,
            'index' => 'downloads',
        ]);

        return [
            'total' => (int) ($data['total_hits'] ?? 0),
            'provider' => 'modrinth',
            'items' => array_map(fn ($project) => [
                'id' => $project['project_id'],
                'slug' => $project['slug'],
                'title' => $project['title'],
                'description' => $project['description'],
                'author' => $project['author'],
                'downloads' => (int) $project['downloads'],
                'icon' => $this->safeIcon($project['icon_url'] ?? null, 'cdn.modrinth.com'),
            ], $data['hits'] ?? []),
        ];
    }

    public function pluginVersions(string $project, string $loader, string $version, string $provider = 'modrinth'): array
    {
        if ($provider === 'hangar') {
            return $this->hangarVersions($project, $version);
        }

        abort_unless($provider === 'modrinth', 422, 'Choose a supported plugin catalog.');
        $loaders = $loader === 'paper' ? ['paper', 'spigot', 'bukkit'] : ($loader === 'spigot' ? ['spigot', 'bukkit'] : [$loader]);
        $versions = $this->json('https://api.modrinth.com/v2/project/' . rawurlencode($project) . '/version', [
            'loaders' => json_encode($loaders),
            'game_versions' => json_encode([$version]),
            'include_changelog' => 'false',
        ]);

        return array_values(array_map(fn ($item) => [
            'id' => $item['id'],
            'name' => $item['name'],
            'number' => $item['version_number'],
            'published' => $item['date_published'],
            'game_versions' => $item['game_versions'],
            'loaders' => $item['loaders'],
            'dependencies' => array_values(array_filter($item['dependencies'] ?? [], fn ($dependency) => ($dependency['dependency_type'] ?? '') === 'required')),
        ], array_filter($versions, fn ($item) => ($item['version_type'] ?? '') === 'release')));
    }

    public function resolvePlugin(string $project, string $id, string $loader, string $gameVersion, string $provider = 'modrinth'): array
    {
        if ($provider === 'hangar') {
            return $this->resolveHangarPlugin($project, $id, $gameVersion);
        }

        abort_unless($provider === 'modrinth', 422, 'Choose a supported plugin catalog.');
        $version = $this->json('https://api.modrinth.com/v2/version/' . rawurlencode($id));
        abort_unless(($version['project_id'] ?? '') === $project && ($version['version_type'] ?? '') === 'release', 422, 'Select a stable version from this project.');

        $loaders = $loader === 'paper' ? ['paper', 'spigot', 'bukkit'] : ($loader === 'spigot' ? ['spigot', 'bukkit'] : [$loader]);
        abort_unless(in_array($gameVersion, $version['game_versions'] ?? [], true) && count(array_intersect($loaders, $version['loaders'] ?? [])), 422, 'This plugin version is not compatible with the selected server type and game version.');
        $file = collect($version['files'] ?? [])->first(fn ($item) => ($item['primary'] ?? false) && str_ends_with(strtolower($item['filename']), '.jar'))
            ?? collect($version['files'] ?? [])->first(fn ($item) => str_ends_with(strtolower($item['filename']), '.jar'));
        abort_unless($file, 422, 'No installable JAR file is available in this release.');

        return [
            'url' => $file['url'],
            'filename' => $project . '-' . $id . '-' . basename($file['filename']),
            'version' => $version['version_number'],
            'dependencies' => array_values(array_filter($version['dependencies'] ?? [], fn ($dependency) => ($dependency['dependency_type'] ?? '') === 'required')),
        ];
    }

    public function allowUrl(string $url, ?array $hosts = null): void
    {
        $hosts ??= [
            'fill-data.papermc.io', 'downloads.papermc.io', 'api.purpurmc.org',
            'piston-data.mojang.com', 'launcher.mojang.com', 'meta.fabricmc.net',
            'cdn.modrinth.com', 'hangarcdn.papermc.io',
        ];
        abort_unless(
            parse_url($url, PHP_URL_SCHEME) === 'https'
                && in_array(strtolower((string) parse_url($url, PHP_URL_HOST)), $hosts, true)
                && !parse_url($url, PHP_URL_USER)
                && !parse_url($url, PHP_URL_PASS),
            422,
            'The provider returned an unsupported download host.',
        );
    }

    private function hangarSearch(string $query, string $gameVersion, int $offset): array
    {
        abort_unless(config('kyven_addons.enabled') && config('kyven_addons.hangar.enabled'), 404, 'Hangar plugin search is disabled by the administrator.');
        $data = $this->json('https://hangar.papermc.io/api/v1/projects', [
            'q' => $query,
            'limit' => 12,
            'offset' => $offset,
        ]);
        $items = [];
        foreach ($data['result'] ?? [] as $project) {
            $supported = $project['supportedPlatforms']['PAPER'] ?? [];
            if (!is_array($supported) || !$this->supportsVersion($supported, $gameVersion)) {
                continue;
            }
            $namespace = $project['namespace'] ?? [];
            $items[] = [
                'id' => (string) ($project['id'] ?? ''),
                'slug' => (string) (($namespace['owner'] ?? '') . '/' . ($namespace['slug'] ?? '')),
                'title' => (string) ($project['name'] ?? ''),
                'description' => mb_substr(strip_tags((string) ($project['description'] ?? '')), 0, 500),
                'author' => (string) ($namespace['owner'] ?? $project['owner'] ?? 'Hangar author'),
                'downloads' => (int) ($project['stats']['downloads'] ?? 0),
                'icon' => $this->safeIcon($project['avatarUrl'] ?? null, 'hangarcdn.papermc.io'),
            ];
        }

        return [
            'total' => (int) ($data['pagination']['count'] ?? count($items)),
            'provider' => 'hangar',
            'items' => $items,
        ];
    }

    private function hangarVersions(string $project, string $gameVersion): array
    {
        abort_unless(config('kyven_addons.enabled') && config('kyven_addons.hangar.enabled'), 404, 'Hangar plugin search is disabled by the administrator.');
        abort_unless(preg_match('/\A\d{1,12}\z/', $project) === 1, 422, 'Invalid Hangar project.');
        $data = $this->json('https://hangar.papermc.io/api/v1/projects/' . rawurlencode($project) . '/versions', [
            'limit' => 25,
            'offset' => 0,
            'channel' => 'Release',
            'platform' => 'PAPER',
            'platformVersion' => $gameVersion,
        ]);

        return array_values(array_map(fn ($version) => [
            'id' => (string) ($version['id'] ?? ''),
            'name' => (string) ($version['name'] ?? ''),
            'number' => (string) ($version['name'] ?? ''),
            'published' => (string) ($version['createdAt'] ?? ''),
            'game_versions' => $version['platformDependencies']['PAPER'] ?? [],
            'loaders' => ['paper'],
            'dependencies' => array_values(array_map(fn ($dependency) => [
                'name' => $dependency['name'] ?? 'Required plugin',
                'project_id' => isset($dependency['projectId']) ? (string) $dependency['projectId'] : null,
                'required' => (bool) ($dependency['required'] ?? false),
                'provider' => 'hangar',
            ], array_filter($version['pluginDependencies']['PAPER'] ?? [], fn ($dependency) => $dependency['required'] ?? false))),
        ], array_filter($data['result'] ?? [], function ($version) use ($gameVersion): bool {
            $download = $version['downloads']['PAPER'] ?? [];
            return ($version['channel']['name'] ?? '') === 'Release'
                && !empty($download['downloadUrl'])
                && empty($download['externalUrl'])
                && $this->supportsVersion($version['platformDependencies']['PAPER'] ?? [], $gameVersion);
        })));
    }

    private function resolveHangarPlugin(string $project, string $id, string $gameVersion): array
    {
        $version = collect($this->hangarVersionsRaw($project, $gameVersion))
            ->first(fn ($item) => (string) ($item['id'] ?? '') === $id);
        abort_unless(is_array($version), 422, 'Choose a stable Hangar release compatible with this Minecraft version.');

        $download = $version['downloads']['PAPER'] ?? [];
        $url = (string) ($download['downloadUrl'] ?? '');
        abort_unless($url !== '' && empty($download['externalUrl']), 422, 'This Hangar release does not provide a direct JAR download.');
        $this->allowUrl($url, ['hangarcdn.papermc.io']);
        $rawFilename = (string) ($download['fileInfo']['name'] ?? basename((string) parse_url($url, PHP_URL_PATH)));
        $filename = preg_replace('/[^A-Za-z0-9._+\-]/', '_', basename($rawFilename)) ?? '';
        abort_unless(preg_match('/\A[A-Za-z0-9._+\-]{1,220}\.jar\z/i', $filename) === 1, 422, 'Hangar returned an unsupported JAR filename.');

        return [
            'url' => $url,
            'filename' => 'hangar-' . $project . '-' . (string) $version['id'] . '-' . $filename,
            'version' => (string) ($version['name'] ?? $version['id']),
            'dependencies' => array_values(array_filter($version['pluginDependencies']['PAPER'] ?? [], fn ($dependency) => $dependency['required'] ?? false)),
        ];
    }

    private function hangarVersionsRaw(string $project, string $gameVersion): array
    {
        abort_unless(config('kyven_addons.enabled') && config('kyven_addons.hangar.enabled'), 404, 'Hangar plugin search is disabled by the administrator.');
        abort_unless(preg_match('/\A\d{1,12}\z/', $project) === 1 && preg_match('/\A[a-zA-Z0-9._-]{1,32}\z/', $gameVersion) === 1, 422, 'Invalid Hangar project or Minecraft version.');

        $data = $this->json('https://hangar.papermc.io/api/v1/projects/' . rawurlencode($project) . '/versions', [
            'limit' => 25,
            'offset' => 0,
            'channel' => 'Release',
            'platform' => 'PAPER',
            'platformVersion' => $gameVersion,
        ]);

        return array_values(array_filter($data['result'] ?? [], fn ($version) => ($version['channel']['name'] ?? '') === 'Release'
            && !empty($version['downloads']['PAPER']['downloadUrl'])
            && empty($version['downloads']['PAPER']['externalUrl'])
            && $this->supportsVersion($version['platformDependencies']['PAPER'] ?? [], $gameVersion)));
    }

    private function supportsVersion(array $supported, string $version): bool
    {
        foreach ($supported as $entry) {
            $entry = (string) $entry;
            if ($entry === $version) {
                return true;
            }
            if (preg_match('/\A(\d+(?:\.\d+){0,3})-(\d+(?:\.\d+){0,3})\z/', $entry, $range)
                && version_compare($version, $range[1], '>=')
                && version_compare($version, $range[2], '<=')) {
                return true;
            }
        }

        return false;
    }

    private function safeIcon(?string $url, string $host): ?string
    {
        return $url
            && parse_url($url, PHP_URL_SCHEME) === 'https'
            && strtolower((string) parse_url($url, PHP_URL_HOST)) === $host
            ? $url
            : null;
    }
}
