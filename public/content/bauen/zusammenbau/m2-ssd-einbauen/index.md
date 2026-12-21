---
title: "M.2-SSD einbauen"
published: 2026-12-19
description: "Kühlkörper, Schutzfolie und die winzige Schraube."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/ssd-und-hdd/
  - /grundlagen/kompatibilitaet/pcie-lanes/
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
sources:
  - title: "MSI: Aufteilung der PCIe-Leitungen auf X870E- und X870-Boards"
    url: "https://www.msi.com/blog/pcie-lane-bifurcation-and-bandwidth-sharing-on-msi-x870e-x870-motherboards"
---

Auf dem MSI MPG X870E Carbon teilt sich der zweite M.2-Slot die schnellen Leitungen der CPU mit dem Grafikkartenslot. Auf dem MAG X870E Tomahawk desselben Herstellers teilt er sie stattdessen mit den USB4-Buchsen hinten. Und auf dem X870 Gaming Plus hängt derselbe Slot gar nicht an der CPU, sondern am Chipsatz. Gleicher Name, gleiche Stelle auf dem Board, drei verschiedene Folgen. Die Wahl des Slots ist deshalb der eigentliche Denkschritt bei einer <GlossaryTooltip termKey="m2">M.2</GlossaryTooltip>-SSD, das Einbauen selbst dauert fünf Minuten.

## Den richtigen Slot wählen {#den-richtigen-slot-waehlen}

Der oberste Slot, zwischen CPU und Grafikkarte, hängt in der Regel direkt am Prozessor und ist der schnellste. Die übrigen laufen häufig über den <GlossaryTooltip termKey="chipsatz">Chipsatz</GlossaryTooltip> und teilen sich dessen Anbindung zur CPU mit USB, Netzwerk und SATA. Deine Systemplatte gehört deshalb in den obersten Slot.

<Decide question="Wie viele M.2-SSDs baust du ein?" options={[
["Eine", "Oberster Slot, fertig", "Er hängt in der Regel direkt an der CPU. Ein Blick ins Handbuch ist trotzdem gut, um zu sehen, ob dort ein Kühlkörper sitzt, den du abnehmen musst."],
["Zwei oder mehr", "Erst die Tabelle im Handbuch lesen", "Such im Handbuch nach einer Tabelle zur Aufteilung der Leitungen, oft unter „Bandwidth Sharing“ oder in den Fußnoten der Ausstattung. Dort steht, ob ein Slot der Grafikkarte Leitungen wegnimmt, SATA-Anschlüsse abschaltet oder sich USB4 teilt. Wähl für die zweite SSD einen Slot ohne solche Folgen.", "/grundlagen/kompatibilitaet/pcie-lanes/", "Wie PCIe-Leitungen verteilt werden"]
]} />

Zwei Dinge noch, bevor du einbaust. Eine schnellere SSD funktioniert auch in einem langsameren Slot, sie wird nur gebremst. Und es gibt M.2-SSDs mit SATA-Protokoll, die nicht jeder Slot unterstützt. Bei einer aktuellen NVMe-SSD musst du dir darum keine Gedanken machen.

## Einsetzen und befestigen {#einsetzen-und-befestigen}

<BuildStep id="ssd-einbauen" />

Dass die SSD zunächst schräg nach oben steht, ist richtig. Erst beim Herunterdrücken liegen die Kontakte fest an. Steckt sie ganz drin, ist von den goldenen Kontakten fast nichts mehr zu sehen.

Der Haltepunkt muss zur Länge passen. 2280 heißt 22 mm breit und 80 mm lang, das ist die übliche Größe. Sitzt der Abstandshalter an der falschen Stelle, steck ihn um. Viele neue Boards haben statt der Schraube einen Drehriegel.

Die Schraube selbst steckt oft schon im Board oder liegt im Zubehör. Zieh sie nur leicht an, sonst biegt sich die Platine oder der winzige Kopf leiert aus. Ist sie verloren: Sie hat ein feines M2-Gewinde, eine Gehäuseschraube passt nicht. Ersatz gibt es für wenig Geld im Set.

## Kühlkörper und Folie {#kuehlkoerper-und-folie}

Das weiche Pad unter dem Kühlkörper überbrückt den Spalt zur SSD. Auf ihm klebt ab Werk eine durchsichtige Schutzfolie, und liegt im Slot ein zweites Pad für die Unterseite, hat auch das eine. Beide müssen ab.

Bringt deine SSD einen eigenen Kühlkörper mit, nimm entweder diesen oder den des Boards, nie beide übereinander. Den Aufkleber auf der SSD lässt du dran. Er ist dünn genug, gehört oft zur Garantie, und bei manchen Modellen ist er selbst ein Wärmeverteiler.

<Example title="Heiß trotz Kühlkörper">

Eine schnelle SSD wird beim Kopieren großer Dateien sehr heiß und plötzlich sehr langsam. Der Kühlkörper des Boards ist montiert.

Unter dem Kühlkörper klebte noch die Schutzfolie auf dem Wärmepad. Sie isolierte die SSD vom Kühler. Nach dem Abziehen blieb das Laufwerk deutlich kühler und hielt sein Tempo. Die Folie ist leicht zu übersehen, weil sie exakt die Form des Pads hat.

</Example>

Taucht die SSD später im BIOS nicht auf, sitzt sie meistens nur nicht ganz im Slot. Weitere Ursachen stehen unter [Laufwerk wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/). Einrichten musst du sie vorher nicht, das Windows-Setup erkennt das leere Laufwerk selbst.
