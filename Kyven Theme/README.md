<div align="center">

<img src="assets/kyven-banner.gif" alt="Kyven — Your panel. Your identity. One menu with six setup options." width="100%" />

**A clean setup. A familiar panel. A look of your own.**

Official Pterodactyl Panel and Wings. Custom Kyven theme. One simple menu.

**Distribution:** `Kyven.zip` · **Panel:** `1.15.3` · **Brand:** `Kyven`

![Panel](https://img.shields.io/badge/Panel-1.15.3-7f50f2?style=flat-square&labelColor=17151d)
![Wings](https://img.shields.io/badge/Wings-1.13.4-7f50f2?style=flat-square&labelColor=17151d)

<img src="assets/kyven-community.svg" alt="Kyven — Community edition" width="260" />
<img src="assets/kyven-support.svg" alt="Kyven — Setup guide included" width="260" />

[Fresh VPS](#fresh-vps-panel--theme) · [Existing panel](#existing-panel-theme-only) · [Menu](#interactive-menu) · [Wings](#connect-wings) · [Help](#troubleshooting)

</div>

---

Install Pterodactyl **1.15.3** with Kyven, or apply only the theme to an existing compatible panel. Theme snapshot: **5 November 2026**. This community installer is independent of the Pterodactyl project.

## Interactive menu

<img src="assets/kyven-terminal-preview.gif" alt="Animated preview of the six-option Kyven terminal menu" width="100%" />

*Menu preview. Real installation progress follows the commands actually running.*

Purple terminal styling, a brief welcome reveal and live activity indicators make the installer easier to follow. Installation stages stay visible, and failures keep their error output. Piped output uses plain text.

Run without arguments:

```bash
bash install.sh
```

Prefer a static terminal? Disable motion, or colours and motion together:

```bash
KYVEN_MOTION=0 bash install.sh
```

```bash
NO_COLOR=1 bash install.sh
```

| Option | Action | When to use it |
|:---:|---|---|
| **1** | **Install Panel** | Official Panel 1.15.3 with its default interface. |
| **2** | **Install Wings** | Official Wings 1.13.4; Docker is installed if missing. |
| **3** | **Install Theme** | Add Kyven to an existing compatible panel. |
| **4** | **Remove Theme** | Select a saved backup and restore the previous appearance. |
| **5** | **Exit** | Leave without starting an installation. |
| **6** | **Install Panel + Theme** | Set up the panel and Kyven together. |

Wings requires node YAML generated from your own panel and the correct certificates. Provide a local YAML file during installation, or configure it afterwards. Without configuration, only the binary and service are installed; it is not falsely reported as connected. Existing Wings binaries/services are not overwritten. Downloaded official binaries are checked against pinned SHA-256 values.

Theme removal restores the backup you select, including its prior settings and replaced files. It does not delete your panel, accounts or servers. With no matching backup it refuses removal. If multiple theme installs were made, choose the backup from before the first theme install to restore the original appearance.

## Fresh VPS: Panel + theme

Supported: **Ubuntu 22.04 / 24.04 or Debian 12/13**, root access, systemd and a domain pointing to your VPS. Start on a dedicated fresh VPS. Ports 80/443 must be reachable for HTTPS. Install unzip first if it is missing (`apt-get update && apt-get install -y unzip`).

Run each command **one at a time**, as root.

**Step 1 — Install unzip**

```bash
apt-get update
```

```bash
apt-get install -y unzip
```

**Step 2 — Extract the installer ZIP**

```bash
unzip Kyven.zip
```

**Step 3 — Open its folder**

```bash
cd Kyven
```

**Step 4 — Open the animated menu**

```bash
bash install.sh
```

**Step 5 — Choose your installation**

Enter **6** for Panel + Theme, or **1** for the official Panel interface. The next prompts collect your domain and administrator details.

Choose HTTPS when your domain is ready, then type `INSTALL`. Setup configures PHP, MariaDB, Redis, NGINX, the administrator, scheduler and queue worker, plus the theme if selected. Package, frontend, application and service checks run before completion. Password entry is visible and accepts any non-empty password and is not passed as a command-line argument.

After installation, open your panel domain and sign in with the administrator account you created. To reopen the menu later, run this command inside the extracted package folder:

```bash
bash install.sh
```

Fresh mode refuses an existing panel, existing Kyven service configuration, other NGINX sites or an existing `kyven_panel` database/user. A failed installation leaves partial files for inspection rather than deleting data. It does not automatically roll back OS packages, database creation or certificates; do not rerun over a partial installation without reviewing it.

**Wings is option 2.** To host game servers, create/configure your node, allocations and Eggs and supply its node configuration to Wings. The installer cannot generate your node configuration without your panel credentials. Configure SMTP in Administration > Settings; until then mail is logged locally. DNS, firewall and any reverse proxy must be configured correctly. Telemetry is disabled by default.

Debian 13 uses PHP **8.3** from the signed Sury PHP repository, following the [official Pterodactyl Debian guide](https://docs.pterodactyl.io/v1/guides/panel-installation/debian). The installer configures that repository automatically for fresh Panel installs.

## Existing panel: theme only

For an already working **Pterodactyl 1.15.3** panel, run these separately. Skip the extraction step if this package is already extracted.

**Step 1 — Extract the package**

```bash
unzip Kyven.zip
```

**Step 2 — Open the installer folder**

```bash
cd Kyven
```

**Step 3 — Check compatibility without changing the panel**

```bash
bash install.sh theme /var/www/pterodactyl --check
```

**Step 4 — Apply the theme**

```bash
bash install.sh theme /var/www/pterodactyl
```

**Step 5 — Verify the installed theme**

```bash
bash install.sh verify /var/www/pterodactyl
```

Use `--keep-branding` instead of `--check` to retain target panel theme settings. Otherwise Kyven branding is applied. Source and compiled frontend are included, so Node/Yarn is not required to apply the theme. No accounts, server files, node settings, `.env`, credentials or database dumps are distributed.

Open **Administration → Edit Theme** to manage colours, branding and artwork. Refresh your browser with `Ctrl+Shift+R` after installation.

### Login, password reset and registration

Kyven uses the Panel 1.15.3 React authentication flow for login, 2FA checkpoints, forgot-password requests and password resets. Public registration is enabled by default. The form collects an email, username and name, then uses Pterodactyl's `UserCreationService` to create a normal non-admin account and email a one-time password setup link. Configure SMTP before opening registration to users. The registration POST uses the panel's reCAPTCHA middleware (when reCAPTCHA is enabled) and authentication throttle. To close public registration, add this to the panel `.env`:

```dotenv
KYVEN_AUTH_REGISTRATION_ENABLED=false
```

### Optional Discord sign-in

Discord sign-in is disabled unless you configure an OAuth application. In the Discord Developer Portal, add the exact callback URL below under **OAuth2 → Redirects** (replace the hostname with the panel's HTTPS origin):

```text
https://panel.example.com/auth/discord/callback
```

Set these values in the panel `.env`; keep the client secret private and never commit it:

```dotenv
KYVEN_DISCORD_ENABLED=true
KYVEN_DISCORD_CLIENT_ID=your_discord_application_client_id
KYVEN_DISCORD_CLIENT_SECRET=your_discord_application_client_secret
KYVEN_DISCORD_REDIRECT_URI=https://panel.example.com/auth/discord/callback
```

The Discord application uses the `identify` and `email` scopes. Sign-in requires a verified Discord email matching an existing panel account; it does not auto-create accounts. A panel account with 2FA still has to complete the normal Pterodactyl checkpoint. After changing `.env`, clear cached configuration:

```bash
cd /var/www/pterodactyl
php artisan optimize:clear
```

The panel's `APP_URL`, Discord redirect URL and registered callback must agree exactly, including scheme and hostname. Configure reCAPTCHA in Panel settings if it is enabled, and configure SMTP for account setup and password reset email delivery.

Theme installation backs up overwritten files/settings to `/var/backups/kyven-*`, applies the additive Egg artwork migration, refreshes caches and runs verification. It preserves existing panel accounts and servers. Review other custom modifications before applying a theme overlay.

## Connect Wings

Choose **2** in the menu, then:

1. Create a node in **Administration → Nodes**.
2. Save its **Configuration** YAML to a local file on the Wings VPS.
3. Supply that file path to the installer, or configure `/etc/pterodactyl/config.yml` afterwards.
4. Configure node certificates, firewall and allocations for your setup.

After configuring manually, start Wings and inspect its service:

```bash
systemctl enable --now wings
systemctl status wings --no-pager
journalctl -u wings -n 50 --no-pager
```

The configuration must come from your own panel. A running service still needs successful connectivity to it.

## Verify / restore

```bash
bash install.sh verify /var/www/pterodactyl
```

For theme rollback, use the exact backup path printed by installation:

```bash
bash /var/backups/kyven-XXXXXXXX/restore.sh /var/backups/kyven-XXXXXXXX
```

The additive Egg artwork database columns remain after theme rollback. Back up your panel `.env` and database securely as well. Theme rollback is not a fresh-panel uninstall.

Administration > Edit Theme manages branding. Optional runtime Egg definitions are inside the theme archive's `eggs/` folder. Import them through Administration > Nests. Minecraft live player/inventory/map features require the included MC bridge on a compatible Paper/Spigot server; installing a theme alone cannot supply live game data.

## Package / tests

`Kyven.tar.gz` contains theme source, built assets, configuration, theme installer/restore script and upstream license notices. `PACKAGE.sha256` covers the archive and installer helpers. `UPSTREAM.json` records the pinned official Panel release and checksum.

```bash
bash tests/check-package.sh
```

See [VERIFICATION.txt](VERIFICATION.txt) for checks actually completed. Syntax/preflight and live snapshot checks do not prove a fresh VPS install. See [NOTICE.md](NOTICE.md) for upstream/artwork ownership. Do not commit `.env`, keys, databases, logs or server backups.

**Full fresh-VPS Panel/Wings provisioning has not been tested end to end.**

## Troubleshooting

<details>
<summary><strong>The theme editor preview says Firefox cannot open this page</strong></summary>

Update the package and reapply option **3**. The theme permits same-origin framing only for an authenticated administrator's preview pages. Ordinary users, anonymous requests and other routes retain their framing protection.

For the NGINX site generated by this installer, theme setup removes the conflicting static `X-Frame-Options: DENY` header after taking a backup, and validates NGINX before reloading it. Other webserver configurations are not changed automatically. Ensure they do not add a conflicting DENY header to the admin preview response.

Theme packages are extracted into a fresh temporary directory on each run, so an old extracted copy cannot silently override an update.

</details>

<details>
<summary><strong>Login fails and saved CAPTCHA/admin settings are ignored</strong></summary>

Fresh installations now set `APP_ENVIRONMENT_ONLY=false`, allowing settings saved in Administration to take effect. On an installation made with an older installer, check this flag in the panel's `.env`, then clear the application cache after correcting it. Do not share the environment file.

If CAPTCHA verification fails, configure keys for your domain or explicitly disable CAPTCHA in your own panel settings. The updated installer does not disable CAPTCHA automatically.

</details>

<details>
<summary><strong>The browser says the page is not redirecting properly</strong></summary>

If your origin panel uses HTTPS behind Cloudflare, open your zone's **SSL/TLS → Overview** and select **Full (strict)**. Flexible mode can loop between Cloudflare and an origin that redirects HTTP to HTTPS. Check redirect rules if the problem remains. Refresh the page after saving. See [Cloudflare's redirect-loop guide](https://developers.cloudflare.com/ssl/troubleshooting/too-many-redirects/).

The installer checks the origin and public URL separately. A public routing problem does not require reinstalling the panel.

</details>

<details>
<summary><strong>The installer says a panel already exists</strong></summary>

Use option **3** for an existing compatible panel. Fresh mode refuses a nonempty panel directory or conflicting configuration. Inspect partial failed installations before changing files.

</details>

<details>
<summary><strong>HTTPS certificate setup failed</strong></summary>

Check domain DNS, ports 80/443, proxy settings and the certificate error. Do not reinstall the whole panel just to retry a certificate request.

</details>

<details>
<summary><strong>The theme still looks unchanged</strong></summary>

Hard refresh with `Ctrl+Shift+R`, inspect Administration → Edit Theme, then run the installed-theme verification command above.

</details>

<details>
<summary><strong>Wings is installed but the node is offline</strong></summary>

Check the node YAML, certificates, firewall and Wings logs. Do not share node tokens publicly.

</details>

<details>
<summary><strong>Emails are not sending</strong></summary>

Configure SMTP in Administration → Settings. Fresh installations log mail locally until delivery is configured.

</details>

## Community and support

**Kyven** is the branding of this distribution package. For setup help, use the [Troubleshooting](#troubleshooting) section above and include your OS, selected option and error. Remove passwords, node tokens and private configuration from anything you share.

---

<div align="center">

**Kyven · Made for your next server.**

[Setup guide](#fresh-vps-panel--theme) · [Troubleshooting](#troubleshooting) · [Notices](NOTICE.md) · [Pinned versions](UPSTREAM.json)

</div>

Official references: [Panel installation](https://docs.pterodactyl.io/v1/panel/getting-started), [web server](https://docs.pterodactyl.io/v1/panel/webserver-configuration).
