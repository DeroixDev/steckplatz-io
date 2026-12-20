---
title: "Spiele stürzen ab"
description: "Nur ein Spiel oder alle? Davon hängt alles ab."
updated: 2026-12-20
related:
  - /fehler/abstuerze/grafikfehler/
  - /bauen/erster-start/treiber-und-updates/
  - /grundlagen/leistung/vram/
---

## Einzelfall oder Muster {#einzelfall-oder-muster}

Spiel ein zweites, anspruchsvolles Spiel. Die Antwort teilt die Suche in zwei Hälften:

<Decide question="Welche Spiele stürzen ab?" options={[
["Nur eines", "Fast immer das Spiel selbst", "Dateien prüfen, Einstellungen zurücksetzen, nach bekannten Problemen suchen. Hardware tauschen wäre verfrüht."],
["Alle anspruchsvollen", "Grafikkarte, RAM oder Strom", "Tuning zurücksetzen, dann gezielt testen.", "/fehler/abstuerze/absturz-unter-last/", "Abstürze unter Last"],
["Alle, auch kleine", "Treiber, Overlays, Windows", "Grafiktreiber sauber neu installieren und Hintergrundprogramme beenden.", "/fehler/abstuerze/grafikfehler/#treiber-sauber-neu-installieren", "Treiber neu installieren"],
["Erst nach 30 Minuten und länger", "Wärme oder voller Speicher", "Temperatur und VRAM-Belegung im Overlay beobachten.", "/grundlagen/leistung/vram/", "Wie viel VRAM ist genug?"]
]} />

Sieh auf den Status von Windows: Läuft es nach dem Absturz normal weiter? Dann ist Software wahrscheinlicher. Gibt es einen [Bluescreen](/fehler/abstuerze/bluescreen/) oder geht der PC aus, ist es eher Hardware.

## Dateien prüfen {#dateien-pruefen}

| Plattform | Weg |
| --- | --- |
| Steam | Rechtsklick, Eigenschaften, Installierte Dateien, Auf Fehler überprüfen |
| Epic Games | Drei Punkte neben dem Spiel, Verwalten, Überprüfen |
| Battle.net | Zahnrad, Scan und Reparatur |
| GOG Galaxy | Symbol mit Reglern, Verwalten, Überprüfen und reparieren |

Findet die Prüfung **jedes Mal** neue defekte Dateien, liegt es nicht am Spiel. Dann liefern SSD oder RAM falsche Daten.

Hilft das nicht, lösch den Ordner mit den Einstellungen des Spiels, meist unter `Dokumente` oder `%LOCALAPPDATA%`. Vorher Spielstände sichern.

## Overlays und Übertaktung {#overlays-und-uebertaktung}

<Flow title="Aufräumen in sinnvoller Reihenfolge" steps={[
["Overlays aus", "Discord, Steam, Nvidia App, AMD Software, Xbox Game Bar, MSI Afterburner."],
["Mods entfernen", "Alle. Nach einem Spielupdate sind sie der Hauptverdächtige."],
["Tuning zurücksetzen", "Grafikkarte, CPU und Speicherprofil. Manche Spiele sind empfindlicher als jeder Benchmark."],
["DirectX-Modus wechseln", "Viele Spiele bieten DirectX 11, 12 oder Vulkan an."],
["Shader-Cache leeren", "In der Grafiktreiber-Software. Der nächste Start dauert länger."],
["Grafiktreiber wechseln", "Nicht nur neuer, auch einmal eine ältere Version versuchen."]
]} />

<Checklist id="spiele" title="Schnell geprüft" items={["Genug freier Platz auf dem Laufwerk, mindestens 15 Prozent", "Windows aktuell", "Virenschutz hat keine Spieldateien in Quarantäne", "Spiel nicht im Kompatibilitätsmodus", "Forum des Spiels nach der Fehlermeldung durchsucht"]} />

Ein Hinweis zu Core-i-Prozessoren der 13. und 14. Generation: Manche Modelle konnten durch zu hohe Spannungen dauerhaft Schaden nehmen und lassen dann Spiele mit Meldungen wie "Out of video memory" abstürzen. Spiel unbedingt das aktuelle [BIOS](/bauen/erster-start/bios-update/) ein. Ist die CPU bereits instabil, hat Intel dafür die Garantie verlängert.
