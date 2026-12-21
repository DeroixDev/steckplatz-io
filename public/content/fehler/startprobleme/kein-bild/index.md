---
title: "PC läuft, aber kein Bild"
published: 2026-12-19
description: "Lüfter drehen, Monitor bleibt schwarz."
updated: 2026-12-21
related:
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /bauen/zusammenbau/ram-einbauen/
  - /fehler/startprobleme/bootschleife/
sources:
  - title: "ASUS: Fehlersuche mit den Q-LEDs des Mainboards"
    url: "https://www.asus.com/us/support/FAQ/1042678"
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
  - title: "Guru3D: ASRock nennt Trainingszeiten für DDR5 beim ersten Start (September 2022)"
    url: "https://www.guru3d.com/news-story/asrock-x670e-steel-legend-motherboard-memory-training-requires-hundreds-of-seconds-at-first-boot.html"
  - title: "Tom's Hardware: MSI verkürzt mit Memory Context Restore die Startzeit auf AM5 (April 2023)"
    url: "https://www.tomshardware.com/news/msi-updates-its-amd-x670-and-b650-mobos-to-cut-boot-times-in-half"
  - title: "Microsoft: Tastenkombinationen in Windows"
    url: "https://support.microsoft.com/de-de/windows/tastenkombinationen-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec"
---

Am häufigsten steckt das Monitorkabel am Mainboard statt an der Grafikkarte. Ist eine Karte eingebaut, schalten viele Boards ihre eigenen Bildausgänge ab, und Prozessoren ohne Grafikeinheit können dort ohnehin nichts ausgeben. Der PC läuft dann einwandfrei, nur der Monitor meldet „Kein Signal“. Sieh also zuerst hinten nach, bevor du irgendetwas aufschraubst.

<Figure step="anschliessen" caption="1 ist richtig, 2 ist falsch: Mit eingebauter Grafikkarte gehört das Kabel nach unten an die Karte." />

Wenn du schon hinten bist: Stell am Monitor den Eingang von Hand auf den Anschluss, an dem das Kabel steckt. Die automatische Erkennung irrt sich öfter. Liegt ein zweites Kabel herum, probier es gleich mit aus.

## Läuft er, oder hängt er? {#laeuft-er-ueberhaupt}

Die zweite Prüfung kostet zehn Sekunden und trennt zwei ganz verschiedene Fehler. Drück die Num-Taste und schau auf die kleine Leuchte der Tastatur.

<Decide question="Schaltet die Leuchte an der Tastatur um?" options={[
["Ja, sie geht an und aus", "Der PC läuft, nur das Bild fehlt", "Board, Prozessor und Speicher haben den Start geschafft. Die Suche geht beim Weg zum Monitor weiter: Kabel, Eingang, Grafikkarte oder Windows.", "#bild-fehlt-nur", "Weiter bei „Nur das Bild fehlt“"],
["Nein, nichts passiert", "Der Start hängt vorher", "Das Board kommt nicht durch seinen Selbsttest. Jetzt helfen Geduld und die Status-LEDs.", "#erst-warten", "Weiter bei „Erst warten“"]
]} />

Bleibt die Leuchte dunkel, kann auch die Tastatur schuld sein, etwa an einem Hub oder vorn am Gehäuse. Ein Umschalten ist deshalb der eindeutigere Befund als ein Stillstand.

## Neuer PC oder neuer RAM? Erst warten {#erst-warten}

Beim ersten Start, nach einem BIOS-Update und nach dem Zurücksetzen misst das Board den Arbeitsspeicher aus. Das dauert bei DDR5 erstaunlich lange. ASRock hat für eines seiner AM5-Boards Zeiten veröffentlicht: rund 100 Sekunden mit zwei 16-GB-Riegeln, um die sieben Minuten mit vier doppelseitig bestückten Riegeln. Währenddessen bleibt der Bildschirm schwarz, meist leuchtet die DRAM-LED.

Wer in dieser Zeit ausschaltet, startet das Ausmessen von vorn. Lass den PC deshalb bis zu zehn Minuten in Ruhe, bevor du etwas anfasst. Kommt danach ein Bild, ist alles in Ordnung, und der nächste Start geht schnell.

