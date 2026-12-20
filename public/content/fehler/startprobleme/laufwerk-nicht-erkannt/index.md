---
title: "SSD wird nicht erkannt"
description: "Im BIOS oder in Windows fehlt das Laufwerk."
updated: 2026-12-19
related:
  - /bauen/zusammenbau/m2-ssd-einbauen/
  - /grundlagen/kompatibilitaet/pcie-lanes/
  - /fehler/reparatur/daten-retten/
---

Die erste Frage entscheidet über alles Weitere: Fehlt die SSD schon im BIOS oder erst in Windows? Im ersten Fall ist es ein Problem mit Einbau oder Anschluss. Im zweiten fehlt fast immer nur die Einrichtung.

## Im BIOS sichtbar? {#im-bios-sichtbar}

Öffne das BIOS und such nach der Laufwerksliste, oft unter Storage, NVMe oder auf der Startseite.

Fehlt die SSD dort, schalt aus, zieh das Netzkabel und geh so vor:

1. SSD ausbauen und neu einsetzen, bis die Kontakte fast verschwunden sind.
2. Einen anderen M.2-Slot probieren.
3. Bei SATA-Laufwerken beide Kabel tauschen, Strom und Daten.
4. Das BIOS aktualisieren, falls die SSD neuer ist als das Board.

<Figure step="ssd-einbauen" caption="Bei Punkt 1 müssen die Kontakte ganz im Slot stecken." />

## Geteilte Anschlüsse {#geteilte-anschluesse}

CPU und Chipsatz haben nur eine begrenzte Zahl an Leitungen. Deshalb teilen sich manche Anschlüsse dieselben. Belegst du einen bestimmten M.2-Slot, schaltet das Board zum Beispiel zwei SATA-Anschlüsse ab.

Das steht im Handbuch, meist als kleine Tabelle bei den M.2-Slots. Ein anderer Anschluss löst das Problem sofort.

Auch das Protokoll muss passen: Eine M.2-SSD mit <GlossaryTooltip termKey="sata">SATA</GlossaryTooltip> funktioniert nicht in einem Slot, der nur <GlossaryTooltip termKey="nvme">NVMe</GlossaryTooltip> kann.

## Datenträger initialisieren {#datentraeger-initialisieren}

Ist die SSD im BIOS da, aber nicht im Explorer? Neue Laufwerke kommen leer, ohne Einteilung und Laufwerksbuchstaben.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Nur bei neuen Laufwerken</AlertTitle>

Beim Initialisieren und Formatieren gehen vorhandene Daten verloren. Prüf Größe und Nummer des Laufwerks zweimal.

</AlertContent>
</Alert>

1. Rechtsklick auf das Startsymbol, dann Datenträgerverwaltung.
2. Fragt Windows nach dem Partitionsstil, nimm GPT.
3. Rechtsklick auf den nicht zugeordneten Bereich, dann Neues einfaches Volume.
4. Dem Assistenten folgen und als Dateisystem NTFS wählen.

## Windows-Installation sieht keine SSD {#installation-sieht-keine-ssd}

Bei einigen Intel-Systemen ist im BIOS ein RAID-Modus namens VMD aktiv. Dann braucht das Installationsprogramm einen Treiber von der Seite des Board-Herstellers. Nutzt du kein RAID, kannst du VMD vor der Installation abschalten. Danach nicht mehr, sonst startet Windows nicht.
