---
title: "Eigene Wasserkühlung"
published: 2026-12-21
description: "Aufbau, Risiken und Wartung eines selbst gebauten Wasserkreislaufs."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/kuehlung/
  - /kaufen/kaufberatung/kuehler-kaufen/
  - /grundlagen/komponenten/luefter-im-detail/
sources:
  - title: "EKWB: Anleitung zum EK-Quantum Power2 Kit P360"
    url: "https://www.ekwb.com/shop/EK-IM/EK-IM-3831109904947.pdf"
  - title: "Corsair: Kupfer und Aluminium im selben Kreislauf"
    url: "https://www.corsair.com/zh/en/explorer/diy-builder/custom-cooling/can-i-use-copper-and-aluminum-in-the-same-loop/"
  - title: "Corsair: Wie oft das Kühlmittel gewechselt werden sollte"
    url: "https://www.corsair.com/us/sl/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop/"
  - title: "Same Sky: Grundlagen der Luftströmung für die Auswahl von Lüftern"
    url: "https://www.sameskydevices.com/blog/understanding-airflow-fundamentals-for-proper-dc-fan-selection"
---

Der Grundartikel [Kühlung](/grundlagen/komponenten/kuehlung/) stellt Luftkühler und fertige AiO-Kühlungen gegenüber. Eine eigene Wasserkühlung ist der nächste Schritt: Pumpe, Behälter, Kühlkörper, Radiatoren und Schläuche, einzeln gekauft und selbst verbunden. Sie kann mehrere Teile gleichzeitig kühlen und sehr leise sein. Sie verlangt aber Planung, Sorgfalt beim Aufbau und regelmäßige Pflege. Diese Vertiefung zeigt, was dazugehört, wo die Risiken liegen und wann sich der Aufwand lohnt.

<Facts items={[
["Dichtigkeitstest", "mindestens 24 Stunden", "nur die Pumpe läuft"],
["Wasser", "nur destilliert", "nie Leitungswasser"],
["Metalle", "Kupfer, Nickel, Messing", "kein Aluminium dazu"],
["Pflege", "einmal im Jahr", "ablassen, spülen, neu füllen"]
]} />

## Was ein Kreislauf braucht {#was-ein-kreislauf-braucht}

Eine Wasserkühlung arbeitet wie eine Heizung, nur umgekehrt. Auf Prozessor und Grafikkarte sitzen Kühlkörper, durch die Flüssigkeit strömt. Sie nimmt die Wärme auf und trägt sie zu einem Radiator. Dort blasen Lüfter die Wärme aus dem Gehäuse. Eine Pumpe hält den Kreislauf in Bewegung, ein Behälter nimmt Luftblasen auf und erleichtert das Befüllen.

<Flow title="Der Weg des Wassers" steps={[
["Behälter mit Pumpe", "Die Pumpe saugt aus dem Behälter. Sie darf nie lange trocken laufen, sonst leidet ihr Lager."],
["Kühlkörper der Grafikkarte", "Ersetzt den Luftkühler der Karte und berührt Chip und Speicher direkt."],
["Kühlkörper des Prozessors", "Sitzt anstelle des Luftkühlers auf dem Prozessor."],
["Radiator mit Lüftern", "Gibt die Wärme an die Luft ab. Hier entscheidet sich, wie leise das System sein kann."],
["Zurück in den Behälter", "Der Kreis schließt sich. Die Reihenfolge der Teile ergibt sich meist aus dem Platz im Gehäuse."]
]} />

Der Unterschied zur AiO ist nicht die Technik, sondern die Offenheit. Eine AiO ist ab Werk befüllt und verschlossen. Eine eigene Wasserkühlung öffnest du zum Befüllen, Entleeren und Umbauen. Daraus folgen ihre Stärken und ihre Risiken.

## Materialien und Kühlmittel {#materialien-und-kuehlmittel}

