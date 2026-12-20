---
title: "Bluescreen verstehen"
description: "Stoppcodes einordnen und die Ursache eingrenzen."
updated: 2026-12-20
related:
  - /fehler/diagnose/protokolle-auswerten/
  - /bauen/erster-start/stabilitaetstest/
  - /fehler/abstuerze/grafikfehler/
sources:
  - title: "Microsoft: Bug Check 0x124, WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
  - title: "Microsoft: Bug Check 0x116, VIDEO_TDR_FAILURE"
    url: "https://learn.microsoft.com/en-us/WINDOWS-HARDWARE/DRIVERS/debugger/bug-check-0x116---video-tdr-failure"
  - title: "Microsoft: Bug Check 0x1A, MEMORY_MANAGEMENT"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x1a--memory-management"
---

Ein <GlossaryTooltip termKey="bluescreen">Bluescreen</GlossaryTooltip> ist eine Notbremse. Windows hat einen Zustand bemerkt, in dem Weiterlaufen Daten beschädigen könnte, und hält an. In neueren Versionen von Windows 11 ist der Bildschirm schwarz statt blau, der Inhalt ist derselbe.

<Facts items={[
["Was es ist", "Eine Notbremse", "schützt deine Daten"],
["Merken", "Den Stoppcode", "die Zeile in Großbuchstaben"],
["Einmal", "Abhaken", "kommt bei jedem PC vor"],
["Mehrmals", "Muster suchen", "Code, Zeitpunkt, Programm"]
]} />

## Stoppcode notieren {#stoppcode-notieren}

Wichtig ist nur die Zeile in Großbuchstaben, zum Beispiel `MEMORY_MANAGEMENT`, und falls vorhanden der Dateiname dahinter. Mach ein Foto. Warst du zu langsam, findest du den Code in der Ereignisanzeige, siehe [Protokolle auswerten](/fehler/diagnose/protokolle-auswerten/).

<Decide question="Wie oft kam er schon?" options={[
["Ein einziges Mal", "Beobachten", "Kosmische Strahlung, ein Treiberfehler, ein Update. Notier Code und Datum und mach weiter."],
["Immer derselbe Code", "Gute Nachricht", "Die Ursache ist eingrenzbar. Schau in der Tabelle unten nach."],
["Jedes Mal ein anderer", "Fast immer Hardware", "Besonders der RAM. Speicherprofil ausschalten und MemTest86 laufen lassen.", "/fehler/diagnose/diagnose-tools/#ram-testen", "RAM testen"],
["Seit einem Update oder neuen Teil", "Rückgängig machen", "Treiber zurücksetzen oder Teil ausbauen. Ist danach Ruhe, hast du den Schuldigen."]
]} />

<Path title="Bluescreen stehen lassen, um ihn lesen zu können" steps={["Start", "„Erweiterte Systemeinstellungen“ tippen", "Starten und Wiederherstellen", "Einstellungen", "Automatisch Neustart durchführen"]} value="Haken entfernen" note="Danach bleibt der blaue Bildschirm stehen, bis du den PC selbst neu startest." />

## Häufige Codes {#haeufige-codes}

| Stoppcode | Häufigste Ursache | Erster Schritt |
| --- | --- | --- |
| WHEA_UNCORRECTABLE_ERROR | Hardwarefehler: CPU-Spannung, Hitze, PCIe | Tuning zurücksetzen, Temperatur prüfen |
| MEMORY_MANAGEMENT | RAM, seltener Treiber | Profil aus, RAM testen |
| PAGE_FAULT_IN_NONPAGED_AREA | RAM, Treiber, Virenschutz | RAM testen |
| IRQL_NOT_LESS_OR_EQUAL | Treiber, instabiler RAM | Zuletzt installierten Treiber entfernen |
| VIDEO_TDR_FAILURE | Grafiktreiber oder Karte antwortet nicht | Treiber sauber neu installieren |
| DPC_WATCHDOG_VIOLATION | SSD-Firmware, Chipsatztreiber | Firmware und Treiber aktualisieren |
| CRITICAL_PROCESS_DIED | Systemdateien, Laufwerk | SMART-Werte lesen, sfc /scannow |
| INACCESSIBLE_BOOT_DEVICE | Speichercontroller umgestellt | Letzte BIOS-Änderung zurücknehmen |
| CLOCK_WATCHDOG_TIMEOUT | CPU, Undervolting, BIOS | Tuning zurücksetzen, BIOS-Update |

