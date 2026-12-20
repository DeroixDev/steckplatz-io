---
title: "Bauplan und Reihenfolge"
description: "Alle Schritte auf einer Seite, inklusive Zeitplan."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/cpu-einsetzen/
  - /bauen/zusammenbau/test-ausserhalb/
  - /bauen/erster-start/erstes-einschalten/
---

Hier ist der ganze Bau auf einer Seite. Die Reihenfolge ist nicht Geschmackssache: Sie sorgt dafür, dass du immer an die Stelle herankommst, an der du gerade arbeitest.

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
