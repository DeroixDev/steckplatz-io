---
title: "SSD und Festplatte"
description: "NVMe, SATA und HDD: wo der Unterschied spürbar ist und wo nicht."
updated: 2026-12-20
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

## NVMe-Generationen im Alltag {#nvme-generationen-im-alltag}

<Bars title="Höchste Leserate nach Anschluss" unit=" MB/s" note="Nur bei großen, zusammenhängenden Dateien. Bei kleinen Dateien liegen alle NVMe-SSDs dicht beieinander." rows={[["Festplatte", 250], ["SATA-SSD", 550], ["PCIe 3.0 x4", 3500], ["PCIe 4.0 x4", 7400], ["PCIe 5.0 x4", 14500]]} />

Die Balken sehen dramatisch aus, im Alltag ist es anders. Der Wechsel von der Festplatte zur SSD ist riesig, weil SSDs keinen Lesekopf bewegen müssen. Von PCIe 4.0 zu 5.0 merkst du beim Start von Windows und in den meisten Spielen nichts. Wirklich nützlich ist das Tempo beim Kopieren sehr großer Dateien zwischen zwei schnellen SSDs.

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