<Causes items={[
["Instabiler Arbeitsspeicher", "oft", "Jedes Mal ein anderer Stoppcode, oft mit MEMORY oder PAGE im Namen.", "Speicherprofil ausschalten und testen. Danach Speichertest."],
["Grafiktreiber", "oft", "Der Code nennt eine Datei, die mit nv, amd oder ig beginnt. Tritt beim Spielen oder Aufwachen auf.", "Treiber vollständig entfernen und frisch installieren."],
["Undervolting oder Übertaktung", "manchmal", "WHEA_UNCORRECTABLE_ERROR oder Abstürze im Leerlauf.", "Alles auf Standardwerte."],
["Laufwerk mit Fehlern", "manchmal", "Codes mit DISK, NTFS oder INACCESSIBLE. Davor Hänger beim Laden.", "Zustand des Laufwerks auslesen, Daten sichern."],
["Beschädigtes Windows", "selten", "Derselbe Code nach jedem Start, auch im Leerlauf.", "Systemdateien prüfen lassen, notfalls neu installieren."]
]} />

## Hardware oder Treiber? {#hardware-oder-treiber}

<Flow title="Eingrenzen, vom Einfachen zum Aufwendigen" steps={[
["Alles auf Werkseinstellung", "Kein Profil, kein Undervolting, keine Übertaktung. Einen Tag benutzen."],
["Abgesicherter Modus", "Läuft er dort stabil, ist es ein Treiber oder Programm."],
["Systemdateien prüfen", "Eingabeaufforderung als Administrator, siehe unten."],
["RAM über Nacht testen", "Null Fehler oder ein Problem."],
["Windows frisch auf einer zweiten SSD", "Stürzt auch das ab, ist es Hardware."]
]} />

```text
DISM /Online /Cleanup-Image /RestoreHealth
sfc /scannow
```

Der letzte Schritt klingt aufwendig, trennt aber endgültig. Danach findest du das Teil mit dem [Minimalsystem](/fehler/diagnose/minimalsystem/). Kommt der Bluescreen nur beim Spielen, lies weiter unter [Abstürze unter Last](/fehler/abstuerze/absturz-unter-last/).

<Example title="Jedes Mal ein anderer Code">

Ein neuer PC zeigt alle paar Tage einen Bluescreen, jedes Mal mit einem anderen Stoppcode. Vier Treiber werden verdächtigt und ausgetauscht, ohne Erfolg.

Gerade der Wechsel war der Hinweis. Ein Treiberfehler erzeugt immer wieder denselben Code. Zufällig wechselnde Codes entstehen, wenn Daten im Speicher verfälscht werden. Der Speichertest fand Fehler, mit einer Stufe weniger Takt war Ruhe.

</Example>

<Myths items={[
["Ein Bluescreen beschädigt die Hardware", "falsch", "Er ist die Reaktion auf ein Problem, nicht dessen Ursache. Windows hält an, bevor Schaden an Daten entsteht."],
["Der QR-Code auf dem Bildschirm führt zur Lösung", "falsch", "Er führt auf eine allgemeine Hilfeseite. Der Stoppcode in Textform ist die eigentliche Information."],
["Bluescreens sind immer ein Problem von Windows", "falsch", "Bei selbst gebauten PCs steckt häufiger die Hardware oder eine Einstellung im BIOS dahinter."],
["Ein einzelner Bluescreen im Jahr ist ein Grund zur Sorge", "falsch", "Das kommt vor, etwa durch einen seltenen Treiberfehler. Erst eine Häufung braucht Aufmerksamkeit."]
]} />
