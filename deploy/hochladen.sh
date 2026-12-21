#!/usr/bin/env bash
# Baut die Seite für die eigene Domain und lädt sie auf den Server.
#   SERVER=ubuntu@203.0.113.7 DOMAIN=steckplatz.de ./deploy/hochladen.sh
#
# Optional INDEXNOW_KEY (8 bis 128 Zeichen aus a-z, A-Z, 0-9 und -): meldet
# alle Adressen danach an Bing, Yandex und andere Suchmaschinen mit IndexNow.
# Google nutzt IndexNow nicht, dort reicht die Sitemap in der Search Console.
set -euo pipefail

SERVER="${SERVER:?SERVER fehlt, etwa SERVER=ubuntu@203.0.113.7}"
DOMAIN="${DOMAIN:?DOMAIN fehlt, etwa DOMAIN=steckplatz.de}"
ROOT="${ROOT:-/var/www/steckplatz}"
URL="https://$DOMAIN"

cd "$(dirname "$0")/.."

# Ohne Unterordner und mit der richtigen Adresse für Sitemap, Canonical und llms.txt
# STATISTIK=0 schaltet die Reichweitenmessung ab (siehe statistik-einrichten.sh)
# REPO und KONTAKT_MAIL füllen die Zeile „Fehler gefunden?“ unter jedem Artikel
NEXT_PUBLIC_SITE_URL="$URL" NEXT_PUBLIC_BASE_PATH="" \
  NEXT_PUBLIC_REPO_URL="${REPO:-https://github.com/DeroixDev/steckplatz-io}" \
  NEXT_PUBLIC_KONTAKT_MAIL="${KONTAKT_MAIL:-}" \
  NEXT_PUBLIC_STATISTIK="${STATISTIK:-1}" pnpm build

# Erst nach dem Build: prüft Rechtstexte, Links gegen out/ und die Builds.
# Mit Platzhaltern in Impressum oder Datenschutz geht nichts online.
NEXT_PUBLIC_SITE_URL="$URL" pnpm -s pruefen

if [ -n "${INDEXNOW_KEY:-}" ]; then
  printf '%s' "$INDEXNOW_KEY" > "out/$INDEXNOW_KEY.txt"
fi

# Neue Dateien zuerst, gelöscht wird erst danach: so fehlt währenddessen nichts
rsync -az --delete-after --delay-updates out/ "$SERVER:$ROOT/"
echo "Hochgeladen nach $URL"

if [ -n "${INDEXNOW_KEY:-}" ]; then
  urls=$(grep -o '<loc>[^<]*' out/sitemap.xml | sed 's/<loc>//' |
    sed 's/.*/"&"/' | paste -sd, -)
  curl -sS -o /dev/null -w "IndexNow: %{http_code}\n" \
    -H "Content-Type: application/json; charset=utf-8" \
    -d "{\"host\":\"$DOMAIN\",\"key\":\"$INDEXNOW_KEY\",\"keyLocation\":\"$URL/$INDEXNOW_KEY.txt\",\"urlList\":[$urls]}" \
    https://api.indexnow.org/indexnow
fi
