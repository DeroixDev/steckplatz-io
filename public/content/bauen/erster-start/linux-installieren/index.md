---
title: "Linux installieren"
published: 2026-12-20
description: "Distribution wählen, installieren, Grafiktreiber einrichten."
updated: 2026-12-21
related:
  - /bauen/erster-start/windows-installieren/
  - /bauen/erster-start/treiber-und-updates/
  - /kaufen/kaufberatung/grafikkarte-kaufen/
sources:
  - title: "Ubuntu: Ankündigung von Ubuntu 26.04 LTS"
    url: "https://lists.ubuntu.com/archives/ubuntu-announce/2026-April/000323.html"
  - title: "Ubuntu Desktop: NVIDIA-Treiber installieren"
    url: "https://ubuntu.com/desktop/docs/en/latest/how-to/graphics/install-nvidia-drivers/"
---

Linux läuft auf fast jedem selbst gebauten PC ohne Gebastel, und du kannst es ausprobieren, bevor du dich festlegst: Die meisten Distributionen starten direkt vom USB-Stick, ohne etwas auf der SSD zu verändern. Die eigentliche Frage ist nicht, ob Linux läuft, sondern ob deine Programme laufen und welche Distribution zu dir passt. Beides klärst du in dieser Reihenfolge.

## Erst die Programme prüfen {#programme-pruefen}

Bevor du eine Distribution aussuchst, geh durch, was du täglich benutzt. Daran entscheidet sich, ob Linux für dich das Hauptsystem werden kann oder das zweite neben Windows.

<Matrix title="Was unter Linux läuft" corner="Anwendung" cols={["Läuft", "Hinweis"]} rows={[
["Browser, Mail, Office-Dokumente", "ja", "LibreOffice oder Office im Browser"],
["Die meisten Steam-Spiele", "ja", "über die Kompatibilitätsschicht Proton, ohne dass du etwas einstellst"],
["Mehrspielertitel mit Anti-Cheat", "teils", "Anti-Cheat im Kernel läuft oft nicht, das hängt am einzelnen Spiel"],
["3D mit Blender, Programmieren", "ja", "oft schneller als unter Windows"],
["Videoschnitt mit DaVinci Resolve", "teils", "läuft, mit Einschränkungen bei Formaten"],
["Adobe-Programme, Microsoft Office", "nein", "nur über Umwege oder im Browser"],
["Software für RGB, Mäuse, Lüfter", "teils", "die Programme der Hersteller fehlen oft, freie Alternativen gibt es"]
]} />

Ob ein bestimmtes Spiel läuft, verrät ProtonDB. Für Spiele mit Anti-Cheat gibt es die Liste „Are We Anti-Cheat Yet“. Steht dort bei deinem wichtigsten Spiel ein Nein, plan Windows auf einer zweiten SSD mit ein.

## Distribution wählen {#distribution-waehlen}

<Decide question="Was ist dir am wichtigsten?" options={[
["Es soll sich wie Windows anfühlen", "Linux Mint", "Übersichtlich, ruhig, mit langer Unterstützung. Der sanfteste Umstieg."],
["Viele Anleitungen im Netz", "Ubuntu 26.04 LTS", "Die größte Gemeinschaft. Fünf Jahre Wartungsupdates für die Desktop-Fassung."],
["Vor allem spielen", "Bazzite", "Steam und Grafiktreiber sind eingebaut. Geht ein Update schief, startest du einfach die vorige Version."],
["Immer das Neueste", "Fedora oder CachyOS", "Frische Treiber für neue Hardware, dafür öfter große Updates."]
]} />

Eine Einschränkung gilt für sehr neue Hardware. Der Treiber für AMD- und Intel-Grafik steckt im Kernel und in Mesa, und beide müssen jünger sein als deine Karte. Eine Distribution, deren Stand zwei Jahre alt ist, kommt mit einer Karte vom letzten Herbst womöglich nicht zurecht. Für brandneue Grafikkarten sind Distributionen mit frischem Stand wie Fedora oder CachyOS deshalb die sichere Wahl.

## Installation {#installation}

<Flow steps={[
["ISO laden und Prüfsumme vergleichen", "Von der offiziellen Seite der Distribution."],
["Stick schreiben", "Mit balenaEtcher, Rufus oder Fedora Media Writer."],
["Vom Stick starten", "Im Bootmenü den UEFI-Eintrag wählen."],
["Live-System ausprobieren", "WLAN, Ton und Auflösung testen, bevor du installierst."],
["Installieren", "Ganzes Laufwerk verwenden und Verschlüsselung anbieten lassen."],
["Neu starten und aktualisieren", "Bei Ubuntu und Mint: sudo apt update, dann sudo apt upgrade."]
]} />

Willst du Windows behalten, nimm eine **zweite SSD**. Auf einer gemeinsamen SSD überschreibt Windows gelegentlich den Startbereich. Mit getrennten Laufwerken passiert das nicht, und du wählst beim Start im Bootmenü, welches System lädt. Programme installierst du danach über das Softwarezentrum der Distribution, ähnlich wie in einem App Store.

## Grafiktreiber {#grafiktreiber}

**AMD und Intel:** nichts zu tun. Die Treiber stecken im Kernel und in Mesa.

**Nvidia:** Du brauchst den Treiber des Herstellers. Unter Ubuntu und Mint geht das über „Zusätzliche Treiber“ oder die Treiberverwaltung. Ubuntu empfiehlt ausdrücklich die Pakete der Distribution. Im Terminal:

```bash
sudo ubuntu-drivers list    # zeigt passende Treiber an
sudo ubuntu-drivers install
sudo reboot
nvidia-smi                  # zeigt Karte und Treiberversion
```

Bazzite und einige andere bieten ein eigenes Abbild für Nvidia an, dort ist der Treiber schon enthalten. Lade Treiber nicht von der Nvidia-Seite herunter. Das umgeht die Paketverwaltung, kann die Pakete der Distribution überschreiben und Ärger mit Secure Boot machen. Die Werkzeuge von Ubuntu installieren vorgefertigte, signierte Treiber, die mit eingeschaltetem Secure Boot laufen.

Wer noch keine Karte hat und Linux fest einplant, macht es sich mit Radeon am bequemsten, siehe [Grafikkarte kaufen](/kaufen/kaufberatung/grafikkarte-kaufen/).