Der häufigste schwere Fehler passiert schon beim Einkauf: verschiedene Metalle im selben Kreislauf. Corsair rät ausdrücklich davon ab, Kupfer und Aluminium zu mischen. Die Flüssigkeit verbindet beide Metalle elektrisch. Dabei korrodiert das unedlere Metall, hier das Aluminium, deutlich schneller und kann mit der Zeit zerstört werden. Korrosionsschutz im Kühlmittel verzögert das laut Corsair nur.

<Matrix title="Welche Metalle zusammenpassen" corner="Werkstoff" cols={["Im eigenen Kreislauf", "Hinweis"]} rows={[
["Kupfer", "ja", "Üblich für Kühlkörper und Radiatoren"],
["Vernickeltes Kupfer", "ja", "Braucht laut EKWB ein Kühlmittel mit Korrosionsschutz"],
["Messing", "ja", "Häufig in Anschlüssen und Radiatoren"],
["Aluminium", "nein", "Nicht mit Kupfer mischen, auch nicht bei Teilen anderer Hersteller"]
]} note="Corsair empfiehlt, im ganzen Kreislauf nur Kupfer, vernickeltes Kupfer oder Messing zu verwenden. Prüf das auch bei Teilen, die du von anderen Marken dazukaufst." />

Beim Kühlmittel gilt: **nur destilliertes Wasser oder ein fertiges Kühlmittel.** EKWB schreibt in seiner Anleitung, nie Leitungswasser und keinen Alkohol zu verwenden, und mischt sein Konzentrat mit destilliertem Wasser. Für Teile mit Nickelbeschichtung nennt EKWB ein Kühlmittel mit Schutz gegen Korrosion, Kalk und Bewuchs als Pflicht. Auch Corsair rät, nur mit destilliertem oder reinem Wasser zu spülen, weil Leitungswasser Mineralien und Bakterien enthält.

Mischen solltest du auch keine Kühlmittel verschiedener Hersteller. Corsair warnt davor, Marken und Materialien wild zu kombinieren oder Hausmitteln aus Foren zu folgen.

## Planung {#planung}

Eine Wasserkühlung plant man vom Radiator aus. Er bestimmt, wie viel Wärme leise abgeführt werden kann. Mehr Radiatorfläche heißt, die Lüfter können langsamer drehen. Wie stark das wirkt, zeigen die Gesetze für Lüfter: Laut Same Sky steigt das Geräusch um etwa 15 dB, wenn sich die Drehzahl verdoppelt. Eine größere Fläche mit langsameren Lüftern ist deshalb der Weg zu einem leisen PC. Welche Lüfter vor einen Radiator gehören, erklärt [Lüfter im Detail](/grundlagen/komponenten/luefter-im-detail/).

<Checklist id="wakue-plan" title="Vor dem Einkauf klären" items={[
"Passen Radiatoren mit Lüftern ins Gehäuse, einschließlich Dicke und Anschlüssen",
"Gibt es einen Kühlkörper für genau dein Modell der Grafikkarte, nicht nur für den Chip",
"Sind alle Metalle verträglich: Kupfer, Nickel, Messing, kein Aluminium",
"Wo sitzt der Behälter, damit du gut befüllen und entleeren kannst",
"Wo liegt der tiefste Punkt für einen Ablasshahn",
"Bekommt die Pumpe Strom direkt vom Netzteil",
"Steuerung von Pumpe und Lüftern über das Board oder einen eigenen Regler"
]} />

Zwei Hinweise aus der Anleitung von EKWB betreffen die Elektrik. Die Pumpe braucht ihren Stromanschluss direkt am Netzteil, denn darüber läuft sie überhaupt. Ist ihr Steuerkabel nicht angeschlossen, läuft sie mit voller Drehzahl. Und Beleuchtung mit 5 Volt darf nicht an einen Anschluss mit 12 Volt, sonst geht sie kaputt.

