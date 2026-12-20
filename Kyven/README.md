# Kyven 1.5.2

Kyven is a Pterodactyl theme rebrand with optional Minecraft and panel add-ons. This release targets an existing Linux Pterodactyl **1.15.3** installation. It does not install Pterodactyl, Wings, Java, or Minecraft servers.

This Kyven 1.5.2 update adds a root-admin SEO Manager with persisted global and allowlisted page metadata, server-rendered crawler tags, safe JSON-LD, verification-token fields, dynamic `robots.txt` and `sitemap.xml`, and technical checks/previews. It also restores the theme editor's missing browser script, makes the live desktop preview fill its stage, and fixes server-user visibility for Google Drive backup history. The Cloudflare Subdomain Manager configures DNS TTL and runs its access test from the same screen. Google Drive's panel-wide toggle gates API operations, scheduled backups, and queued jobs without deleting user-owned files. Licensing defaults and test fixtures use Kyven 1.5.2, and the add-on page no longer renders stale orphan data. The installer copies only indexed package files; development dependencies are not installed on the panel. SEO settings use Kyven's existing encrypted settings row, so no SEO-specific migration is required.

## Install

Extract `Kyven.zip`, enter the extracted `Kyven` folder, and run as root:

```bash
sudo bash install.sh theme /var/www/pterodactyl
```

The installer accepts the direct form too:

```bash
sudo bash install.sh /var/www/pterodactyl
```

Read-only preflight (no panel files are changed):

```bash
sudo bash install.sh theme /var/www/pterodactyl --check
```

The installer verifies package checksums and the exact panel version, checks required PHP extensions, backs up replaced files and Kyven theme settings under `/var/backups/kyven-*`, copies only the paths in the package's indexed payload file list (excluding `node_modules`), runs database migrations, clears Laravel caches, and verifies installed files, frontend integrity, admin routes, and required tables. No Node/Yarn build is needed on the panel server; compiled assets and source are included.

Use `--keep-branding` instead of `--check` to preserve the target panel's saved theme settings. Otherwise Kyven branding is applied. Refresh the browser with `Ctrl+Shift+R` after installation.

## Optional add-ons

Manage panel-wide switches at **Administration → Kyven Add-ons**. These controls do not grant server permissions; Pterodactyl permissions still apply. Settings are stored in the panel database. The Cloudflare token is encrypted with Laravel's application key (`APP_KEY`); keep that key stable and backed up.

### License activation

The package includes the Kyven license-service origin and its matching public Ed25519 verification key as defaults. An ordinary buyer does **not** need to edit `.env` or run Artisan commands: a panel root administrator opens **Administration → Kyven Add-ons**, pastes the supplied license key, and clicks **Activate / retry**. The key is stored encrypted by the panel. Environment overrides (`KYVEN_LICENSE_SERVICE_URL` and `KYVEN_LICENSE_PUBLIC_KEY_B64`) are optional and should only be used with a matching URL/key pair.

**Current endpoint caveat:** this build is preconfigured for `https://kyven-license-staging.vercel.app`, the current staging licensing deployment. The public-key endpoint was checked, but a live customer-key activation was not tested. This is suitable for testing against that service; before treating the package as a production sales release, move the defaults to your stable production license service and matching public key, then complete an end-to-end activation test. Never put the signing private key or a license-server secret in this package.

