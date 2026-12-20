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
