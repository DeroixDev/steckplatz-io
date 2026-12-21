---
title: "Spannungswandler auf dem Mainboard"
published: 2026-12-21
description: "Phasen, Leistungsstufen und Kühlung: was die Angaben zur Stromversorgung der CPU wirklich bedeuten."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/mainboard/
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /grundlagen/leistung/tdp-und-verbrauch/
sources:
  - title: "ASUS: Teamed Power Stages statt Phasenverdoppler"
    url: "https://asus.com/Microsite/motherboard/Teamed-power-stages"
  - title: "Tom's Hardware: Temperaturen der Spannungswandler, günstige gegen teure Boards"
    url: "https://www.tomshardware.com/pc-components/motherboards/motherboard-vrm-thermal-testing-budget-vs-high-end-boards-does-it-really-matter"
  - title: "Infineon: Leistungsstufe TDA21490, technische Daten"
    url: "https://www.infineon.com/part/TDA21490"
---

Der Grundartikel [Mainboard](/grundlagen/komponenten/mainboard/) sagt es in zwei Sätzen: Die Spannungswandler machen aus 12 Volt gut 1 Volt für den Prozessor, und eine Zahl wie 14+2+1 ist kein Qualitätssiegel. Diese Vertiefung erklärt, was hinter den Zahlen steckt, wie Hersteller zählen, welche Angaben im Datenblatt etwas aussagen und wann die Wandler beim Kauf wirklich zählen.

<Facts items={[
["Aufgabe", "12 Volt zu gut 1 Volt", "bei über 100 Ampere"],
["Bauteile je Phase", "Leistungsstufe und Spule", "gesteuert von einem Regler"],
["Wichtigste Angabe", "Strom je Leistungsstufe", "Dauerwert, nicht Spitze"],
["Verlässlichste Quelle", "Temperatur im Test", "unter langer Last"]
]} />

## Was ein Spannungswandler tut {#was-ein-spannungswandler-tut}

Ein Prozessor braucht eine niedrige Spannung, aber sehr viel Strom. Leistung ist Spannung mal Strom. Zieht ein Prozessor 140 Watt bei etwa 1,2 Volt, fließen rund 117 Ampere. Kein Kabel und kein Stecker vom Netzteil könnte das bei so niedriger Spannung sinnvoll transportieren. Deshalb liefert das Netzteil 12 Volt, und die Umwandlung passiert erst direkt neben dem Sockel.

Das Prinzip heißt Abwärtswandler. Ein elektronischer Schalter verbindet die 12 Volt viele hunderttausend Mal pro Sekunde kurz mit einer Spule und trennt sie wieder. Die Spule und die Kondensatoren dahinter glätten diese Stromstöße zu einer gleichmäßigen, niedrigen Spannung. Wie lange der Schalter jeweils geschlossen ist, bestimmt die Höhe der Spannung.

<Flow title="Der Weg vom Netzteil zum Prozessor" steps={[
["12 Volt vom Netzteil", "Über den CPU-Stecker mit acht Pins am oberen Rand des Boards."],
["Regler", "Laut ASUS steuert er die Schaltung, indem er die einzelnen Leistungsstufen so schaltet, dass der Prozessor die richtige Spannung bekommt."],
["Leistungsstufen", "Je ein Treiber und zwei Transistoren als Schalter, in einem Baustein zusammengefasst."],
["Spulen und Kondensatoren", "Glätten die geschalteten 12 Volt zu einer ruhigen Spannung um 1 Volt."],
["Prozessor", "Meldet laufend, welche Spannung er braucht. Der Regler folgt."]
]} />

Dabei entsteht Wärme. Kein Wandler arbeitet verlustfrei. Ein paar Prozent der Leistung, die der Prozessor bekommt, bleiben als Wärme in den Leistungsstufen und Spulen. Bei einem Prozessor mit hoher Leistungsaufnahme sind das schnell einige Watt auf kleiner Fläche. Darum sitzen auf den Wandlern guter Boards Kühlkörper.

## Phasen und Leistungsstufen {#phasen-und-leistungsstufen}

Ein einziger Schalter mit einer Spule könnte die Ströme eines modernen Prozessors kaum tragen. Deshalb teilen Boards die Arbeit auf mehrere **Phasen** auf. Jede Phase hat ihre eigene Leistungsstufe und Spule. Die Phasen schalten nacheinander, versetzt im Takt. So trägt jede nur einen Teil des Stroms, und die Spannung am Ausgang wird ruhiger.

Die Leistungsstufe ist heute meist ein integrierter Baustein. ASUS beschreibt sie als Treiber plus zwei Transistoren in einem Gehäuse. Solche Bausteine arbeiten laut ASUS meist effizienter als getrennte Einzelteile.

Spannend wird es bei der Frage, wie viele echte Phasen ein Board hat. Ein Regler kann nur eine bestimmte Zahl von Phasen direkt steuern. Um auf mehr Leistungsstufen zu kommen, gibt es zwei Wege:

