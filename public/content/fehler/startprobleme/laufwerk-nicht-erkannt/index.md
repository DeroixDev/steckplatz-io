---
title: "SSD wird nicht erkannt"
published: 2026-12-19
description: "Im BIOS oder in Windows fehlt das Laufwerk."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/m2-ssd-einbauen/
  - /grundlagen/kompatibilitaet/pcie-lanes/
  - /fehler/reparatur/daten-retten/
sources:
  - title: "Microsoft: Neue Datenträger initialisieren"
    url: "https://learn.microsoft.com/windows-server/storage/disk-management/initialize-new-disks"
  - title: "MSI: Keine Laufwerke bei der Installation von Windows (Intel RST und VMD)"
    url: "https://www.msi.com/support/technical_details/NB_Installation_Unrecognizable"
---

Öffne das BIOS und sieh nach, ob die SSD dort in der Liste der Laufwerke steht, meist unter Storage, NVMe oder auf der Startseite. Diese eine Antwort entscheidet über alles Weitere. Fehlt sie dort, ist es ein Problem mit Einbau oder Anschluss. Ist sie da, fehlt in Windows fast immer nur die Einrichtung.

## Fehlt im BIOS {#im-bios-sichtbar}

Schalt aus, zieh das Netzkabel und arbeite dich vom Einfachen zum Aufwendigen vor.

**Sitz.** Eine M.2-SSD muss so weit im Slot stecken, dass die goldenen Kontakte fast verschwinden, erst dann wird sie flach gedrückt und verschraubt. Sind noch Kontakte zu sehen, steckt sie nicht ganz.

<Figure step="ssd-einbauen" caption="Bei Punkt 1 müssen die Kontakte ganz im Slot stecken." />

**Geteilte Anschlüsse.** Verschwand das Laufwerk, nachdem du ein anderes eingebaut hast, teilen sich wahrscheinlich zwei Anschlüsse dieselben Leitungen. Prozessor und Chipsatz haben davon nur eine begrenzte Zahl. Belegst du einen bestimmten M.2-Slot, schaltet das Board zum Beispiel zwei SATA-Anschlüsse ab, oder ein Slot ist nur aktiv, solange eine bestimmte Steckkarte fehlt. Das steht im Handbuch, meist in einer kleinen Tabelle oder Fußnote bei den M.2-Slots. Mehr dazu unter [PCIe: Generationen und Lanes](/grundlagen/kompatibilitaet/pcie-lanes/).

**Protokoll.** Eine M.2-SSD mit <GlossaryTooltip termKey="sata">SATA</GlossaryTooltip> funktioniert nicht in einem Slot, der nur <GlossaryTooltip termKey="nvme">NVMe</GlossaryTooltip> kann. Das Handbuch nennt für jeden Slot, was er unterstützt.

**Kabel.** Bei SATA-Laufwerken beide Kabel tauschen, Strom und Daten, und einen anderen Anschluss am Board probieren. Dreht eine Festplatte nicht hoch, fehlt der Strom.

**BIOS-Version.** Ist die SSD deutlich neuer als das Board, kann ein BIOS-Update helfen.

Fehlt sie danach in jedem Slot und auch in einem zweiten PC, ist sie defekt. Liegen darauf wichtige Daten, versuch nichts weiter und lies zuerst [Daten retten](/fehler/reparatur/daten-retten/).

## Im BIOS da, in Windows nicht {#datentraeger-initialisieren}

Neue Laufwerke kommen leer, ohne Einteilung und ohne Laufwerksbuchstaben. Windows zeigt sie deshalb nicht im Explorer, sondern nur in der Datenträgerverwaltung.

<Path title="Datenträgerverwaltung öffnen" steps={["Rechtsklick auf Start", "Datenträgerverwaltung", "Laufwerk mit schwarzem Balken", "Rechtsklick: Neues einfaches Volume"]} note="Ein schwarzer Balken heißt nicht zugeordnet. Prüf an der Größe, dass es wirklich das neue Laufwerk ist." />

1. Fragt Windows beim Öffnen nach dem Partitionsstil, nimm GPT.
2. Rechtsklick auf den nicht zugeordneten Bereich, dann Neues einfaches Volume.
3. Dem Assistenten folgen und als Dateisystem NTFS wählen.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Nur bei neuen, leeren Laufwerken</AlertTitle>

Beim Initialisieren und Formatieren gehen vorhandene Daten verloren. Will Windows ein Laufwerk initialisieren, auf dem eigentlich Daten liegen, bestätige nicht. Das deutet auf ein beschädigtes Inhaltsverzeichnis hin, und die Suche geht bei [Daten retten](/fehler/reparatur/daten-retten/) weiter.

</AlertContent>
</Alert>

Ist das Laufwerk eingerichtet, hat aber keinen Buchstaben, weist du ihn per Rechtsklick auf das Volume zu. Dabei gehen keine Daten verloren. Bei einer externen Festplatte gelten dieselben Schritte. Davor prüfst du aber Kabel, Anschluss und bei großen Gehäusen das eigene Netzteil.

## Die Windows-Installation findet keine SSD {#installation-sieht-keine-ssd}

Bei vielen Intel-Systemen ist im BIOS eine Funktion namens VMD aktiv, die die SSD über die Intel Rapid Storage Technology verwaltet. Das Installationsprogramm bringt dafür keinen Treiber mit und zeigt deshalb kein Laufwerk an.

Lade auf der Supportseite des Boards den Treiber „Intel Rapid Storage Technology“ in der Ausführung für die Installation, entpack ihn auf einen USB-Stick und wähle im Installationsprogramm „Treiber laden“. Danach erscheint die SSD. Der andere Weg ist, VMD im BIOS abzuschalten. Dann gehen keine RAID-Verbünde mehr, und du musst es vor der Installation tun: Wird der Modus danach umgestellt, startet das installierte Windows nicht mehr.