Für den ersten Kreislauf sind flexible Schläuche die entspanntere Wahl. Sie verzeihen kleine Fehler beim Ablängen, lassen sich ohne Werkzeug verlegen und beim Umbau leicht wieder lösen. Röhren aus Hartplastik oder Glas sehen aufgeräumter aus, verlangen aber exaktes Arbeiten und Werkzeug zum Biegen.

Bedenke auch die Garantie. Der Umbau einer Grafikkarte auf Wasserkühlung heißt, ihren Kühler abzunehmen. Ob der Hersteller das erlaubt, steht in seinen Garantiebedingungen. Lies sie vorher.

## Befüllen und Dichtigkeitstest {#befuellen-und-dichtigkeitstest}

Das ist der Schritt, bei dem am meisten schiefgehen kann, und gleichzeitig der, bei dem du am meisten verhindern kannst. Die Grundregel: **Beim ersten Befüllen bekommt nur die Pumpe Strom, sonst nichts.**

<Flow title="Befüllen nach der Anleitung von EKWB" steps={[
["Nur die Pumpe versorgen", "Alle anderen Stecker vom Netzteil abziehen. Ein Brückenstecker am 24-Pin-Kabel startet das Netzteil ohne Mainboard."],
["Behälter füllen", "Bis etwa 2 cm unter den Rand."],
["Pumpe kurz laufen lassen", "Nachfüllen, solange der Pegel sinkt. Die Pumpe darf dabei nicht trocken laufen."],
["Luft entfernen", "Netzteil im Abstand weniger Sekunden ein- und ausschalten, das Gehäuse vorsichtig in verschiedene Richtungen neigen."],
["Dichtigkeitstest", "Die Pumpe mindestens 24 Stunden laufen lassen. Bei einem Leck sofort den Strom abschalten."]
]} />

Leg während des Tests Küchenpapier unter alle Anschlüsse. Ein einzelner Tropfen ist darauf sofort zu sehen. Erst wenn nach 24 Stunden alles trocken ist, schließt du Mainboard, Grafikkarte und Laufwerke wieder an.

<Example title="Die Verschraubung, die erst nach Stunden tropft">

Ein Kreislauf wird befüllt, die erste halbe Stunde bleibt alles trocken. Der Besitzer will den Test abkürzen und schließt das Mainboard an. Am nächsten Morgen liegt ein Tropfen auf der Rückplatte der Grafikkarte.

Eine Verschraubung war einen Viertelturn zu locker. Sie tropfte nur, wenn sich die Flüssigkeit langsam erwärmte. Hätte nur die Pumpe Strom gehabt, wäre der Tropfen ohne Folgen geblieben. So musste die Karte trocknen, bevor sie wieder in Betrieb gehen konnte. Genau deshalb rät EKWB zu mindestens 24 Stunden.

</Example>

## Wartung {#wartung}

Eine eigene Wasserkühlung braucht regelmäßige Pflege. Die Anleitung von EKWB nennt diesen Rhythmus:

<Timeline items={[
["Alle 2 bis 3 Monate", "Staub entfernen", "Radiatoren und Filter mit Staubsauger oder Druckluft reinigen, PC dabei ausgeschaltet und vom Strom getrennt."],
["Einmal im Jahr", "Pumpe und Lüfter prüfen", "Laufen sie leise und reagieren sie auf die Steuerung?"],
["Einmal im Jahr", "Großreinigung", "Kühlmittel ablassen, Radiator spülen, Pumpe prüfen und reinigen. EKWB empfiehlt dabei auch neue Schläuche."]
]} />

Corsair nennt für den Wechsel des Kühlmittels ebenfalls zwölf Monate als einfache Faustregel, gibt aber zu bedenken, dass ein gut laufendes System nicht ohne Grund geöffnet werden muss. Klares Kühlmittel hält laut Corsair länger als farbiges. Diese Zeichen sprechen für einen früheren Wechsel:

