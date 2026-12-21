---
title: "Lüfterkurven einstellen"
published: 2026-12-20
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

Du öffnest den Browser, die CPU wird für zwei Sekunden warm, und der PC heult auf. Drei Sekunden später ist wieder Ruhe. Beim nächsten Klick dasselbe. Ab Werk reagieren viele Lüfter so hektisch, weil die Kurve jede kurze Spitze ernst nimmt. Mit einer eigenen Kurve ist das in zwanzig Minuten behoben, kostenlos und ohne Risiko, denn die Schutzabschaltung der CPU bleibt immer aktiv.

## Was eine Lüfterkurve ist {#was-eine-kurve-ist}

Eine Lüfterkurve ist eine Tabelle, die das Board ständig abfragt: Bei dieser Temperatur so viel Drehzahl. Daraus entsteht ein Regelkreis.

<Flow title="Der Regelkreis" steps={[
["Sensor", "Das Board liest eine Temperatur, etwa die der CPU."],
["Kurve", "Es schaut nach, welche Drehzahl zu dieser Temperatur gehört."],
["Lüfter", "Er dreht hoch oder runter und schiebt mehr oder weniger Luft durch den Kühler."],
["Temperatur", "Sie ändert sich, der Sensor misst neu, und der Kreis beginnt von vorn."]
]} />

Zwei Dinge bestimmen, ob dieser Kreis ruhig läuft. Welcher Sensor einen Lüfter steuert, und wie schnell der Lüfter auf Änderungen reagiert. Beides kannst du einstellen.

## PWM oder DC {#pwm-und-dc}

Bevor die Kurve etwas bewirkt, muss das Board wissen, wie es den Lüfter überhaupt regelt.

| | <GlossaryTooltip termKey="pwm">PWM</GlossaryTooltip> | DC |
| --- | --- | --- |
| Stecker | 4 Pin | 3 Pin |
| Regelung | Ein Steuersignal auf dem vierten Pin | Weniger Spannung |
| Bereich | sehr langsam bis voll, manche bleiben bei 0 % stehen | nur ein Teil des Bereichs, darunter bleibt er stehen |

Bei PWM bekommt der Lüfter ein schnelles Rechtecksignal, nach Noctuas Spezifikation 25.000 Takte pro Sekunde. Je größer der Anteil, in dem das Signal eingeschaltet ist, desto schneller dreht er, und zwar ziemlich linear. Fehlt das Signal, läuft ein PWM-Lüfter mit voller Drehzahl. Ein 3-Pin-Lüfter hat dagegen keinen Eingang für das Signal und wird nur über die Spannung gebremst.

Im BIOS wählst du je Anschluss den Modus. Steht ein Anschluss mit einem 3-Pin-Lüfter auf PWM, bekommt der Lüfter die volle Spannung und dreht immer voll. Das ist die häufigste Ursache für Dauerlärm bei neuen PCs.

<Tabs title="So heißt die Lüftersteuerung im BIOS" tabs={[
["ASUS", ["Q-Fan Control, auf der Startseite oder mit F6", "Q-Fan Tuning misst die Mindestdrehzahl jedes Lüfters selbst aus"]],
["MSI", ["Hardware Monitor mit Smart Fan Mode", "Vier Punkte je Kurve, mit der Maus verschiebbar"]],
["Gigabyte", ["Smart Fan, mit F6 direkt erreichbar", "Temperaturquelle je Anschluss wählbar"]],
["ASRock", ["FAN-Tastic Tuning unter H/W Monitor", "Vorgaben wie Silent und Standard als Ausgangspunkt"]]
]} />

## Welcher Sensor welchen Lüfter steuert {#welcher-sensor}

Ab Werk hängen fast alle Lüfter an der CPU-Temperatur. Für den CPU-Lüfter ist das richtig, für die anderen meist nicht.

| Lüfter | Sinnvolle Temperaturquelle | Warum |
| --- | --- | --- |
| CPU-Kühler | CPU | Er kühlt genau diesen Chip |
| Gehäuselüfter | Grafikkarte oder eine Mischung | Beim Spielen heizt die Karte das Gehäuse am stärksten |
| Radiator einer AiO | Wassertemperatur, wenn die AiO sie meldet | Das Wasser ändert sich träge, die Lüfter bleiben ruhig |
| Pumpe der AiO | keine, feste Drehzahl | Meist zwischen 60 und 100 Prozent, an ihrem eigenen Anschluss |

