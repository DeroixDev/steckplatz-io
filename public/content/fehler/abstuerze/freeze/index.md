---
title: "PC friert ein"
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
---

Beim Einfrieren verrät der PC nichts: kein Code, kein Neustart, keine Meldung. Dafür ist die **Art** des Einfrierens ein guter Hinweis.

<Facts items={[
["Erste Frage", "Bewegt sich die Maus?", "trennt Software von Hardware"],
["Häufigster Verdacht", "Laufwerk", "bei Hängern mit Ton"],
["Im Leerlauf", "Spannung prüfen", "Undervolting, Energiesparen"],
["Spuren", "Kaum welche", "deshalb Protokoll führen"]
]} />

## Art des Einfrierens {#art-des-einfrierens}

Probier in dem Moment vier Dinge: Maus bewegen, <kbd>Num</kbd> drücken und auf die LED achten, <kbd>Strg</kbd> + <kbd>Alt</kbd> + <kbd>Entf</kbd>, auf den Ton hören.

<Decide question="Was passiert noch?" options={[
["Maus geht, Programme reagieren nicht", "Ein Programm oder das Laufwerk", "Nach 30 bis 60 Sekunden läuft es oft weiter. Im Task-Manager auf 100 Prozent Datenträger achten."],
["Bild steht, Ton läuft weiter", "Grafikkarte oder Treiber", "Mit Windows + Strg + Umschalt + B startest du den Grafiktreiber neu. Hilft das, ist er der Verdächtige.", "/fehler/abstuerze/grafikfehler/", "Grafikfehler und Artefakte"],
["Ton hängt in einer Schleife, alles tot", "Hardware: RAM, CPU, Board", "Der klassische harte Stillstand. Tuning zurücksetzen und RAM testen."],
["Kurze Aussetzer, dann geht es weiter", "Laufwerk oder Energiesparen", "Typisch für SSDs mit Firmwareproblem oder eine Festplatte, die erst anläuft."]
]} />

<Causes items={[
["Laufwerk antwortet nicht", "oft", "Der Mauszeiger bewegt sich, Programme reagieren nicht. Nach Sekunden bis Minuten geht es weiter.", "Zustand der SSD auslesen, Kabel bei SATA tauschen, Daten sichern."],
["Zu wenig Spannung im Leerlauf", "manchmal", "Einfrieren beim Surfen oder Nichtstun, unter Last läuft alles.", "Undervolting zurücknehmen, BIOS auf Standardwerte."],
["Instabiler Arbeitsspeicher", "manchmal", "Komplett eingefroren, Bild steht, Ton hängt in einer Schleife.", "Speicherprofil aus, Speichertest."],
["Grafiktreiber hängt", "manchmal", "Das Bild friert ein, wird kurz schwarz und kommt zurück.", "Treiber sauber neu installieren."],
["Überhitzung", "selten", "Einfrieren nach längerer Last, Gehäuse sehr warm.", "Temperaturen auslesen und reinigen."]
]} />

## Laufwerk als Ursache {#laufwerk-als-ursache}

Antwortet die SSD nicht, wartet Windows. Alles, was schon im RAM liegt, läuft weiter, der Rest steht.

<Flow steps={[
["Ereignisanzeige öffnen", "Nach den Quellen disk, stornvme oder storahci mit Nummer 11, 51, 129 oder 153 suchen."],
["SMART-Werte lesen", "CrystalDiskInfo. Bei Fehlern sofort Daten sichern."],
["Firmware aktualisieren", "Mit dem Programm des SSD-Herstellers."],
["Anderer Slot oder anderes Kabel", "M.2-Slot wechseln, bei SATA das Kabel tauschen."],
["Verbindungszustand abschalten", "Energieoptionen, PCI Express, Verbindungszustand-Energieverwaltung auf 'Aus'. Nur als Test."]
]} />

<Example title="Die Festplatte, die niemand mehr nutzte">

Ein Rechner hängt mehrmals täglich für zehn bis zwanzig Sekunden. Die SSD mit Windows ist neu und fehlerfrei. Im Gehäuse steckt aber noch eine alte Festplatte aus dem Vorgänger, auf der nur noch ein paar Fotos liegen.

Diese Platte hatte hunderte beschädigte Sektoren. Jedes Mal, wenn Windows sie beim Indizieren oder Aufwecken ansprach, wartete das ganze System. Nach dem Abziehen des Datenkabels war der Fehler weg. Prüf alle Laufwerke, nicht nur das wichtigste.

</Example>

## Speicher und Spannung {#speicher-und-spannung}

Friert der PC vor allem **im Leerlauf** ein, denkt kaum jemand an die Spannung. Genau dort fällt sie aber am tiefsten. Ein zu ehrgeiziger Curve Optimizer übersteht jeden Stresstest und hängt sich dann beim Lesen einer E-Mail auf.

<Checklist id="freeze" title="Nacheinander ausschließen" items={[
"Undervolting und Curve Optimizer auf null",
"Speicherprofil aus, einen Tag testen",
"MemTest86, die vier Durchgänge ab Werk ohne Fehler",
"BIOS aktuell",
"Temperaturen im Leerlauf und unter Last unauffällig",
"Alle USB-Geräte außer Maus und Tastatur ab",
"Neuestes Programm oder Treiber wieder entfernt"
]} />

Bleibt es dabei, hilft nur noch Ausschließen mit dem [Minimalsystem](/fehler/diagnose/minimalsystem/). Wie du die Einträge im Protokoll liest, steht unter [Protokolle auswerten](/fehler/diagnose/protokolle-auswerten/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Wie lange soll ich warten, bevor ich hart ausschalte?", "Zwei Minuten. Blinkt die Laufwerksanzeige noch, arbeitet der PC. Tut sich nichts, den Einschalter fünf Sekunden halten."],
["Schadet das harte Ausschalten?", "Der Hardware nicht. Geöffnete Dateien können beschädigt werden, Windows prüft beim nächsten Start das Dateisystem."],
["Das Einfrieren tritt nur nach dem Aufwachen aus dem Standby auf.", "Das ist fast immer ein Treiber, meist Grafik oder Chipsatz. Aktualisier beide und teste, ob es ohne Schnellstart besser wird."],
["Kann ein USB-Gerät den PC einfrieren?", "Ja. Defekte Hubs, Sticks oder Kartenleser können Windows blockieren. Zieh testweise alles ab bis auf Maus und Tastatur."]
]} />
