---
title: "PC reinigen und warten"
description: "Staub, Filter und Wärmeleitpaste im Jahresrhythmus."
updated: 2026-12-20
related:
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
  - /bauen/zusammenbau/cpu-kuehler-montieren/
  - /fehler/leistung-und-temperatur/pc-zu-laut/
---

Staub ist der Hauptgrund, warum ein PC nach zwei Jahren lauter ist als am ersten Tag. Er verstopft Filter und Lamellen, die Lüfter drehen schneller, und es kommt noch mehr Staub hinein.

## Wartungsplan {#wartungsplan}

| Wie oft | Was | Dauer |
| --- | --- | --- |
| Alle 2 bis 3 Monate | Staubfilter herausnehmen, absaugen oder abspülen | 5 Min. |
| Zweimal im Jahr | Innenraum, Lüfter und Kühler ausblasen | 20 Min. |
| Einmal im Jahr | Temperaturen mit den Notizen vom Neubau vergleichen | 15 Min. |
| Alle 4 bis 5 Jahre | Wärmeleitpaste der CPU erneuern, nur bei steigenden Temperaturen | 45 Min. |

Mit Haustieren, Teppich oder Rauchern im Raum verdoppelst du die Häufigkeit. Steht der PC auf dem Boden, hilft schon ein kleiner Sockel.

## Sicher reinigen {#sicher-reinigen}

<Flow steps={[
["Herunterfahren, Schalter am Netzteil auf 0, Stecker ziehen", "Danach einmal den Einschalter drücken, das entlädt Reste."],
["Nach draußen oder auf den Balkon", "Sonst verteilst du den Staub nur im Zimmer."],
["Lüfter festhalten", "Mit Finger oder Stift. Frei drehende Lüfter nehmen durch Druckluft Schaden."],
["Von innen nach außen blasen", "Kurze Stöße, Dose aufrecht halten. Kühler gegen die normale Luftrichtung."],
["Filter waschen", "Lauwarmes Wasser, vollständig trocknen lassen."],
["Glas und Gehäuse", "Feuchtes Mikrofasertuch, kein Reiniger auf die Platine."]
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Kein Staubsauger im Gehäuse</AlertTitle>

Die Düse lädt sich beim Saugen stark auf und kann Bauteile abreißen. Für Filter außerhalb des PCs ist er in Ordnung. Das Netzteil bläst du nur von außen durch, geöffnet wird es nie.

</AlertContent>
</Alert>

Ein Elektro-Gebläse kostet um die 40 Euro und ersetzt auf Dauer viele Dosen Druckluft.

## Paste erneuern {#paste-erneuern}

Nur, wenn die Temperatur bei gleicher Last um mehr als etwa 8 bis 10 Grad gestiegen ist und Staub nicht die Ursache war. Gute Paste hält viele Jahre.

1. PC zehn Minuten unter Last warm laufen lassen, dann ausschalten. Warme Paste löst sich leichter.
2. Kühler lösen und **leicht drehen**, bevor du ihn abhebst. Bei AM4 reißt sonst die CPU mit aus dem Sockel.
3. Alte Paste mit Isopropanol und fusselfreiem Tuch entfernen.
4. Neue Paste auftragen und Kühler über Kreuz festziehen.

<Figure step="waermeleitpaste" caption="So viel Paste genügt. Der Anpressdruck verteilt sie von allein." />

Die Einzelheiten zeigt [CPU-Kühler und Wärmeleitpaste](/bauen/zusammenbau/cpu-kuehler-montieren/).

<Checklist id="warten" title="Nach der Reinigung" items={["Alle Kabel sitzen noch", "Jeder Lüfter dreht frei, kein Kabel im Weg", "Filter trocken und wieder eingesetzt", "Temperatur im Leerlauf und unter Last notiert"]} />

Ist er danach immer noch zu warm, geht es weiter mit [PC wird zu heiß](/fehler/leistung-und-temperatur/pc-zu-heiss/).