- **Plugin catalog:** Modrinth remains available as before. Paper servers can also search stable releases from Hangar when the administrator enables that provider. Compatibility is checked against the selected Minecraft version. Required dependencies are shown but must be installed separately.
- **RCON controls:** Find the controls on a Minecraft server's **Players** page. Enable `enable-rcon=true`, set a strong `rcon.password`, and configure `rcon.port` in `server.properties`. Assign that port as an additional server allocation and allow the panel host to reach the node/port through its firewall. RCON is unencrypted: keep it on a trusted network and restrict access to the panel host. Users need file-content read and console-control permissions. The password is not sent to the browser; supported actions are confirmed and logged.
- **Cloudflare subdomains:** Enable the module and save a managed domain inside the selected zone, its Zone ID, a scoped API token with Zone Read, DNS Read, and DNS Write for that zone, and a TTL (use `1` for automatic or `60–86400` seconds). **Test saved Cloudflare configuration** checks the zone/domain and read permissions without creating a record; DNS Write is used when provisioning or removing records. Server users with allocation permissions can create a DNS-only A, AAAA, or CNAME record for the primary allocation; non-default Minecraft ports also get an SRV record. Existing records are never overwritten. Deleting a server attempts DNS cleanup; failures are retained for retry in the admin page. The API token is required only for this feature.
- **MOTD Maker:** Minecraft server users with file-content read permission can preview legacy color/style codes; saving also requires file update and file create permissions because Kyven writes a backup. Changes edit only `motd` in `server.properties`; restart the server to apply them.
- **Google Drive backups:** Available on each server's Backups page to users with `backup.read`; connecting Drive and managing schedules/manual backups also requires `backup.create` and `backup.download`. Panel administrators can switch the feature on or off under **Administration → Kyven Add-ons**. While off, existing history remains visible and disconnect remains available, but new backup operations, scheduling, and queued processing are gated; disabling the add-on does not delete user-owned Drive files. Users may back up the full server tree or exclude selected files/folders (the file browser additionally needs `file.read`), set a 1–168 hour interval and 1–100 backup retention, and create manual backups. Panel administrators must set `KYVEN_GOOGLE_DRIVE_CLIENT_ID`, `KYVEN_GOOGLE_DRIVE_CLIENT_SECRET`, and the exact OAuth callback `/auth/kyven/google-drive/callback` (for example, `https://panel.kyvencloud.site/auth/kyven/google-drive/callback`). Automatic/manual jobs require a valid Kyven license, an asynchronous queue connection with a running worker, and the Laravel scheduler/cron. Configure these panel-wide prerequisites before asking server users to link Drive.
- **Authentication:** Public registration is enabled by default and sends a password-setup email through the panel's native account flow. Close registration using the admin switch or `KYVEN_AUTH_REGISTRATION_ENABLED=false` in `.env`, then run `php artisan optimize:clear`. Discord sign-in is optional and disabled by default. Configure an OAuth callback at `https://your-panel.example/auth/discord/callback`, then set `KYVEN_DISCORD_ENABLED=true`, `KYVEN_DISCORD_CLIENT_ID`, `KYVEN_DISCORD_CLIENT_SECRET`, and `KYVEN_DISCORD_REDIRECT_URI` in `.env`. It requires a verified Discord email matching an existing account and honors panel 2FA. Keep SMTP and any enabled reCAPTCHA configured before inviting users to register.

## SEO Manager

Open **Administration → SEO Manager** as a Pterodactyl root administrator. Settings are stored in the existing encrypted `kyven_addon_settings` record under the `seo` section, alongside other Kyven add-ons; no SEO table or migration is added. Keep Laravel's `APP_KEY` unchanged and backed up so existing encrypted settings remain readable.

The manager deliberately supports only the public guest-facing `/auth/login` page and `/auth/register` when registration is enabled and its local Kyven license allows the route. The authenticated panel dashboard, admin, account, server, API, billing, support, password-reset, login-checkpoint, and OAuth paths cannot receive page-level SEO overrides. Kyven does not make protected routes public. The shared Blade wrapper emits metadata in the initial HTML response before React runs, so crawlers do not need client-side JavaScript to see it.

### Configure

1. Set **Canonical base URL** to the site's origin only, for example `https://panel.example.com` (scheme, host, and optional port; no path, query, or fragment). This helps generate canonical links and absolute sitemap locations.
2. Enter the verified site title, optional suffix, description, language/locale, and a safe HTTPS or root-relative social image. Use page-level title/description fields when you want different text for a supported route.
3. Enable **SEO metadata** to render the saved tags. Indexing is a separate opt-in: global indexing must be on, and the route's effective robots directive must be `index` (the global default applies when no page record exists; a saved page record must itself be enabled and indexable). Defaults are conservative; disabled SEO or indexing produces `noindex, nofollow` and an empty sitemap.
4. Review the live local search/social preview, length counters, technical analysis, current robots preview, and sitemap URL list. These are checks and previews only, not search-engine queries or ranking estimates.
5. Optional page-specific canonical URLs must use the configured origin and the same allowlisted public path. Only eligible, enabled, indexable routes not blocked by custom wildcard robots rules are emitted into the sitemap.
6. Use the JSON-LD fields only for valid `https://schema.org` objects with an allowed type. Kyven escapes script-sensitive characters and does not generate unverified business details, ratings, reviews, prices, or offers. Enter accurate facts yourself.
7. Verification fields accept tokens only. Kyven renders the corresponding verification meta tags when SEO output is enabled; it does **not** call Google Search Console, Bing Webmaster, Yandex, or Baidu APIs, submit a site, or claim that verification or indexing succeeded.

