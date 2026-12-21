#!/usr/bin/env bash
# Einmalig auf dem Server ausführen, als Benutzer mit sudo:
#   sudo bash server-einrichten.sh deine-domain.de du@beispiel.de
#
# Installiert nginx und certbot, öffnet die Ports 80 und 443 in der Firewall
# des Systems, legt den Webordner an und holt das Zertifikat. Die Ports in der
# Security List der Oracle Cloud musst du vorher in der Konsole freigeben.
set -euo pipefail

DOMAIN="${1:?Domain fehlt, etwa: sudo bash server-einrichten.sh steckplatz.de du@beispiel.de}"
MAIL="${2:?E-Mail für das Zertifikat fehlt}"
ROOT="/var/www/steckplatz"
USER_NAME="${SUDO_USER:-$(whoami)}"
HERE="$(cd "$(dirname "$0")" && pwd)"

if command -v apt-get >/dev/null; then
  apt-get update
  apt-get install -y nginx certbot python3-certbot-nginx rsync
  # Ubuntu-Abbilder der Oracle Cloud blocken per iptables alles außer SSH
  if command -v netfilter-persistent >/dev/null; then
    for port in 80 443; do
      iptables -C INPUT -p tcp --dport "$port" -j ACCEPT 2>/dev/null ||
        iptables -I INPUT 5 -m state --state NEW -p tcp --dport "$port" -j ACCEPT
    done
    netfilter-persistent save
  fi
elif command -v dnf >/dev/null; then
  # Oracle Linux
  dnf install -y nginx certbot python3-certbot-nginx rsync
  if command -v firewall-cmd >/dev/null; then
    firewall-cmd --permanent --add-service=http --add-service=https
    firewall-cmd --reload
  fi
  # SELinux: nginx darf den Webordner lesen
  command -v semanage >/dev/null && semanage fcontext -a -t httpd_sys_content_t "$ROOT(/.*)?" || true
else
  echo "Unbekanntes System: nginx, certbot und rsync bitte selbst installieren." >&2
  exit 1
fi

mkdir -p "$ROOT"
chown -R "$USER_NAME" "$ROOT"
[ -f "$ROOT/index.html" ] || echo "<!doctype html><title>Steckplatz</title>Gleich geht es los." > "$ROOT/index.html"
command -v restorecon >/dev/null && restorecon -R "$ROOT" || true

if [ -d /etc/nginx/sites-available ]; then
  CONF="/etc/nginx/sites-available/steckplatz.conf"
  ln -sf "$CONF" /etc/nginx/sites-enabled/steckplatz.conf
  rm -f /etc/nginx/sites-enabled/default
else
  CONF="/etc/nginx/conf.d/steckplatz.conf"
fi
sed -e "s|__DOMAIN__|$DOMAIN|g" -e "s|__ROOT__|$ROOT|g" \
  "$HERE/nginx.conf.template" > "$CONF"

nginx -t
systemctl enable --now nginx
systemctl reload nginx

# Zertifikat für beide Namen, certbot stellt nginx auf https um und
# verlängert es von selbst
certbot --nginx --non-interactive --agree-tos --redirect \
  -m "$MAIL" -d "$DOMAIN" -d "www.$DOMAIN"

echo
echo "Fertig. Jetzt vom eigenen Rechner aus hochladen:"
echo "  SERVER=$USER_NAME@<IP-Adresse> DOMAIN=$DOMAIN ./deploy/hochladen.sh"
echo "Statistik mit Dashboard, optional:"
echo "  sudo bash statistik-einrichten.sh $DOMAIN"
