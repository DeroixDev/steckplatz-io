---
title: "Netzteil"
description: "Leistung, Effizienz und Schutzschaltungen des am meisten unterschätzten Teils."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /bauen/zusammenbau/netzteil-einbauen/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
---

<Model3d part="netzteil" caption="Modulares ATX-Netzteil. Vorne die Anschlüsse für die Kabel, hinten Schalter und Kaltgerätebuchse." />

## Aufgabe des Netzteils {#aufgabe-des-netzteils}

Aus der Steckdose kommen 230 Volt Wechselspannung. Der PC braucht Gleichspannung, hauptsächlich 12 Volt, dazu etwas 5 und 3,3 Volt. Das Netzteil wandelt um und hält die Spannung ruhig, auch wenn die Grafikkarte von einer Millisekunde auf die nächste das Doppelte verlangt.

Wie viel Watt auf dem Etikett steht, sagt, was es dauerhaft **liefern kann**. Verbraucht wird immer nur, was die Teile abrufen. Ein 850-Watt-Netzteil zieht im Leerlauf nicht mehr als ein gutes mit 550 Watt.

<Calc kind="netzteil" />

## Effizienz und 80 PLUS {#effizienz-und-80-plus}

Beim Umwandeln geht etwas als Wärme verloren. Das Siegel <GlossaryTooltip termKey="80-plus">80 PLUS</GlossaryTooltip> sagt, wie wenig.

<Bars title="Wirkungsgrad bei halber Last, 230 Volt" unit=" %" max={100} rows={[["Bronze", 88], ["Silver", 90], ["Gold", 92], ["Platinum", 94], ["Titanium", 96]]} note="Mindestwerte der Prüfung für interne Netzteile an 230 Volt." />

Zwischen Bronze und Gold liegen bei 400 Watt Last rund 20 Watt. Bei zwei Stunden am Tag sind das etwa 14 kWh im Jahr, also gut 5 Euro. Gold lohnt sich trotzdem oft, weil diese Geräte meist auch leiser und besser gebaut sind. Das Siegel selbst prüft weder Verarbeitung noch Schutzschaltungen.

## Schutzschaltungen {#schutzschaltungen}

Sie schalten ab, bevor etwas kaputtgeht:

| Kürzel | Schützt vor |
| --- | --- |
| OCP | zu viel Strom auf einer Schiene |
| OVP, UVP | zu hoher oder zu niedriger Spannung |
| OPP | Überlast insgesamt |
| SCP | Kurzschluss |
| OTP | Überhitzung |

Fehlen im Datenblatt mehrere davon, such ein anderes Modell. Geht dein PC unter Last schlagartig aus, hat oft genau so ein Schutz ausgelöst. Mehr dazu unter [Abstürze unter Last](/fehler/abstuerze/absturz-unter-last/).

<Alert variant="error">
<AlertContent>
<AlertTitle>Nie öffnen</AlertTitle>

Im Netzteil stecken Kondensatoren, die auch ohne Stecker noch gefährliche Spannung halten. Ein defektes Gerät wird ersetzt, nicht repariert.

</AlertContent>
</Alert>

## Modular oder fest verkabelt {#modular-oder-fest-verkabelt}

Bei einem <GlossaryTooltip termKey="modular">modularen</GlossaryTooltip> Netzteil steckst du nur die Kabel an, die du brauchst. Das hilft in kleinen Gehäusen und beim [Kabelmanagement](/bauen/zusammenbau/kabelmanagement/). Technisch ist es nicht besser. Halbmodular ist ein guter Mittelweg: Die immer nötigen Kabel sind fest, der Rest steckbar.

Wichtig: Die Kabel sind zwischen Herstellern und oft sogar zwischen Baureihen **nicht austauschbar**, obwohl die Stecker passen.
