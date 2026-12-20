---
title: "Bootschleife"
description: "Der PC startet immer wieder neu."
updated: 2026-12-20
related:
  - /fehler/startprobleme/kein-bild/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/abstuerze/bluescreen/
---

Der PC geht an, läuft ein paar Sekunden oder bis zum Windows-Logo und startet von vorn. Alles hängt davon ab, **wie weit** er kommt.

## Vor oder nach dem BIOS? {#vor-oder-nach-dem-bios}

<Decide question="Was siehst du, bevor er neu startet?" options={[
["Gar nichts, Bildschirm bleibt schwarz", "Hardware oder Speicher", "Nach einem Umbau erst zehn Minuten warten, das kann Memory Training sein. Danach RAM, CPU-Strom und Kühler prüfen.", "/fehler/diagnose/debug-leds-und-pieptoene/", "Status-LEDs lesen"],
["Logo des Mainboards, dann Neustart", "Einstellung oder Laufwerk", "Ins BIOS gehen. Bleibt er dort minutenlang stabil, ist die Hardware wahrscheinlich in Ordnung."],
["Windows-Logo oder Bluescreen", "Windows oder Treiber", "Nach drei Fehlstarts erscheint die Reparaturumgebung von selbst."],
["Er geht nach wenigen Sekunden aus und wieder an", "Kurzschluss oder Schutzschaltung", "Alles abziehen, was nicht nötig ist, und auf lose Schrauben unter dem Board achten.", "/fehler/startprobleme/pc-geht-nicht-an/#kurzschluss-suchen", "Kurzschluss suchen"]
]} />

Ein **bis drei Neustarts direkt nach einem Umbau** sind normal. Das Board probiert dabei Speichereinstellungen durch.

## Speicherprofil abschalten {#speicherprofil-abschalten}

Der häufigste Grund bei selbst gebauten PCs. Das Profil aus <GlossaryTooltip termKey="expo-xmp">XMP oder EXPO</GlossaryTooltip> ist für diese Kombination zu schnell.

<Flow steps={[
["Ins BIOS gehen", "Beim Einschalten mehrfach Entf oder F2 drücken."],
["Kommst du nicht hinein, BIOS zurücksetzen", "PC vom Strom trennen, die CLR_CMOS-Kontakte kurz überbrücken oder die Batterie für fünf Minuten herausnehmen."],
["Profil auf 'Auto' oder 'Disabled'", "Speichern und starten."],
["Läuft er jetzt?", "BIOS aktualisieren und das Profil noch einmal versuchen, sonst eine Stufe langsamer einstellen."]
]} />

Hat sich nichts geändert, setz auch Undervolting und Übertaktung zurück und teste mit einem einzelnen Riegel im zweiten Slot von der CPU aus.

## Windows reparieren {#windows-reparieren}

Erscheint der blaue Bildschirm mit "Automatische Reparatur", geh über "Erweiterte Optionen" und "Problembehandlung" weiter:

1. **Starthilfe** einmal laufen lassen.
2. **Update deinstallieren**, wenn das Problem nach einem Update begann.
3. **Systemwiederherstellung** auf einen Punkt davor.
4. **Abgesicherter Modus** über Starteinstellungen. Startet er so, liegt es an einem Treiber oder Programm.
5. **Eingabeaufforderung** für diese Befehle:

```text
chkdsk C: /f
sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows
bootrec /fixmbr
bootrec /rebuildbcd
```

Der Laufwerksbuchstabe kann in dieser Umgebung anders sein. Mit `dir C:` siehst du, ob der Ordner Windows dort liegt.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Fragt er nach einem BitLocker-Schlüssel?</AlertTitle>

Der 48-stellige Schlüssel liegt meist in deinem Microsoft-Konto unter "Geräte". Ohne ihn kommst du nicht an die Daten.

</AlertContent>
</Alert>

<Checklist id="bootschleife" title="In dieser Reihenfolge" items={["Zehn Minuten gewartet", "Alle USB-Geräte außer Tastatur abgezogen", "BIOS auf Werkseinstellung", "Ein Riegel, zweiter Slot", "Stromstecker von CPU und Karte geprüft", "Startreihenfolge im BIOS geprüft", "Starthilfe ausgeführt"]} />

Hilft nichts davon, baust du den PC auf das Nötigste zurück: [Minimalsystem aufbauen](/fehler/diagnose/minimalsystem/). Ist das Laufwerk im BIOS verschwunden, geht es weiter bei [SSD wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/).
