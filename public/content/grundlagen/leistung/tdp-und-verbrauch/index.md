---
title: "TDP, Leistungsaufnahme und Stromkosten"
description: "Was TDP, PPT und TGP bedeuten und was der PC im Jahr kostet."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /bauen/optimieren/undervolting/
  - /fehler/abstuerze/absturz-unter-last/
sources:
  - title: "BDEW: Strompreisanalyse 2026"
    url: "https://www.bdew.de/service/daten-und-grafiken/bdew-strompreisanalyse/"
---

## TDP ist kein Verbrauch {#tdp-ist-kein-verbrauch}

<GlossaryTooltip termKey="tdp">TDP</GlossaryTooltip> war einmal eine Angabe für Kühlerhersteller: So viel Wärme muss weg. Heute nennt jeder Hersteller etwas anderes so. Für die Planung brauchst du die Werte daneben:

| Kürzel | Wer | Bedeutung |
| --- | --- | --- |
| TDP | AMD, Intel | Richtwert beim Grundtakt, oft zu niedrig |
| PPT | AMD | Höchste Leistungsaufnahme der CPU, rund 1,35-mal TDP |
| PL2, Maximum Turbo Power | Intel | Höchstwert unter Turbo |
| TGP, TBP, Board Power | Grafikkarten | Verbrauch der ganzen Karte, recht ehrlich |

Ein Ryzen mit 120 W TDP darf also bis zu 162 W ziehen. In Spielen bleibt er meist weit darunter, weil dort selten alle Kerne voll arbeiten.

<Bars title="Typischer Gaming-PC, ab Steckdose" unit=" W" note="Grobe Richtwerte für eine Mittelklassekarte mit 250 W. Monitor nicht eingerechnet." rows={[["Ausgeschaltet", 1], ["Leerlauf am Desktop", 65], ["Video oder Büro", 80], ["Spielen", 390], ["Volllast CPU und GPU", 490]]} />

## Wo der Strom bleibt {#wo-der-strom-bleibt}

Ein PC ist im Leerlauf erstaunlich sparsam und unter Last erstaunlich hungrig. Zwischen beidem liegt oft der Faktor zehn. Für die Stromrechnung zählt deshalb weniger, wie stark dein PC ist, sondern was er die meiste Zeit tut.

<Scale title="Leistungsaufnahme eines Spiele-PCs ohne Monitor" unit=" W" max={700} note="Schätzwerte für einen Rechner der Mittel- bis Oberklasse, gemessen an der Steckdose." zones={[
[90, "Leerlauf, Surfen, Schreiben", "good"],
[200, "Video, leichte Spiele, viele Programme", "ok"],
[450, "aktuelle Spiele in der Mittelklasse", "warn"],
[700, "Oberklasse unter Volllast", "bad"]
]} />

Vergiss den Monitor nicht. Ein großer, heller Bildschirm zieht je nach Größe und Technik 30 bis über 100 Watt, und zwar auch dann, wenn der PC nichts tut.

## Lastspitzen {#lastspitzen}

Grafikkarten springen innerhalb von Millisekunden weit über ihren Durchschnitt. Messgeräte an der Steckdose sehen davon nichts, das Netzteil schon.

<Diagram name="lastspitzen" />

Netzteile nach ATX 3.0 und 3.1 sind ausdrücklich dafür gebaut und müssen kurze Spitzen bis zum Doppelten ihrer Nennleistung überstehen. Bei älteren Geräten ist etwas mehr Reserve sinnvoll. Wie viel, rechnet dir [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/) vor.

## Stromkosten berechnen {#stromkosten-berechnen}

Die Rechnung ist kurz: Watt mal Stunden, geteilt durch 1.000, ergibt Kilowattstunden. Mal Strompreis, fertig.

<Calc kind="strom" />

Spar dort, wo viele Stunden zusammenkommen. Ein PC, der zehn Stunden am Tag im Leerlauf läuft, kostet mehr als zwei Stunden Spielen kosten können. Diese drei Dinge bringen am meisten:

1. **Energie sparen statt durchlaufen lassen.** Im Standby zieht ein PC nur wenige Watt.
2. **FPS begrenzen.** Die Karte arbeitet nur so viel, wie der Monitor zeigen kann.
3. **[Undervolting](/bauen/optimieren/undervolting/).** Weniger Verbrauch bei fast gleicher Leistung.

Genau messen kannst du mit einem Strommessgerät für die Steckdose. Einfache kosten um die 15 Euro, viele Stadtwerke und Verbraucherzentralen verleihen sie.

## Verbrauch senken, ohne es zu merken {#verbrauch-senken-ohne-es-zu-merken}

<Tabs tabs={[
["Im Spiel", ["Ein FPS-Limit knapp unter der Bildrate des Monitors setzen", "Jedes Bild, das der Monitor nicht zeigt, kostet trotzdem Strom", "In alten oder einfachen Spielen spart das am meisten"]],
["In Windows", ["Energiesparen nach einigen Minuten ohne Eingabe einschalten", "Bildschirm getrennt davon früher abschalten lassen", "Im Standby zieht der PC nur ein bis drei Watt und ist in Sekunden wieder da"]],
["Im BIOS und Treiber", ["Sparmodus des Prozessors aktivieren, je nach Hersteller Eco oder ein niedrigeres Leistungsprofil", "Grafikkarte leicht untervolten", "Beides kostet meist nur wenige Prozent Leistung"]]
]} />

<Example title="Hundert Watt weniger mit einem Schieberegler">

Ein älteres Spiel läuft mit 400 FPS auf einem 144-Hertz-Monitor. Die Grafikkarte arbeitet voll, die Lüfter drehen auf, an der Steckdose stehen 380 Watt.

Mit einem Limit bei 141 FPS sinkt die Leistungsaufnahme auf rund 180 Watt. Das Bild sieht gleich aus, der PC ist leise. Wie das Untervolten geht, zeigt [Undervolting](/bauen/optimieren/undervolting/).

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Verbraucht ein zu großes Netzteil mehr Strom?", "Kaum. Bei sehr niedriger Auslastung ist der Wirkungsgrad etwas schlechter, das macht im Leerlauf wenige Watt aus."],
["Soll ich den PC nachts ausschalten oder im Standby lassen?", "Beides ist in Ordnung. Der Standby braucht übers Jahr nur wenige Kilowattstunden. Ganz aus ist er nur, wenn du den Schalter am Netzteil oder an der Steckerleiste umlegst."],
["Schadet häufiges Ein- und Ausschalten?", "Nein. Die Bauteile sind dafür ausgelegt. Früher galt das für Festplatten als Belastung, bei SSDs spielt es keine Rolle."],
["Wie genau sind die Verbrauchsangaben in Programmen?", "Sie zeigen, was Prozessor und Grafikkarte selbst melden. Mainboard, Lüfter, Laufwerke und die Verluste im Netzteil fehlen. An der Steckdose sind es meist 15 bis 25 Prozent mehr."]
]} />
