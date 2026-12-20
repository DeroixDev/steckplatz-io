---
title: "Undervolting"
description: "Weniger Spannung, weniger Wärme, fast gleiche Leistung."
updated: 2026-12-20
related:
  - /bauen/optimieren/luefterkurven/
  - /grundlagen/leistung/tdp-und-verbrauch/
  - /bauen/erster-start/stabilitaetstest/
---

## Warum es funktioniert {#warum-es-funktioniert}

Kein Chip gleicht dem anderen. Damit auch der schwächste stabil läuft, bekommen alle etwas mehr Spannung als nötig. Diese Reserve kannst du deinem Exemplar wieder abnehmen. Weil die Leistungsaufnahme ungefähr mit dem **Quadrat** der Spannung steigt, bringt schon wenig viel:

<Diagram name="spannung" />

Das Ergebnis: weniger Wärme, langsamere Lüfter, geringere Stromrechnung. Oft wird die Karte sogar etwas schneller, weil sie seltener an ihre Leistungsgrenze stößt.

<Bars title="Typische Größenordnung bei einer Grafikkarte" unit=" %" max={100} rows={[["Leistungsaufnahme", 80, "15 bis 25 Prozent weniger"], ["FPS", 98, "0 bis 3 Prozent weniger"]]} note="Werkseinstellung gleich 100 Prozent. Erfahrungswerte, jeder Chip verhält sich anders." />

## GPU undervolten {#gpu-undervolten}

<Decide question="Welche Karte hast du?" options={[
["Nvidia GeForce", "MSI Afterburner, Kurveneditor", "Mit Strg + F öffnen. Punkt bei etwa 925 mV wählen, auf den gewünschten Takt ziehen, alles rechts davon glattziehen und übernehmen."],
["AMD Radeon", "AMD Software, Leistung, Tuning", "Benutzerdefiniert wählen und den Spannungsversatz in Schritten von 20 mV senken. Danach das Leistungslimit anpassen."],
["Intel Arc", "Intel Graphics Software", "Spannungs- und Leistungslimit lassen sich dort begrenzen. Der Spielraum ist kleiner."]
]} />

Am einfachsten ist ein **Leistungslimit von 80 Prozent**. Das ist kein echtes Undervolting, aber ein einziger Regler, ganz ohne Absturzgefahr, und bringt den größten Teil des Effekts.

## CPU undervolten {#cpu-undervolten}

**AMD Ryzen:** Im BIOS unter Precision Boost Overdrive den **Curve Optimizer** auf "All Cores" und "Negative" stellen. Beginne bei 10, viele Exemplare schaffen 20 oder mehr. Alternativ begrenzt der Eco-Modus die Leistungsaufnahme mit einem Klick.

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
