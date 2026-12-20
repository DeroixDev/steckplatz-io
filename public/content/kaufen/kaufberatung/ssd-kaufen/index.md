---
title: "SSD kaufen"
description: "Controller, Cache und TBW statt nur MB/s auf der Packung."
updated: 2026-12-20
related:
  - /grundlagen/komponenten/ssd-und-hdd/
  - /bauen/zusammenbau/m2-ssd-einbauen/
  - /grundlagen/kompatibilitaet/pcie-lanes/
sources:
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
---

## Welche Generation? {#welche-generation}

**PCIe 4.0.** Damit ist die Frage für fast alle beantwortet. Den Schritt zu PCIe 5.0 merkst du nur, wenn du täglich sehr große Dateien zwischen zwei solchen SSDs bewegst. PCIe 3.0 ist im Alltag ebenfalls schnell genug, aber selten noch spürbar billiger.

<Tiers pick="Mittelklasse" items={[
["Einstieg", "Zweitlaufwerk, Spielearchiv, kleines Budget", ["PCIe 3.0 oder 4.0", "Oft ohne eigenen DRAM, teils QLC", "Im Alltag flott, bei großen Kopiervorgängen langsam"]],
["Mittelklasse", "Systemplatte für fast jeden PC", ["PCIe 4.0, TLC", "Schnell genug für alles, was Spiele und Programme verlangen", "Bleibt unter dem Kühlkörper des Boards kühl"]],
["Oberklasse", "Videoschnitt, riesige Dateien", ["PCIe 5.0", "Spürbar nur beim Verschieben sehr großer Datenmengen", "Wird heiß und braucht einen guten Kühler"]]
]} />

## DRAM-Cache und Zelltyp {#dram-cache-und-zelltyp}

Der Unterschied zwischen guten und schlechten SSDs zeigt sich erst, wenn sie lange schreiben müssen oder fast voll sind.

| Merkmal | Gut | Einfach |
| --- | --- | --- |
| Zellen | TLC, 3 Bit je Zelle | QLC, 4 Bit je Zelle |
| Dauerhaftes Schreiben | oft über 1.000 MB/s | fällt teils unter Festplattenniveau |
| Verzeichnis der Daten | eigener DRAM-Chip | leiht sich etwas RAM vom PC (HMB) |
| TBW bei 1 TB | um 600 TB | um 200 bis 400 TB |

**Für Systemplatte und Spiele** genügt TLC ohne eigenen DRAM, HMB funktioniert gut. **Für Videoschnitt und viel Kopieren** lohnt sich ein Modell mit DRAM. **QLC** ist in Ordnung als Spielelager, das selten beschrieben wird.

Manche Hersteller nennen den Zelltyp nicht. Such dann einen Test, oder nimm ein anderes Modell.

## Kapazität und Preis pro TB {#kapazitaet-und-preis-pro-tb}

<Calc kind="tb-preis" />

Auch SSDs sind kräftig teurer geworden. Beispiele von Mitte Dezember 2026:

<Bars title="SSDs mit PCIe 4.0" unit=" €" rows={[["Kingston NV3, 1 TB", 146, "September 2025: 50 €"], ["Samsung 990 EVO Plus, 1 TB", 217, "September 2025: 75 €"], ["Kioxia Exceria Plus G3, 2 TB", 309, "September 2025: 102 €"], ["Samsung 990 EVO Plus, 2 TB", 349, "September 2025: 122 €"], ["Lexar NM790, 4 TB", 589, "September 2025: 223 €"]]} note="Preise laut ComputerBase vom 15. Dezember 2026. Im Schnitt ein Plus von 184 Prozent." />

Unter 1 TB solltest du nicht gehen. Eine SSD sollte nie randvoll sein, ab etwa 85 Prozent werden viele langsamer. Musst du sparen, nimm jetzt 1 TB und lass einen M.2-Slot für später frei.

<Checklist id="ssd-kauf" title="Kurz vor dem Kauf" items={["Länge 2280 passt in den Slot", "NVMe und nicht SATA im Datenblatt", "TLC bestätigt", "Mit oder ohne Kühlkörper, passend zum Board: Hat das Board einen, nimm eine ohne", "Fünf Jahre Garantie"]} />

Der vierte Punkt wird oft übersehen. Zwei Kühlkörper übereinander passen nicht, und den ab Werk verklebten solltest du nicht abreißen. Wie der Einbau geht, zeigt [M.2-SSD einbauen](/bauen/zusammenbau/m2-ssd-einbauen/). Was die Werte bedeuten, steht unter [SSD und Festplatte](/grundlagen/komponenten/ssd-und-hdd/).

## Wie groß für wen {#wie-gross-fuer-wen}

<Tabs tabs={[
["Büro und Alltag", ["500 GB reichen, 1 TB ist bequemer", "Windows, Programme und Dokumente brauchen selten mehr als 150 GB", "Fotos und Videos lieber zusätzlich extern sichern"]],
["Spielen", ["1 TB als Minimum, 2 TB als entspannte Größe", "Große Titel belegen einzeln 100 bis 200 GB", "Eine zweite SSD lässt sich später einfach dazustecken"]],
["Video und Kreatives", ["Systemplatte mit 1 bis 2 TB", "Eigene schnelle SSD für laufende Projekte", "Große Festplatte oder Netzwerkspeicher fürs Archiv"]]
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lohnt sich eine SSD mit eigenem Kühlkörper?", "Nur, wenn dein Board für den Slot keinen mitbringt. Zwei Kühlkörper übereinander passen nicht."],
["Kann ich meine alte SATA-SSD weiter nutzen?", "Ja, als Zweitlaufwerk ist sie völlig in Ordnung. Für Windows nimmst du die neue NVMe-SSD."],
["Wie ziehe ich Windows auf die neue SSD um?", "Am saubersten ist eine frische Installation. Viele Hersteller bieten aber kostenlose Programme an, die das alte Laufwerk eins zu eins kopieren."],
["Sind unbekannte Marken ein Risiko?", "Manchmal. Bei SSDs ohne Tests und ohne klare Angaben zu Zelltyp und Garantie zahlst du am Ende mit deinen Daten."]
]} />

Wie du die SSD einsetzt, zeigt [M.2-SSD einbauen](/bauen/zusammenbau/m2-ssd-einbauen/).
