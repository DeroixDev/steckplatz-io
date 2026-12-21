---
title: "Undervolting"
description: "Weniger Spannung, weniger Wärme, fast gleiche Leistung."
updated: 2026-12-21
related:
  - /bauen/optimieren/luefterkurven/
  - /grundlagen/leistung/tdp-und-verbrauch/
  - /bauen/erster-start/stabilitaetstest/
sources:
  - title: "AMD: EXPO und Hinweis zur Garantie beim Übertakten"
    url: "https://www.amd.com/en/products/processors/technologies/expo.html"
---

## Warum es funktioniert {#warum-es-funktioniert}

<Facts items={[
["Dauer", "1 bis 2 Stunden", "mit Testen"],
["Gewinn", "Kühler und leiser", "bei gleicher Leistung"],
["Risiko", "Abstürze beim Testen", "keine Schäden"],
["Rückweg", "Ein Klick", "Standardwerte laden"]
]} />

Kein Chip gleicht dem anderen. Damit auch der schwächste stabil läuft, bekommen alle etwas mehr Spannung als nötig. Diese Reserve kannst du deinem Exemplar wieder abnehmen. Weil die Leistungsaufnahme ungefähr mit dem **Quadrat** der Spannung steigt, bringt schon wenig viel:

<Diagram name="spannung" />

Das Ergebnis: weniger Wärme, langsamere Lüfter, geringere Stromrechnung. Oft wird die Karte sogar etwas schneller, weil sie seltener an ihre Leistungsgrenze stößt.

<Bars title="Typische Größenordnung bei einer Grafikkarte" unit=" %" max={100} rows={[["Leistungsaufnahme", 80, "15 bis 25 Prozent weniger"], ["FPS", 98, "0 bis 3 Prozent weniger"]]} note="Werkseinstellung gleich 100 Prozent. Erfahrungswerte, jeder Chip verhält sich anders." />

<Myths items={[
["Weniger Spannung schadet dem Chip", "falsch", "Es ist umgekehrt: Weniger Spannung und weniger Wärme schonen ihn. Im schlimmsten Fall rechnet er falsch und der PC stürzt ab."],
["Undervolting kostet Leistung", "teils", "Richtig gemacht nicht. Oft steigt sie sogar, weil der Chip nicht mehr an sein Temperaturlimit stößt. Ein reines Leistungslimit kostet dagegen ein paar Prozent."],
["Jede Karte verträgt dieselben Werte", "falsch", "Jeder Chip ist ein Einzelstück. Werte aus Foren sind ein Startpunkt, deine Grenze findest du nur durch Testen."],
["Die Garantie ist danach weg", "teils", "Bei AMD formal ja: Auch Undervolting außerhalb der Spezifikation lässt die Garantie erlöschen, selbst wenn du dafür Software von AMD nutzt. Andere Hersteller handhaben es unterschiedlich. Lies die Bedingungen, bevor du anfängst."]
]} />

## GPU undervolten {#gpu-undervolten}

<Decide question="Welche Karte hast du?" options={[
["Nvidia GeForce", "MSI Afterburner, Kurveneditor", "Mit Strg + F öffnen. Punkt bei etwa 925 mV wählen, auf den gewünschten Takt ziehen, alles rechts davon glattziehen und übernehmen."],
["AMD Radeon", "AMD Software, Leistung, Tuning", "Benutzerdefiniert wählen und den Spannungsversatz in Schritten von 20 mV senken. Danach das Leistungslimit anpassen."],
["Intel Arc", "Intel Graphics Software", "Spannungs- und Leistungslimit lassen sich dort begrenzen. Der Spielraum ist kleiner."]
]} />

Am einfachsten ist ein **Leistungslimit von 80 Prozent**. Das ist kein echtes Undervolting, aber ein einziger Regler, ganz ohne Absturzgefahr, und bringt den größten Teil des Effekts.

## CPU undervolten {#cpu-undervolten}

**AMD Ryzen:** Im BIOS unter Precision Boost Overdrive den **Curve Optimizer** auf "All Cores" und "Negative" stellen. Beginne bei 10, viele Exemplare schaffen 20 oder mehr. Alternativ begrenzt der Eco-Modus die Leistungsaufnahme mit einem Klick. Wie du Werte je Kern findest und warum zu viel Absenkung oft erst bei wenig Last auffällt, steht in der Vertiefung [Curve Optimizer je Kern](/bauen/optimieren/curve-optimizer/).

**Intel Core Ultra:** Ein Spannungsversatz im BIOS, je nach Board in kleinen Schritten von 25 mV. Nicht jedes Board bietet das an.

## Stabilität prüfen {#stabilitaet-pruefen}

Der Takt stimmt, aber die Spannung reicht nicht: Dann stürzt der PC ab. Das schadet der Hardware nicht, nach einem Neustart ist alles wie vorher.

<Flow steps={[
["Einen Wert ändern", "Nie CPU und Grafikkarte gleichzeitig."],
["20 Minuten Last", "3DMark in Schleife oder ein aufwendiges Spiel mit Raytracing."],
["Stabil? Einen Schritt weiter", "Abgestürzt? Zwei Schritte zurück."],
["Eine Woche normal benutzen", "CPUs stürzen mit zu wenig Spannung oft im Leerlauf ab, nicht unter Last."],
["Profil speichern", "Erst jetzt beim Windows-Start automatisch laden lassen."]
]} />

Das Werkzeug dafür steht unter [Stabilität und Temperaturen testen](/bauen/erster-start/stabilitaetstest/). Vergiss das Undervolting nicht, wenn Wochen später ein Spiel abstürzt: Setz es zuerst zurück, bevor du [anderswo suchst](/fehler/abstuerze/spiele-stuerzen-ab/).

<Example title="Zwanzig Grad und ein Staubsauger weniger">

Eine Grafikkarte der Oberklasse läuft im Spiel bei 83 Grad, die Lüfter drehen mit über 2.000 Umdrehungen. Mit einer von Hand gesetzten Spannungskurve und unveränderter Bildrate sinkt die Leistungsaufnahme um rund 70 Watt.

Die Temperatur fiel auf unter 70 Grad, die Lüfter auf 1.300 Umdrehungen. Der Aufwand: ein Nachmittag. Das ist die mit Abstand günstigste Art, einen PC leiser zu machen.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Woran merke ich, dass ich zu weit gegangen bin?", "Absturz des Spiels, Bildfehler, ein Treiber, der sich neu startet, oder ein Neustart des PCs. Dann eine Stufe zurück."],
["Bleiben die Einstellungen nach einem Neustart erhalten?", "Im BIOS ja. In Programmen für die Grafikkarte musst du das Profil speichern und beim Start laden lassen."],
["Lohnt sich das auch bei sparsamen Teilen?", "Weniger. Den größten Effekt hat es bei Grafikkarten und Prozessoren mit hoher Leistungsaufnahme und in kleinen Gehäusen."]
]} />
