#!/usr/bin/env bash
# Richtet die Statistik auf dem Server ein. Einmalig nach server-einrichten.sh,
# als Benutzer mit sudo, aus dem Ordner deploy/ des Repos:
#   sudo bash statistik-einrichten.sh deine-domain.de
#
# Fragt nach einem Passwort für das Dashboard unter https://domain/statistik/.
# Der Benutzername ist "statistik". Erneut ausführen setzt ein neues Passwort
# und spielt einen geänderten Sammeldienst ein, die Daten bleiben erhalten.
set -euo pipefail

DOMAIN="${1:?Domain fehlt, etwa: sudo bash statistik-einrichten.sh steckplatz.de}"
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE/statistik"

command -v python3 >/dev/null || {
  if command -v apt-get >/dev/null; then apt-get install -y python3; else dnf install -y python3; fi
}
python3 -c 'import sys; sys.exit(sys.version_info < (3, 9))' || {
  echo "Python 3.9 oder neuer wird gebraucht." >&2
  exit 1
}

# Sammeldienst
install -d /opt/steckplatz-statistik
install -m 644 "$SRC/sammler.py" /opt/steckplatz-statistik/sammler.py
install -m 644 "$SRC/steckplatz-statistik.service" /etc/systemd/system/steckplatz-statistik.service
echo "STATISTIK_HOST=$DOMAIN" > /etc/default/steckplatz-statistik

# Protokoll für Crawler, nginx schreibt, der Dienst liest
install -d -m 755 /var/log/steckplatz
touch /var/log/steckplatz/crawler.log
chmod 644 /var/log/steckplatz/crawler.log
install -m 644 "$SRC/logrotate.conf" /etc/logrotate.d/steckplatz-statistik

# nginx: http-Teil, server-Teil und Passwort
install -d /etc/nginx/steckplatz
install -m 644 "$SRC/nginx-http.conf" /etc/nginx/conf.d/steckplatz-statistik.conf
install -m 644 "$SRC/nginx-server.conf" /etc/nginx/steckplatz/statistik.conf

if [ -n "${STATISTIK_PASSWORT:-}" ]; then
  PASSWORT="$STATISTIK_PASSWORT"
else
  read -r -s -p "Passwort für das Dashboard (Benutzer statistik): " PASSWORT
  echo
fi
[ "${#PASSWORT}" -ge 10 ] || {
  echo "Bitte mindestens 10 Zeichen." >&2
  exit 1
}
printf 'statistik:%s\n' "$(printf '%s' "$PASSWORT" | openssl passwd -apr1 -stdin)" \
  > /etc/nginx/steckplatz/statistik.htpasswd
# Nur root und die nginx-Arbeitsprozesse dürfen die Datei lesen
if getent group www-data >/dev/null; then GRUPPE=www-data; else GRUPPE=nginx; fi
chgrp "$GRUPPE" /etc/nginx/steckplatz/statistik.htpasswd
chmod 640 /etc/nginx/steckplatz/statistik.htpasswd

# Ältere Einrichtungen kennen die Einbindung noch nicht: nach jeder root-Zeile
# der Seite ergänzen, so wie die aktuelle Vorlage es schon enthält
for CONF in /etc/nginx/sites-available/steckplatz.conf /etc/nginx/conf.d/steckplatz.conf; do
  [ -f "$CONF" ] || continue
  grep -q "/etc/nginx/steckplatz/" "$CONF" ||
    sed -i 's|^\(\s*\)root \(.*\);|&\n\1include /etc/nginx/steckplatz/*.conf;|' "$CONF"
done

# SELinux (Oracle Linux): nginx darf ins Protokoll schreiben und an den Dienst weiterreichen
if command -v semanage >/dev/null; then
  semanage fcontext -a -t httpd_log_t "/var/log/steckplatz(/.*)?" 2>/dev/null || true
  restorecon -R /var/log/steckplatz
  setsebool -P httpd_can_network_connect 1
fi

systemctl daemon-reload
systemctl enable steckplatz-statistik
systemctl restart steckplatz-statistik
nginx -t
systemctl reload nginx

echo
echo "Fertig. Dashboard: https://$DOMAIN/statistik/ (Benutzer statistik)"
echo "Die Seite meldet Aufrufe, sobald sie mit deploy/hochladen.sh neu hochgeladen ist."
