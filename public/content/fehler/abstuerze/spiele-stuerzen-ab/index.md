---
title: "Spiele stürzen ab"
published: 2026-12-20
description: "Nur ein Spiel oder alle? Davon hängt alles ab."
updated: 2026-12-21
related:
  - /fehler/abstuerze/grafikfehler/
  - /bauen/erster-start/treiber-und-updates/
  - /grundlagen/leistung/vram/
sources:
  - title: "Microsoft: Timeout Detection and Recovery für Grafiktreiber"
    url: "https://learn.microsoft.com/windows-hardware/drivers/display/timeout-detection-and-recovery"
  - title: "Intel: Zusätzliche Garantie für Core-Prozessoren der 13. und 14. Generation (August 2024)"
    url: "https://community.intel.com/t/additional-warranty-updates-on-intel-core-13th-14th-gen-desktop-processors/125708/1"
  - title: "Tom's Hardware: Intel bestätigt Schäden durch zu hohe Spannung (August 2024)"
    url: "https://www.tomshardware.com/pc-components/cpus/intel-announces-an-extra-two-years-of-warranty-for-its-chips-amid-crashing-and-instability-issues-longer-warranty-applies-to-13th-and-14th-gen-core-processors"
---

Stürzt ein einzelnes Spiel ab, liegt es fast immer am Spiel selbst: an beschädigten Dateien, alten Einstellungen, einer Mod oder einem Overlay. Stürzen alle anspruchsvollen Spiele ab, liegt es am PC. Spiel deshalb als Erstes ein zweites, forderndes Spiel eine Weile. Die Antwort teilt die Suche in zwei Hälften.

## Nur ein Spiel {#einzelfall-oder-muster}

Hardware zu tauschen wäre hier verfrüht. Arbeite diese Liste von oben nach unten ab:

1. **Mods entfernen.** Alle. Nach einem Spielupdate sind veraltete Mods der häufigste Absturzgrund überhaupt.
2. **Dateien prüfen lassen.** Das geht im Launcher schneller als eine Neuinstallation, siehe Tabelle.
3. **Overlays beenden.** Discord, Steam, Nvidia App, AMD Software, Xbox Game Bar, MSI Afterburner, dazu Aufnahme- und Beleuchtungsprogramme.
4. **Einstellungsordner des Spiels löschen,** meist unter `Dokumente` oder `%LOCALAPPDATA%`. Vorher die Spielstände sichern.
5. **DirectX-Modus wechseln.** Viele Spiele bieten DirectX 11, 12 oder Vulkan an.
6. **Im Forum des Spiels** nach der genauen Fehlermeldung suchen. Bekannte Fehler nach einem Patch stehen dort zuerst.

| Plattform | Dateien prüfen |
| --- | --- |
| Steam | Rechtsklick, Eigenschaften, Installierte Dateien, Auf Fehler überprüfen |
| Epic Games | Drei Punkte neben dem Spiel, Verwalten, Überprüfen |
| Battle.net | Zahnrad, Scan und Reparatur |
| GOG Galaxy | Symbol mit Reglern, Verwalten, Überprüfen und reparieren |

Findet die Prüfung **jedes Mal** neue defekte Dateien, liegt es nicht am Spiel. Dann liefern SSD oder Arbeitsspeicher falsche Daten, und die Suche gehört in den nächsten Abschnitt.

## Alle Spiele {#alle-spiele}

Dann kommt es darauf an, wie der Absturz aussieht.

- **Das Spiel schließt sich ohne Meldung,** besonders in aufwendigen Spielen: oft ein knapp instabiles Speicherprofil oder Tuning am Prozessor. Profil und Undervolting testweise ausschalten.
- **Eine Meldung nennt den Grafiktreiber, DirectX oder ein „entferntes Gerät“:** Windows hat den Grafiktreiber neu gestartet, weil die Karte nicht mehr antwortete. Weiter bei [Treiber sauber neu installieren](/fehler/abstuerze/grafikfehler/#treiber-sauber-neu-installieren) und mit zurückgenommener Übertaktung der Karte.
- **Der ganze PC geht aus oder zeigt einen Bluescreen:** Das ist kein Spielproblem mehr. Weiter bei [Abstürze unter Last](/fehler/abstuerze/absturz-unter-last/).
- **Erst nach einer halben Stunde oder länger:** Wärme oder voller Grafikspeicher. Temperatur und Belegung im Overlay beobachten und die Texturen eine Stufe senken, siehe [Wie viel VRAM ist genug?](/grundlagen/leistung/vram/).

Hinweise zum fehlerhaften Modul findest du im Zuverlässigkeitsverlauf von Windows. Er nennt zu jedem Absturz das Programm und oft die beteiligte Datei.

<Example title="Abstürze beim ersten Start jedes Spiels">

Auf einem neuen Rechner stürzen mehrere aktuelle Spiele in den ersten Minuten ab, manche schon beim Zusammenstellen der Shader im Ladebildschirm. Danach laufen sie stundenlang.

Das Zusammenstellen der Shader lastet alle Kerne und den Speicher kurz voll aus, stärker als das Spiel selbst. Es ist damit ein unfreiwilliger Stabilitätstest. Hier war das Speicherprofil knapp instabil. Wer in Ladebildschirmen abstürzt, sucht bei Prozessor und Speicher, nicht bei der Grafikkarte.

</Example>

### Core i der 13. und 14. Generation {#intel-13-14}

Bei diesen Prozessoren ab 65 Watt kann eine zu hohe Spannung dauerhaften Schaden anrichten. Das typische Zeichen sind Abstürze und Bluescreens beim Spielen. Ein aktuelles [BIOS](/bauen/erster-start/bios-update/) mit dem Microcode-Update von Intel schützt gesunde Prozessoren, repariert aber keine, die schon instabil sind. Für diese hat Intel die Garantie um zwei Jahre verlängert, bei Boxed-Prozessoren über den Intel-Support, bei Tray-Prozessoren über den Händler.
