#!/usr/bin/env bash
set -Eeuo pipefail
package="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
if [[ "${1:-}" == 'theme' ]]; then
 panel_arg="${2:-/var/www/pterodactyl}"
 option="${3:-}"
else
 panel_arg="${1:-/var/www/pterodactyl}"
 option="${2:-}"
fi
panel="$(realpath -e -- "$panel_arg")"
[[ $EUID -eq 0 ]] || { echo 'Run as root.'; exit 1; }
case "$option" in ''|--check|--keep-branding) ;; *) echo 'Usage: bash install.sh [theme] [PANEL_PATH] [--check|--keep-branding]'; exit 2;; esac
safe_payload_path() {
 local rel="$1" part
 local -a segments=()
 [[ -n "$rel" && "$rel" != /* && "$rel" != *\\* && "$rel" != *$'\r'* ]] || return 1
 IFS='/' read -r -a segments <<< "$rel"
 ((${#segments[@]} > 0)) || return 1
 for part in "${segments[@]}"; do
  [[ -n "$part" && "$part" != '.' && "$part" != '..' && "$part" != 'node_modules' ]] || return 1
 done
}
[[ -f "$panel/artisan" && -f "$panel/.env" && -d "$panel/vendor" ]] || { echo 'Install Pterodactyl first; this is a theme installer.'; exit 1; }
cd "$package"
sha256sum --check --quiet SHA256SUMS
php "$package/verify.php" --package
cd "$panel"
version="$(php -r 'require "vendor/autoload.php";$c=require "config/app.php";echo $c["version"]??"";')"
[[ "$version" == '1.15.3' ]] || { echo "Requires Pterodactyl 1.15.3; found $version. No files changed."; exit 1; }
php -r 'foreach(["gd","zip","pdo_mysql"] as $e){if(!extension_loaded($e)){fwrite(STDERR,"Missing PHP extension: $e\n");exit(1);}}'
webuser="$(stat -c '%U' storage)"
[[ "$webuser" != root ]] || webuser=www-data
id "$webuser" >/dev/null
if [[ "$option" == '--check' ]]; then echo "Checks passed: compatible panel, dependencies and package integrity. No changes made."; exit 0; fi
backup="$(mktemp -d /var/backups/kyven-XXXXXXXX)"
chmod 700 "$backup"
printf '%s\n' "$panel" > "$backup/panel-path.txt"
: > "$backup/existing.txt"
: > "$backup/new.txt"
payload_root="$(realpath -e -- "$package/payload")"
while IFS= read -r rel || [[ -n "$rel" ]]; do
 [[ -n "$rel" ]] || continue
 if ! safe_payload_path "$rel"; then echo "Refusing unsafe or excluded payload path: $rel"; exit 1; fi
 source="$payload_root/$rel"
 [[ -f "$source" && ! -L "$source" ]] || { echo "Missing or non-regular indexed payload file: $rel"; exit 1; }
 source_resolved="$(realpath -e -- "$source")"
 [[ "$source_resolved" == "$payload_root/"* ]] || { echo "Refusing payload path outside source tree: $rel"; exit 1; }
 resolved="$(realpath -m -- "$panel/$rel")"
 [[ "$resolved" == "$panel/"* ]] || { echo "Refusing path outside panel: $rel"; exit 1; }
 destination="$panel/$rel"
 ancestor="$destination"
 while [[ "$ancestor" != "$panel" ]]; do
  if [[ -L "$ancestor" ]]; then
   ancestor_resolved="$(realpath -e -- "$ancestor")"
   [[ "$ancestor_resolved" == "$panel/"* ]] || { echo "Refusing symlink path outside panel: $rel"; exit 1; }
   [[ -d "$ancestor_resolved" ]] || { echo "Refusing symlink ancestor that is not a directory: $rel"; exit 1; }
   break
  fi
  ancestor="$(dirname -- "$ancestor")"
 done
 if [[ -e "$destination" || -L "$destination" ]]; then printf '%s\n' "$rel" >> "$backup/existing.txt"; else printf '%s\n' "$rel" >> "$backup/new.txt"; fi
done < "$package/payload-files.txt"
tar -czf "$backup/original-files.tar.gz" -C "$panel" -T "$backup/existing.txt"
cp "$package/restore.sh" "$backup/restore.sh"
cp "$package/settings.php" "$backup/settings.php"
php "$package/settings.php" backup "$panel" "$backup"
echo "File/settings backup: $backup"
echo 'On failure, run: bash '"$backup/restore.sh $backup"
trap 'echo "Installation stopped. Restore with: bash $backup/restore.sh $backup" >&2' ERR
# Install only files listed in the package index. In particular, never copy the workspace's
# build dependencies (payload/node_modules) into a production Pterodactyl panel.
while IFS= read -r rel || [[ -n "$rel" ]]; do
 [[ -n "$rel" ]] || continue
 if ! safe_payload_path "$rel"; then echo "Refusing unsafe or excluded payload path: $rel"; exit 1; fi
 source="$payload_root/$rel"
 [[ -f "$source" && ! -L "$source" ]] || { echo "Missing or non-regular indexed payload file: $rel"; exit 1; }
 source_resolved="$(realpath -e -- "$source")"
 [[ "$source_resolved" == "$payload_root/"* ]] || { echo "Refusing payload path outside source tree: $rel"; exit 1; }
 destination="$panel/$rel"
 resolved="$(realpath -m -- "$destination")"
 [[ "$resolved" == "$panel/"* ]] || { echo "Refusing path outside panel: $rel"; exit 1; }
 [[ ! -d "$destination" || -L "$destination" ]] || { echo "Refusing to replace a directory with a package file: $rel"; exit 1; }
 mkdir -p -- "$(dirname -- "$destination")"
 cp -a --remove-destination -- "$source" "$destination"
done < "$package/payload-files.txt"
for dir in theme-uploads server-art eggs; do mkdir -p "$panel/public/assets/$dir"; chown "$webuser":"$(id -gn "$webuser")" "$panel/public/assets/$dir"; done
runuser -u "$webuser" -- php artisan migrate --force
if [[ "$option" != '--keep-branding' ]]; then php "$package/settings.php" install "$panel" "$package"; fi
runuser -u "$webuser" -- php artisan optimize:clear
runuser -u "$webuser" -- php artisan view:cache
runuser -u "$webuser" -- php artisan queue:restart
php "$package/verify.php" "$panel"
trap - ERR
echo "Kyven installed. Backup: $backup"
echo 'Verification passed. Hard refresh the browser, then open Administration > Edit Theme.'
echo 'Optional runtime Eggs: import the JSON files in eggs/ through Administration > Nests.'
