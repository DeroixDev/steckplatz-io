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

## Stoppcode notieren {#stoppcode-notieren}

Wichtig ist nur die Zeile in Großbuchstaben, zum Beispiel `MEMORY_MANAGEMENT`, und falls vorhanden der Dateiname dahinter. Mach ein Foto. Warst du zu langsam, findest du den Code in der Ereignisanzeige, siehe [Protokolle auswerten](/fehler/diagnose/protokolle-auswerten/).

<Decide question="Wie oft kam er schon?" options={[
["Ein einziges Mal", "Beobachten", "Kosmische Strahlung, ein Treiberfehler, ein Update. Notier Code und Datum und mach weiter."],
["Immer derselbe Code", "Gute Nachricht", "Die Ursache ist eingrenzbar. Schau in der Tabelle unten nach."],
["Jedes Mal ein anderer", "Fast immer Hardware", "Besonders der RAM. Speicherprofil ausschalten und MemTest86 laufen lassen.", "/fehler/diagnose/diagnose-tools/#ram-testen", "RAM testen"],
["Seit einem Update oder neuen Teil", "Rückgängig machen", "Treiber zurücksetzen oder Teil ausbauen. Ist danach Ruhe, hast du den Schuldigen."]
]} />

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
