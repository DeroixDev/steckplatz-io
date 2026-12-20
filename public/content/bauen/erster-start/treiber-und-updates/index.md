---
title: "Treiber und Updates"
description: "Welche Treiber nötig sind und woher du sie bekommst."
updated: 2026-12-20
related:
  - /bauen/erster-start/windows-installieren/
  - /fehler/abstuerze/grafikfehler/
  - /bauen/erster-start/bios-update/
---

Windows bringt die meisten Treiber selbst mit. Du musst dich nur um wenige kümmern, und zwar in einer sinnvollen Reihenfolge.

<Facts items={[
["Dauer", "30 Minuten", "mit Neustarts"],
["Pflicht", "Chipsatz und Grafik", "direkt vom Hersteller"],
["Finger weg von", "Treiber-Suchprogrammen", "sie richten Schaden an"],
["Danach", "Selten anfassen", "läuft, also lassen"]
]} />

## Reihenfolge {#reihenfolge}

<Flow steps={[
["Windows Update", "So oft ausführen, bis nichts mehr gefunden wird. Damit sind schon 90 Prozent erledigt."],
["Chipsatz", "Von AMD oder Intel. Sorgt für richtige Energieverwaltung und Kernverteilung."],
["Netzwerk", "Nur, wenn WLAN oder LAN nicht laufen oder langsam sind."],
["Grafikkarte", "Immer direkt vom Chiphersteller. Der Treiber von Windows Update ist meist alt."],
["Audio", "Nur bei Problemen, von der Seite des Mainboards."],
["Firmware", "SSD, Monitor, Maus. Kein Muss, aber einmal nachsehen."]
]} />

## Offizielle Quellen {#offizielle-quellen}

| Treiber | Quelle |
| --- | --- |
| Grafik | Nvidia App, AMD Software, Intel Graphics |
| Chipsatz | amd.com oder intel.com, sonst die Boardseite |
| LAN, WLAN, Audio | Supportseite deines Mainboards |
| SSD-Firmware | Programm des Herstellers, zum Beispiel Samsung Magician |
| BIOS | Nur die Supportseite deines Mainboards |

Die Seite deines Mainboards findest du über die genaue Modellnummer. Windows verrät sie dir:

```powershell
Get-CimInstance Win32_BaseBoard | Select Manufacturer, Product, Version
```

Ob noch etwas fehlt, siehst du im Geräte-Manager. Öffne ihn mit Rechtsklick auf Start. Gelbe Dreiecke und "Unbekanntes Gerät" sind offene Punkte.

<Tabs title="Grafiktreiber: Programm des Herstellers" tabs={[
["Nvidia", ["Die Nvidia App lädt den Treiber und hält ihn aktuell", "Zwei Zweige: Game Ready für Spiele, Studio für Kreativprogramme", "Ein Konto ist für den Treiber selbst nicht nötig"]],
["AMD", ["AMD Software lädt Grafik- und bei Ryzen auch Chipsatztreiber", "Bei der Installation die Variante wählen: voll, minimal oder nur Treiber", "Die automatische Erkennung auf der AMD-Seite findet das passende Paket"]],
["Intel", ["Die Grafiksoftware von Intel für Arc-Karten und Prozessorgrafik", "Updates erscheinen häufig und bringen oft messbar mehr Leistung", "Vor dem Spielen neuer Titel nach einer neuen Version sehen"]]
]} />

<Example title="Neue Karte, alte Treiberreste">

Nach dem Wechsel von einer Karte des einen Herstellers zu einer des anderen stürzen Spiele ab, das Bild flackert. Der neue Treiber ist installiert, der alte wurde nie entfernt.

Reste zweier Grafiktreiber vertragen sich schlecht. Das freie Programm Display Driver Uninstaller entfernt den alten Treiber im abgesicherten Modus vollständig. Danach den neuen frisch installieren, und der Spuk war vorbei.

</Example>

## Finger weg von Treiber-Tools {#finger-weg-von-treiber-tools}

Programme, die "37 veraltete Treiber gefunden" melden, leben von deiner Sorge. Viele installieren falsche Versionen, Werbung oder ein Abo. Ein älterer Treiber, der läuft, ist kein Problem.

Dasselbe gilt für Programme, die mit dem Mainboard kommen. Schau dir jedes an und frag dich, ob du es brauchst. Beleuchtung, Lüfter und Updates in einem Paket heißt oft: drei Hintergrunddienste, die Leistung kosten.

<Decide question="Wann lohnt sich ein neuer Grafiktreiber?" options={[
["Neues großes Spiel", "Ja", "Zum Start gibt es oft angepasste Treiber. Sie können deutlich helfen."],
["Bildfehler oder Abstürze", "Ja, und zwar sauber", "Alten Treiber vollständig entfernen, dann neu installieren.", "/fehler/abstuerze/grafikfehler/#treiber-sauber-neu-installieren", "Treiber sauber neu installieren"],
["Nach dem Update ruckelt es", "Zurück zur alten Version", "Im Geräte-Manager, Eigenschaften, Treiber, 'Vorheriger Treiber'. Oder die ältere Version laden."],
["Alles läuft", "Alle paar Monate reicht", "Sicherheitslücken werden auch in Grafiktreibern geschlossen, ganz ohne Updates geht es also nicht."]
]} />

<Checklist id="treiber" title="Fertig, wenn" items={["Windows Update ist leer", "Geräte-Manager ohne gelbe Dreiecke", "Grafiktreiber vom Chiphersteller", "Task-Manager zeigt RAM mit voller Geschwindigkeit", "Wiederherstellungspunkt angelegt"]} />

Der vorletzte Punkt ist kein Treiberthema, fällt aber hier auf. Stimmt der Wert nicht, fehlt das [Speicherprofil](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren). Danach folgt der [Stabilitätstest](/bauen/erster-start/stabilitaetstest/).

<Myths items={[
["Man braucht immer den neuesten Treiber", "falsch", "Bei der Grafikkarte lohnt sich ein Update, wenn ein neues Spiel erscheint oder ein Fehler behoben wird. Alles andere läuft jahrelang mit dem Stand vom ersten Tag."],
["Windows Update erledigt alles", "teils", "Fast alles. Chipsatz- und Grafiktreiber vom Hersteller sind aber meist neuer und vollständiger."],
["Die Programme auf der Support-Seite des Boards sind Pflicht", "falsch", "Treiber ja, Zusatzprogramme nein. Vieles davon läuft dauerhaft im Hintergrund und bringt wenig."],
["Ein gelbes Ausrufezeichen im Geräte-Manager heißt, etwas ist kaputt", "falsch", "Es heißt nur, dass Windows keinen Treiber gefunden hat. Meist fehlt der Chipsatztreiber."]
]} />
