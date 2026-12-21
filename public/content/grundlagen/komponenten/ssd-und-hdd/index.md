---
title: "SSD und Festplatte"
description: "NVMe, SATA und HDD: wo der Unterschied spürbar ist und wo nicht."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/ssd-kaufen/
  - /bauen/zusammenbau/m2-ssd-einbauen/
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
---

<Model3d part="ssd" caption="Eine M.2-SSD im Format 2280, also 22 mm breit und 80 mm lang. Links der Controller, daneben die Speicherchips." />

## Arten von Speicher {#arten-von-speicher}

<Compare sides={[
["M.2-SSD mit NVMe", ["3.000 bis 14.000 MB/s", "Kein Kabel, steckt direkt im Board", "Standard für jeden neuen PC"], ["Wird unter Dauerlast warm", "Slots sind begrenzt"]],
["SATA-SSD, 2,5 Zoll", ["Bis 550 MB/s, trotzdem flotter Start", "Passt in ältere PCs"], ["Braucht Strom- und Datenkabel", "Kaum noch billiger als NVMe"]],
["Festplatte (HDD)", ["Günstigster Preis pro Terabyte", "Gut für Archiv und Sicherungen"], ["Sehr langsam bei vielen kleinen Dateien", "Hörbar und stoßempfindlich"]]
]} />

Nicht verwechseln: **M.2** ist die Bauform, <GlossaryTooltip termKey="nvme">NVMe</GlossaryTooltip> das Protokoll. Es gibt auch M.2-SSDs, die intern <GlossaryTooltip termKey="sata">SATA</GlossaryTooltip> sprechen. Sie passen mechanisch, funktionieren aber nur in Slots, die SATA unterstützen.

<Matrix title="Welcher Speicher wofür" corner="Aufgabe" cols={["NVMe-SSD", "SATA-SSD", "Festplatte"]} rows={[
["Windows und Programme", "ja", "ja", "nein"],
["Aktuelle Spiele", "ja", "teils", "nein"],
["Videoschnitt, große Projekte", "ja", "teils", "nein"],
["Fotos, Filme, Archiv", "teils", "ja", "ja"],
["Sicherung", "teils", "ja", "ja"]
]} note="Teils heißt: funktioniert, ist aber entweder unnötig teuer oder spürbar langsamer." />

## NVMe-Generationen im Alltag {#nvme-generationen-im-alltag}

<Bars title="Höchste Leserate nach Anschluss" unit=" MB/s" note="Nur bei großen, zusammenhängenden Dateien. Bei kleinen Dateien liegen alle NVMe-SSDs dicht beieinander." rows={[["Festplatte", 250], ["SATA-SSD", 550], ["PCIe 3.0 x4", 3500], ["PCIe 4.0 x4", 7400], ["PCIe 5.0 x4", 14500]]} />

Die Balken sehen dramatisch aus, im Alltag ist es anders. Der Wechsel von der Festplatte zur SSD ist riesig, weil SSDs keinen Lesekopf bewegen müssen. Von PCIe 4.0 zu 5.0 merkst du beim Start von Windows und in den meisten Spielen nichts. Wirklich nützlich ist das Tempo beim Kopieren sehr großer Dateien zwischen zwei schnellen SSDs.

## Was im Inneren den Unterschied macht {#was-im-inneren-den-unterschied-macht}

Zwei SSDs mit derselben Zahl auf der Packung können sich im Alltag sehr unterschiedlich verhalten. Der Grund sind drei Bauteile, die im Datenblatt weiter unten stehen.

**Die Zellen.** TLC speichert drei Bit pro Zelle, QLC vier. QLC ist günstiger und reicht für Spiele und Daten. Bei großen Schreibvorgängen bricht es aber stärker ein.

**Der Zwischenspeicher.** Jede SSD schreibt zunächst in einen schnellen Pufferbereich. Ist der voll, fällt die Schreibrate auf das wahre Tempo der Zellen. Bei günstigen QLC-Modellen kann das unter das Niveau einer Festplatte sinken. Wie Zwischenspeicher, Zellen und Controller zusammenspielen, erklärt die Vertiefung [SSD im Detail](/grundlagen/komponenten/ssd-im-detail/). Im Alltag merkst du es nur, wenn du hundert Gigabyte und mehr am Stück kopierst.

**Der DRAM.** Bessere SSDs haben einen eigenen kleinen Arbeitsspeicher für ihr Inhaltsverzeichnis. Modelle ohne ihn sind bei vielen kleinen Zugriffen etwas langsamer, als Systemlaufwerk aber trotzdem brauchbar.

<Rule text="Lass 10 bis 20 Prozent der SSD frei. Eine randvolle SSD wird langsamer und verschleißt schneller." by="Faustregel" />

## Haltbarkeit und TBW {#haltbarkeit-und-tbw}

Speicherzellen verschleißen beim Schreiben, nicht beim Lesen. Der Wert <GlossaryTooltip termKey="tbw">TBW</GlossaryTooltip> sagt, bis zu welcher Schreibmenge der Hersteller Garantie gibt. Bei einer SSD mit 1 TB sind 600 TB üblich.

Rechne nach: Bei 40 GB am Tag kommst du in zehn Jahren auf rund 146 TB. Verschleiß ist im normalen PC also selten das Problem. Häufiger sterben SSDs am Controller, und zwar ohne Vorwarnung.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Keine SSD ersetzt eine Sicherung</AlertTitle>

Wichtige Dateien gehören an mindestens einen zweiten Ort, zum Beispiel auf eine externe Festplatte. Daten von einer toten SSD zu holen ist teuer und klappt oft nicht. Siehe [Daten retten](/fehler/reparatur/daten-retten/).

</AlertContent>
</Alert>

Die Temperatur ist die zweite Stellschraube. Viele SSDs drosseln oberhalb von etwa 75 bis 85 Grad. Der Kühlkörper auf dem Mainboard reicht fast immer, wenn die Folie auf dem Wärmeleitpad ab ist. Wie das geht, steht unter [M.2-SSD einbauen](/bauen/zusammenbau/m2-ssd-einbauen/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Muss ich eine SSD defragmentieren?", "Nein. Windows erkennt SSDs und schickt ihnen stattdessen regelmäßig den Befehl TRIM. Der hält sie schnell und läuft von allein."],
["Braucht eine M.2-SSD einen Kühler?", "Bei PCIe 4.0 genügt der Kühlkörper, den das Mainboard mitbringt. Schnelle PCIe-5.0-Modelle brauchen ihn zwingend."],
["Ist die SSD im zweiten Slot langsamer?", "Manchmal. Der erste Slot hängt direkt an der CPU, weitere oft am Chipsatz. Im Alltag ist der Unterschied nicht zu spüren."],
["Wie erkenne ich, dass ein Laufwerk bald ausfällt?", "Die Selbstüberwachung des Laufwerks führt Buch über Fehler und Verschleiß. Programme wie CrystalDiskInfo zeigen den Zustand in einer Ampelfarbe."],
["Eine große SSD oder zwei kleine?", "Eine große ist meist günstiger pro Gigabyte und oft schneller. Zwei Laufwerke lohnen sich, wenn du Windows und Daten sauber trennen willst."]
]} />

Welche Größe und Klasse zu dir passt, steht unter [SSD kaufen](/kaufen/kaufberatung/ssd-kaufen/).