<Compare sides={[
["Phasenverdoppler", ["Ein Zusatzbaustein teilt das Signal einer Phase auf zwei Leistungsstufen auf, die abwechselnd schalten", "Mehr Leistungsstufen mit einem einfachen Regler"], ["Laut ASUS bringen sie eine Verzögerung mit, die die Reaktion auf schnelle Lastwechsel verschlechtert"]],
["Zusammengeschaltete Leistungsstufen", ["Zwei Leistungsstufen hängen parallel an derselben Phase und schalten gleichzeitig", "Keine zusätzliche Verzögerung", "Laut ASUS nahezu gleiche Temperaturen wie verdoppelte Aufbauten"], ["Weniger echte Phasen, als die Zahl der Bauteile vermuten lässt"]]
]} />

ASUS begründet den Wechsel weg von Verdopplern mit dem Verhalten moderner Prozessoren. Sie springen fast augenblicklich aus tiefen Stromsparzuständen auf volle Last. Ein Wandler, der darauf schnell reagiert, ist wichtiger geworden als eine hohe Zahl auf der Verpackung.

Für das Lesen von Datenblättern heißt das: **Eine Angabe wie 16+2+1 zählt Leistungsstufen, nicht unbedingt Phasen.** Die erste Zahl steht meist für den Prozessorkern, die weiteren für Nebenschienen, etwa die Versorgung von Speichercontroller und Grafikeinheit. Ob dahinter 16 echte Phasen, 8 verdoppelte oder 8 mit je zwei Stufen stehen, sagt die Zahl nicht. Tests, die das Board aufschrauben, schon.

## Zahlen im Datenblatt {#zahlen-im-datenblatt}

Neben der Zahl der Stufen nennen Hersteller oft den Strom je Leistungsstufe, etwa 80 oder 110 Ampere. Diese Angabe ist aufschlussreicher als die Phasenzahl. Aber auch hier lohnt ein genauer Blick, welcher Wert gemeint ist.

Ein Beispiel aus dem Datenblatt von Infineon: Die Leistungsstufe TDA21490 ist für 70 Ampere Dauerstrom ausgelegt und für Spitzen bis 90 Ampere. Wer nur „90 A“ auf eine Verpackung schreibt, nennt die Spitze. Für die Wärme unter langer Last zählt der Dauerwert.

Tom's Hardware rechnet in seinen Boardtests mit der Summe: Phasen mal Strom je Stufe. Zwei Beispiele aus dem Artikel:

<Bars title="Summe aus Stufen und Strom je Stufe" unit=" A" rows={[["12 Stufen mit je 80 A", 960], ["20 Stufen mit je 110 A", 2200]]} note="Beispiele von Tom's Hardware. Der Autor bevorzugt für die stärksten Prozessoren mindestens 900 Ampere in Summe." />

Diese Summen liegen weit über dem, was ein Prozessor zieht. Das ist gewollt. Eine Leistungsstufe, die nur einen kleinen Teil ihres Nennstroms tragen muss, arbeitet kühler und effizienter. Mehr Stufen mit hohem Nennstrom bedeuten also vor allem eines: weniger Wärme bei gleicher Last.

Laut Tom's Hardware haben Boards für Enthusiasten typischerweise Stufen mit 80 bis 110 Ampere, mehr Phasen und kräftige Kühlkörper. Mittelklasse- und Einstiegsboards haben eher 50 bis 80 Ampere, weniger Phasen und kleinere Kühlkörper.

Ein Detail aus demselben Datenblatt erklärt, warum Programme die Temperatur der Wandler anzeigen können. Die Leistungsstufe misst ihren eigenen Strom und ihre Temperatur und gibt beides als Signal an den Regler weiter. Diese Werte liest das Board aus. In Überwachungsprogrammen erscheinen sie oft als „VRM“ oder „MOS“.

## Wärme und Kühlung {#waerme-und-kuehlung}

Am Ende zählt nicht die Zahl auf der Verpackung, sondern ob die Wandler unter deiner Last kühl genug bleiben. Werden sie zu heiß, schützt sich das Board, indem es die Leistung des Prozessors begrenzt.

Tom's Hardware hat dazu Ergebnisse aus vielen eigenen Boardtests verglichen, mit Boards für AMD und Intel von günstig bis sehr teuer. Die wichtigsten Befunde:

- Die gemessenen Temperaturen lagen eng beieinander, in einem Bereich von etwa 15 Grad.
- Selbst das heißeste Board lag rund 30 Grad unter dem Punkt, ab dem Drosseln zum Thema wird. Diesen Punkt setzt der Artikel bei etwa 100 Grad an.
- Mit einem Core Ultra 9 285K und einem Ryzen 9 9900X drosselte keines der aktuellen Boards.
- Bei älteren Generationen zeigten günstige Boards dagegen einen deutlichen Leistungsverlust unter Last auf allen Kernen, vor allem bei Intel.
- Manche Einstiegsboards begrenzen den Prozessor ab Werk auf seine Grundvorgaben.

