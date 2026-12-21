---
title: "Arbeitsplatz und Schutz vor Entladung"
published: 2026-12-20
description: "Wie du statische Aufladung ohne Hysterie in den Griff bekommst."
updated: 2026-12-21
related:
  - /bauen/vorbereitung/werkzeug/
  - /bauen/vorbereitung/teile-pruefen/
  - /bauen/zusammenbau/test-ausserhalb/
sources:
  - title: "ESD Association: Fundamentals of Electrostatic Discharge, Teil 1"
    url: "https://www.esda.org/esd-fundamentals/part-1-an-introduction-to-esd/"
  - title: "Hoffmann Group: Grundlagen zu ESD"
    url: "https://www.hoffmann-group.com/DE/de/hom/service/esd"
---

Den Schlag an der Türklinke spürst du erst ab etwa 3.000 Volt. Manche Bauteile nehmen schon unter 100 Volt Schaden. Alles dazwischen passiert, ohne dass du etwas merkst, und genau darum geht es auf dieser Seite.

## Wie die Ladung auf dich kommt {#erden-im-alltag}

Berühren sich zwei Materialien und trennen sich wieder, wandern Elektronen vom einen zum anderen. Eines ist danach positiv geladen, das andere negativ. Gummisohle auf Teppich, Pullover auf Stuhllehne, Hand auf Plastiktüte. Dein Körper ist ein guter Leiter, aber gegen den Boden isoliert, also sammelt sich die Ladung auf dir. Sie bleibt, bis du etwas Leitendes berührst. Dann springt sie schlagartig über, und zwar an dem Punkt, den du zuerst berührst.

Wie viel sich ansammelt, hängt stark an der Luftfeuchtigkeit. Ganz verschwindet die Aufladung auch bei feuchter Luft nicht.

<Bars title="Typische Aufladung, trockene gegen feuchte Luft" unit=" V" rows={[
["Über Teppich gehen, 10 bis 25 % Luftfeuchte", 35000],
["Über Teppich gehen, 65 bis 90 % Luftfeuchte", 1500],
["Am Arbeitstisch sitzen, trocken", 6000],
["Am Arbeitstisch sitzen, feucht", 100]
]} note="Werte der ESD Association. Spürbar wird eine Entladung ab etwa 3.000 Volt, hörbar ab 5.000, ein Funke ist ab 10.000 Volt zu sehen." />

Daraus folgen zwei Dinge. Im Winter bei Heizungsluft ist das Risiko um ein Vielfaches höher als im Sommer. Und selbst am feuchten Sommertag sitzt du am Tisch auf einer Spannung, die du nie bemerken würdest.

## Was dabei kaputtgeht {#was-dabei-kaputtgeht}

Die Entladung sucht sich den kürzesten Weg. Fasst du an einen Kontakt des RAM-Riegels, fließt sie über die Leiterbahn in den Chip. Dort kann sie feine Leiterbahnen anschmelzen oder eine Isolierschicht durchschlagen.

Das Tückische ist der Teilschaden. Ein Bauteil kann durch eine Entladung geschwächt werden und trotzdem weiter funktionieren. Solche Schäden sind kaum nachzuweisen. Sie zeigen sich Wochen später als Absturz, den niemand mehr mit dem Bau in Verbindung bringt.

Zur Einordnung: Beim normalen PC-Bau stirbt sehr selten etwas an <GlossaryTooltip termKey="esd">ESD</GlossaryTooltip>. Die Schutzschaltungen an den Anschlüssen moderner Bauteile sind gut geworden. Die Gegenmaßnahme ist aber so billig, dass es keinen Grund gibt, auf das Glück zu setzen.

## Erden, so geht es {#erden-so-geht-es}

Du musst die Ladung nur loswerden, bevor du ein Bauteil anfasst, und zwar an einer Stelle, an der kein Chip dazwischen liegt.

<Flow title="Entladen ohne Zubehör" steps={[
["Netzteil ins Gehäuse, Stecker in die Steckdose, Schalter auf 0", "Der Schutzleiter verbindet das Metall des Gehäuses mit der Erde. Strom fließt keiner."],
["Blankes Metall am Gehäuse berühren", "Eine unlackierte Stelle, etwa hinten am Netzteil. Lack isoliert."],
["Wiederholen", "Alle paar Minuten und jedes Mal, wenn du aufgestanden bist."],
["Vor dem Verkabeln den Stecker ziehen", "Sobald du Stromkabel steckst, muss das Netzteil vom Netz."]
]} />

Liegt das Netzteil noch nicht im Gehäuse, tut es ein blanker Heizkörper. Ein Antistatikarmband ist bequem, aber kein Muss. Wenn du eines trägst, gehört die Klemme an blankes Metall. Baumwolle statt Fleece und keine Wollsocken auf Teppich senken die Aufladung mehr als jedes Zubehör.

## Der Arbeitsplatz {#der-richtige-untergrund}

Ein Holztisch von etwa einem Meter Breite mit gutem Licht von oben, darunter harter Boden. Das Mainboard liegt auf seinem eigenen Karton: Pappe leitet nicht, federt und hebt das Board etwas an.

Nicht als Unterlage geeignet sind Teppich, Bett und Decke, und auch nicht der silberne Beutel, in dem das Board kam.

<Example title="Der Test auf dem Beutel">

Ein Mainboard wird für den ersten Probelauf auf seinen silbernen Antistatikbeutel gelegt und eingeschaltet. Der PC startet nicht, eine Schutzschaltung des Netzteils greift.

Der Beutel schirmt nach innen ab, dafür ist seine Außenseite leitfähig. Sie hat Lötpunkte auf der Unterseite des Boards miteinander verbunden. Auf dem Pappkarton lief alles sofort. Wie der Probelauf richtig geht, zeigt [Testlauf außerhalb des Gehäuses](/bauen/zusammenbau/test-ausserhalb/).

</Example>

## Teile richtig anfassen {#teile-richtig-anfassen}

| Teil | Anfassen | Nicht berühren |
| --- | --- | --- |
| Prozessor | an den Kanten | Kontakte unten |
| Mainboard | am Rand oder am Kühlkörper | Sockel, Lötstellen |
| RAM | oben an den Seiten | goldene Kontakte |
| Grafikkarte | an Rahmen und Blende | Kontaktleiste |
| SSD | an den Kanten | Kontakte |

Lass jedes Teil in seiner Tüte, bis du es brauchst. Hast du doch einen Kontakt berührt, wisch ihn mit einem fusselfreien Tuch und etwas Isopropanol ab und lass ihn trocknen. Was sonst auf den Tisch gehört, steht unter [Welches Werkzeug du brauchst](/bauen/vorbereitung/werkzeug/), der nächste Schritt ist [Teile auspacken und prüfen](/bauen/vorbereitung/teile-pruefen/).
