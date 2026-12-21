---
title: "TDP, Leistungsaufnahme und Stromkosten"
published: 2026-12-20
description: "Was TDP, PPT und TGP bedeuten und was der PC im Jahr kostet."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /bauen/optimieren/undervolting/
  - /fehler/abstuerze/absturz-unter-last/
sources:
  - title: "BDEW: Strompreisanalyse 2026"
    url: "https://www.bdew.de/service/daten-und-grafiken/bdew-strompreisanalyse/"
  - title: "Intel: Was TDP und Processor Base Power bedeuten"
    url: "https://www.intel.com/content/www/us/en/support/articles/000055611/processors.html"
  - title: "Intel: Core Ultra 9 285K, technische Daten"
    url: "https://www.intel.com/content/www/us/en/products/sku/241060/intel-core-ultra-9-processor-285k-36m-cache-up-to-5-70-ghz/specifications.html"
  - title: "AMD: Ryzen Master, Begriffe PPT, TDC und EDC"
    url: "https://docs.amd.com/r/en-US/68886-ryzen-master-user-guide/CPU"
  - title: "AnandTech: AMD korrigiert AM5-Angaben, PPT ist 1,35-mal TDP"
    url: "https://www.anandtech.com/show/17418"
---

Ein Ryzen mit 120 W TDP darf bis zu 162 W ziehen. Ein Core Ultra 9 285K, bei dem Intel 125 W Basisleistung angibt, laut demselben Datenblatt bis zu 250 W. Die erste Zahl auf dem Datenblatt ist also selten die, nach der du Kühler und Netzteil aussuchst. Welche es stattdessen ist, und was davon am Ende auf der Stromrechnung landet, klärt dieser Artikel.

## TDP ist kein Verbrauch {#tdp-ist-kein-verbrauch}

<GlossaryTooltip termKey="tdp">TDP</GlossaryTooltip> war einmal eine Angabe für Kühlerhersteller: So viel Wärme muss weg. Heute nennt jeder Hersteller etwas anderes so. Für die Planung brauchst du die Werte daneben:

| Kürzel | Wer | Bedeutung |
| --- | --- | --- |
| TDP | AMD, Intel | Richtwert beim Grundtakt, oft zu niedrig |
| PPT | AMD | Höchste Leistungsaufnahme der CPU, rund 1,35-mal TDP |
| PL2, Maximum Turbo Power | Intel | Höchstwert unter Turbo |
| TGP, TBP, Board Power | Grafikkarten | Verbrauch der ganzen Karte, recht ehrlich |

Intel hat den Begriff TDP seit der 12. Core-Generation durch **Processor Base Power** ersetzt. Gemeint ist dasselbe. Intel schreibt dazu ausdrücklich, dass der Prozessor diesen Wert im Turbo und bei bestimmten Lasten überschreiten darf. Das endet erst, wenn er eine Temperaturgrenze oder eine Grenze der Stromversorgung erreicht. Beim 285K liegen zwischen Basisleistung und **Maximum Turbo Power** genau Faktor zwei.

