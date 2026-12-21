---
title: "Lüfterkurven einstellen"
description: "Leise im Alltag, kühl unter Last."
updated: 2026-12-21
related:
  - /fehler/leistung-und-temperatur/pc-zu-laut/
  - /bauen/optimieren/undervolting/
  - /grundlagen/komponenten/kuehlung/
sources:
  - title: "Noctua: PWM-Spezifikation für Lüfter"
    url: "https://cdn.noctua.at/preview/media/Noctua_PWM_specifications_white_paper.pdf"
---

Ab Werk reagieren viele Lüfter hektisch: Die CPU wird für zwei Sekunden warm, und der PC heult auf. Mit einer eigenen Kurve ist das in zehn Minuten behoben, kostenlos und ohne Risiko.

<Facts items={[
["Dauer", "20 Minuten", "einmal einstellen"],
["Wo", "Im BIOS", "wirkt auch ohne Windows"],
["Gewinn", "Deutlich leiser", "bei fast gleicher Temperatur"],
["Risiko", "Keines", "Schutzabschaltung bleibt aktiv"]
]} />

## PWM und DC {#pwm-und-dc}

| | <GlossaryTooltip termKey="pwm">PWM</GlossaryTooltip> | DC |
| --- | --- | --- |
| Stecker | 4 Pin | 3 Pin |
| Regelung | Steuersignal bei vollen 12 Volt | Weniger Spannung |
| Bereich | sehr langsam bis voll | ab etwa 40 Prozent, sonst bleibt er stehen |

Im BIOS wählst du je Anschluss den passenden Modus. Läuft ein 3-Pin-Lüfter im PWM-Modus, dreht er immer voll. Das ist die häufigste Ursache für Dauerlärm bei neuen PCs.

<Tabs title="So heißt die Lüftersteuerung im BIOS" tabs={[
["ASUS", ["Q-Fan Control, auf der Startseite oder mit F6", "Q-Fan Tuning misst die Mindestdrehzahl jedes Lüfters selbst aus"]],
["MSI", ["Hardware Monitor mit Smart Fan Mode", "Vier Punkte je Kurve, mit der Maus verschiebbar"]],
["Gigabyte", ["Smart Fan, mit F6 direkt erreichbar", "Temperaturquelle je Anschluss wählbar"]],
["ASRock", ["FAN-Tastic Tuning unter H/W Monitor", "Vorgaben wie Silent und Standard als Ausgangspunkt"]]
]} />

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

## Drei Kurven zum Abschreiben {#drei-kurven-zum-abschreiben}

Als Ausgangspunkt für den CPU-Lüfter. Die Werte sind Temperatur und Drehzahl in Prozent. Pass sie an, bis es zu deinem Kühler und deinem Gehör passt.

<Tiers pick="Ausgewogen" items={[
["Leise", "Großer Kühler, sparsame CPU", ["Bis 50 °C: 25 %", "65 °C: 40 %", "80 °C: 65 %", "90 °C: 100 %"]],
["Ausgewogen", "Die meisten Systeme", ["Bis 45 °C: 30 %", "60 °C: 45 %", "75 °C: 70 %", "85 °C: 100 %"]],
["Kühl", "Kleiner Kühler, starke CPU", ["Bis 40 °C: 40 %", "55 °C: 60 %", "70 °C: 85 %", "80 °C: 100 %"]]
]} />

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

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Geht das auch unter Windows?", "Ja. Das freie Programm Fan Control steuert alle Lüfter und kann sie nach beliebigen Temperaturen regeln, auch nach der Grafikkarte. Die BIOS-Kurve bleibt als Rückfallebene."],
["Dürfen Lüfter ganz stehen bleiben?", "Gehäuselüfter ja, wenn das Board es anbietet. Der CPU-Lüfter sollte immer langsam mitdrehen."],
["Ein Lüfter klackert bei niedriger Drehzahl. Defekt?", "Meist nicht. Manche Lüfter laufen unterhalb einer bestimmten Drehzahl unrund. Heb den untersten Punkt der Kurve um ein paar Prozent an."],
["Mehrere Lüfter an einem Anschluss?", "Über ein Y-Kabel möglich. Beide laufen dann gleich schnell. Achte auf die Belastbarkeit des Anschlusses, meist 1 Ampere."]
]} />
