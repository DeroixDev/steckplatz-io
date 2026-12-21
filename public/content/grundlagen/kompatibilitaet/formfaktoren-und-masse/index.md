---
title: "Formfaktoren und Einbaumaße"
published: 2026-12-20
description: "ATX, Micro-ATX, Mini-ITX und die drei Maße, die fast jeder vergisst."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/gehaeuse-kaufen/
  - /bauen/zusammenbau/gehaeuse-vorbereiten/
  - /kaufen/beispiel-builds/mini-itx/
sources:
  - title: "MSI: ATX, Micro-ATX und Mini-ITX im Vergleich"
    url: "https://www.msi.com/blog/atx-vs-micro-atx-vs-mini-itx-which-motherboard-size-should-you-choose"
---

Ein Turmkühler mit 160 mm Höhe soll in ein Gehäuse, das laut Datenblatt 160 mm erlaubt. Passt genau, sollte man meinen. Das Seitenteil lässt sich nur mit Druck schließen, die Glasscheibe steht unter Spannung. Angaben in Datenblättern sind Höchstwerte ohne Toleranz.

<Rule text="Plan bei der Kühlerhöhe 3 bis 5 mm Luft ein, bei der Kartenlänge mindestens 10 mm." by="Faustregel" />

## Kühlerhöhe, Kartenlänge, Netzteillänge {#kuehlerhoehe-kartenlaenge-netzteillaenge}

An diesen Maßen scheitern die meisten Builds. Trag deine Werte in den [PC-Planer](/planer/) ein, er vergleicht Kartenlänge und Kühlerhöhe und warnt, wenn es knapp wird.

| Maß | Typisch | Stolperfalle |
| --- | --- | --- |
| Kartenlänge | 200 bis 360 mm | Frontlüfter kosten 25 mm, ein Radiator vorn rund 55 mm |
| Kartendicke | 2 bis 3,5 Slots | Ein Slot sind rund 20 mm. Die Karte verdeckt den Slot darunter |
| Kartenhöhe | 110 bis 150 mm | Stecker und Kabelbogen brauchen bis zur Scheibe noch Platz |
| Kühlerhöhe | 45 bis 168 mm | Vorderer Lüfter kann auf hohem RAM sitzen und höher rücken |
| Netzteillänge | 140 bis 180 mm | Dahinter brauchen die Kabel noch Platz, bei nicht modularen Netzteilen mehr |

Im vorhandenen Gehäuse misst du die Kühlerhöhe von der Oberfläche des Prozessors bis zum Seitenteil. Die Kartenlänge misst du vom Slotblech bis zum ersten Hindernis vorn, also Lüfter, Radiator oder Laufwerkskäfig.

## Mainboard-Formate {#mainboard-formate}

Das Format legt Größe, Schraublöcher und die Zahl der Steckplätze fest. Kleinere Boards passen fast immer in größere Gehäuse, weil die Schraublöcher genormt sind. Umgekehrt nicht. E-ATX ist nicht einheitlich breit, dort zählt das Maß im Datenblatt.

<Diagram name="formate" />

Leistung kostet ein kleines Format nicht. <GlossaryTooltip termKey="mini-itx">Mini-ITX</GlossaryTooltip> ist aber teurer, hat meist nur zwei RAM-Slots und einen Steckplatz. Micro-ATX ist der unterschätzte Favorit: etwas kleiner, oft günstiger, und den meisten fehlt nichts.

## Netzteil und Radiator {#netzteilformate}

In normale Tower gehört ein ATX-Netzteil. Sehr kleine Gehäuse verlangen SFX oder das etwas längere SFX-L. Ein SFX-Netzteil passt mit einer Adapterblende in ein ATX-Gehäuse, umgekehrt nicht. Starke ATX-Modelle sind bis zu 200 mm lang und stoßen in kompakten Gehäusen an den Festplattenkäfig.

Ein Radiator für drei 120er Lüfter heißt 360er, ist aber rund 395 mm lang, dazu kommen etwa 27 mm Dicke plus 25 mm für die Lüfter. Oben kollidiert er gern mit hohem RAM, das Gehäuse sollte dort mindestens 55 mm bis zum Board lassen. Vorn nimmt er der Grafikkarte Länge weg. Und die Pumpe sollte nie der höchste Punkt im Kreislauf sein, sonst sammelt sich dort Luft.

<Checklist id="masse" title="Maße abgleichen" items={[
"Boardformat steht in der Liste des Gehäuses",
"Kartenlänge plus Lüfter oder Radiator kleiner als der Platz",
"Kühlerhöhe kleiner als die Angabe des Gehäuses",
"RAM-Höhe passt unter den Kühler",
"Netzteil samt Kabeln passt vor den Laufwerkskäfig"
]} />

Ob ein großer Luftkühler oder eine AiO die bessere Wahl ist, klärt [CPU-Kühler kaufen](/kaufen/kaufberatung/kuehler-kaufen/).