AMD arbeitet mit drei Grenzen, die du im Programm Ryzen Master auch selbst sehen kannst. **PPT** ist die gesamte Leistung am Sockel, **TDC** der Strom, den die CPU dauerhaft ziehen darf, und **EDC** der Strom, den sie kurzzeitig ziehen darf. Das sind genau die Grenzen, an denen der Boost haltmacht, wie es unter [Prozessor](/grundlagen/komponenten/prozessor/#warum-der-takt-staendig-springt) beschrieben ist. Die TDP selbst ist keine dieser Grenzen.

In Spielen bleiben beide Prozessoren meist weit unter dem Höchstwert, weil dort selten alle Kerne voll arbeiten. Für Kühler und Netzteil planst du trotzdem mit der höheren Zahl. Sonst stößt der Prozessor genau dann an seine Temperaturgrenze, wenn er die Leistung einmal braucht.

## Wo der Strom bleibt {#wo-der-strom-bleibt}

Ein PC ist im Leerlauf erstaunlich sparsam und unter Last erstaunlich hungrig. Zwischen beidem liegt oft der Faktor zehn:

<Bars title="Typischer Gaming-PC, ab Steckdose" unit=" W" note="Grobe Richtwerte für eine Mittelklassekarte mit 250 W. Monitor nicht eingerechnet." rows={[["Ausgeschaltet", 1], ["Leerlauf am Desktop", 65], ["Video oder Büro", 80], ["Spielen", 390], ["Volllast CPU und GPU", 490]]} />

Für die Stromrechnung zählt deshalb weniger, wie stark dein PC ist, sondern was er die meiste Zeit tut. Wo ein Rechner der Mittel- bis Oberklasse in welchem Betrieb landet, zeigt die Skala:

<Scale title="Leistungsaufnahme eines Spiele-PCs ohne Monitor" unit=" W" max={700} note="Schätzwerte, gemessen an der Steckdose." zones={[
[90, "Leerlauf, Surfen, Schreiben", "good"],
[200, "Video, leichte Spiele, viele Programme", "ok"],
[450, "aktuelle Spiele in der Mittelklasse", "warn"],
[700, "Oberklasse unter Volllast", "bad"]
]} />

Vergiss den Monitor nicht. Ein großer, heller Bildschirm zieht je nach Größe und Technik 30 bis über 100 Watt, und zwar auch dann, wenn der PC nichts tut.

Die Verbrauchsanzeige in Programmen hilft dabei nur bedingt. Sie zeigt, was Prozessor und Grafikkarte selbst melden. Mainboard, Lüfter, Laufwerke und die Verluste im Netzteil fehlen. An der Steckdose sind es meist 15 bis 25 Prozent mehr. Genau misst du mit einem Strommessgerät für die Steckdose. Einfache kosten um die 15 Euro, viele Stadtwerke und Verbraucherzentralen verleihen sie.

## Lastspitzen {#lastspitzen}

Grafikkarten springen innerhalb von Millisekunden weit über ihren Durchschnitt. Messgeräte an der Steckdose sehen davon nichts, das Netzteil schon.

<Diagram name="lastspitzen" />

Netzteile nach ATX 3.0 und 3.1 sind ausdrücklich dafür gebaut und müssen kurze Spitzen bis zum Doppelten ihrer Nennleistung überstehen. Bei älteren Geräten ist etwas mehr Reserve sinnvoll. Wie viel, rechnet dir [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/) vor. Ein zu großes Netzteil verbraucht dabei kaum mehr. Bei sehr niedriger Auslastung ist sein Wirkungsgrad etwas schlechter, das macht im Leerlauf wenige Watt aus.

## Stromkosten berechnen {#stromkosten-berechnen}

Die Rechnung ist kurz: Watt mal Stunden, geteilt durch 1.000, ergibt Kilowattstunden. Mal Strompreis, fertig.

<Calc kind="strom" />

Mit den Richtwerten von oben und 37,3 Cent je Kilowattstunde, dem Durchschnitt für Haushalte laut Branchenverband BDEW im Herbst 2026, ergibt sich:

<Bars title="Was ein Jahr kostet" unit=" €" note="Rechenbeispiele mit 37,3 Cent je kWh. Dein Tarif und deine Teile ergeben andere Zahlen, die Größenordnung bleibt." rows={[
["Spielen, 3 Stunden am Tag bei 390 W", 159, "rund 427 kWh im Jahr"],
["Büro und Video, 8 Stunden am Tag bei 80 W", 87, "rund 234 kWh im Jahr"],
["Leerlauf über Nacht, 8 Stunden bei 65 W", 71, "rund 190 kWh im Jahr"],
["Standby rund um die Uhr bei 2 W", 7, "rund 18 kWh im Jahr"]
]} />

Zwei Dinge fallen auf. Ein PC, den du nachts einfach laufen lässt, kostet fast so viel wie ein ganzer Arbeitstag am Schreibtisch, ohne dass er etwas tut. Und der Standby ist im Vergleich kaum der Rede wert. Spar also dort, wo viele Stunden zusammenkommen.

## Verbrauch senken, ohne es zu merken {#verbrauch-senken-ohne-es-zu-merken}

Der größte Hebel ist oft einer, an den kaum jemand denkt:

<Example title="Hundert Watt weniger mit einem Schieberegler">

Ein älteres Spiel läuft mit 400 FPS auf einem 144-Hertz-Monitor. Die Grafikkarte arbeitet voll, die Lüfter drehen auf, an der Steckdose stehen 380 Watt.

Mit einem Limit bei 141 FPS sinkt die Leistungsaufnahme auf rund 180 Watt. Das Bild sieht gleich aus, der PC ist leise. Jedes Bild, das der Monitor nicht zeigt, kostet trotzdem Strom. Bei drei Stunden am Tag sind die eingesparten 200 Watt rund 219 kWh im Jahr, mit dem Preis von oben gut 80 Euro.

</Example>

<Tabs title="Weitere Stellschrauben" tabs={[
["Im Spiel", ["Ein FPS-Limit knapp unter der Bildrate des Monitors setzen", "In alten oder einfachen Spielen spart das am meisten"]],
["In Windows", ["Energiesparen nach einigen Minuten ohne Eingabe einschalten", "Bildschirm getrennt davon früher abschalten lassen", "Im Standby zieht der PC nur ein bis drei Watt und ist in Sekunden wieder da"]],
["Im BIOS und Treiber", ["Sparmodus des Prozessors aktivieren, je nach Hersteller Eco oder ein niedrigeres Leistungsprofil", "Grafikkarte leicht untervolten, siehe Undervolting", "Beides kostet meist nur wenige Prozent Leistung"]]
]} />

Ob du den PC nachts ausschaltest oder in den Standby schickst, ist gleichgültig. Der Standby braucht übers Jahr nur wenige Kilowattstunden. Ganz aus ist er nur, wenn du den Schalter am Netzteil oder an der Steckerleiste umlegst. Häufiges Ein- und Ausschalten schadet nicht, die Bauteile sind dafür ausgelegt. Wie das Untervolten geht, zeigt [Undervolting](/bauen/optimieren/undervolting/).
