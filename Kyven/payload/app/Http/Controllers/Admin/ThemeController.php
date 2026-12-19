<?php

namespace Pterodactyl\Http\Controllers\Admin;

use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Pterodactyl\Http\Controllers\Controller;
use Pterodactyl\Models\Server;
use Pterodactyl\Services\Theme\PanelTheme;

class ThemeController extends Controller
{
    public function index(PanelTheme $theme): View
    {
        return view('admin.theme', [
            'theme' => $theme->get(),
            'previewServer' => Server::query()->value('uuidShort'),
        ]);
    }

    public function preview(Request $request, PanelTheme $theme): View
    {
        $page = (string) $request->query('page', 'dashboard');
        abort_unless(in_array($page, ['dashboard', 'account', 'console'], true), 404);

        return view('admin.theme-preview', ['theme' => $theme->get(), 'page' => $page]);
    }

    public function update(Request $request, PanelTheme $theme): RedirectResponse
    {
        if ($request->input('action') === 'reset') {
            $theme->save($theme->defaults());

            return redirect()->route('admin.theme')->with('status', 'Default theme restored.');
        }

        $rules = [
            'name' => 'required|string|max:60',
            'footer' => 'nullable|string|max:200',
            'footer_url' => 'nullable|url:http,https|max:500',
            'radius' => 'required|integer|min:0|max:24',
            'companion' => 'nullable|boolean',
        ];
        foreach (['accent', 'background', 'surface', 'sidebar', 'text', 'muted', 'border'] as $key) {
            $rules[$key] = ['required', 'regex:/^#[0-9a-fA-F]{6}$/'];
        }
        foreach (['logo', 'icon', 'wallpaper'] as $key) {
            $rules[$key] = ['nullable', 'image', 'mimes:png,jpg,jpeg,webp', 'max:5120', 'dimensions:max_width=6000,max_height=6000'];
            $rules['remove_' . $key] = 'nullable|boolean';
        }
        foreach ([
            'card_style' => 'banner,flat,compact',
            'nav_style' => 'outline,filled,minimal',
            'density' => 'comfortable,compact',
            'stats_style' => 'default,reversed,minimal',
            'announcement_icon' => 'info,megaphone,check,warning,fire',
        ] as $key => $values) {
            $rules[$key] = 'required|in:' . $values;
        }
        foreach (['announcement_enabled', 'announcement_dismissible'] as $key) {
            $rules[$key] = 'nullable|boolean';
        }
        $rules['announcement'] = 'nullable|string|max:1000';
        $rules['announcement_color'] = ['required', 'regex:/^#[0-9a-fA-F]{6}$/'];
        foreach (['cta_label', 'support_label'] as $key) {
            $rules[$key] = 'nullable|string|max:60';
        }
        foreach (['cta_url', 'support_url', 'discord_url'] as $key) {
            $rules[$key] = 'nullable|url:http,https|max:500';
        }

        $valid = $request->validate($rules);
        $data = $theme->get();
        foreach (['name', 'accent', 'background', 'surface', 'sidebar', 'text', 'muted', 'border', 'footer', 'footer_url', 'radius'] as $key) {
            $data[$key] = $valid[$key] ?? '';
        }
        foreach (['card_style', 'nav_style', 'density', 'stats_style', 'announcement', 'announcement_color', 'announcement_icon', 'cta_label', 'cta_url', 'support_label', 'support_url', 'discord_url'] as $key) {
            $data[$key] = $valid[$key] ?? '';
        }
        foreach (['companion', 'announcement_enabled', 'announcement_dismissible'] as $key) {
            $data[$key] = $request->boolean($key);
        }

        foreach (['logo', 'icon', 'wallpaper'] as $key) {
            if ($request->boolean('remove_' . $key)) {
                $data[$key] = $key === 'logo' ? $theme->defaults()['logo'] : '';
            }
            if (!$request->hasFile($key)) {
                continue;
            }

            $file = $request->file($key);
            $name = bin2hex(random_bytes(16)) . '.' . $file->extension();
            $directory = public_path('assets/theme-uploads');
            File::ensureDirectoryExists($directory, 0755, true);
            $file->move($directory, $name);
            $data[$key] = '/assets/theme-uploads/' . $name;
        }

        $theme->save($data);

        return redirect()->route('admin.theme')->with('status', 'Theme saved. Refresh the panel to see changes.');
    }
}
