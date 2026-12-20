---
title: "Lüfterkurven einstellen"
description: "Leise im Alltag, kühl unter Last."
updated: 2026-12-20
related:
  - /fehler/leistung-und-temperatur/pc-zu-laut/
  - /bauen/optimieren/undervolting/
  - /grundlagen/komponenten/kuehlung/
---

Ab Werk reagieren viele Lüfter hektisch: Die CPU wird für zwei Sekunden warm, und der PC heult auf. Mit einer eigenen Kurve ist das in zehn Minuten behoben, kostenlos und ohne Risiko.

## PWM und DC {#pwm-und-dc}

| | <GlossaryTooltip termKey="pwm">PWM</GlossaryTooltip> | DC |
| --- | --- | --- |
| Stecker | 4 Pin | 3 Pin |
| Regelung | Steuersignal bei vollen 12 Volt | Weniger Spannung |
| Bereich | sehr langsam bis voll | ab etwa 40 Prozent, sonst bleibt er stehen |

Im BIOS wählst du je Anschluss den passenden Modus. Läuft ein 3-Pin-Lüfter im PWM-Modus, dreht er immer voll. Das ist die häufigste Ursache für Dauerlärm bei neuen PCs.

## Eine Kurve bauen {#eine-kurve-bauen}

<Diagram name="luefterkurve" />

<Flow title="So findest du deine Werte" steps={[
["Geräuschgrenze suchen", "Stell den Lüfter fest auf 30, 40, 50 Prozent. Merk dir den Wert, ab dem du ihn hörst."],
["Unten flach", "Bis etwa 55 Grad knapp unter dieser Grenze bleiben."],
["Oben steiler", "Zwischen 60 und 80 Grad auf 70 bis 100 Prozent."],
["Notanker", "Bei 90 Grad immer 100 Prozent."],
["Spielen und nachstellen", "Nach einer halben Stunde zählt, was du hörst und was HWiNFO anzeigt."]
]} />

**Gehäuselüfter** richten sich besser nach der Grafikkarte als nach der CPU, denn sie heizt beim Spielen am meisten. Manche Boards können das nicht. Das kostenlose Programm FanControl kann es und mischt auf Wunsch mehrere Temperaturen.

**Die Grafikkarte** hat ihre eigene Kurve. Du änderst sie in der Software des Herstellers oder mit MSI Afterburner.

## Hysterese gegen Aufheulen {#hysterese-gegen-aufheulen}

Moderne CPUs springen in Millisekunden um 20 Grad. Damit der Lüfter nicht jeden Sprung mitmacht, gibt es zwei Einstellungen:

- **Hysterese:** Der Lüfter reagiert erst, wenn sich die Temperatur um zum Beispiel 4 Grad geändert hat.
- **Verzögerung** (Smoothing, Step Up Time): Er braucht einige Sekunden, um hochzudrehen. Zwei bis fünf sind gut.

Mehr als ein paar Grad kostet das nicht, weil der Kühlkörper kurze Spitzen von allein schluckt.

<Alert variant="info">
<AlertContent>
<AlertTitle>AiO und Pumpe</AlertTitle>

Die Pumpe gehört an einen eigenen Anschluss und läuft mit fester Drehzahl, meist zwischen 60 und 100 Prozent. Die Radiatorlüfter richten sich am besten nach der Wassertemperatur, wenn deine AiO sie meldet.

</AlertContent>
</Alert>

Bleibt der PC trotz sanfter Kurve laut, ist es vielleicht gar kein Lüfter: [PC ist zu laut](/fehler/leistung-und-temperatur/pc-zu-laut/). Weniger Wärme am Ursprung erreichst du mit [Undervolting](/bauen/optimieren/undervolting/).
