---
title: "Netzteil"
description: "Leistung, Effizienz und Schutzschaltungen des am meisten unterschätzten Teils."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /bauen/zusammenbau/netzteil-einbauen/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
sources:
  - title: "Corsair: ATX 3.0 und ATX 3.1 im Vergleich"
    url: "https://corsair.com/explorer/diy-builder/power-supply-units/atx-30-vs-atx-31-whats-the-difference"
  - title: "Tom's Hardware: Was die Stufen von 80 PLUS bedeuten"
    url: "https://www.tomshardware.com/news/what-80-plus-levels-mean,36721.html"
---

<Model3d part="netzteil" caption="Modulares ATX-Netzteil. Vorne die Anschlüsse für die Kabel, hinten Schalter und Kaltgerätebuchse." />

## Aufgabe des Netzteils {#aufgabe-des-netzteils}

Aus der Steckdose kommen 230 Volt Wechselspannung. Der PC braucht Gleichspannung, hauptsächlich 12 Volt, dazu etwas 5 und 3,3 Volt. Das Netzteil wandelt um und hält die Spannung ruhig, auch wenn die Grafikkarte von einer Millisekunde auf die nächste das Doppelte verlangt.

Wie viel Watt auf dem Etikett steht, sagt, was es dauerhaft **liefern kann**. Verbraucht wird immer nur, was die Teile abrufen. Ein 850-Watt-Netzteil zieht im Leerlauf nicht mehr als ein gutes mit 550 Watt.

<Calc kind="netzteil" />

<Scale title="Auslastung: wo sich ein Netzteil wohlfühlt" unit=" %" max={100} note="Die Auslastung ist die aktuelle Leistung geteilt durch die Nennleistung." zones={[
[20, "Leerlauf: Wirkungsgrad etwas niedriger, unkritisch", "ok"],
[60, "bester Wirkungsgrad, Lüfter leise oder aus", "good"],
[85, "in Ordnung für Lastspitzen", "ok"],
[100, "Dauerbetrieb hier ist laut und lässt keine Reserve", "warn"]
]} marks={[[10, "Typischer PC im Leerlauf"], [55, "Spiele-PC unter Last an passendem Netzteil"]]} />

## Effizienz und 80 PLUS {#effizienz-und-80-plus}

Beim Umwandeln geht etwas als Wärme verloren. Das Siegel <GlossaryTooltip termKey="80-plus">80 PLUS</GlossaryTooltip> sagt, wie wenig.

<Bars title="Wirkungsgrad bei halber Last, 230 Volt" unit=" %" max={100} rows={[["Bronze", 88], ["Silver", 90], ["Gold", 92], ["Platinum", 94], ["Titanium", 96]]} note="Mindestwerte der Prüfung für interne Netzteile an 230 Volt." />

Zwischen Bronze und Gold liegen bei 400 Watt Last rund 20 Watt. Bei zwei Stunden am Tag sind das etwa 14 kWh im Jahr, also gut 5 Euro. Gold lohnt sich trotzdem oft, weil diese Geräte meist auch leiser und besser gebaut sind. Das Siegel selbst prüft weder Verarbeitung noch Schutzschaltungen.

## ATX 3 und der neue Grafikkartenstecker {#atx-3-und-der-neue-grafikkartenstecker}

Grafikkarten ziehen für Bruchteile einer Sekunde deutlich mehr Strom als im Schnitt. Netzteile nach dem Standard ATX 3.0 oder neuer müssen solche Spitzen bis zum Doppelten ihrer Nennleistung kurz aushalten. Ältere Modelle schalten in solchen Momenten manchmal ab, obwohl die Wattzahl rechnerisch reicht. Den Hintergrund zeigt [TDP und Verbrauch](/grundlagen/leistung/tdp-und-verbrauch/).

Mit dem Standard kam ein neuer Stecker. Der 12V-2x6 ist die überarbeitete Form des älteren 12VHPWR. Er überträgt bis zu 600 Watt über ein einziges schmales Kabel. Er muss vollständig eingerastet sein, und das Kabel darf direkt am Stecker nicht scharf abknicken. Hat dein Netzteil den Anschluss, nimm das beiliegende Kabel statt eines Adapters.

<Myths items={[
["Ein 850-Watt-Netzteil verbraucht mehr Strom als eines mit 550 Watt", "falsch", "Ein Netzteil zieht nur, was der PC gerade braucht. Die Zahl nennt die Obergrenze, nicht den Verbrauch."],
["80 PLUS Gold heißt hohe Qualität", "teils", "Das Siegel misst nur den Wirkungsgrad. Über Schutzschaltungen, Lautstärke und Haltbarkeit sagt es nichts."],
["Ein altes Netzteil kann ich immer weiterverwenden", "teils", "Bis etwa acht Jahre und bei passender Leistung oft ja. Prüf die Stecker für die Grafikkarte und denk daran, dass Kondensatoren altern."],
["Das Netzteil kann andere Teile mit in den Tod reißen", "stimmt", "Bei Billiggeräten ohne Schutzschaltungen kommt das vor. Deshalb spart man hier zuletzt."]
]} />

## Schutzschaltungen {#schutzschaltungen}

Sie schalten ab, bevor etwas kaputtgeht:

| Kürzel | Schützt vor |
| --- | --- |
| OCP | zu viel Strom auf einer Schiene |
| OVP, UVP | zu hoher oder zu niedriger Spannung |
| OPP | Überlast insgesamt |
| SCP | Kurzschluss |
| OTP | Überhitzung |

Fehlen im Datenblatt mehrere davon, such ein anderes Modell. Geht dein PC unter Last schlagartig aus, hat oft genau so ein Schutz ausgelöst. Mehr dazu unter [Abstürze unter Last](/fehler/abstuerze/absturz-unter-last/). Wie die Schutzschaltungen auslösen, was Lastspitzen mit ATX 3.1 zu tun haben und was gute Tests messen, steht in der Vertiefung [Netzteil im Detail](/grundlagen/komponenten/netzteil-im-detail/).

<Alert variant="error">
<AlertContent>
<AlertTitle>Nie öffnen</AlertTitle>

Im Netzteil stecken Kondensatoren, die auch ohne Stecker noch gefährliche Spannung halten. Ein defektes Gerät wird ersetzt, nicht repariert.

</AlertContent>
</Alert>

## Modular oder fest verkabelt {#modular-oder-fest-verkabelt}

Bei einem <GlossaryTooltip termKey="modular">modularen</GlossaryTooltip> Netzteil steckst du nur die Kabel an, die du brauchst. Das hilft in kleinen Gehäusen und beim [Kabelmanagement](/bauen/zusammenbau/kabelmanagement/). Technisch ist es nicht besser. Halbmodular ist ein guter Mittelweg: Die immer nötigen Kabel sind fest, der Rest steckbar.

Wichtig: Die Kabel sind zwischen Herstellern und oft sogar zwischen Baureihen **nicht austauschbar**, obwohl die Stecker passen.

Wie viel Watt du brauchst und woran du ein gutes Modell erkennst, steht unter [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/).
