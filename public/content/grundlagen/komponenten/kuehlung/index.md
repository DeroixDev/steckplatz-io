---
title: "Kühlung"
published: 2026-12-20
description: "Luft, Wasser und Gehäuselüfter: wie Wärme aus dem PC kommt."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/kuehler-kaufen/
  - /bauen/optimieren/luefterkurven/
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
sources:
  - title: "Arctic: Datenblatt Liquid Freezer III 240"
    url: "https://www.arctic.de/media/a1/82/1e/1708429821/Spec_Sheet_Liquid_Freezer_III_240_Black_DE.pdf"
---

Jedes Watt, das dein PC aus der Steckdose zieht, wird zu Wärme. Zieht ein Gaming-PC unter Last 450 Watt, gibt er ziemlich genau diese 450 Watt als Wärme an dein Zimmer ab. Kühlung heißt deshalb nicht, Kälte zu erzeugen, sondern diese Wärme schnell genug wegzutragen. Sie hat dafür einen weiten Weg vor sich.

## Der Weg der Wärme {#der-weg-der-waerme}

<Flow title="Vom Chip in dein Zimmer" steps={[
["Chip", "Ein paar Quadratzentimeter, auf denen über 100 Watt entstehen."],
["Metalldeckel und Wärmeleitpaste", "Die Paste füllt winzige Unebenheiten. Ohne sie bleibt Luft dazwischen, und Luft isoliert."],
["Bodenplatte und Heatpipes", "In den Röhren verdampft etwas Flüssigkeit, steigt auf und kondensiert in den Lamellen."],
["Lamellen", "Viel Fläche auf wenig Raum, damit die Luft die Wärme aufnehmen kann."],
["Gehäuselüfter", "Sie tauschen die warme Luft gegen kühle aus dem Raum."]
]} />

An jeder Station kann es klemmen, und die Station verrät sich durch das Tempo. Kommt am Anfang kein Kontakt zustande, wird der Chip in Sekunden heiß. Fehlt am Ende der Luftwechsel, steigen die Temperaturen langsam über Minuten. Daran erkennst du bei [einem zu heißen PC](/fehler/leistung-und-temperatur/pc-zu-heiss/) die Ursache. Die folgenden Abschnitte gehen den Weg von vorn nach hinten durch.

## Wärmeleitpaste {#waermeleitpaste}

Die Paste füllt die mikroskopisch kleinen Unebenheiten zwischen Prozessordeckel und Kühlerboden. Luft leitet Wärme sehr schlecht, die Paste verdrängt sie. Sie ist also Lückenfüller und kein Kühlmittel, weshalb eine dünne Schicht besser arbeitet als eine dicke. Um kaum ein Teil im PC ranken sich so viele Ratschläge:

<Myths items={[
["Viel hilft viel", "falsch", "Eine erbsengroße Menge in der Mitte genügt bei den meisten Prozessoren. Der Anpressdruck verteilt sie von selbst."],
["Paste muss jedes Jahr erneuert werden", "falsch", "Gute Paste hält fünf Jahre und länger. Erneuert wird sie, wenn du den Kühler abnimmst oder die Temperaturen ohne anderen Grund steigen."],
["Teure Paste senkt die Temperatur deutlich", "falsch", "Zwischen einer ordentlichen und der teuersten liegen meist ein bis drei Grad."],
["Flüssigmetall ist die beste Wahl", "teils", "Es leitet besser, ist aber elektrisch leitfähig und greift Aluminium an. Für den normalen PC lohnt das Risiko nicht."]
]} />

## Luftkühler und AiO {#luftkuehler-und-aio}

Von der Paste geht die Wärme in den Kühler. Hier fällt die größte Entscheidung: Luft oder Wasser.

<Model3d swap="cooler" air caption="Flacher Kühler, Doppelturm und Wasserkühlung im selben Gehäuse. Achte darauf, wohin die warme Luft geht." />

Eine <GlossaryTooltip termKey="aio">AiO</GlossaryTooltip> kühlt nicht besser, weil Wasser im Spiel ist. Sie verlegt den Wärmetauscher an den Gehäuserand, wo mehr Platz für Lamellen ist. Wer den Kreislauf selbst baut, findet Aufbau, Risiken und Wartung in der Vertiefung [Eigene Wasserkühlung](/bauen/optimieren/eigene-wasserkuehlung/). Ein großer Doppelturm hält mit einer kleinen AiO mit, kostet weniger und hat keine Pumpe, die ausfallen kann.

| | Turmkühler | AiO |
| --- | --- | --- |
| Verschleißteile | Lüfter | Lüfter und Pumpe |
| Garantie | Kühlkörper hält, Lüfter tauschbar | bei Arctic 6 Jahre, Pumpe nicht tauschbar |
| Platz | hoch, kann RAM überragen | am Radiatorplatz |
| Geräusch im Leerlauf | fast unhörbar | Pumpe manchmal hörbar |

Auslaufen ist bei einer AiO sehr selten, die Kreisläufe sind ab Werk verschlossen. Häufiger wird nach vielen Jahren die Pumpe lauter oder fällt aus.

## Gehäuselüfter und Luftdruck {#gehaeuseluefter-und-luftdruck}

Am Ende des Wegs steht der Luftwechsel. Saugen die Lüfter mehr Luft hinein als hinaus, entsteht **Überdruck**. Die überschüssige Luft drückt durch alle Ritzen nach außen, Staub kommt dann nur durch die Filter. Bei **Unterdruck** zieht das Gehäuse durch jede Öffnung Luft an, auch ungefiltert.

Leichter Überdruck ist ideal, zum Beispiel zwei oder drei Lüfter vorn und einer hinten. Für die Temperatur ist der Unterschied klein. Wichtiger ist, dass überhaupt genug Luft durchkommt. Nach zwei vorn und einem hinten bringt jeder weitere Lüfter nur noch wenig.

Große Lüfter bewegen dieselbe Luft bei weniger Drehzahl. Ein 140er ist deshalb oft leiser als ein 120er. Die Luft tritt auf der Seite mit dem Rahmenkreuz und dem Kabel aus, viele Lüfter haben zusätzlich kleine Pfeile am Rand. Lüfter mit vier Pins lassen sich über ein Steuersignal (PWM) stufenlos regeln, dreipolige regelt das Board über die Spannung, etwas ungenauer.

## Welche Temperaturen normal sind {#welche-temperaturen-normal-sind}

Ob die ganze Kette funktioniert, zeigt am Ende die Temperatur. Eine Zahl allein sagt aber wenig. Wichtig ist, unter welcher Last sie entsteht und welches Bauteil sie meldet. Grafikkarten und Prozessoren vertragen deutlich mehr, als viele denken, und regeln sich rechtzeitig selbst herunter.

<Scale title="Grafikkarte unter Last" unit=" °C" min={30} max={110} note="Richtwerte. Der Speicher auf der Karte darf wärmer werden als der Chip." zones={[
[65, "kühl, viel Reserve", "good"],
[80, "normal beim Spielen", "ok"],
[90, "warm, Luftzufuhr prüfen", "warn"],
[110, "Karte drosselt", "bad"]
]} />

Wichtiger als ein paar Grad ist die Lautstärke, bei der sie erreicht werden. Ein PC, der bei 75 Grad flüstert, ist besser eingestellt als einer, der bei 60 Grad rauscht. Wie du das Verhältnis einstellst, steht unter [Lüfterkurven einstellen](/bauen/optimieren/luefterkurven/).
