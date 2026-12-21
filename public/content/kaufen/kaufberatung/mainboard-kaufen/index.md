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
---

Beim Mainboard wird am meisten Geld für Dinge ausgegeben, die man nie benutzt. Mach deshalb eine Liste mit dem, was du wirklich brauchst, und kauf das günstigste Board, das alles abhakt.

<Facts items={[
["Anteil am Budget", "8 bis 12 %", "mehr bringt selten etwas"],
["Erste Frage", "Welche Anschlüsse?", "nicht: welche Marke"],
["Wirkung auf FPS", "Keine", "bei passender CPU"],
["Vor dem Kauf", "Handbuch lesen", "als PDF beim Hersteller"]
]} />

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

Die letzten beiden Punkte kosten kaum etwas und sparen im Ernstfall einen halben Tag.

<Figure scene="mainboard-oben" alt="Mainboard von oben mit Sockel, RAM-Slots und M.2-Steckplätzen" />

## Chipsatz wählen {#chipsatz-waehlen}

| Du willst | AMD | Intel |
| --- | --- | --- |
| Günstig, eine SSD, keine Extras | A620 | H810 |
| Gaming und Alltag | B650 oder B850 | B860 |
| Viele SSDs, USB4, Übertakten | X870 oder X870E | Z890 |

B850 ist im Kern ein aufgefrischtes B650, beide nutzen denselben Chip. Der Unterschied: Bei B850 ist PCIe 5.0 für einen M.2-Slot Pflicht, bei B650 war es freiwillig. AMD lässt B650 auslaufen, Restbestände werden noch abverkauft. Ist ein B650-Board deutlich billiger und hat alles auf deiner Liste, nimm es.

## BIOS-Pflege und Hersteller {#bios-pflege-und-hersteller}

Die vier großen Hersteller bauen in jeder Preisklasse gute und weniger gute Boards. Ein Blick auf die Support-Seite verrät mehr als das Logo: Wie viele BIOS-Versionen sind seit dem Erscheinen herausgekommen, und wie alt ist die letzte? Ein Board, das regelmäßig gepflegt wird, bekommt Fehlerkorrekturen, bessere Speicherkompatibilität und Unterstützung für neue Prozessoren.

Die Bedienoberflächen unterscheiden sich im Aussehen, die wichtigen Einstellungen heißen überall ähnlich. Wo du was findest, zeigt [BIOS: die wichtigsten Einstellungen](/bauen/erster-start/bios-grundeinstellungen/).

<Example title="Neue CPU, altes BIOS">

Ein Board wird zusammen mit einem gerade erschienenen Prozessor bestellt. Der PC startet nicht, die CPU-LED leuchtet. Das Board lag ein halbes Jahr im Lager und kennt den Prozessor noch nicht.

Weil das Board ein Update ohne CPU beherrscht, war die Sache in zehn Minuten erledigt: BIOS-Datei auf einen Stick, Stick in die markierte Buchse, Taste drücken. Ohne diese Funktion hätte es einen älteren Prozessor zum Ausleihen gebraucht. Wie das Update geht, steht unter [BIOS-Update](/bauen/erster-start/bios-update/).

</Example>

## Teure Extras ohne Nutzen {#teure-extras-ohne-nutzen}

- **18 Spannungsphasen** für eine CPU mit 100 Watt
- **PCIe 5.0 für die Grafikkarte:** heute wenige Prozent, oft gar keine
- **Zwei Netzwerkanschlüsse** im Wohnzimmer
- **"Gaming"-Soundchip** bei USB-Headset oder Monitorlautsprechern
- **Panzerung und Beleuchtung**, sofern das Gehäuse kein Fenster hat

<Compare sides={[
["Aufpreis, der etwas bringt", ["Drittes M.2 mit Kühlkörper", "WLAN ab Werk", "BIOS Flashback", "Werkzeugloser Verschluss für SSD und Grafikkarte"], []],
["Aufpreis fürs Datenblatt", [], ["Höchster RAM-Takt jenseits von 8.000", "10-Gigabit-LAN ohne passenden Router", "Mehr als vier M.2-Slots"]]
]} />

Wie viel du überhaupt fürs Board einplanen solltest, zeigt [Budget sinnvoll aufteilen](/kaufen/planung/budget-aufteilen/). Prüf zum Schluss die [CPU-Supportliste](/grundlagen/kompatibilitaet/sockel-und-chipsatz/#cpu-supportliste-pruefen).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Reichen zwei RAM-Slots?", "Für zwei Riegel ja, und mit zwei Slots läuft Speicher oft sogar etwas stabiler bei hohem Takt. Du verlierst nur die Möglichkeit, später zwei weitere dazuzustecken."],
["Ist der Soundchip auf dem Board gut genug?", "Für Lautsprecher und normale Kopfhörer ja. Für hochohmige Kopfhörer oder Aufnahmen ist ein externes Gerät am USB-Anschluss die bessere Lösung als ein teureres Board."],
["Brauche ich 2,5-Gigabit-LAN?", "Nur mit passendem Router oder Netzwerkspeicher. Für den Internetanschluss reicht Gigabit fast immer."],
["Was bedeutet eine Revision im Namen?", "Eine überarbeitete Auflage desselben Boards. Achte bei BIOS-Dateien und Supportlisten darauf, die richtige Revision zu wählen."]
]} />
