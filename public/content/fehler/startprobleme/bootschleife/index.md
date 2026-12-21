---
title: "Bootschleife"
published: 2026-12-20
description: "Der PC startet immer wieder neu."
updated: 2026-12-21
related:
  - /fehler/startprobleme/kein-bild/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/abstuerze/bluescreen/
sources:
  - title: "Microsoft: Technische Referenz zur Windows-Wiederherstellungsumgebung"
    url: "https://learn.microsoft.com/en-au/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference?view=windows-11"
  - title: "Microsoft: Befehlszeilenoptionen von BCDBoot"
    url: "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/bcdboot-command-line-options-techref-di?view=windows-11"
  - title: "Microsoft: BitLocker-Wiederherstellungsschlüssel finden"
    url: "https://support.microsoft.com/de-de/windows/suchen-des-bitlocker-wiederherstellungsschl%C3%BCssels-6b71ad27-0b89-ea08-f143-056f5ab347d6"
---

Die Lüfter drehen hoch, die Beleuchtung geht an, und nach ein paar Sekunden ist alles wieder aus, nur um von vorn zu beginnen. Oder der PC zeigt das Logo des Boards, manchmal sogar das von Windows, und startet dann neu. Von außen sieht beides gleich aus. Für die Suche sind es verschiedene Fehler, und alles hängt davon ab, **wie weit** er kommt.

Schau dir deshalb zwei, drei Durchläufe in Ruhe an, ohne einzugreifen. Ein bis drei Neustarts direkt nach einem Umbau oder BIOS-Update sind normal: Das Board probiert dabei Speichereinstellungen durch und meldet sich danach mit einem Bild.

## Er geht nach ein, zwei Sekunden wieder aus {#sofort-aus}

