---
title: "Linux installieren"
description: "Distribution wählen, installieren, Grafiktreiber einrichten."
updated: 2026-12-20
related:
  - /bauen/erster-start/windows-installieren/
  - /bauen/erster-start/treiber-und-updates/
  - /kaufen/kaufberatung/grafikkarte-kaufen/
sources:
  - title: "Gaming PC Guru: Linux-Distributionen im Vergleich, Oktober 2026"
    url: "https://gamingpcguru.com/linux-distro-best-for-gaming/"
  - title: "The Linux Laptop: Linux fürs Gaming, November 2026"
    url: "https://thelinuxlaptop.com/best-linux-distros-for-gaming/"
---

Linux läuft auf fast jedem selbst gebauten PC ohne Gebastel. Du kannst es vorher ausprobieren, ohne etwas zu installieren: Die meisten Systeme starten direkt vom USB-Stick.

<Facts items={[
["Dauer", "20 bis 30 Minuten", "schneller als Windows"],
["Kosten", "Keine", "auch keine Lizenz"],
["Ausprobieren", "Direkt vom Stick", "ohne etwas zu verändern"],
["Am einfachsten mit", "AMD-Grafik", "Treiber sind schon dabei"]
]} />

## Distribution wählen {#distribution-waehlen}

<Decide question="Was ist dir am wichtigsten?" options={[
["Es soll sich wie Windows anfühlen", "Linux Mint", "Übersichtlich, ruhig, mit langer Unterstützung. Der sanfteste Umstieg."],
["Viele Anleitungen im Netz", "Ubuntu 26.04 LTS", "Die größte Gemeinschaft. Fünf Jahre Updates, aktueller Kernel und Grafiktreiber."],
["Vor allem spielen", "Bazzite", "Steam und Grafiktreiber sind eingebaut. Geht ein Update schief, startest du einfach die vorige Version."],
["Immer das Neueste", "Fedora oder CachyOS", "Frische Treiber für neue Hardware, dafür öfter große Updates."]
]} />

Für sehr neue Grafikkarten zählt vor allem eines: Kernel und Mesa müssen jünger sein als die Karte. Eine Distribution von vor zwei Jahren macht dort Ärger.

<Compare sides={[
["Läuft gut", ["Steam-Spiele über Proton, ohne dass du etwas einstellst", "Browser, Office, Entwicklung, Server", "AMD- und Intel-Grafik ohne Treiberinstallation"], []],
["Vorher prüfen", [], ["Online-Spiele mit Anti-Cheat im Kernel laufen oft nicht", "Adobe-Programme und Microsoft Office als Vollversion", "Software für RGB, Mäuse und Lüftersteuerungen"]]
]} />

Ob ein Spiel läuft, verrät ProtonDB. Für Anti-Cheat gibt es die Liste "Are We Anti-Cheat Yet".

<Matrix title="Was unter Linux läuft" corner="Anwendung" cols={["Läuft", "Hinweis"]} rows={[
["Browser, Mail, Office-Dokumente", "ja", "LibreOffice oder Office im Browser"],
["Die meisten Steam-Spiele", "ja", "über die Kompatibilitätsschicht Proton"],
["Mehrspielertitel mit Anti-Cheat", "teils", "hängt vom einzelnen Spiel ab"],
["3D mit Blender, Programmieren", "ja", "oft schneller als unter Windows"],
["Videoschnitt mit DaVinci Resolve", "teils", "läuft, mit Einschränkungen bei Formaten"],
["Adobe-Programme, Microsoft Office", "nein", "nur über Umwege oder im Browser"]
]} />

## Installation {#installation}

<Flow steps={[
["ISO laden und Prüfsumme vergleichen", "Von der offiziellen Seite der Distribution."],
["Stick schreiben", "Mit balenaEtcher, Rufus oder Fedora Media Writer."],
["Vom Stick starten", "Im Bootmenü den UEFI-Eintrag wählen."],
["Live-System ausprobieren", "WLAN, Ton und Auflösung testen, bevor du installierst."],
["Installieren", "Ganzes Laufwerk verwenden und Verschlüsselung anbieten lassen."],
["Neu starten und aktualisieren", "Bei Ubuntu und Mint: sudo apt update, dann sudo apt upgrade."]
]} />

Willst du Windows behalten, nimm am besten eine **zweite SSD**. Beide Systeme bleiben getrennt, und du wählst beim Start im Bootmenü aus. Das erspart dir Ärger mit überschriebenen Startbereichen.

## Grafiktreiber {#grafiktreiber}

**AMD und Intel:** nichts zu tun. Die Treiber stecken im Kernel und in Mesa.

**Nvidia:** Du brauchst den Treiber des Herstellers. Unter Ubuntu und Mint geht das über "Zusätzliche Treiber" oder die Treiberverwaltung. Im Terminal:

```bash
ubuntu-drivers devices      # zeigt passende Treiber an
sudo ubuntu-drivers install
sudo reboot
nvidia-smi                  # zeigt Karte und Treiberversion
```

Bazzite und einige andere bieten ein eigenes Abbild für Nvidia an, dort ist der Treiber schon enthalten. Lade Treiber nicht von der Nvidia-Seite herunter. Das umgeht die Paketverwaltung und bricht beim nächsten Kernel-Update.

Startet das System nach dem Treiber mit schwarzem Bild und ist Secure Boot an, fehlt meist die Freigabe des Treibers. Ubuntu fragt dafür beim Einrichten nach einem Kennwort, das du beim nächsten Start einmal eingibst. Mehr zu Secure Boot unter [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/). Welche Karte sich unter Linux am wenigsten bemerkbar macht, hilft dir [Grafikkarte kaufen](/kaufen/kaufberatung/grafikkarte-kaufen/) einzugrenzen: Radeon ist dort der bequemste Weg.

<Myths items={[
["Linux ist nur etwas für Leute, die gern Befehle tippen", "falsch", "Aktuelle Distributionen lassen sich komplett mit der Maus bedienen. Die Kommandozeile ist ein Angebot, kein Zwang."],
["Unter Linux kann man nicht spielen", "falsch", "Ein großer Teil der Steam-Bibliothek läuft ohne Zutun. Die Ausnahme sind einige Titel mit Anti-Cheat."],
["Linux braucht keine Sicherheitsupdates", "falsch", "Updates sind genauso wichtig wie überall. Sie kommen gesammelt über die Paketverwaltung und stören selten."],
["Mit zwei Systemen macht eines das andere kaputt", "teils", "Auf einer gemeinsamen SSD überschreibt Windows gelegentlich den Startbereich. Mit zwei getrennten Laufwerken passiert das nicht."]
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Kann ich jederzeit zurück zu Windows?", "Ja. Am einfachsten mit getrennten Laufwerken: Beim Start wählst du im Bootmenü, welches System lädt."],
["Wie bekomme ich Programme?", "Über das Softwarezentrum der Distribution, ähnlich wie in einem App Store. Dateien von fremden Webseiten zu installieren ist die Ausnahme."],
["Funktionieren Maus, Headset und Controller?", "Fast alles funktioniert sofort. Nur die Einstellprogramme der Hersteller für Tasten und Beleuchtung gibt es oft nicht, dafür freie Alternativen."]
]} />
