---
title: "PC reinigen und warten"
published: 2026-12-20
description: "Staub, Filter und Wärmeleitpaste im Jahresrhythmus."
updated: 2026-12-21
related:
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
  - /bauen/zusammenbau/cpu-kuehler-montieren/
  - /fehler/leistung-und-temperatur/pc-zu-laut/
---

Seitenteil ab, Druckluftdose an, und die Lüfter drehen im Luftstrom hoch wie kleine Windräder, schneller, als ihr Motor sie je antreiben würde. Das sieht harmlos aus und ist der häufigste Fehler beim Reinigen. Ein Lüfter, der von außen angetrieben wird, arbeitet als Generator und erzeugt dabei Spannung, und die Drehzahl weit über dem Nennwert kann ihn beschädigen. Halt ihn mit einem Finger fest, dann ist die Reinigung in einer Viertelstunde erledigt.

## Warum ein PC mit der Zeit lauter wird {#warum-lauter}

Staub ist der Hauptgrund, warum ein PC nach zwei Jahren lauter ist als am ersten Tag, und er wirkt als Kreislauf:

<Flow title="Der Staubkreislauf" steps={[
["Staub setzt sich ab", "In den Filtern vor den Lüftern und zwischen den Lamellen der Kühler."],
["Der Luftstrom wird schwächer", "Durch zugesetzte Filter und Lamellen kommt bei gleicher Drehzahl weniger Luft."],
["Die Temperatur steigt", "Langsam, über Monate, sodass du es kaum merkst."],
["Die Lüfter drehen höher", "Die Lüfterkurve gleicht aus. Es wird lauter."],
["Mehr Luft zieht mehr Staub", "Und der Kreis beginnt von vorn, nur schneller."]
]} />

Nicht jeder Lärm ist Staub. Wird der PC plötzlich lauter, etwa direkt nach einem BIOS-Update, wurde vermutlich die Lüfterkurve zurückgesetzt. Schleift, brummt oder klackert ein Lüfter und ändert sich das Geräusch mit der Drehzahl, ist sein Lager verschlissen, dann hilft nur ein neuer Lüfter. Und sind die Temperaturen trotz sauberem Kühler hoch, nach fünf Jahren oder mehr, kann die Wärmeleitpaste ausgetrocknet sein.

## Wartungsplan {#wartungsplan}

| Wie oft | Was | Dauer |
| --- | --- | --- |
| Alle 2 bis 3 Monate | Staubfilter herausnehmen, absaugen oder abspülen | 5 Min. |
| Zweimal im Jahr | Innenraum, Lüfter und Kühler ausblasen | 20 Min. |
| Einmal im Jahr | Temperaturen mit den Notizen vom Neubau vergleichen | 15 Min. |
| Nur bei steigenden Temperaturen | Wärmeleitpaste der CPU erneuern | 45 Min. |

Mit Haustieren, Teppich oder Rauchern im Raum verdoppelst du die Häufigkeit. Steht der PC auf dem Boden, zieht er staubigere Luft, und auf Teppich wird der Netzteilfilter schnell dicht. Auf dem Tisch oder schon auf einem kleinen Sockel ist es besser.

Der jährliche Vergleich ist der wichtigste Punkt der Liste. Die Werte aus dem [Stabilitätstest](/bauen/erster-start/stabilitaetstest/) nach dem Bau sind deine Messlatte. Liegt dieselbe Last heute deutlich wärmer, weißt du, dass es Zeit ist.

## Sicher reinigen {#sicher-reinigen}

<Flow steps={[
["Herunterfahren, Schalter am Netzteil auf 0, Stecker ziehen", "Danach einmal den Einschalter drücken, das entlädt Reste."],
["Nach draußen oder auf den Balkon", "Sonst verteilst du den Staub nur im Zimmer."],
["Lüfter festhalten", "Mit Finger oder Stift, auch bei der Grafikkarte."],
["Von innen nach außen blasen", "Kurze Stöße, Dose aufrecht halten. Kühler gegen die normale Luftrichtung."],
["Filter waschen", "Lauwarmes Wasser, vollständig trocknen lassen."],
["Glas und Gehäuse außen", "Feuchtes Mikrofasertuch. Innen nur trocken arbeiten, für Kontakte höchstens Isopropanol."]
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Kein Staubsauger im Gehäuse</AlertTitle>

Die Düse lädt sich beim Saugen stark auf und kann kleine Bauteile abreißen. Für Filter außerhalb des PCs ist er in Ordnung. Das Netzteil bläst du nur von außen durch, geöffnet wird es nie.

</AlertContent>
</Alert>

Ein Kompressor ist nur mit Wasserabscheider und niedrigem Druck eine Alternative, sonst bläst du Kondenswasser und Öl auf die Platinen. Auf Dauer günstiger als viele Dosen ist ein elektrisches Gebläse.

Bei einer AiO-Wasserkühlung bläst du den Radiator aus wie jeden Kühler. Der Kreislauf selbst ist wartungsfrei und wird nicht geöffnet. Die Grafikkarte reinigst du von außen durch die Lüfter und seitlich durch die Rippen. Zerlegen ist nur nötig, wenn sie nach Jahren deutlich heißer geworden ist.

## Paste erneuern {#paste-erneuern}

Nur, wenn die Temperatur bei gleicher Last um mehr als etwa 8 bis 10 Grad gestiegen ist und Staub nicht die Ursache war. Gute Paste hält viele Jahre.

1. PC zehn Minuten unter Last warm laufen lassen, dann ausschalten. Warme Paste löst sich leichter.
2. Kühler lösen und **leicht drehen**, bevor du ihn abhebst. Bei AM4 reißt sonst die CPU mit aus dem Sockel.
3. Alte Paste mit Isopropanol und fusselfreiem Tuch von Deckel und Kühlerboden entfernen.
4. Neue Paste auftragen und Kühler über Kreuz festziehen.

Die Einzelheiten zeigt [CPU-Kühler und Wärmeleitpaste](/bauen/zusammenbau/cpu-kuehler-montieren/#waermeleitpaste-auftragen).

<Checklist id="warten" title="Nach der Reinigung" items={["Alle Kabel sitzen noch", "Jeder Lüfter dreht frei, kein Kabel im Weg", "Filter trocken und wieder eingesetzt", "Temperatur im Leerlauf und unter Last notiert"]} />

Ist er danach immer noch zu warm, geht es weiter mit [PC wird zu heiß](/fehler/leistung-und-temperatur/pc-zu-heiss/).
