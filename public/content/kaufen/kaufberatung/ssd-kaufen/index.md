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
