---
title: "M.2-SSD einbauen"
description: "Kühlkörper, Schutzfolie und die winzige Schraube."
updated: 2026-12-19
related:
  - /grundlagen/komponenten/ssd-und-hdd/
  - /grundlagen/kompatibilitaet/pcie-lanes/
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
---

Eine <GlossaryTooltip termKey="m2">M.2</GlossaryTooltip>-SSD braucht weder Strom- noch Datenkabel, sie steckt direkt auf dem Mainboard. Setz sie vor der Grafikkarte und am besten auch vor dem Kühler ein, danach kommst du kaum noch an den Slot.

## Den richtigen Slot wählen {#den-richtigen-slot-waehlen}

Die meisten Boards haben zwei bis vier M.2-Slots, und sie sind nicht gleichwertig. Der oberste, zwischen CPU und Grafikkarte, hängt in der Regel direkt am Prozessor. Die übrigen laufen häufig über den <GlossaryTooltip termKey="chipsatz">Chipsatz</GlossaryTooltip> und teilen sich dessen Anbindung mit USB, Netzwerk und SATA. Deine Systemplatte gehört deshalb in den obersten Slot.

Schau vorher im Handbuch nach drei Dingen:

- **Geschwindigkeit:** Welche PCIe-Generation kann der Slot? Eine schnellere SSD funktioniert auch in einem langsameren Slot, sie wird nur gebremst.
- **Geteilte Leitungen:** Manche Slots schalten bei Belegung einzelne SATA-Anschlüsse ab oder nehmen der Grafikkarte Leitungen weg.
- **SATA oder NVMe:** Es gibt auch M.2-SSDs mit SATA-Protokoll. Nicht jeder Slot unterstützt sie.

## Einsetzen und befestigen {#einsetzen-und-befestigen}

<BuildStep id="ssd-einbauen" />

Dass die SSD zunächst schräg nach oben steht, ist richtig. Der Slot ist so gebaut, dass die Kontakte erst beim Herunterdrücken fest anliegen. Steckt sie ganz drin, sind die goldenen Kontakte fast nicht mehr zu sehen.

Der Haltepunkt muss zur Länge der SSD passen. Die Bezeichnung 2280 bedeutet 22 mm breit und 80 mm lang, das ist die übliche Größe. Sitzt der Abstandshalter an der falschen Stelle, dreh oder steck ihn um. Viele neue Boards haben statt der Schraube einen kleinen Drehriegel.

<Alert variant="info">
<AlertContent>
<AlertTitle>Die winzige Schraube</AlertTitle>

Sie steckt oft in einem Tütchen beim Zubehör oder schon im Board. Zieh sie nur leicht an. Ist sie zu fest, biegt sich die Platine oder der Schraubenkopf leiert aus.

</AlertContent>
</Alert>

## Kühlkörper und Folie {#kuehlkoerper-und-folie}

Das weiche Pad unter dem Kühlkörper überbrückt den Spalt zur SSD und leitet die Wärme ab. Auf ihm klebt ab Werk eine Schutzfolie. Liegt im Slot ein zweites Pad für die Unterseite, hat auch das eine.

Bringt deine SSD einen eigenen Kühlkörper mit, nimm entweder diesen oder den des Boards, nie beide übereinander. Den Aufkleber auf der SSD lässt du dran: Er ist meist dünn genug, und wer ihn abzieht, riskiert die Garantie.

## Wenn die SSD später fehlt {#wenn-die-ssd-fehlt}

Taucht sie im BIOS nicht auf, sitzt sie meistens nur nicht ganz im Slot. Weitere Ursachen stehen unter [Laufwerk wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/).