## Was die LEDs sagen {#debug-leds}

Viele Boards haben am rechten Rand vier kleine LEDs. Beim Start leuchten sie nacheinander kurz auf. Bleibt eine dauerhaft an, zeigt sie, an welcher Station der Start hängt. Sie nennt die Station, nicht zwingend das kaputte Teil: Eine CPU-LED leuchtet auch, wenn nur der Stromstecker des Prozessors fehlt.

| LED | Hängt an | Weiter bei |
| --- | --- | --- |
| CPU | Prozessor, sein Strom oder die BIOS-Version | [CPU leuchtet](#stromstecker) |
| DRAM | Arbeitsspeicher | [DRAM leuchtet](#ram-neu-einsetzen) |
| VGA | Grafikkarte | [VGA leuchtet](#grafikkarte) |
| BOOT | Laufwerk | [BOOT leuchtet](#boot) |

Hat dein Board eine zweistellige Anzeige statt LEDs, schlag den Code nach, der am Ende stehen bleibt. Durchlaufende Codes sind normal. Was die Anzeigen im Einzelnen bedeuten, steht unter [Debug-LEDs, Codes und Pieptöne](/fehler/diagnose/debug-leds-und-pieptoene/).

<ButtonLink href="/fehlerfinder/#weg=schwarz.schwarz-neu.schwarz-led">Im Fehlerfinder die LED auswählen</ButtonLink>

### DRAM leuchtet: Speicher neu einsetzen {#ram-neu-einsetzen}

Der Speicher ist das Teil, das am häufigsten nicht ganz drinsteckt. Er braucht mehr Druck, als man sich traut.

1. Netzteil ausschalten, Netzkabel ziehen, Einschalter einmal drücken.
2. Beide Riegel herausnehmen.
3. Einen Riegel in den zweiten Slot von der CPU aus stecken, bis die Klammern auf beiden Seiten klicken. Manche Boards haben nur oben eine Klammer.
4. Starten und warten. Kein Bild? Dasselbe mit dem anderen Riegel.

Startet er mit einem Riegel, aber nicht mit beiden, war ein Speicherprofil aktiv oder ein Riegel ist defekt. Den Test mit allen Kombinationen zeigt [RAM wird nicht vollständig erkannt](/fehler/startprobleme/ram-nicht-vollstaendig/#riegel-einzeln-testen).

### CPU leuchtet: Strom und BIOS-Version {#stromstecker}

Der Prozessor bekommt seinen Strom über einen eigenen Stecker oben links am Board, getrennt vom breiten 24-Pin-Stecker. Er wird am häufigsten vergessen, und ohne ihn drehen alle Lüfter trotzdem. Manche Boards haben dort zwei Buchsen, eine mit acht und eine mit vier Pins. ASUS empfiehlt, beide zu belegen.

<Figure step="strom-cpu" caption="Der Stromstecker des Prozessors sitzt oben links, nahe dem Kühler." />

Sitzt der Stecker, prüf die BIOS-Version. Ein neuer Prozessor auf einem älteren Board startet erst, wenn das BIOS ihn kennt. Auf der Supportseite des Boards steht in der Liste der Prozessoren, ab welcher Version deiner läuft. Viele Boards lassen sich ohne funktionierenden Start über einen Taster an der Rückseite aktualisieren, siehe [Flashback](/fehler/reparatur/misslungenes-bios-update/#flashback).

Erst danach kommt der Sockel in Frage. Hast du den Prozessor gerade eingesetzt, sieh im schrägen Licht nach [verbogenen Pins](/fehler/reparatur/verbogene-pins/).

### VGA leuchtet: Karte und ihr Strom {#grafikkarte}

1. Stromstecker der Karte bis zum Einrasten eindrücken. Er muss ohne Spalt sitzen.
2. Karte ausbauen und wieder einsetzen, bis die Raste am Slot klickt.
3. Hat dein Prozessor eine Grafikeinheit, bau die Karte aus und schließ den Monitor ans Board. Kommt jetzt ein Bild, liegt es an der Karte oder ihrer Stromversorgung.

### BOOT leuchtet {#boot}

Prozessor, Speicher und Grafik haben ihren Teil erledigt, es fehlt nur ein Laufwerk, von dem gestartet werden kann. Das Board kann an dieser Stelle schon ein Bild ausgeben, oft mit einer Meldung zum fehlenden Startlaufwerk. Bleibt der Monitor trotzdem schwarz, sieh dir Kabel und Eingang noch einmal an. Fehlt die SSD auch im BIOS, geht es weiter bei [SSD wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/).

## Lief er vorher? {#lief-er-vorher}

Ein PC, der gestern noch lief, hat heute selten ein kaputtes Teil. Fast immer hat sich etwas geändert.

- **Nach einer Einstellung im BIOS**, etwa einem Speicherprofil oder Undervolting: BIOS zurücksetzen, siehe unten.
- **Nach einem Umbau, Transport oder einer Reinigung:** Speicher und Grafikkarte neu einsetzen, alle Stromstecker nachdrücken. Das zuletzt getauschte Teil testweise zurückbauen.
- **Ohne erkennbaren Anlass:** anderes Kabel, anderer Monitor, dann das [Minimalsystem](/fehler/diagnose/minimalsystem/).

### BIOS zurücksetzen {#bios-zuruecksetzen}

Schalt das Netzteil aus und zieh das Netzkabel. Dann gibt es drei Wege, je nach Board: den Taster mit der Aufschrift CLR CMOS an der Rückseite drücken, die beiden gleich beschrifteten Pins auf dem Board kurz mit einem Schraubendreher verbinden, oder die Knopfzelle für einige Minuten herausnehmen. Danach stehen alle Einstellungen auf Werk, und beim nächsten Start misst das Board den Speicher neu aus. Also wieder warten.

## Nur das Bild fehlt {#bild-fehlt-nur}

Der PC läuft hörbar, die Num-Leuchte schaltet um, aber der Monitor bleibt schwarz. Dann liegt der Fehler auf dem Weg zum Bildschirm.

**Das Logo des Boards erscheint, danach wird es schwarz.** Windows hat beim Start auf einen anderen Ausgang umgeschaltet, etwa auf einen zweiten Monitor oder einen Fernseher, der aus ist. Die Windows-Taste mit P öffnet die Auswahl der Bildschirme, auch blind: einmal Pfeil nach unten und Enter, bis das Bild zurückkommt. Hilft das nicht, startet die Windows-Taste mit Strg, Umschalt und B den Grafiktreiber neu. Microsoft beschreibt die Kombination genau für einen leeren oder schwarzen Bildschirm.

Zeigt das BIOS ein Bild, ist die Hardware in Ordnung. Die Suche geht dann bei Windows und beim Grafiktreiber weiter, etwa mit einer sauberen [Neuinstallation des Treibers](/fehler/abstuerze/grafikfehler/#treiber-sauber-neu-installieren) im abgesicherten Modus.

**Das Bild kommt, aber erst nach einer Minute.** Dann misst das Board den Speicher bei jedem Start neu aus. Auf AM5-Boards gibt es eine Option, die die gemessenen Werte wiederverwendet. Sie heißt meist Memory Context Restore. MSI hat damit in einem Beispiel die Zeit bis zum Desktop von 43 auf 22 Sekunden gesenkt. Treten nach dem Einschalten Abstürze auf, schalte sie wieder ab. Von solchen Fällen wurde berichtet.

## Immer noch nichts? {#immer-noch-nichts}

Dann bau ein [Minimalsystem](/fehler/diagnose/minimalsystem/) auf: nur Board, Prozessor mit Kühler, ein Speicherriegel, Netzteil und, falls der Prozessor keine Grafik hat, die Grafikkarte. Alle USB-Geräte, Laufwerke und Zusatzkarten bleiben draußen. Startet es so, steckst du ein Teil nach dem anderen wieder an, bis der Fehler zurückkommt. Startet es auch so nicht, bleibt am Ende ein einziges Teil als Verdächtiger übrig.