Noch bevor eine LED wechselt, ist er aus, und gleich wieder an. Das ist keine Bootschleife im eigentlichen Sinn, sondern das Netzteil, das zum Schutz abschaltet. Meist steckt ein Kurzschluss dahinter: eine lose Schraube, ein überzähliger Abstandshalter, ein schlecht sitzender Stromstecker. Wie du ihn findest, steht unter [Lüfter zucken kurz](/fehler/startprobleme/pc-geht-nicht-an/#kurzschluss-suchen).

## Er kommt nie bis zum Bild {#vor-oder-nach-dem-bios}

Der Bildschirm bleibt bei jedem Durchlauf schwarz. Dann scheitert das Board an seinem eigenen Selbsttest, und fast immer geht es um den Arbeitsspeicher.

**Erst warten.** Hast du gerade gebaut, Speicher getauscht oder das BIOS aktualisiert, misst das Board den Speicher aus. Das kann bei DDR5 mehrere Minuten dauern und mit Neustarts dazwischen ablaufen. Wer in dieser Zeit ausschaltet, schickt es zurück an den Anfang. Gib ihm zehn Minuten.

**Dann das Speicherprofil.** Das häufigste Problem bei selbst gebauten PCs: Das Profil aus <GlossaryTooltip termKey="expo-xmp">XMP oder EXPO</GlossaryTooltip> ist für diese Kombination aus Prozessor, Board und Riegeln zu schnell. Begann die Schleife nach dem Einschalten des Profils oder nach einem BIOS-Update, ist es fast sicher.

<Flow title="Speicherprofil abschalten" steps={[
["Ins BIOS gehen", "Beim Einschalten mehrfach Entf oder F2 drücken. Gelingt das nicht, weil er vorher neu startet: BIOS von außen zurücksetzen, siehe unten."],
["Profil auf Auto oder Disabled", "Speichern und starten."],
["Läuft er jetzt?", "Dann war es das Profil. BIOS aktualisieren und das Profil noch einmal versuchen, sonst eine Stufe langsamer einstellen."],
["Läuft er nicht?", "Undervolting und Übertaktung ebenfalls zurücksetzen und mit einem einzelnen Riegel im zweiten Slot von der CPU aus testen."]
]} />

Welche Geschwindigkeiten mit zwei oder vier Riegeln realistisch sind, erklärt [RAM-Kompatibilität, XMP und EXPO](/grundlagen/kompatibilitaet/ram-kompatibilitaet/).

### BIOS zurücksetzen, wenn du nicht hineinkommst {#bios-reset}

Es gibt drei Wege, je nach Board. Bei allen ist zuerst das Netzteil aus.

1. **Taster an der Rückseite.** Viele Boards haben zwischen den Anschlüssen einen kleinen Knopf mit der Aufschrift CLR CMOS. Fünf Sekunden drücken.
2. **Zwei Stifte auf dem Board.** Sie sind mit CLR_CMOS, JBAT oder CLRTC beschriftet. Beide für zehn Sekunden mit einem Schraubendreher verbinden.
3. **Batterie herausnehmen.** Die flache Knopfzelle für einige Minuten entfernen und wieder einsetzen.

Danach stehen alle Einstellungen auf Werk. Datum, Profil und Lüfterkurven musst du neu setzen, und der erste Start dauert wieder länger. Daten und Windows bleiben unberührt.

Bleibt die Schleife trotz zurückgesetztem BIOS, zeigen die Status-LEDs am Board, wo der Start hängt: [Debug-LEDs, Codes und Pieptöne](/fehler/diagnose/debug-leds-und-pieptoene/).

## Er kommt bis zum Logo des Boards {#bis-zum-logo}

Das Board hat seinen Teil geschafft und gibt beim Übergang zum Laufwerk auf. Geh ins BIOS und lass den PC dort ein paar Minuten stehen.

- **Bleibt er im BIOS stabil**, ist die Hardware wahrscheinlich in Ordnung. Sieh nach, ob die SSD mit Windows in der Liste der Laufwerke steht und an erster Stelle der Startreihenfolge. Fehlt sie, geht es weiter bei [SSD wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/).
- **Startet er auch im BIOS neu**, ist es kein Laufwerksproblem. Dann gilt alles aus dem Abschnitt davor, vom Speicherprofil bis zum einzelnen Riegel.
- **Hängt vorn ein USB-Stick oder eine externe Platte?** Abziehen. Manche Boards versuchen, davon zu starten.

## Er kommt bis Windows {#windows-reparieren}

Das Windows-Logo erscheint, dreht sich, und dann beginnt alles neu, manchmal mit einem kurzen Bluescreen dazwischen. Die Hardware ist meist in Ordnung. Ein Update, ein Treiber oder ein beschädigter Startbereich hängen.

Nach zwei fehlgeschlagenen Starts in Folge öffnet Windows von selbst die Wiederherstellungsumgebung, einen blauen Bildschirm mit „Automatische Reparatur“. Geh dort über „Erweiterte Optionen“ und „Problembehandlung“ weiter und probier die Punkte in dieser Reihenfolge:

1. **Starthilfe** einmal laufen lassen.
2. **Updates deinstallieren**, wenn das Problem nach einem Update begann.
3. **Systemwiederherstellung** auf einen Punkt vor dem Problem.
4. **Abgesicherter Modus** über die Starteinstellungen. Startet Windows so, liegt es an einem Treiber oder Programm. Entferne dort, was zuletzt dazukam.
5. **Eingabeaufforderung** für die Befehle unten.

```text
chkdsk C: /f
sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows
bcdboot C:\Windows
```

Der erste Befehl prüft das Dateisystem, der zweite die Systemdateien, der dritte schreibt die Startdateien aus dem Windows-Ordner neu. Der Laufwerksbuchstabe kann in der Wiederherstellungsumgebung ein anderer sein als im laufenden Windows. Mit `dir C:\` siehst du, ob der Ordner Windows dort liegt, sonst probier D: oder E:.

Gibt es dabei Lesefehler oder meldet die SSD Probleme, hör auf zu reparieren und sichere zuerst die Daten: [Daten retten](/fehler/reparatur/daten-retten/).

<Alert variant="warning">
<AlertContent>
<AlertTitle>Fragt er nach einem BitLocker-Schlüssel?</AlertTitle>

Das ist kein Defekt. Der 48-stellige Schlüssel liegt meist in deinem Microsoft-Konto, abrufbar unter aka.ms/myrecoverykey. Bei einem Firmen- oder Schulkonto liegt er dort. Andere Orte sind ein Ausdruck oder ein USB-Stick, auf dem du ihn beim Einschalten gespeichert hast. Ohne Schlüssel kommst du nicht an die Daten.

</AlertContent>
</Alert>

### Windows startet, läuft kurz und beginnt von vorn {#kurz-nach-dem-start}

Kommst du bis zum Desktop, und nach ein, zwei Minuten startet der PC neu, steckt fast immer ein Bluescreen dahinter, den du nicht siehst, weil Windows sofort neu startet. Schalte den automatischen Neustart ab, wie unter [Bluescreen verstehen](/fehler/abstuerze/bluescreen/#stoppcode-notieren) beschrieben. Beim nächsten Mal bleibt der Stoppcode stehen, und die Suche hat eine Richtung. Kommst du dafür nicht lange genug in Windows, geh über den abgesicherten Modus.

Auch das zählt Windows übrigens mit: Zwei unerwartete Abschaltungen oder Neustarts innerhalb von zwei Minuten nach dem Start in Folge öffnen ebenfalls die Wiederherstellungsumgebung.

Hilft nichts davon und der PC startet nicht einmal den Installationsstick, baust du ihn auf das Nötigste zurück: [Minimalsystem aufbauen](/fehler/diagnose/minimalsystem/).
