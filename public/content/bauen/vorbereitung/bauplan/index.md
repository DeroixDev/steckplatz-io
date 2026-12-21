---
title: "Bauplan und Reihenfolge"
published: 2026-12-20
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

Der Doppelturmkühler sitzt, die Paste ist verteilt, und jetzt fällt auf: Der vordere Lüfter hängt über den ersten beiden RAM-Slots. Die Riegel gehen nicht mehr hinein. Lüfter ab, RAM rein, Lüfter wieder drauf, zehn Minuten Umweg. Solche Sackgassen sind der Grund, warum es beim PC-Bau eine feste Reihenfolge gibt.

## Zwei Regeln erklären die Reihenfolge {#warum-genau-diese-reihenfolge}

Du musst dir die Schritte nicht merken, wenn du die Logik dahinter kennst.

**Was außerhalb des Gehäuses geht, passiert dort.** Auf dem Karton liegt das Board flach, hat Licht von allen Seiten und wird von unten gestützt, wenn du RAM einrastest. Prozessor, Speicher, SSD und Kühler kommen deshalb aufs Board, bevor es ins Gehäuse wandert.

**Was groß ist, kommt spät.** Jedes große Teil verdeckt etwas. Der Kühler verdeckt RAM-Slots, das Board verdeckt die Kabelwege dahinter, die Grafikkarte verdeckt die kleinen Stecker am unteren Rand. Also geht die Grafikkarte als letztes großes Teil hinein.

<Flow title="Der Bau in neun Stationen" steps={[
["CPU, RAM und SSD aufs Board", "Das Board liegt auf seinem Karton. Nie wieder kommst du so gut heran."],
["Kühler montieren", "Erst die Halterung, dann Paste, dann Kühler. Der RAM steckt schon."],
["Testlauf auf dem Karton", "Freiwillig, beim ersten Bau aber sehr zu empfehlen."],
["Gehäuse vorbereiten", "Seitenteile ab, Abstandshalter prüfen, Blende einsetzen, Lüfterrichtung kontrollieren."],
["Mainboard einbauen", "Ausrichten, alle Schrauben locker ansetzen, dann handfest."],
["Netzteil und Stromkabel", "24 Pin und CPU-Strom zuerst, sie sind später am schlechtesten erreichbar."],
["Frontpanel, USB, Audio, Lüfter", "Die kleinen Stecker, bevor die Grafikkarte sie verdeckt."],
["Grafikkarte", "Das letzte große Teil."],
["Kabel ordnen und einschalten", "Grob ordnen, starten, und erst wenn alles läuft, fein ordnen."]
]} />

Drei Stellen gehen trotzdem besonders oft schief:

- **Der CPU-Stromstecker** sitzt in der oberen Ecke des Boards, direkt unter dem Gehäusedeckel. Mit montiertem Kühler und eingebautem Board kommst du kaum noch hin. Bei einem modularen Netzteil steckst du das Kabel vorher ans Netzteil und fädelst es durch die obere Öffnung, bevor das Board hineinkommt.
- **Die Anschlussblende.** Liegt sie lose bei, muss sie vor dem Board ins Gehäuse. Wer sie vergisst, baut das Board wieder aus.
- **Die Kabel hinter dem Board.** Leg sie grob, bevor die Grafikkarte kommt. Danach ist der Weg versperrt.

Jede Station hat in der [Bauanleitung in 3D](/bauanleitung/) eigene Szenen, die du neben dem Bauen abspielen und abhaken kannst.

<Model3d explode={1} caption="Alles, was du gleich in der Hand hast." />

## Zeitplan {#zeitplan}

<Bars title="Realistische Dauer beim ersten Mal" unit=" Min." rows={[["Auspacken und prüfen", 20], ["Board bestücken", 35], ["Kühler", 25], ["Testlauf", 20], ["Gehäuse und Board", 30], ["Netzteil und Kabel", 45], ["Grafikkarte", 10], ["Kabel ordnen", 25], ["BIOS und Windows", 60]]} note="Zusammen etwa viereinhalb Stunden. Mit Übung halbiert sich das." />

Fang nicht abends um zehn an. Müde wirst du ungeduldig, und Ungeduld ist der häufigste Grund für verbogene Pins. Unter den Handgriffen braucht „Netzteil und Kabel“ am längsten: viele Stecker, und fast jeder will im Handbuch nachgeschlagen werden.

## Haltepunkte zum Testen {#haltepunkte-zum-testen}

<Checklist id="haltepunkte" title="Drei Mal anhalten" items={[
"Nach dem Kühler: Startet das Board auf dem Karton und zeigt es ein Bild?",
"Vor dem Einschalten: Stecken CPU-Strom, 24 Pin und Grafikkarte, liegt keine Schraube lose herum?",
"Nach dem ersten Start: Erkennt das BIOS CPU, gesamten RAM und SSD?"
]} />

Der erste Haltepunkt spart am meisten Ärger. Ein Fehler, den du dort findest, kostet dich keinen Ausbau. Wie er geht: [Testlauf außerhalb des Gehäuses](/bauen/zusammenbau/test-ausserhalb/). Läuft alles, kommt [Das erste Einschalten](/bauen/erster-start/erstes-einschalten/).

## Wenn es hakt {#wenn-es-hakt}

<Tabs tabs={[
["Etwas passt nicht", ["Nicht drücken. Fast alles im PC geht mit wenig Kraft, die Ausnahme ist der RAM", "Ausrichtung prüfen: Kerbe, Dreieck, Nase am Stecker", "Im Handbuch nachsehen, ob der Stecker an diese Stelle gehört", "Maße vergleichen, wenn Kühler oder Karte anstoßen"]],
["Ein Teil fehlt", ["Im Karton des Gehäuses nach dem Schraubenbeutel suchen", "Unter dem Schaumstoff im Karton des Mainboards nachsehen", "Montagesatz für den Sockel liegt oft in einer eigenen Schachtel beim Kühler", "Fehlt wirklich etwas: Pause, beim Händler melden"]],
["Der PC startet nicht", ["Ruhe bewahren, das ist beim ersten Bau normal", "Schalter am Netzteil und beide CPU-Stromstecker prüfen", "Debug-LEDs auf dem Board ablesen", "Weiter mit dem Fehlerfinder"]]
]} />

Bleibt der Bildschirm schwarz, führt dich der [Fehlerfinder](/fehlerfinder/) Schritt für Schritt zur Ursache.
