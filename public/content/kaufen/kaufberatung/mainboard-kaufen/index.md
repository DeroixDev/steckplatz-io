---
title: "Mainboard kaufen"
description: "Genug Anschlüsse, ordentliche Spannungswandler, kein Aufpreis für Deko."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/mainboard/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
sources:
  - title: "AMD: Chipsätze für Sockel AM5"
    url: "https://www.amd.com/en/products/processors/chipsets/am5.html"
  - title: "Tom's Hardware: AMD lässt B650 zugunsten von B850 auslaufen"
    url: "https://www.tomshardware.com/pc-components/chipsets/amd-discontinues-b650-chipset-to-transition-to-the-newer-b850-chipset-affordable-am5-motherboards-just-got-a-bit-pricier"
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
---

Das teuerste Board auf der Liste bringt kein einziges Bild mehr. In den Spiele-PCs, die GameStar im November 2026 zusammengestellt hat, kosten die Mainboards zwischen 74 und 286 Euro. Ein Spiel läuft auf dem billigsten so schnell wie auf dem teuersten, solange der Prozessor passt. Der Unterschied liegt in Anschlüssen, Ausstattung und Komfort.

Daraus folgt eine einfache Regel: Schreib auf, was du brauchst, und kauf das günstigste Board, das alles abhakt.

## Anschlüsse zählen {#anschluesse-zaehlen}

<Checklist id="board" title="Was muss dein Board haben?" items={[
"Sockel passend zur CPU",
"Format passend zum Gehäuse",
"Mindestens zwei M.2-Slots, besser drei",
"WLAN eingebaut, falls kein Netzwerkkabel liegt",
"Genug USB-Anschlüsse hinten: durchzählen, was heute bei dir steckt",
"Anschluss für USB-C an der Gehäusefront, wenn dein Gehäuse eine Buchse hat",
"Mindestens vier Anschlüsse für Lüfter",
"BIOS Flashback, falls die CPU neuer ist als das Board",
"Status-LEDs oder Anzeige für die Fehlersuche"
]} />

Die letzten beiden Punkte kosten kaum etwas und sparen im Ernstfall einen halben Tag. Ein Board, das ein halbes Jahr im Lager lag, kennt einen gerade erschienenen Prozessor oft noch nicht. Mit BIOS Flashback steckst du einen USB-Stick mit der neuen Version in die markierte Buchse, drückst eine Taste und bist in zehn Minuten fertig, ganz ohne CPU. Ohne die Funktion brauchst du einen älteren Prozessor zum Ausleihen. Wie das Update geht, steht unter [BIOS-Update](/bauen/erster-start/bios-update/).

Zwei RAM-Slots statt vier sind übrigens kein Nachteil, solange du bei zwei Riegeln bleibst. Mit DDR5 laufen zwei Riegel ohnehin stabiler als vier.

## Chipsatz wählen {#chipsatz-waehlen}

| Du willst | AMD | Intel |
| --- | --- | --- |
| Günstig, eine SSD, keine Extras | A620 | H810 |
| Gaming und Alltag | B650 oder B850 | B860 |
| Viele SSDs, USB4, Übertakten | X870 oder X870E | Z890 |

B850 ist im Kern ein aufgefrischtes B650, beide nutzen denselben Chip. Der Unterschied: Bei B850 ist PCIe 5.0 für einen M.2-Slot Pflicht, bei B650 war es freiwillig. AMD lässt B650 auslaufen, Restbestände werden noch abverkauft. Ist ein B650-Board deutlich billiger und hat alles auf deiner Liste, nimm es.

Prüf zum Schluss die [CPU-Supportliste](/grundlagen/kompatibilitaet/sockel-und-chipsatz/#cpu-supportliste-pruefen) und wirf einen Blick auf die Support-Seite des Boards. Wie viele BIOS-Versionen sind erschienen, und wie alt ist die letzte? Ein Board, das regelmäßig gepflegt wird, verrät mehr über den Hersteller als das Logo.

## Was du dir sparen kannst {#teure-extras-ohne-nutzen}

<Compare sides={[
["Aufpreis, der etwas bringt", ["Drittes M.2 mit Kühlkörper", "WLAN ab Werk", "BIOS Flashback", "Werkzeugloser Verschluss für SSD und Grafikkarte"], []],
["Aufpreis fürs Datenblatt", [], ["18 Spannungsphasen für eine CPU mit 100 Watt", "PCIe 5.0 für die Grafikkarte, heute wenige Prozent oder gar nichts", "Höchster RAM-Takt jenseits von 8.000", "10-Gigabit-LAN ohne passenden Router", "„Gaming“-Soundchip bei USB-Headset", "Panzerung und Beleuchtung ohne Fenster im Gehäuse"]]
]} />

Für Lautsprecher und normale Kopfhörer reicht der Soundchip jedes Boards. Für hochohmige Kopfhörer oder Aufnahmen ist ein externes Gerät am USB-Anschluss die bessere Lösung als ein teureres Board. Und 2,5-Gigabit-LAN lohnt sich nur mit passendem Router oder Netzwerkspeicher, siehe [WLAN und Netzwerk](/kaufen/kaufberatung/wlan-und-netzwerk/).

Wie viel du fürs Board überhaupt einplanen solltest, zeigt [Budget sinnvoll aufteilen](/kaufen/planung/budget-aufteilen/).