<Causes title="Wann das Kühlmittel raus muss" items={[
["Temperaturen steigen", "manchmal", "Bei gleicher Last und gleichen Lüftern wird es wärmer als früher.", "Kühlmittel wechseln, Kühlkörper auf Ablagerungen prüfen."],
["Weniger Durchfluss", "manchmal", "Die Pumpe klingt anders, die Anzeige des Durchflusses sinkt.", "Kühlkörper öffnen und reinigen, Corsair nennt Rückstände in Kühlkörpern als typisches Zeichen."],
["Teilchen oder Belag", "selten", "Im Behälter oder in den Kühlkörpern schwimmt etwas oder setzt sich ab.", "Komplett ablassen, spülen, neu befüllen."],
["Farbe verblasst", "selten", "Farbiges Kühlmittel verliert seine Farbe.", "Bei nächster Gelegenheit wechseln."]
]} />

Und eine Regel für den Winter aus der Anleitung von EKWB: Die Umgebung sollte über 5 Grad bleiben, damit das Kühlmittel nicht gefriert. Das betrifft PCs, die beim Umzug im Auto oder in einer kalten Garage stehen.

## Lohnt es sich {#lohnt-es-sich}

Eine eigene Wasserkühlung ist kein Weg zu mehr Leistung für wenig Geld. Ein guter Luftkühler und eine durchdachte Gehäusebelüftung kühlen einen Spiele-PC leise genug, eine AiO ebenfalls. Sie lohnt sich vor allem, wenn eines davon auf dich zutrifft:

- Du willst Prozessor und Grafikkarte gemeinsam sehr leise kühlen, auch unter langer Volllast.
- Dein Gehäuse ist klein, und es gibt keinen Platz für eine große Grafikkarte mit Luftkühler, aber für Radiatoren.
- Der Bau selbst macht dir Freude, und du nimmst die jährliche Pflege gern in Kauf.

<Rule text="Eine Wasserkühlung verzeiht beim Aufbau wenig. Wer 24 Stunden nur mit der Pumpe testet und keine Metalle mischt, hat die größten Risiken schon ausgeschaltet." />

Einen Vergleich mit Luftkühler und AiO findest du unter [CPU-Kühler kaufen](/kaufen/kaufberatung/kuehler-kaufen/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Kühlt Wasser besser als Luft?", "Wasser transportiert Wärme gut, kühlen müssen am Ende trotzdem Radiator und Lüfter. Der Vorteil einer eigenen Wasserkühlung ist vor allem die große Radiatorfläche, mit der die Lüfter langsam drehen können. Ein guter Luftkühler ist bei einem einzelnen Prozessor nicht weit dahinter."],
["Was passiert, wenn es doch ausläuft?", "Sofort den Strom abschalten, das Netzteil am Schalter und am Stecker. Betroffene Teile ausbauen und vollständig trocknen lassen, bevor sie wieder Strom bekommen. Genau deshalb gehört der lange Test ohne angeschlossene Teile an den Anfang."],
["Kann ich Teile von verschiedenen Herstellern mischen?", "Bei Anschlüssen und Schläuchen meist ja, wenn die Gewinde passen. Achte bei jedem Teil auf das Metall. Corsair weist ausdrücklich darauf hin, dass auch Teile anderer Marken nur aus Kupfer, Nickel oder Messing bestehen sollten."],
["Wie laut ist die Pumpe?", "Das hängt von Modell und Drehzahl ab. Viele Pumpen lassen sich über das Board regeln. Läuft sie ohne Steuerkabel, dreht sie laut EKWB voll, und das kann man hören."],
["Brauche ich spezielles Werkzeug?", "Für Röhren aus Hartplastik oder Glas ja, etwa zum Biegen und Schneiden. Mit flexiblen Schläuchen reichen Schere, Tücher, ein Trichter oder eine Flasche zum Befüllen und Geduld beim Entlüften."]
]} />

