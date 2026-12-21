---
title: "PC friert ein"
published: 2026-12-20
description: "Alles steht, nur der Reset hilft."
updated: 2026-12-21
related:
  - /fehler/abstuerze/bluescreen/
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
  - /bauen/optimieren/undervolting/
sources:
  - title: "Microsoft: Timeout Detection and Recovery für Grafiktreiber"
    url: "https://learn.microsoft.com/windows-hardware/drivers/display/timeout-detection-and-recovery"
  - title: "PassMark: MemTest86, Laufzeit und Zahl der Durchgänge"
    url: "https://memtest86.com/tech_execution-time.html"
  - title: "Microsoft: Bug Check 0x116, VIDEO_TDR_FAILURE"
    url: "https://learn.microsoft.com/en-us/WINDOWS-HARDWARE/DRIVERS/debugger/bug-check-0x116---video-tdr-failure"
  - title: "Microsoft: Tastenkombinationen in Windows"
    url: "https://support.microsoft.com/de-de/windows/tastenkombinationen-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec"
---

Das Bild steht still. Kein Bluescreen, kein Neustart, keine Meldung, und später findet sich auch kaum eine Spur. Ein Einfrieren ist der Fehler, der am wenigsten verrät. Umso wichtiger ist, was du in dem Moment selbst beobachtest, in dem es passiert. Probier, bevor du ausschaltest, diese vier Dinge:

1. **Maus bewegen.** Wandert der Zeiger, läuft Windows noch.
2. **Num-Taste drücken.** Schaltet die Leuchte an der Tastatur um, reagiert das System noch auf Eingaben.
3. **Auf den Ton hören.** Läuft Musik oder der Sprachchat weiter, oder hängt der Ton in einer kurzen Schleife?
4. **Zwei Minuten warten.** Blinkt die Laufwerksanzeige am Gehäuse, arbeitet der PC noch. Tut sich gar nichts, hältst du den Einschalter fünf Sekunden gedrückt. Der Hardware schadet das nicht. Geöffnete Dateien können beschädigt werden, Windows prüft beim nächsten Start das Dateisystem.

Das Ergebnis führt in einen von vier Abschnitten.

## Maus geht, Programme reagieren nicht {#laufwerk-als-ursache}

Antwortet das Laufwerk nicht, wartet Windows. Alles, was schon im Arbeitsspeicher liegt, läuft weiter, also auch der Mauszeiger. Der Rest steht, oft für zehn Sekunden bis zu einer Minute, danach geht es weiter, als wäre nichts gewesen. Im Task-Manager steht der Datenträger dabei oft auf 100 Prozent.

<Flow title="So grenzt du das Laufwerk ein" steps={[
["Ereignisanzeige öffnen", "Unter Windows-Protokolle, System nach den Quellen disk, stornvme oder storahci mit den Nummern 11, 51, 129 oder 153 suchen. Stehen sie zur Uhrzeit des Hängers, ist das Laufwerk verdächtig."],
["SMART-Werte lesen", "Mit CrystalDiskInfo. Bei Fehlern sofort die Daten sichern, bevor du weitersuchst."],
["Firmware aktualisieren", "Mit dem Programm des SSD-Herstellers."],
["Anderer Slot oder anderes Kabel", "M.2-Slot wechseln, bei SATA das Datenkabel tauschen."],
["Verbindungszustand abschalten", "Energieoptionen, PCI Express, Verbindungszustand-Energieverwaltung auf Aus. Nur als Test: Verschwindet der Hänger, kommt das Laufwerk mit dem Stromsparen nicht zurecht."]
]} />

Prüf dabei alle Laufwerke im PC, nicht nur das mit Windows.

<Example title="Die Festplatte, die niemand mehr nutzte">

Ein Rechner hängt mehrmals täglich für zehn bis zwanzig Sekunden. Die SSD mit Windows ist neu und fehlerfrei. Im Gehäuse steckt aber noch eine alte Festplatte aus dem Vorgänger, auf der nur noch ein paar Fotos liegen.

