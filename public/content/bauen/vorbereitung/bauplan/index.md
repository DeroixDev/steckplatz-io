---
title: "Bauplan und Reihenfolge"
description: "Alle Schritte auf einer Seite, inklusive Zeitplan."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/cpu-einsetzen/
  - /bauen/zusammenbau/test-ausserhalb/
  - /bauen/erster-start/erstes-einschalten/
sources:
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
---

Hier ist der ganze Bau auf einer Seite. Die Reihenfolge ist nicht Geschmackssache: Sie sorgt dafür, dass du immer an die Stelle herankommst, an der du gerade arbeitest.

<Facts items={[
["Dauer", "4 bis 6 Stunden", "beim ersten Mal"],
["Stationen", "11 Schritte", "drei Haltepunkte"],
["Schwierigste Stelle", "Frontpanel-Stecker", "klein und fummelig"],
["Empfindlichste Stelle", "CPU-Sockel", "zwei Minuten Ruhe"]
]} />

## Reihenfolge im Überblick {#reihenfolge-im-ueberblick}

<Flow steps={[
["CPU, RAM und SSD aufs Board", "Das Board liegt auf seinem Karton. Nie wieder kommst du so gut heran."],
["Kühler montieren", "Zuerst die Halterung, dann Paste, dann Kühler."],
["Testlauf auf dem Karton", "Freiwillig, aber beim ersten Bau sehr zu empfehlen."],
["Gehäuse vorbereiten", "Seitenteile ab, Abstandshalter prüfen, Blende einsetzen, Lüfterrichtung kontrollieren."],
["Mainboard einbauen", "Ausrichten, alle Schrauben locker ansetzen, dann handfest."],
["Netzteil und Stromkabel", "24 Pin und CPU-Strom zuerst, sie sind später am schlechtesten erreichbar."],
["Frontpanel, USB, Audio, Lüfter", "Die kleinen Stecker, bevor die Grafikkarte sie verdeckt."],
["Grafikkarte", "Immer zuletzt. Sie ist groß und im Weg."],
["Kabel ordnen und einschalten", "Erst Ordnung schaffen, wenn alles läuft."]
]} />

Jeder Schritt hat in der [Bauanleitung](/bauanleitung/) eine eigene Szene in 3D. Du kannst sie Schritt für Schritt neben dem Bauen laufen lassen und abhaken.

<Model3d explode={1} caption="Alles, was du gleich in der Hand hast." />

## Warum genau diese Reihenfolge {#warum-genau-diese-reihenfolge}

Die Reihenfolge folgt zwei einfachen Regeln. Erstens: Was du außerhalb des Gehäuses erledigen kannst, erledigst du dort, weil du Platz und Licht hast. Deshalb kommen Prozessor, Speicher und SSD auf das Board, bevor es eingebaut wird. Zweitens: Große Teile kommen spät, damit sie nichts verdecken. Die Grafikkarte ist das letzte große Bauteil, weil sie den halben Innenraum füllt.

Drei Stellen werden besonders oft in der falschen Reihenfolge gemacht:

- **Der Stromstecker für die CPU.** Er sitzt in der oberen Ecke des Boards. Ist der Kühler montiert und das Board eingebaut, kommst du kaum noch hin. Führ das Kabel durch, bevor das Board festgeschraubt ist.
- **Die Blende für die Anschlüsse.** Liegt sie lose bei, muss sie vor dem Board ins Gehäuse. Wer sie vergisst, baut das Board wieder aus.
- **Die Kabel hinter dem Board.** Leg sie grob, bevor die Grafikkarte kommt. Danach ist der Weg versperrt.

<Example title="Ein Kühler zu früh">

Ein großer Doppelturmkühler wird auf dem Board montiert, bevor der RAM steckt. Der vordere Lüfter überdeckt die ersten beiden Speicherslots. Die Riegel lassen sich nicht mehr einsetzen.

Zwei Schrauben lösen, Lüfter abnehmen, RAM einsetzen, Lüfter wieder aufstecken: zehn Minuten Umweg. Die Reihenfolge in der [Bauanleitung in 3D](/bauanleitung/) vermeidet solche Sackgassen.

</Example>

## Zeitplan {#zeitplan}

<Bars title="Realistische Dauer beim ersten Mal" unit=" Min." rows={[["Auspacken und prüfen", 20], ["Board bestücken", 35], ["Kühler", 25], ["Testlauf", 20], ["Gehäuse und Board", 30], ["Netzteil und Kabel", 45], ["Grafikkarte", 10], ["Kabel ordnen", 25], ["BIOS und Windows", 60]]} note="Zusammen etwa viereinhalb Stunden. Mit Übung halbiert sich das." />

Fang nicht abends um zehn an. Müde wird man ungeduldig, und Ungeduld ist der häufigste Grund für verbogene Pins.

## Haltepunkte zum Testen {#haltepunkte-zum-testen}

An drei Stellen lohnt es sich anzuhalten:

<Checklist id="haltepunkte" title="Haltepunkte" items={[
"Nach dem Kühler: Startet das Board auf dem Karton und zeigt es ein Bild?",
"Vor dem Einschalten: Stecken CPU-Strom, 24 Pin und Grafikkarte, liegt keine Schraube lose herum?",
"Nach dem ersten Start: Erkennt das BIOS CPU, gesamten RAM und SSD?"
]} />

Der erste Haltepunkt spart am meisten Ärger. Findest du einen Fehler dort, musst du nichts wieder ausbauen. Wie er geht: [Testlauf außerhalb des Gehäuses](/bauen/zusammenbau/test-ausserhalb/). Läuft alles, kommt als Nächstes [Das erste Einschalten](/bauen/erster-start/erstes-einschalten/).

## Wenn es hakt {#wenn-es-hakt}

<Tabs tabs={[
["Etwas passt nicht", ["Nicht drücken. Fast alles im PC geht mit wenig Kraft", "Ausrichtung prüfen: Kerbe, Dreieck, Nase am Stecker", "Im Handbuch nachsehen, ob der Stecker an diese Stelle gehört", "Maße vergleichen, wenn Kühler oder Karte anstoßen"]],
["Ein Teil fehlt", ["Im Karton des Gehäuses nach dem Schraubenbeutel suchen", "Unter dem Schaumstoff im Karton des Mainboards nachsehen", "Montagesatz für den Sockel liegt oft in einer eigenen Schachtel beim Kühler", "Fehlt wirklich etwas: Pause, beim Händler melden"]],
["Der PC startet nicht", ["Ruhe bewahren, das ist beim ersten Bau normal", "Schalter am Netzteil und beide CPU-Stromstecker prüfen", "Debug-LEDs auf dem Board ablesen", "Weiter mit dem Fehlerfinder"]]
]} />

Bleibt der Bildschirm schwarz, führt dich der [Fehlerfinder](/fehlerfinder/) Schritt für Schritt zur Ursache.