Für die Kühlung bedeutet das: Ein Kühlkörper auf den Wandlern ist bei Boards für Spiele-PCs der Normalfall und sinnvoll. Wichtig ist zusätzlich etwas Luftbewegung um den Sockel. Ein Turmkühler bläst einen Teil seiner Luft über die Wandler. Bei einer Wasserkühlung fällt dieser Luftstrom weg. Dann helfen die Gehäuselüfter vorn und oben.

<Matrix title="Worauf es je nach Einsatz ankommt" corner="Einsatz" cols={["Einstiegsboard", "Mittelklasse", "Oberklasse"]} rows={[
["Büro, Surfen, leichte Spiele", "ja", "ja", "unnötig"],
["Spiele mit Sechs- oder Achtkerner", "teils", "ja", "unnötig"],
["Lange Volllast auf allen Kernen", "nein", "ja", "ja"],
["Spitzenprozessor mit hoher Leistungsaufnahme", "nein", "teils", "ja"],
["Übertakten", "nein", "teils", "ja"]
]} note="Einordnung nach dem Fazit von Tom's Hardware. Im Einzelfall entscheidet der Test des konkreten Boards." />

## Wann es darauf ankommt {#wann-es-darauf-ankommt}

Das Fazit von Tom's Hardware ist beruhigend: Die meisten aktuellen Boards kommen mit den getesteten Prozessoren gut zurecht. Mittelklasse- und Enthusiastenboards passen für die meisten Nutzer. Einstiegsboards reichen für Büro und leichte Spiele mit sparsamen Prozessoren. Wer lange Last auf allen Kernen fährt, einen Prozessor mit sehr hoher Leistungsaufnahme nutzt oder übertaktet, sollte auf die Wandler achten.

<Checklist id="vrm-test" title="So liest du einen Boardtest" items={[
"Temperatur der Wandler unter langer Last auf allen Kernen gemessen, nicht nur kurz",
"Welcher Prozessor wurde genutzt, und zieht er so viel wie deiner",
"Gab es einen Leistungsverlust nach einigen Minuten",
"Hält das Board die Vorgaben des Prozessors ein, oder begrenzt es ihn ab Werk",
"Wie viele echte Phasen hat das Board, und wie viel Ampere Dauerstrom je Stufe"
]} />

<Example title="Das günstige Board und der Sechzehnkerner">

Ein Prozessor mit sechzehn Kernen landet auf einem sehr günstigen Board, weil das Geld knapp war. In Spielen läuft alles normal. Beim Rendern eines langen Videos sinkt die Leistung nach einigen Minuten deutlich ab, die Temperatur des Prozessors ist dabei unauffällig.

Ein Überwachungsprogramm zeigt die Temperatur der Wandler am oberen Rand dessen, was das Board zulässt. Das Board nimmt dem Prozessor Leistung weg, um seine Wandler zu schützen. Für Spiele war die Kombination in Ordnung, für lange Volllast nicht. Ein Board der Mittelklasse hätte hier gereicht. Das teuerste nicht.

</Example>

<Rule text="Phasen zählen ist ein Spiel mit den Zahlen der Hersteller. Die Temperatur der Wandler unter langer Last im Test ist die Angabe, die zählt." />

Welche Ausstattung beim Kauf sonst noch zählt und wofür sich Aufpreis nicht lohnt, steht unter [Mainboard kaufen](/kaufen/kaufberatung/mainboard-kaufen/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Bringen mehr Phasen mehr FPS?", "Nein. Solange die Wandler nicht so heiß werden, dass das Board den Prozessor begrenzt, liefern ein einfaches und ein aufwendiges Board dieselbe Leistung. Mehr Phasen bringen Reserve und niedrigere Temperaturen, keine zusätzliche Geschwindigkeit."],
["Wie heiß dürfen die Wandler werden?", "Das legt der Hersteller fest und steht selten im Handbuch. Tom's Hardware setzt den Punkt, ab dem Drosseln zum Thema wird, bei etwa 100 Grad an. Liegen deine Werte unter langer Last deutlich darunter, ist alles in Ordnung."],
["Brauche ich einen Lüfter auf den Wandlern?", "Bei normalen Spiele-PCs nicht. Ein Gehäuse mit Lüftern vorn und oben bewegt genug Luft um den Sockel. Einen zusätzlichen kleinen Lüfter brauchen höchstens Boards mit sehr kleinen Kühlkörpern unter langer Volllast."],
["Ist ein Board mit wenigen Phasen schlecht verarbeitet?", "Nicht unbedingt. Wenige Phasen mit starken Leistungsstufen können kühler laufen als viele schwache. Entscheidend ist das Zusammenspiel aus Stufen, Strom je Stufe und Kühlkörper, und das zeigt nur ein Test."]
]} />

