---
title: "PC wird zu heiß"
published: 2026-12-19
description: "Welche Temperaturen normal sind und was hilft."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/kuehlung/
  - /bauen/optimieren/undervolting/
  - /bauen/optimieren/reinigen-und-warten/
sources:
  - title: "AMD: Ryzen 7 9700X, technische Daten mit maximaler Betriebstemperatur"
    url: "https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9700X.html"
  - title: "TechSpot: Boardhersteller müssen Intels Standardeinstellungen übernehmen (Mai 2024)"
    url: "https://www.techspot.com/news/102917-motherboard-makers-must-implement-new-intel-defaults-may.html"
  - title: "Club386: Precision Boost Overdrive und Eco-Modus gemessen (März 2026)"
    url: "https://www.club386.com/amd-precision-boost-overdrive-pbo-guide/"
---

Das Overlay zeigt 90 Grad und mehr, die Lüfter drehen hörbar auf, und nach ein paar Minuten im Spiel sinkt die Bildrate. Oder der PC geht unter Last sogar aus. Ob das ein Problem ist, hängt weniger von der Zahl ab als davon, was danach passiert. Moderne Chips takten bewusst so hoch, wie Temperatur und Leistung es erlauben. Zu heiß sind sie erst, wenn sie dauerhaft an ihrer Grenze hängen und deshalb langsamer werden. Das heißt <GlossaryTooltip termKey="thermal-throttling">Thermal Throttling</GlossaryTooltip>.

<Facts items={[
["Erst messen", "15 Minuten Last", "mit einem Sensorprogramm"],
["Schneller Anstieg", "Kontakt zum Kühler", "fehlt oder ist schlecht"],
["Langsamer Anstieg", "Luft kommt nicht weg", "Gehäuse, Staub, Lüfter"],
["Schnelltest", "Seitenteil ab", "und noch einmal messen"]
]} />

## Was normal ist {#normale-werte}

Miss mit einem Programm wie HWiNFO nach etwa 15 Minuten Spiel oder Last. Die Bereiche sind grobe Richtwerte:

| | Leerlauf | Spiele | Genauer hinsehen |
| --- | --- | --- | --- |
| Prozessor | 30 bis 55 °C | 55 bis 80 °C | dauerhaft über 90 °C |
| Grafikkarte | 30 bis 55 °C | 60 bis 80 °C | dauerhaft über 85 °C |

Die zulässige Grenze hängt vom Modell ab und steht im Datenblatt. Ein Ryzen 7 9700X ist zum Beispiel bis 95 °C freigegeben, und Ryzen-Prozessoren auf AM5 erreichen diesen Wert unter voller Last auf allen Kernen planmäßig. In einem Stresstest ist das kein Alarm. In Spielen, die selten alle Kerne voll auslasten, ist es eher ungewöhnlich.

Jedes Grad Raumtemperatur kommt beim Chip an. Zehn Grad mehr im Zimmer im Sommer sind auch am Prozessor ungefähr zehn Grad mehr.

## Die Probe mit dem Seitenteil {#gehaeuse-als-ursache}

Bevor du einzelne Teile verdächtigst, trenn zwei Ursachen mit einer einzigen Messung. Nimm das Seitenteil ab und wiederhol dieselben 15 Minuten.