The generated public endpoints are `https://your-panel.example/robots.txt` and `https://your-panel.example/sitemap.xml`. Both are cached briefly and refreshed after SEO saves. The robots file always includes disallows for protected paths; while public indexing is off, public HTML remains crawlable so a bot can observe its `noindex` tag. `robots.txt` is a crawler hint, **not** access control. Do not rely on it to protect private content. Search engines control crawling, indexing, displayed snippets, and rankings; Kyven cannot guarantee any of those outcomes.

## Kyven Billing

Kyven Billing is an optional built-in billing area for USD hosting plans, orders, invoices, a wallet ledger, and payment-provider checkouts. Open **Administration → Kyven Billing** to configure providers, create plans, review orders, and manage subscriptions; signed-in customers can use **Billing** in the panel navigation or visit `/billing`.

- Configure Razorpay with the Key ID, Key Secret, and separate Webhook Secret. Set the callback to `https://your-panel.example/billing/webhooks/razorpay` and enable captured-payment and subscription lifecycle events. Checkout signatures and webhook signatures are checked server-side, and Kyven confirms payment status with the provider before settling an order.
- Configure NOWPayments with its API Key and separate IPN Secret, then set the IPN callback to `https://your-panel.example/billing/webhooks/nowpayments`. Kyven checks the HMAC-SHA512 IPN signature and confirms completed payments through the API. Use the sandbox first.
- All gateway credentials are encrypted in the panel database with `APP_KEY`. Keep `APP_KEY` stable and backed up. Stripe is intentionally not included.
- NOWPayments subscription checkout is separately gated in billing settings. Enable it only after you verify the subscription API and merchant-account capabilities. The standard Email Subscriptions API sends invoice links and reminders; that alone is **not** proof of automatic wallet debiting. Kyven does not claim ChangeNOW-authorized automatic debit until the required account capability is confirmed. NOWPayments recurring plans are limited to the provider-supported one-day, one-week, one-month, or one-year intervals.
- A plan selects an Egg, deployment location, resources, startup environment, billing cycle, and renewal mode. Gateway-renewal plans require checkout through their configured provider so the customer authorizes the recurring subscription; they cannot be settled from the wallet. Wallet-renewal plans need sufficient wallet funds at renewal. If a charge fails, the configurable grace period applies before Kyven asks Pterodactyl to suspend the server; a successful renewal triggers an unsuspend attempt.
- New plan orders are not provisioned until payment is confirmed. Server provisioning uses Pterodactyl's normal server-creation and Wings path, through the queue. Keep the panel's queue worker and Laravel scheduler running; wallet renewals and overdue actions are scheduled every five minutes.
- Existing servers are **not** bulk-imported. An administrator can explicitly assign an active plan to an existing server. That creates a billing period and wallet-renewal record; it does not resize or modify the server, so verify ownership, resources, and pricing before assignment.

## Kyven Support Tickets

Customers can open **Support** from the panel sidebar or visit `/support/tickets`. They can create a ticket, choose a category and priority, add private attachments, follow threaded replies, see unread-reply badges, and close or reopen a conversation. Only the ticket owner and Pterodactyl root administrators can access its contents. Attachments are stored privately and served through an authorization-checked download route.

Root administrators can manage the queue at **Administration → Support Tickets** or `/admin/support/tickets`: search and filter tickets, assign them to root admins, update category/priority/status, send customer-visible replies, and add internal notes that customers cannot see. Ticket updates are shown in the panel; this release does not send ticket email. Attachments are limited to five files per message, up to 5 MB each (images, PDF, text, or ZIP).

## Requirements and rollback

The panel must already be working, with PHP CLI, the panel's Composer dependencies, database, queue worker, scheduler/cron, HTTPS, and the extensions required by Pterodactyl (including `gd`, `zip`, and `pdo_mysql`). Other panel versions are rejected before files are changed. Review custom themes before overwriting them. Optional runtime Eggs are in `eggs/`; import them through **Administration → Nests** if needed.

Rollback the installed files and saved theme settings using the exact backup path printed by the installer:

```bash
sudo bash /var/backups/kyven-XXXXXXXX/restore.sh /var/backups/kyven-XXXXXXXX
```

`restore.sh` does not reverse database migrations. The Kyven add-on tables and additive Egg artwork columns remain. Remove managed Cloudflare records from Kyven before rolling back if you no longer want the panel to clean them up. Backups do not include a database dump, `.env`, server data, tokens, or sessions.

See `VERIFICATION.txt` for checks performed and limitations. A fresh second-VPS installation and live browser verification are not claimed. This package is based on the existing theme snapshot; it is not a new panel redesign. Pterodactyl licensing is preserved in `PTERODACTYL-LICENSE.txt`.
