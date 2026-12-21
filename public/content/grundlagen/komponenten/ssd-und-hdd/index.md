---
title: "SSD und Festplatte"
published: 2026-12-20
description: "NVMe, SATA und HDD: wo der Unterschied spürbar ist und wo nicht."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/ssd-kaufen/
  - /bauen/zusammenbau/m2-ssd-einbauen/
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
---

Der größte Sprung, den du einem PC geben kannst, ist der von der Festplatte zur SSD. Der Sprung von einer guten SSD zur nächstschnelleren fällt dagegen kaum auf. Die Balken erzählen eine andere Geschichte, deshalb lohnt der zweite Blick.

<Bars title="Höchste Leserate nach Anschluss" unit=" MB/s" note="Nur bei großen, zusammenhängenden Dateien. Bei kleinen Dateien liegen alle NVMe-SSDs dicht beieinander." rows={[["Festplatte", 250], ["SATA-SSD", 550], ["PCIe 3.0 x4", 3500], ["PCIe 4.0 x4", 7400], ["PCIe 5.0 x4", 14500]]} />

## Warum die Balken täuschen {#nvme-generationen-im-alltag}

Der Wechsel von der Festplatte zur SSD ist riesig, weil SSDs keinen Lesekopf bewegen müssen. Die Balken gelten nur für große, zusammenhängende Dateien. Bei kleinen Dateien liegen alle NVMe-SSDs nah beieinander. Von PCIe 4.0 zu 5.0 merkst du deshalb beim Start von Windows und in den meisten Spielen nichts. Wirklich nützlich ist das Tempo beim Kopieren sehr großer Dateien zwischen zwei schnellen SSDs.

## Welcher Speicher wofür {#arten-von-speicher}

Nicht verwechseln: **M.2** ist die Bauform, <GlossaryTooltip termKey="nvme">NVMe</GlossaryTooltip> das Protokoll. Es gibt auch M.2-SSDs, die intern <GlossaryTooltip termKey="sata">SATA</GlossaryTooltip> sprechen. Sie passen mechanisch, funktionieren aber nur in Slots, die SATA unterstützen.

<Matrix title="Welcher Speicher wofür" corner="Aufgabe" cols={["NVMe-SSD", "SATA-SSD", "Festplatte"]} rows={[
["Windows und Programme", "ja", "ja", "nein"],
["Aktuelle Spiele", "ja", "teils", "nein"],
["Videoschnitt, große Projekte", "ja", "teils", "nein"],
["Fotos, Filme, Archiv", "teils", "ja", "ja"],
["Sicherung", "teils", "ja", "ja"]
]} note="Teils heißt: funktioniert, ist aber entweder unnötig teuer oder spürbar langsamer." />

Die Festplatte hat genau einen Vorteil: den günstigsten Preis pro Terabyte. Dafür ist sie hörbar, stoßempfindlich und bei vielen kleinen Dateien sehr langsam.

## Was im Inneren den Unterschied macht {#was-im-inneren-den-unterschied-macht}

Zwei SSDs mit derselben Zahl auf der Packung können sich unterschiedlich verhalten. TLC-Zellen speichern drei Bit, QLC-Zellen vier. QLC ist günstiger und reicht für Spiele und Daten, bricht bei großen Schreibvorgängen aber stärker ein.

**Der Zwischenspeicher.** Jede SSD schreibt zunächst in einen schnellen Pufferbereich. Ist der voll, fällt die Schreibrate auf das wahre Tempo der Zellen. Bei günstigen QLC-Modellen kann das unter das Niveau einer Festplatte sinken. Wie Zwischenspeicher, Zellen und Controller zusammenspielen, erklärt die Vertiefung [SSD im Detail](/grundlagen/komponenten/ssd-im-detail/). Im Alltag merkst du es nur, wenn du hundert Gigabyte und mehr am Stück kopierst.

## Haltbarkeit und TBW {#haltbarkeit-und-tbw}

Speicherzellen verschleißen beim Schreiben. Der Wert <GlossaryTooltip termKey="tbw">TBW</GlossaryTooltip> sagt, bis zu welcher Schreibmenge der Hersteller Garantie gibt, bei 1 TB sind 600 TB üblich. Bei 40 GB am Tag kommst du in zehn Jahren auf rund 146 TB. Verschleiß ist also selten das Problem. Häufiger sterben SSDs am Controller, und zwar ohne Vorwarnung. Deshalb gehören wichtige Dateien an einen zweiten Ort, siehe [Daten retten](/fehler/reparatur/daten-retten/).

<Rule text="Lass 10 bis 20 Prozent der SSD frei. Eine randvolle SSD wird langsamer und verschleißt schneller." by="Faustregel" />

Defragmentieren musst du nicht, Windows schickt SSDs stattdessen von selbst den Befehl TRIM. Viele SSDs drosseln oberhalb von etwa 75 bis 85 Grad. Der Kühlkörper auf dem Mainboard reicht fast immer, wenn die Folie auf dem Wärmeleitpad ab ist, siehe [M.2-SSD einbauen](/bauen/zusammenbau/m2-ssd-einbauen/). Welche Größe und Klasse zu dir passt, steht unter [SSD kaufen](/kaufen/kaufberatung/ssd-kaufen/).
