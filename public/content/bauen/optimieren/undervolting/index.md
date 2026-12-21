---
title: "Undervolting"
published: 2026-12-20
description: "Weniger Spannung, weniger Wärme, fast gleiche Leistung."
updated: 2026-12-21
related:
  - /bauen/optimieren/luefterkurven/
  - /grundlagen/leistung/tdp-und-verbrauch/
  - /bauen/erster-start/stabilitaetstest/
sources:
  - title: "AMD: EXPO und Hinweis zur Garantie beim Übertakten"
    url: "https://www.amd.com/en/products/processors/technologies/expo.html"
  - title: "Wikipedia: Processor power dissipation"
    url: "https://en.wikipedia.org/wiki/Processor_power_dissipation"
---

Zehn Prozent weniger Spannung bei gleichem Takt senken die Leistungsaufnahme eines Chips um knapp ein Fünftel. Das ist kein Trick aus einem Forum, sondern Physik, und es ist der Grund, warum Undervolting die günstigste Art ist, einen PC leiser und kühler zu machen. Es kostet nichts außer einem Nachmittag mit Testen.

## Warum es funktioniert {#warum-es-funktioniert}

Drei Zusammenhänge greifen ineinander.

**Jeder Chip hat Reserve.** Kein Chip gleicht dem anderen. Damit auch das schwächste Exemplar einer Serie in jeder Lage stabil läuft, bekommen alle etwas mehr Spannung, als die meisten brauchen. Diese Reserve kannst du deinem Exemplar wieder abnehmen.

**Die Spannung zählt doppelt.** Der Teil der Leistung, der beim Schalten der Transistoren entsteht, wächst ungefähr mit dem Takt und mit dem **Quadrat** der Spannung. Bei gleichem Takt und 90 Prozent der Spannung bleiben 0,9 mal 0,9, also 81 Prozent dieser Leistung übrig. Dazu kommt ein Nebeneffekt: Die Leckströme in den Transistoren wachsen mit der Temperatur. Ein kühlerer Chip verliert also auch dort weniger.

**Der Boost nutzt den Spielraum.** Grafikkarten und Prozessoren takten heute selbst hoch, bis sie an eine Grenze für Leistung oder Temperatur stoßen. Braucht der Chip pro Takt weniger Strom, erreicht er diese Grenze später. Deshalb wird eine Karte nach dem Undervolting oft nicht langsamer, sondern sogar ein wenig schneller.

<Diagram name="spannung" />

Spiel mit dem Regler: Der Takt bleibt gleich, die Leistungsaufnahme fällt, bis du in den Bereich kommst, in dem es meist instabil wird. Wo genau diese Grenze bei deinem Chip liegt, zeigt nur der Test.

Weniger Spannung schadet dem Chip nicht, im Gegenteil, weniger Spannung und weniger Wärme schonen ihn. Geht es zu weit, rechnet er falsch, und ein Spiel oder der PC stürzt ab. Nach einem Neustart ist alles wie vorher.

## Undervolting oder Leistungslimit {#undervolting-oder-leistungslimit}

Es gibt einen einfacheren Weg, der fast dasselbe erreicht, und du solltest ihn kennen, bevor du an die Kurve gehst.

<Compare sides={[
["Leistungslimit, etwa 80 Prozent", ["Ein einziger Regler in der Software der Karte", "Keine Absturzgefahr", "Bringt den größten Teil des Effekts"], ["Die Karte nimmt sich unter Volllast weniger Takt, dadurch fehlen ein paar Prozent Leistung"]],
["Echtes Undervolting", ["Gleicher Takt bei weniger Spannung", "Leistung bleibt gleich oder steigt leicht", "Wirkt auch bei Teillast"], ["Braucht Testen, Schritt für Schritt", "Jeder Chip verträgt andere Werte, Forenwerte sind nur ein Startpunkt"]]
]} />

Willst du in zehn Minuten fertig sein, nimm das Leistungslimit. Willst du das Maximum, lies weiter.

## GPU undervolten {#gpu-undervolten}

<Decide question="Welche Karte hast du?" options={[
["Nvidia GeForce", "MSI Afterburner, Kurveneditor", "Der Weg steht direkt unter dieser Auswahl Schritt für Schritt."],
["AMD Radeon", "AMD Software, Leistung, Tuning", "Benutzerdefiniert wählen und den Spannungsversatz in Schritten von 20 mV senken. Danach das Leistungslimit anpassen. Getestet wird genauso wie bei Nvidia."],
["Intel Arc", "Intel Graphics Software", "Spannungs- und Leistungslimit lassen sich dort begrenzen. Der Spielraum ist kleiner."]
]} />

Bei Nvidia setzt du nicht einen Versatz, sondern zeichnest die Spannungskurve neu: Ab einem bestimmten Spannungspunkt soll die Karte nicht mehr höher takten.

