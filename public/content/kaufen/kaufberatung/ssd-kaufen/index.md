---
title: "SSD kaufen"
published: 2026-12-20
description: "Controller, Cache und TBW statt nur MB/s auf der Packung."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/ssd-und-hdd/
  - /bauen/zusammenbau/m2-ssd-einbauen/
  - /grundlagen/kompatibilitaet/pcie-lanes/
sources:
  - title: "Samsung: 990 PRO 2 TB, technische Daten"
    url: "https://www.samsung.com/au/memory-storage/nvme-ssd/990-pro-2tb-nvme-pcie-gen-4-mz-v9p2t0bw/"
  - title: "Kingston: Datenblatt NV3"
    url: "https://kingston.com/datasheets/SNV3S_es.pdf"
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
  - title: "TechSpot: Beste SSD für Spiele, PCIe 5.0 gegen 4.0, 3.0, SATA und Festplatte, August 2025"
    url: "https://www.techspot.com/review/3023-pcie-5-vs-pcie-4-ssd-gaming/"
---

Die größte Zahl auf der Packung ist die unwichtigste. Wie viele Megabyte pro Sekunde eine SSD im besten Fall liest, merkst du beim Spielen und im Alltag praktisch nicht. TechSpot hat im August 2025 Ladezeiten in Spielen mit SSDs aller Generationen gemessen. In Starfield lag zwischen PCIe 5.0 und PCIe 3.0 weniger als eine Sekunde. Der größte Abstand fand sich in Kingdom Come: Deliverance II, dort war die schnellste PCIe-5.0-SSD rund fünf Sekunden schneller als die langsamste mit PCIe 3.0.

Das Fazit der Tester: Hauptsache NVMe. Ob PCIe 3.0, 4.0 oder 5.0, spielt für Spiele im Allgemeinen keine Rolle. Den echten Sprung gibt es erst gegenüber SATA und Festplatten. In Ratchet & Clank luden die NVMe-SSDs in 1,3 Sekunden, die SATA-SSD brauchte fast fünfmal so lange.

Kauf deshalb eine **NVMe-SSD mit PCIe 4.0, TLC-Speicher und 1 bis 2 TB**, und davon das günstigste Modell mit ordentlichen Tests. Geld sparst du an der Generation, nicht an der Kapazität.

## Wo sich SSDs wirklich unterscheiden {#dram-cache-und-zelltyp}

Gute und schlechte SSDs trennen sich erst, wenn sie lange am Stück schreiben müssen oder fast voll sind.

| Merkmal | Gut | Einfach |
| --- | --- | --- |
| Zellen | TLC, 3 Bit je Zelle | QLC, 4 Bit je Zelle |
| Dauerhaftes Schreiben | oft über 1.000 MB/s | fällt teils unter Festplattenniveau |
| Verzeichnis der Daten | eigener DRAM-Chip | leiht sich etwas RAM vom PC (HMB) |
| TBW, Beispiel | Samsung 990 PRO 2 TB: 1.200 TB | Kingston NV3 1 TB: 320 TB |

Für Systemplatte und Spiele genügt TLC ohne eigenen DRAM. Im Test von TechSpot waren auch solche SSDs dabei, das Fazit gilt für sie genauso. DRAM und PCIe 5.0 lohnen sich, wenn du oft sehr große Videodateien kopierst. QLC ist in Ordnung als Spielelager, das selten beschrieben wird. Nennt ein Hersteller den Zelltyp nicht, nimm ein anderes Modell.

## Kapazität und Preis pro TB {#kapazitaet-und-preis-pro-tb}

Auch SSDs sind kräftig teurer geworden:

<Bars title="SSDs mit PCIe 4.0" unit=" €" rows={[["Kingston NV3, 1 TB", 146, "September 2025: 50 €"], ["Samsung 990 EVO Plus, 1 TB", 217, "September 2025: 75 €"], ["Kioxia Exceria Plus G3, 2 TB", 309, "September 2025: 102 €"], ["Samsung 990 EVO Plus, 2 TB", 349, "September 2025: 122 €"], ["Lexar NM790, 4 TB", 589, "September 2025: 223 €"]]} note="Preise laut ComputerBase vom 15. Dezember 2026. Im Schnitt ein Plus von 184 Prozent seit September 2025." />

Unter 1 TB solltest du nicht gehen. Windows und Programme brauchen selten mehr als 150 GB, aber große Spiele belegen einzeln 100 bis 200 GB, und viele SSDs werden ab etwa 85 Prozent Füllstand langsamer. Für einen Spiele-PC sind 2 TB die entspannte Größe. Pro Terabyte kosten die günstigen Modelle mit 2 und 4 TB in der Liste oben kaum mehr als die Kingston mit 1 TB. Musst du sparen, nimm jetzt 1 TB und lass einen M.2-Slot für später frei.

<Calc kind="tb-preis" />

<Checklist id="ssd-kauf" title="Kurz vor dem Kauf" items={["Länge 2280 passt in den Slot", "NVMe und nicht SATA im Datenblatt", "TLC bestätigt", "Mit oder ohne Kühlkörper, passend zum Board: Hat das Board einen, nimm eine ohne", "Fünf Jahre Garantie"]} />

Zwei Kühlkörper übereinander passen nicht, und den ab Werk verklebten solltest du nicht abreißen. Eine alte SATA-SSD kannst du als Zweitlaufwerk weiter nutzen, Windows kommt auf die neue NVMe. Wie der Einbau geht, zeigt [M.2-SSD einbauen](/bauen/zusammenbau/m2-ssd-einbauen/).
