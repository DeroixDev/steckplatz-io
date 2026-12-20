---
title: "Arbeitsplatz und Schutz vor Entladung"
description: "Wie du statische Aufladung ohne Hysterie in den Griff bekommst."
updated: 2026-12-20
related:
  - /bauen/vorbereitung/werkzeug/
  - /bauen/vorbereitung/teile-pruefen/
  - /bauen/zusammenbau/test-ausserhalb/
---

## Der richtige Untergrund {#der-richtige-untergrund}

<Facts items={[
["Platz", "1 m × 60 cm", "plus Ablage für Kartons"],
["Untergrund", "Holz oder Karton", "kein Teppich, kein Bett"],
["Licht", "Hell und von oben", "Stirnlampe hilft"],
["Risiko", "Gering", "mit zwei einfachen Gewohnheiten"]
]} />

Du brauchst eine freie, stabile Fläche von etwa einem Meter Breite, gutes Licht und keinen Teppich unter den Füßen. Ein Esstisch aus Holz ist perfekt. Leg das Mainboard auf seinen eigenen Karton, so ist es weich gelagert und etwas erhöht.

<Compare sides={[
["Gut", ["Holztisch, Schreibtisch", "Pappe vom Mainboard-Karton", "Fester Boden, Schuhe oder barfuß"], []],
["Schlecht", [], ["Teppich, Wolldecke, Bett", "Metallflächen unter einem Board mit Strom", "Die silberne Antistatiktüte als Unterlage im Betrieb: Sie ist außen leitfähig"]]
]} />

## Erden im Alltag {#erden-im-alltag}

Wenn du über Teppich läufst, lädst du dich auf einige tausend Volt auf. Das spürst du erst ab etwa 3.000 Volt, empfindliche Chips nehmen schon darunter Schaden. Trotzdem stirbt beim normalen PC-Bau fast nie etwas an <GlossaryTooltip termKey="esd">ESD</GlossaryTooltip>. Eingebaute Schutzschaltungen sind gut geworden, und die Gegenmaßnahme ist lächerlich einfach:

<Flow title="So bleibst du entladen" steps={[
["Netzteil ins Gehäuse, Stecker in die Steckdose, Schalter auf 0", "Der Schutzleiter verbindet das Gehäuse mit der Erde. Strom fließt keiner."],
["Blankes Metall am Gehäuse berühren", "Am besten eine unlackierte Stelle, zum Beispiel hinten am Netzteil."],
["Alle paar Minuten wiederholen", "Und jedes Mal, wenn du aufgestanden bist."],
["Vor dem Verkabeln Stecker ziehen", "Sobald es an Stromkabel geht, muss das Netzteil vom Netz."]
]} />

Alternativ fasst du kurz an einen blanken Heizkörper. Ein Antistatikarmband für fünf Euro ist bequem, aber kein Muss. Trägst du eines, muss die Klemme an blankes Metall, nicht an Lack.

<Alert variant="info">
<AlertContent>
<AlertTitle>Trockene Heizungsluft</AlertTitle>

Im Winter ist die Aufladung am stärksten. Baumwolle statt Fleece und etwas Luftfeuchtigkeit helfen mehr als jedes Zubehör.

</AlertContent>
</Alert>

<Myths title="Was über statische Aufladung erzählt wird" items={[
["Ein Funke, und das Bauteil ist tot", "teils", "Möglich, aber selten. Moderne Bauteile haben Schutzschaltungen an ihren Anschlüssen. Häufiger sind Vorschäden, die sich erst später zeigen, deshalb lohnt die Vorsicht trotzdem."],
["Auf dem Antistatikbeutel liegt das Board am sichersten", "falsch", "Der Beutel schützt, was in ihm steckt. Seine Außenseite kann leitfähig sein. Als Unterlage ist der Karton des Mainboards besser."],
["Im Sommer muss ich nicht aufpassen", "teils", "Bei feuchter Luft lädt man sich viel weniger auf. Im Winter bei trockener Heizungsluft ist die Gefahr am größten."],
["Barfuß auf Laminat ist gefährlich", "falsch", "Barfuß auf einem harten Boden bist du gut geerdet. Problematisch sind Wollsocken, Teppich und Kunstfaserpullover."]
]} />

## Teile richtig anfassen {#teile-richtig-anfassen}

| Teil | Anfassen | Nicht berühren |
| --- | --- | --- |
| Prozessor | an den Kanten | Kontakte unten |
| Mainboard | am Rand oder am Kühlkörper | Sockel, Lötstellen |
| RAM | oben an den Seiten | goldene Kontakte |
| Grafikkarte | an Rahmen und Blende | Lüfterblätter, Kontaktleiste |
| SSD | an den Kanten | Kontakte |

Hast du doch einmal einen Kontakt berührt, wisch ihn mit einem fusselfreien Tuch und etwas Isopropanol ab und lass ihn trocknen. Lass jedes Teil in seiner Tüte, bis du es brauchst.

Vor dem Einbau lohnt sich ein kurzer Check: [Teile auspacken und prüfen](/bauen/vorbereitung/teile-pruefen/). Welches Werkzeug auf den Tisch gehört, steht unter [Welches Werkzeug du brauchst](/bauen/vorbereitung/werkzeug/).

<Example title="Der Test auf dem Beutel">

Ein Mainboard wird für den ersten Probelauf auf seinen silbernen Antistatikbeutel gelegt und eingeschaltet. Der PC startet nicht, eine Schutzschaltung des Netzteils greift.

Die Außenseite des Beutels war leitfähig und hat Lötpunkte auf der Unterseite des Boards verbunden. Auf dem Pappkarton lief alles sofort. Wie der Probelauf richtig geht, zeigt [Test außerhalb des Gehäuses](/bauen/zusammenbau/test-ausserhalb/).

</Example>

<Checklist id="arbeitsplatz" title="Arbeitsplatz fertig?" items={[
"Tisch frei, stabil und hell beleuchtet",
"Kartons griffbereit, aber nicht auf der Arbeitsfläche",
"Schälchen für Schrauben steht bereit",
"Handbuch des Mainboards liegt offen oder ist auf dem Handy geladen",
"Getränke stehen woanders",
"Haustiere sind aus dem Zimmer",
"Gehäuse steht in Reichweite, um es zwischendurch zu berühren"
]} />