<Flow title="Undervolting mit dem Kurveneditor" steps={[
["Ausgangswerte notieren", "Ein Spiel zehn Minuten laufen lassen und in HWiNFO oder Afterburner ablesen: Takt, Spannung, Leistungsaufnahme, Temperatur. Das ist dein Vergleich."],
["Kurveneditor öffnen", "In Afterburner mit Strg und F."],
["Einen Spannungspunkt wählen", "Etwa 925 mV ist ein üblicher Start. Zieh diesen Punkt auf den Takt, den die Karte vorher im Spiel gehalten hat."],
["Rechts davon glattziehen", "Alle Punkte mit höherer Spannung auf dieselbe Höhe oder darunter. Übernehmen."],
["Testen", "20 Minuten Last, ein Spiel mit Raytracing oder 3DMark in Schleife. Prüfpunkt: Die Spannung geht nicht über deinen Punkt, der Takt bleibt flach."],
["Weiter oder zurück", "Läuft es stabil, den Punkt eine Stufe tiefer setzen und neu testen. Stürzt es ab, zwei Stufen zurück."],
["Profil speichern", "Erst wenn du zufrieden bist, beim Windows-Start automatisch laden lassen."]
]} />

Typische Anzeichen, dass du zu weit gegangen bist: Das Spiel stürzt ab, Bildfehler tauchen auf, der Treiber startet sich mit kurzem Schwarzbild neu, oder der PC startet neu. Dann eine Stufe zurück. Und weil das Profil in einem Programm liegt, wirkt es nur, solange das Programm beim Start geladen wird.

## CPU undervolten {#cpu-undervolten}

**AMD Ryzen:** Im BIOS unter Precision Boost Overdrive den **Curve Optimizer** auf „All Cores“ und „Negative“ stellen. Beginne bei 10, viele Exemplare schaffen 20 oder mehr. Wie du von dort aus Werte je Kern findest und warum zu viel Absenkung oft erst bei wenig Last auffällt, steht in der Vertiefung [Curve Optimizer je Kern](/bauen/optimieren/curve-optimizer/). Wer gar nicht testen will, nimmt den Eco-Modus. Er begrenzt die Leistungsaufnahme mit einem Klick, ähnlich wie das Leistungslimit bei der Grafikkarte.

**Intel Core Ultra:** Ein Spannungsversatz im BIOS, je nach Board in kleinen Schritten. Nicht jedes Board bietet das an.

Den größten Effekt hat Undervolting bei Grafikkarten und Prozessoren mit hoher Leistungsaufnahme und in kleinen Gehäusen. Bei einem sparsamen Office-Prozessor lohnt der Aufwand kaum.

## Stabilität prüfen {#stabilitaet-pruefen}

<Flow steps={[
["Einen Wert ändern", "Nie CPU und Grafikkarte gleichzeitig. Sonst weißt du beim Absturz nicht, wer es war."],
["20 Minuten Last", "3DMark in Schleife oder ein aufwendiges Spiel mit Raytracing."],
["Stabil? Einen Schritt weiter", "Abgestürzt? Zwei Schritte zurück."],
["Eine Woche normal benutzen", "CPUs stürzen mit zu wenig Spannung oft im Leerlauf ab, nicht unter Last."],
["Werte notieren", "Was du eingestellt hast, wo es instabil wurde, was du behalten hast."]
]} />

Das Werkzeug dafür steht unter [Stabilität und Temperaturen testen](/bauen/erster-start/stabilitaetstest/). Behalt im Kopf, dass du undervoltet hast. Stürzt Wochen später ein Spiel ab, setz es zuerst zurück, bevor du [anderswo suchst](/fehler/abstuerze/spiele-stuerzen-ab/).

<Alert variant="info">
<AlertContent>
<AlertTitle>Garantie</AlertTitle>

AMD schreibt ausdrücklich, dass Übertakten und Undervolting außerhalb der veröffentlichten Spezifikation die Garantie von AMD erlöschen lassen, auch wenn du dafür Software von AMD nutzt. Andere Hersteller handhaben es unterschiedlich. Lies die Bedingungen, bevor du anfängst.

</AlertContent>
</Alert>

<Example title="Ein Staubsauger weniger">

Eine Grafikkarte der Oberklasse läuft im Spiel heiß, die Lüfter drehen so hoch, dass man sie durch das ganze Zimmer hört. Mit einer von Hand gesetzten Spannungskurve und unveränderter Bildrate sinkt die Leistungsaufnahme deutlich.

Die Temperatur fällt, die Lüfter drehen spürbar langsamer, und das Rauschen ist weg. Der Aufwand: ein Nachmittag. Neue Teile hätten dasselbe Ziel mit deutlich mehr Geld erreicht.

</Example>