Manche Boards können Gehäuselüfter nicht nach der Grafikkarte regeln. Das kostenlose Programm FanControl kann es unter Windows und mischt auf Wunsch mehrere Temperaturen. Die BIOS-Kurve bleibt dann als Rückfallebene. Die Lüfter der Grafikkarte selbst haben ihre eigene Kurve, die du in der Software des Herstellers oder mit MSI Afterburner änderst.

## Eine Kurve bauen {#eine-kurve-bauen}

<Diagram name="luefterkurve" />

<Flow title="So findest du deine Werte" steps={[
["Geräuschgrenze suchen", "Stell den Lüfter fest auf 30, 40, 50 Prozent. Merk dir den Wert, ab dem du ihn hörst."],
["Unten flach", "Bis etwa 55 Grad knapp unter dieser Grenze bleiben."],
["Oben steiler", "Zwischen 60 und 80 Grad auf 70 bis 100 Prozent."],
["Notanker", "Bei 90 Grad immer 100 Prozent."],
["Spielen und nachstellen", "Nach einer halben Stunde zählt, was du hörst und was HWiNFO anzeigt."]
]} />

Klackert ein Lüfter bei niedriger Drehzahl, ist er meist nicht defekt. Manche laufen unterhalb einer bestimmten Drehzahl unrund, dann hebst du den untersten Punkt um ein paar Prozent an. Gehäuselüfter dürfen ganz stehen bleiben, wenn das Board es anbietet. Der CPU-Lüfter sollte immer langsam mitdrehen.

### Drei Kurven zum Abschreiben {#drei-kurven-zum-abschreiben}

Als Ausgangspunkt für den CPU-Lüfter, Temperatur und Drehzahl in Prozent. Pass sie an, bis sie zu deinem Kühler und deinem Gehör passen.

<Tiers pick="Ausgewogen" items={[
["Leise", "Großer Kühler, sparsame CPU", ["Bis 50 °C: 25 %", "65 °C: 40 %", "80 °C: 65 %", "90 °C: 100 %"]],
["Ausgewogen", "Die meisten Systeme", ["Bis 45 °C: 30 %", "60 °C: 45 %", "75 °C: 70 %", "85 °C: 100 %"]],
["Kühl", "Kleiner Kühler, starke CPU", ["Bis 40 °C: 40 %", "55 °C: 60 %", "70 °C: 85 %", "80 °C: 100 %"]]
]} />

## Hysterese gegen Aufheulen {#hysterese-gegen-aufheulen}

Das hektische Hochdrehen vom Anfang hat einen Grund: Moderne CPUs springen in Millisekunden um 20 Grad, wenn ein paar Kerne kurz hochtakten. Eine Kurve ohne Dämpfung gibt jeden Sprung an den Lüfter weiter. Dagegen gibt es zwei Einstellungen:

- **Hysterese:** Der Lüfter reagiert erst, wenn sich die Temperatur um zum Beispiel 4 Grad geändert hat.
- **Verzögerung** (Smoothing, Step Up Time): Er braucht einige Sekunden, um hochzudrehen. Zwei bis fünf sind gut.

Mehr als ein paar Grad kostet das nicht, weil der Kühlkörper kurze Spitzen von allein schluckt. Er hat genug Masse, um eine Wärmespitze von wenigen Sekunden aufzunehmen, ohne dass der Lüfter dafür hochdrehen muss.

Hängen mehrere Lüfter über ein Y-Kabel an einem Anschluss, laufen sie gleich schnell. Achte dann auf die Belastbarkeit des Anschlusses, meist 1 Ampere.

Bleibt der PC trotz sanfter Kurve laut, ist es vielleicht gar kein Lüfter: [PC ist zu laut](/fehler/leistung-und-temperatur/pc-zu-laut/). Weniger Wärme am Ursprung erreichst du mit [Undervolting](/bauen/optimieren/undervolting/).
