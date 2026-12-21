---
title: "Spiele stürzen ab"
description: "Nur ein Spiel oder alle? Davon hängt alles ab."
updated: 2026-12-21
related:
  - /fehler/abstuerze/grafikfehler/
  - /bauen/erster-start/treiber-und-updates/
  - /grundlagen/leistung/vram/
sources:
  - title: "Microsoft: Timeout Detection and Recovery für Grafiktreiber"
    url: "https://learn.microsoft.com/windows-hardware/drivers/display/timeout-detection-and-recovery"
---

## Einzelfall oder Muster {#einzelfall-oder-muster}

<Facts items={[
["Erste Frage", "Eines oder alle?", "teilt die Suche in zwei Hälften"],
["Nur ein Spiel", "Dateien und Einstellungen", "meist Software"],
["Alle Spiele", "Hardware und Treiber", "Stabilität prüfen"],
["Schnellster Test", "Ohne Overlays", "und ohne Übertaktung"]
]} />

Spiel ein zweites, anspruchsvolles Spiel. Die Antwort teilt die Suche in zwei Hälften:

<Decide question="Welche Spiele stürzen ab?" options={[
["Nur eines", "Fast immer das Spiel selbst", "Dateien prüfen, Einstellungen zurücksetzen, nach bekannten Problemen suchen. Hardware tauschen wäre verfrüht."],
["Alle anspruchsvollen", "Grafikkarte, RAM oder Strom", "Tuning zurücksetzen, dann gezielt testen.", "/fehler/abstuerze/absturz-unter-last/", "Abstürze unter Last"],
["Alle, auch kleine", "Treiber, Overlays, Windows", "Grafiktreiber sauber neu installieren und Hintergrundprogramme beenden.", "/fehler/abstuerze/grafikfehler/#treiber-sauber-neu-installieren", "Treiber neu installieren"],
["Erst nach 30 Minuten und länger", "Wärme oder voller Speicher", "Temperatur und VRAM-Belegung im Overlay beobachten.", "/grundlagen/leistung/vram/", "Wie viel VRAM ist genug?"]
]} />

Sieh auf den Status von Windows: Läuft es nach dem Absturz normal weiter? Dann ist Software wahrscheinlicher. Gibt es einen [Bluescreen](/fehler/abstuerze/bluescreen/) oder geht der PC aus, ist es eher Hardware.

<Causes items={[
["Beschädigte Spieldateien oder Einstellungen", "oft", "Nur ein Spiel betroffen, oft nach einem Update. Absturz an derselben Stelle.", "Dateien über den Launcher prüfen, Einstellungsordner löschen."],
["Grafiktreiber", "oft", "Mehrere Spiele, Meldung über einen zurückgesetzten Treiber oder ein kurz schwarzes Bild.", "Treiber sauber neu installieren, eventuell die Vorversion."],
["Instabiles Speicherprofil", "oft", "Absturz ohne Meldung direkt auf den Desktop, in aufwendigen Spielen häufiger.", "Profil testweise ausschalten."],
["Voller Grafikspeicher", "manchmal", "Absturz nach längerem Spielen oder beim Laden großer Gebiete.", "Texturqualität eine Stufe senken."],
["Overlay oder Zusatzprogramm", "manchmal", "Absturz beim Start oder beim Einblenden einer Anzeige.", "Alle Overlays, Aufnahme- und Beleuchtungsprogramme beenden."]
]} />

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

<Example title="Abstürze beim ersten Start jedes Spiels">

Auf einem neuen Rechner stürzen mehrere aktuelle Spiele in den ersten Minuten ab, manche schon beim Zusammenstellen der Shader im Ladebildschirm. Danach laufen sie stundenlang.

Das Zusammenstellen der Shader lastet alle Kerne und den Speicher kurz voll aus, stärker als das Spiel selbst. Es ist damit ein unfreiwilliger Stabilitätstest. Hier war das Speicherprofil knapp instabil. Wer in Ladebildschirmen abstürzt, sucht bei Prozessor und Speicher, nicht bei der Grafikkarte.

</Example>

<Rule text="Stürzt ein Spiel ab, liegt es am Spiel. Stürzen alle ab, liegt es am PC." by="Faustregel" />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Das Spiel schließt sich ohne jede Meldung. Wo finde ich Hinweise?", "Im Zuverlässigkeitsverlauf von Windows steht zu jedem Absturz das Programm und oft das fehlerhafte Modul."],
["Hilft es, das Spiel neu zu installieren?", "Selten mehr als die Dateiprüfung im Launcher, die viel schneller geht."],
["Kann die Auslagerungsdatei schuld sein?", "Ja, wenn sie abgeschaltet oder sehr klein eingestellt wurde. Lass Windows die Größe selbst verwalten."],
["Mods sind installiert. Zählt das?", "Sehr. Teste zuerst ohne jede Mod. Nach Spielupdates sind veraltete Mods der häufigste Absturzgrund überhaupt."]
]} />