- **Fällt die Temperatur um mehr als etwa 5 Grad**, kommt zu wenig Luft durchs Gehäuse. Weiter bei [Luft im Gehäuse](#luft-im-gehaeuse).
- **Ändert sich kaum etwas**, liegt es am Kühler oder am Chip selbst. Weiter beim [Prozessor](#cpu-zu-heiss) oder bei der [Grafikkarte](#grafikkarte-zu-heiss), je nachdem, welches Teil heiß wird.

## Prozessor zu heiß {#cpu-zu-heiss}

Entscheidend ist, wie schnell die Temperatur steigt.

**Sprung auf 90 Grad in wenigen Sekunden,** manchmal schon im BIOS: Die Wärme kommt nicht vom Chip zum Kühler. Prüf in dieser Reihenfolge:

1. Ist die Schutzfolie am Kühlerboden abgezogen?
2. Sitzt der Kühler gleichmäßig fest, über Kreuz angezogen?
3. Ist genug Wärmeleitpaste drauf? Nach dem Abnehmen immer reinigen und neu auftragen.
4. Dreht der Lüfter, läuft die Pumpe? Bei einer Wasserkühlung ist ein Zeichen für eine stehende Pumpe, dass die Schläuche unterschiedlich warm sind und der Prozessor trotz kühlem Radiator überhitzt. Drehzahl der Pumpe im BIOS auslesen, bei Stillstand reklamieren.

Den richtigen Einbau zeigt [CPU-Kühler und Wärmeleitpaste](/bauen/zusammenbau/cpu-kuehler-montieren/).

**Langsamer Anstieg über Minuten:** Die Wärme kommt zum Kühler, aber nicht weg. Dann ist er verstaubt, zu klein für den Prozessor, oder er bekommt nur warme Luft. Bleiben die Lüfter auch bei 85 Grad leise, ist die Lüfterkurve zu zahm. Hebe sie im BIOS an, siehe [Lüfterkurven einstellen](/bauen/optimieren/luefterkurven/).

### Das BIOS heizt mit {#leistungsgrenzen}

Ein Prozessor wird so heiß, wie viel Leistung er umsetzen darf, und diese Grenze legt das Board fest, nicht der Prozessor allein. Viele Boards für Intels Sockel LGA1700 wurden mit sehr großzügigen Vorgaben ausgeliefert. Laut TechSpot stand die kurzfristige Grenze PL2 bei manchen auf 4.096 Watt, also praktisch offen, und Schutzfunktionen waren abgeschaltet. Intel verlangt seit Mai 2024, dass die Boards ab Werk ein Profil namens Intel Default Settings nutzen, das die Grenzen auf die Vorgaben von Intel zurückholt.

Wird ein Intel-Prozessor schon unter kurzer Last sehr heiß, sieh deshalb im BIOS nach, welches Profil für die Leistungsgrenzen aktiv ist, und stell es auf die Vorgabe von Intel. Ein BIOS-Update kann das Profil ebenfalls ändern. Bei AMD lassen sich die Grenzen über Precision Boost Overdrive anheben oder senken. Wie viel das ausmacht, hat Club386 an einem Ryzen 5 7600X gemessen: Im Eco-Modus mit 65 Watt sank die Leistungsaufnahme unter Volllast von 138 auf 88 Watt und die Temperatur von 95 auf 67 Grad. Die Leistung im Cinebench mit allen Kernen fiel dabei um etwa 7 Prozent. Mehr dazu unter [Undervolting](/bauen/optimieren/undervolting/).

## Grafikkarte zu heiß {#grafikkarte-zu-heiss}

Viele Karten lassen ihre Lüfter im Leerlauf stehen. Das ist Absicht, kein Defekt. Wird sie unter Last zu heiß, schau zuerst nach Staub zwischen den Lamellen und nach dem Platz darunter. Grafikkarten ziehen ihre Luft von unten, und die Lüfter brauchen dort einige Zentimeter frei.

Danach helfen eine steilere Lüfterkurve im Programm des Herstellers oder <GlossaryTooltip termKey="undervolting">Undervolting</GlossaryTooltip>. Dabei senkst du die Spannung, bis die Karte bei fast gleicher Leistung spürbar weniger Wärme erzeugt: [Undervolting](/bauen/optimieren/undervolting/).

## Luft im Gehäuse {#luft-im-gehaeuse}

Hat die Seitenteil-Probe gezeigt, dass Luft fehlt, ist die Reihenfolge einfach: erst Staubfilter und Lamellen reinigen, dann die Richtung der Lüfter prüfen, dann vorn einen Lüfter ergänzen. Warme Luft soll hinten und oben hinaus, kalte vorn und unten hinein. Wie stark allein die Front den Luftstrom verändert, zeigt das Modell:

<Model3d swap="case" air caption="Gleiche Teile, anderes Gehäuse: So stark verändert die Front den Luftstrom." />

Wie die Luft strömen sollte und wo welcher Lüfter hingehört, steht unter [Gehäuse vorbereiten](/bauen/zusammenbau/gehaeuse-vorbereiten/). Ist der PC über Jahre langsam wärmer geworden, ist fast immer Staub der Grund: [Reinigen und warten](/bauen/optimieren/reinigen-und-warten/).

<Example title="Der Schreibtisch war schuld">

Ein Rechner steht in einem Fach unter dem Schreibtisch, hinten und oben nur wenige Zentimeter Luft. Im Spiel erreicht die Grafikkarte 88 Grad, obwohl das Gehäuse eine offene Front hat.

Die warme Abluft staute sich im Fach und wurde vorn wieder angesaugt. Der PC heizte sich selbst. Aus dem Fach herausgezogen, lagen die Werte fünfzehn Grad niedriger. Auch das beste Gehäuse braucht rundherum Platz.

</Example>

<Myths items={[
["Über 80 Grad geht die Hardware kaputt", "falsch", "Aktuelle Prozessoren und Grafikkarten sind für Werte bis 95 Grad und teils darüber freigegeben und drosseln rechtzeitig."],
["Ein offenes Gehäuse ist immer kühler", "teils", "Kurzfristig oft. Auf Dauer fehlt der gerichtete Luftstrom, und der Staub hat freie Bahn."],
["Neue Paste löst jedes Temperaturproblem", "falsch", "Sie hilft nur, wenn der Kontakt das Problem war. Meist ist es der Luftweg."]
]} />
