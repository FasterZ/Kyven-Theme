<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Kyven license required</title>
    <style>
        :root { color-scheme: light dark; }
        body { margin: 0; padding: 32px 16px; font: 16px/1.55 system-ui, sans-serif; background: #0b1220; color: #e5e7eb; }
        main { max-width: 640px; margin: 8vh auto; padding: 28px; border: 1px solid #334155; border-radius: 14px; background: #111827; }
        h1 { margin: 0 0 12px; font-size: 1.55rem; }
        p { color: #cbd5e1; }
        .status { display: inline-block; margin: 0 0 10px; padding: 4px 10px; border-radius: 999px; background: #312e81; color: #e0e7ff; font-size: .9rem; }
        code { overflow-wrap: anywhere; }
    </style>
</head>
<body>
<main>
    <p class="status">{{ $status['status_label'] ?? 'License required' }}</p>
    <h1>Kyven features are locked</h1>
    <p>{{ $status['message'] ?? 'A panel administrator must activate a valid Kyven license.' }}</p>
    <p>Ask your panel administrator to review the license at <code>/admin/kyven-addons</code>. Pterodactyl core services are not affected.</p>
</main>
</body>
</html>
