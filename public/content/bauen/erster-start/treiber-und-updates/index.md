---
title: "Treiber und Updates"
published: 2026-12-20
description: "Welche Treiber nötig sind und woher du sie bekommst."
updated: 2026-12-21
related:
  - /bauen/erster-start/windows-installieren/
  - /fehler/abstuerze/grafikfehler/
  - /bauen/erster-start/bios-update/
---

Der erste Desktop ist da, und im Geräte-Manager stehen drei gelbe Dreiecke. Der Reflex ist, ein Programm zu suchen, das alle Treiber auf einmal aktualisiert. Lass es. Ein paar Runden Windows Update erledigen das meiste, selbst kümmern musst du dich um zwei Treiber: Chipsatz und Grafik. Alles Weitere nur, wenn etwas nicht läuft.

## Reihenfolge {#reihenfolge}

<Flow steps={[
["Windows Update", "So oft ausführen, bis nichts mehr gefunden wird. Damit ist das meiste erledigt."],
["Chipsatz", "Von AMD oder Intel. Sorgt für die richtige Energieverwaltung und Verteilung der Arbeit auf die Kerne."],
["Grafikkarte", "Immer direkt vom Chiphersteller. Der Treiber aus Windows Update ist meist älter."],
["Netzwerk und Audio", "Nur, wenn etwas nicht läuft oder langsam ist. Von der Supportseite des Mainboards."]
]} />

## Offizielle Quellen {#offizielle-quellen}

| Treiber | Quelle |
| --- | --- |
| Grafik | Nvidia App, AMD Software, Intel Graphics |
| Chipsatz | amd.com oder intel.com, sonst die Boardseite |
| LAN, WLAN, Audio | Supportseite deines Mainboards |
| SSD-Firmware | Programm des Herstellers, zum Beispiel Samsung Magician |
| BIOS | Nur die Supportseite deines Mainboards |

Die Seite deines Mainboards findest du über die genaue Modellnummer. Windows verrät sie dir in der PowerShell:

```powershell
Get-CimInstance Win32_BaseBoard | Select Manufacturer, Product, Version
```

Ob noch etwas fehlt, zeigt der Geräte-Manager, Rechtsklick auf Start. Ein gelbes Dreieck heißt nicht, dass etwas kaputt ist, sondern dass Windows keinen Treiber gefunden hat. Meist verschwindet es mit dem Chipsatztreiber.

## Finger weg von Treiber-Tools {#finger-weg-von-treiber-tools}

Programme, die „37 veraltete Treiber gefunden“ melden, leben von deiner Sorge. Viele installieren falsche Versionen, Werbung oder ein Abo. Ein älterer Treiber, der läuft, ist kein Problem.

Dasselbe gilt für die Programmsammlungen der Boardhersteller. Treiber von dort ja, Zusatzprogramme nur, wenn du sie wirklich brauchst. Beleuchtung, Lüfter und Updates in einem Paket heißt oft: drei Hintergrunddienste, die dauerhaft laufen.

## Wann ein neuer Grafiktreiber lohnt {#grafiktreiber-aktualisieren}

<Decide question="Was ist der Anlass?" options={[
["Neues großes Spiel", "Ja", "Zum Start gibt es oft angepasste Treiber. Sie können deutlich helfen."],
["Bildfehler oder Abstürze", "Ja, und zwar sauber", "Alten Treiber vollständig entfernen, dann neu installieren.", "/fehler/abstuerze/grafikfehler/#treiber-sauber-neu-installieren", "Treiber sauber neu installieren"],
["Nach dem Update ruckelt es", "Zurück zur alten Version", "Im Geräte-Manager: Eigenschaften, Treiber, „Vorheriger Treiber“. Oder die ältere Version laden."],
["Alles läuft", "Alle paar Monate reicht", "Auch in Grafiktreibern werden Sicherheitslücken geschlossen, ganz ohne Updates geht es also nicht."]
]} />

<Example title="Neue Karte, alte Treiberreste">

Nach dem Wechsel von einer Karte des einen Herstellers zu einer des anderen stürzen Spiele ab, das Bild flackert. Der neue Treiber ist installiert, der alte wurde nie entfernt.

Reste zweier Grafiktreiber vertragen sich schlecht. Das freie Programm Display Driver Uninstaller entfernt den alten Treiber im abgesicherten Modus vollständig. Danach den neuen frisch installieren, und der Spuk war vorbei.

</Example>

<Checklist id="treiber" title="Fertig, wenn" items={["Windows Update ist leer", "Geräte-Manager ohne gelbe Dreiecke", "Grafiktreiber vom Chiphersteller", "Task-Manager zeigt RAM mit voller Geschwindigkeit", "Wiederherstellungspunkt angelegt"]} />

Der vorletzte Punkt ist kein Treiberthema, fällt aber hier auf. Stimmt der Wert nicht, fehlt das [Speicherprofil](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren). Danach folgt der [Stabilitätstest](/bauen/erster-start/stabilitaetstest/).
