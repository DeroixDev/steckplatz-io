---
title: "SSD wird nicht erkannt"
description: "Im BIOS oder in Windows fehlt das Laufwerk."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/m2-ssd-einbauen/
  - /grundlagen/kompatibilitaet/pcie-lanes/
  - /fehler/reparatur/daten-retten/
sources:
  - title: "Microsoft: Neue Datenträger initialisieren"
    url: "https://learn.microsoft.com/windows-server/storage/disk-management/initialize-new-disks"
---

Die erste Frage entscheidet über alles Weitere: Fehlt die SSD schon im BIOS oder erst in Windows? Im ersten Fall ist es ein Problem mit Einbau oder Anschluss. Im zweiten fehlt fast immer nur die Einrichtung.

<Facts items={[
["Erste Frage", "Im BIOS sichtbar?", "trennt Hardware von Windows"],
["Neue SSD", "Muss eingerichtet werden", "erscheint sonst nicht im Explorer"],
["Häufig", "Sitz oder geteilter Slot", "Handbuch prüfen"],
["Vorsicht", "Initialisieren löscht", "nur bei leeren Laufwerken"]
]} />

## Im BIOS sichtbar? {#im-bios-sichtbar}

Öffne das BIOS und such nach der Laufwerksliste, oft unter Storage, NVMe oder auf der Startseite.

Fehlt die SSD dort, schalt aus, zieh das Netzkabel und geh so vor:

1. SSD ausbauen und neu einsetzen, bis die Kontakte fast verschwunden sind.
2. Einen anderen M.2-Slot probieren.
3. Bei SATA-Laufwerken beide Kabel tauschen, Strom und Daten.
4. Das BIOS aktualisieren, falls die SSD neuer ist als das Board.

<Figure step="ssd-einbauen" caption="Bei Punkt 1 müssen die Kontakte ganz im Slot stecken." />

<Causes items={[
["Neues Laufwerk ist noch nicht eingerichtet", "oft", "Im BIOS vorhanden, im Explorer nicht.", "In der Datenträgerverwaltung initialisieren und ein Volume anlegen."],
["SSD sitzt nicht ganz im Slot", "oft", "Fehlt im BIOS. Am Stecker sind noch goldene Kontakte zu sehen.", "Neu einsetzen, bis die Kontakte fast verschwinden, dann festschrauben."],
["Slot teilt sich Leitungen mit anderen Anschlüssen", "manchmal", "Das Laufwerk verschwand, nachdem ein anderes eingebaut wurde.", "Tabelle im Handbuch lesen und anderen Slot oder Anschluss nehmen."],
["Falsches Protokoll für den Slot", "manchmal", "Eine M.2-SSD mit SATA steckt in einem Slot, der nur NVMe kann.", "Passenden Slot wählen, das Handbuch nennt die unterstützten Arten."],
["SATA-Kabel oder Stromkabel", "manchmal", "Festplatte dreht nicht hoch oder fehlt gelegentlich.", "Beide Kabel tauschen, anderen Anschluss am Board testen."],
["Laufwerk defekt", "selten", "Fehlt in jedem Slot und in einem zweiten PC.", "Reklamieren. Bei wichtigen Daten nichts weiter versuchen."]
]} />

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

<Path title="Datenträgerverwaltung öffnen" steps={["Rechtsklick auf Start", "Datenträgerverwaltung", "Laufwerk mit schwarzem Balken", "Rechtsklick: Neues einfaches Volume"]} note="Ein schwarzer Balken heißt nicht zugeordnet. Prüf anhand der Größe, dass es wirklich das neue Laufwerk ist." />

## Windows-Installation sieht keine SSD {#installation-sieht-keine-ssd}

Bei einigen Intel-Systemen ist im BIOS ein RAID-Modus namens VMD aktiv. Dann braucht das Installationsprogramm einen Treiber von der Seite des Board-Herstellers. Nutzt du kein RAID, kannst du VMD vor der Installation abschalten. Danach nicht mehr, sonst startet Windows nicht.

<Example title="Die SSD, die nach dem Umbau fehlte">

Eine zweite M.2-SSD wird nachgerüstet. Sie erscheint weder im BIOS noch in Windows. In einem anderen PC funktioniert sie sofort.

Der gewählte Slot auf dem Board war nur aktiv, wenn im untersten Steckplatz keine Karte steckt. Dort saß eine WLAN-Karte. Im Handbuch stand es in einer Fußnote zur Tabelle der Slots. Die SSD kam in den dritten Slot und lief.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Externe Festplatte wird nicht erkannt. Gilt das auch?", "Die Schritte in Windows ja. Davor aber Kabel, Anschluss und bei großen Gehäusen das eigene Netzteil prüfen."],
["Das Laufwerk hat keinen Buchstaben.", "In der Datenträgerverwaltung per Rechtsklick auf das Volume einen Laufwerksbuchstaben zuweisen. Dabei gehen keine Daten verloren."],
["Windows will ein Laufwerk mit Daten initialisieren.", "Nicht bestätigen. Das deutet auf ein beschädigtes Inhaltsverzeichnis hin. Weiter geht es unter Daten retten."]
]} />