Diese Platte hatte hunderte beschädigte Sektoren. Jedes Mal, wenn Windows sie beim Indizieren oder Aufwecken ansprach, wartete das ganze System. Nach dem Abziehen des Datenkabels war der Hänger weg.

</Example>

## Bild steht, Ton läuft weiter {#grafik}

Dann arbeitet der Rest des PCs noch, nur die Grafik hängt. Die Windows-Taste mit Strg, Umschalt und B startet den Grafiktreiber neu. Microsoft beschreibt die Kombination für einen leeren oder schwarzen Bildschirm. Kommt das Bild damit zurück, ist der Grafiktreiber der Hauptverdächtige.

Windows hat dafür auch einen eigenen Mechanismus. Antwortet die Grafikkarte länger als zwei Sekunden nicht, setzt es den Treiber zurück. Du siehst dann ein kurzes Flackern und die Meldung, der Anzeigetreiber habe nicht mehr reagiert und sei wiederhergestellt worden. Misslingt das Zurücksetzen, folgt ein Bluescreen mit VIDEO_TDR_FAILURE. Dasselbe passiert ab Werk, wenn sich mehr als fünf solche Hänger innerhalb einer Minute häufen. Der nächste Schritt ist derselbe: Treiber sauber neu installieren, Übertaktung und Undervolting der Grafikkarte zurücknehmen und den Stromstecker der Karte prüfen. Alles dazu unter [Grafikfehler und Artefakte](/fehler/abstuerze/grafikfehler/).

## Alles tot, Ton hängt in einer Schleife {#speicher-und-spannung}

Der klassische harte Stillstand: Maus, Tastatur, Ton, nichts reagiert mehr, nur der Einschalter hilft. Hier hat sich der Prozessor oder der Speicher verschluckt, und Windows kann nicht einmal mehr einen Bluescreen zeigen.

Bei selbst gebauten PCs ist Tuning der Hauptverdächtige, und zwar in einer Form, an die kaum jemand denkt. Friert der PC vor allem **im Leerlauf** ein, beim Surfen oder über Nacht, liegt es oft an zu wenig Spannung. Im Leerlauf sinkt sie am tiefsten. Ein zu ehrgeiziger Curve Optimizer oder ein zu starkes Undervolting übersteht jeden Stresstest und hängt sich dann beim Lesen einer E-Mail auf.

<Checklist id="freeze" title="Nacheinander ausschließen, jeweils einen Tag testen" items={[
"Undervolting und Curve Optimizer auf null",
"Speicherprofil aus",
"MemTest86 mit den vier Durchgängen ab Werk, ohne Fehler",
"BIOS aktuell",
"Temperaturen im Leerlauf und unter Last unauffällig",
"Alle USB-Geräte außer Maus und Tastatur abgezogen",
"Zuletzt installiertes Programm oder zuletzt installierten Treiber entfernt"
]} />

Der Punkt mit den USB-Geräten ist ernst gemeint. Defekte Hubs, Sticks oder Kartenleser können Windows blockieren.

## Kurze Aussetzer, dann geht es weiter {#aussetzer}

Ein bis zwei Sekunden Stillstand, mal im Spiel, mal am Desktop, dann läuft alles normal. Das ist meist kein Einfrieren, sondern eines dieser beiden:

- **Ein Laufwerk wacht auf.** Eine Festplatte, die sich schlafen gelegt hat, braucht einige Sekunden zum Anlaufen. Windows wartet so lange. Gleicher Weg wie oben beim Laufwerk.
- **Ein Ruckler im Spiel.** Hängt es nur in Spielen und nur kurz, lies [Ruckler trotz hoher FPS](/fehler/leistung-und-temperatur/ruckler/).

Friert der PC nur nach dem Aufwachen aus dem Standby ein, ist es fast immer ein Treiber, meist Grafik oder Chipsatz. Aktualisier beide und teste, ob es ohne den Schnellstart von Windows besser wird.

Bleibt der Fehler nach allem, hilft nur noch Ausschließen mit dem [Minimalsystem](/fehler/diagnose/minimalsystem/). Wie du die Einträge zur Uhrzeit des Hängers findest, steht unter [Protokolle auswerten](/fehler/diagnose/protokolle-auswerten/).
