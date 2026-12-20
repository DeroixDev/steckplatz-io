---
title: "PC friert ein"
description: "Alles steht, nur der Reset hilft."
updated: 2026-12-20
related:
  - /fehler/abstuerze/bluescreen/
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
  - /bauen/optimieren/undervolting/
---

Beim Einfrieren verrät der PC nichts: kein Code, kein Neustart, keine Meldung. Dafür ist die **Art** des Einfrierens ein guter Hinweis.

## Art des Einfrierens {#art-des-einfrierens}

Probier in dem Moment vier Dinge: Maus bewegen, <kbd>Num</kbd> drücken und auf die LED achten, <kbd>Strg</kbd> + <kbd>Alt</kbd> + <kbd>Entf</kbd>, auf den Ton hören.

<Decide question="Was passiert noch?" options={[
["Maus geht, Programme reagieren nicht", "Ein Programm oder das Laufwerk", "Nach 30 bis 60 Sekunden läuft es oft weiter. Im Task-Manager auf 100 Prozent Datenträger achten."],
["Bild steht, Ton läuft weiter", "Grafikkarte oder Treiber", "Mit Windows + Strg + Umschalt + B startest du den Grafiktreiber neu. Hilft das, ist er der Verdächtige.", "/fehler/abstuerze/grafikfehler/", "Grafikfehler und Artefakte"],
["Ton hängt in einer Schleife, alles tot", "Hardware: RAM, CPU, Board", "Der klassische harte Stillstand. Tuning zurücksetzen und RAM testen."],
["Kurze Aussetzer, dann geht es weiter", "Laufwerk oder Energiesparen", "Typisch für SSDs mit Firmwareproblem oder eine Festplatte, die erst anläuft."]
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

## Speicher und Spannung {#speicher-und-spannung}

Friert der PC vor allem **im Leerlauf** ein, denkt kaum jemand an die Spannung. Genau dort fällt sie aber am tiefsten. Ein zu ehrgeiziger Curve Optimizer übersteht jeden Stresstest und hängt sich dann beim Lesen einer E-Mail auf.

<Checklist id="freeze" title="Nacheinander ausschließen" items={[
"Undervolting und Curve Optimizer auf null",
"Speicherprofil aus, einen Tag testen",
"MemTest86, ein voller Durchlauf ohne Fehler",
"BIOS aktuell",
"Temperaturen im Leerlauf und unter Last unauffällig",
"Alle USB-Geräte außer Maus und Tastatur ab",
"Neuestes Programm oder Treiber wieder entfernt"
]} />

Bleibt es dabei, hilft nur noch Ausschließen mit dem [Minimalsystem](/fehler/diagnose/minimalsystem/). Wie du die Einträge im Protokoll liest, steht unter [Protokolle auswerten](/fehler/diagnose/protokolle-auswerten/).
