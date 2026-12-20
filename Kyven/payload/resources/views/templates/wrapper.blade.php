@php($kyvenSeoMeta = app(\Pterodactyl\Services\Kyven\SeoManager::class)->metadataForRequest(request()))
<!DOCTYPE html>
<html lang="{{ $kyvenSeoMeta['language'] }}">
    <head>
        <title>{{ $kyvenSeoMeta['title'] }}</title>

        @section('meta')
            <meta charset="utf-8">
            <meta http-equiv="X-UA-Compatible" content="IE=edge">
            <meta content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" name="viewport">
            <meta name="csrf-token" content="{{ csrf_token() }}">
            <meta name="robots" content="{{ $kyvenSeoMeta['robots'] }}">
            @if($kyvenSeoMeta['seo_enabled'] && $kyvenSeoMeta['description'])
                <meta name="description" content="{{ $kyvenSeoMeta['description'] }}">
            @endif
            @if($kyvenSeoMeta['seo_enabled'] && $kyvenSeoMeta['keywords'])
                <meta name="keywords" content="{{ $kyvenSeoMeta['keywords'] }}">
            @endif
            @if($kyvenSeoMeta['seo_enabled'] && $kyvenSeoMeta['canonical_url'])
                <link rel="canonical" href="{{ $kyvenSeoMeta['canonical_url'] }}">
            @endif
            @if($kyvenSeoMeta['seo_enabled'] && $kyvenSeoMeta['og_title'])
                <meta property="og:type" content="{{ $kyvenSeoMeta['og_type'] }}">
                <meta property="og:title" content="{{ $kyvenSeoMeta['og_title'] }}">
                @if($kyvenSeoMeta['og_description'])<meta property="og:description" content="{{ $kyvenSeoMeta['og_description'] }}">@endif
                @if($kyvenSeoMeta['og_url'])<meta property="og:url" content="{{ $kyvenSeoMeta['og_url'] }}">@endif
                @if($kyvenSeoMeta['og_site_name'])<meta property="og:site_name" content="{{ $kyvenSeoMeta['og_site_name'] }}">@endif
                <meta property="og:locale" content="{{ $kyvenSeoMeta['locale'] }}">
                @if($kyvenSeoMeta['og_image'])<meta property="og:image" content="{{ $kyvenSeoMeta['og_image'] }}">@endif
            @endif
            @if($kyvenSeoMeta['seo_enabled'] && $kyvenSeoMeta['twitter_card'])
                <meta name="twitter:card" content="{{ $kyvenSeoMeta['twitter_card'] }}">
                @if($kyvenSeoMeta['twitter_title'])<meta name="twitter:title" content="{{ $kyvenSeoMeta['twitter_title'] }}">@endif
                @if($kyvenSeoMeta['twitter_description'])<meta name="twitter:description" content="{{ $kyvenSeoMeta['twitter_description'] }}">@endif
                @if($kyvenSeoMeta['twitter_image'])<meta name="twitter:image" content="{{ $kyvenSeoMeta['twitter_image'] }}">@endif
            @endif
            @if($kyvenSeoMeta['seo_enabled'])
                @foreach([
                    'google-site-verification' => 'google',
                    'msvalidate.01' => 'bing',
                    'yandex-verification' => 'yandex',
                    'baidu-site-verification' => 'baidu',
                ] as $verificationName => $verificationKey)
                    @if(!empty($kyvenSeoMeta['verification'][$verificationKey]))
                        <meta name="{{ $verificationName }}" content="{{ $kyvenSeoMeta['verification'][$verificationKey] }}">
                    @endif
                @endforeach
            @endif
            @if($kyvenSeoMeta['seo_enabled'] && $kyvenSeoMeta['json_ld'])
                {{-- JSON-LD is validated, restricted to schema.org types, and JSON_HEX_* encoded. --}}
                <script type="application/ld+json">{!! $kyvenSeoMeta['json_ld'] !!}</script>
            @endif
            <link rel="apple-touch-icon" sizes="180x180" href="/favicons/apple-touch-icon.png">
            <link rel="icon" type="image/png" href="/favicons/favicon-32x32.png" sizes="32x32">
            <link rel="icon" type="image/png" href="/favicons/favicon-16x16.png" sizes="16x16">
            <link rel="manifest" href="/favicons/manifest.json">
            <link rel="mask-icon" href="/favicons/safari-pinned-tab.svg" color="#bc6e3c">
            <link rel="shortcut icon" href="/favicons/favicon.ico">
            <meta name="msapplication-config" content="/favicons/browserconfig.xml">
            <meta name="theme-color" content="#0e4688">
        @show

        @section('user-data')
            @if(!is_null(Auth::user()))
                <script>
                    window.PterodactylUser = {!! json_encode(Auth::user()->toVueObject()) !!};
                </script>
            @endif
            @if(!empty($siteConfiguration))
                <script>
                    window.SiteConfiguration = {!! json_encode($siteConfiguration) !!};
                </script>
            @endif
        @show

        @yield('assets')

        @include('layouts.scripts')
        @auth
        @include('partials.panel-theme')
        @endauth
    </head>
    <body class="{{ $css['body'] ?? 'bg-neutral-50' }}">
        @section('content')
            @yield('above-container')
            @yield('container')
            @yield('below-container')
        @show
        @section('scripts')
            {!! $asset->js('main.js') !!}
        @show
    </body>
</html>
