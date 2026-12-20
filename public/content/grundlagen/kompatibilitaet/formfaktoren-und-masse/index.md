---
title: "Formfaktoren und Einbaumaße"
description: "ATX, Micro-ATX, Mini-ITX und die drei Maße, die fast jeder vergisst."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/gehaeuse-kaufen/
  - /bauen/zusammenbau/gehaeuse-vorbereiten/
  - /kaufen/beispiel-builds/mini-itx/
---

## Mainboard-Formate {#mainboard-formate}

Das Format legt Größe, Schraublöcher und die Zahl der Steckplätze fest. Kleinere Boards passen immer in größere Gehäuse, umgekehrt nicht.

<Diagram name="formate" />

Leistung kostet ein kleines Format nicht. <GlossaryTooltip termKey="mini-itx">Mini-ITX</GlossaryTooltip> ist aber teurer, hat meist nur zwei RAM-Slots und einen Steckplatz. Micro-ATX ist der unterschätzte Favorit: etwas kleiner, oft günstiger, und den meisten fehlt nichts.

## Kühlerhöhe, Kartenlänge, Netzteillänge {#kuehlerhoehe-kartenlaenge-netzteillaenge}

An diesen drei Maßen scheitern die meisten Builds. Trag deine Werte in den [PC-Planer](/planer/) ein, er vergleicht Kartenlänge und Kühlerhöhe.

| Maß | Typisch | Stolperfalle |
| --- | --- | --- |
| Kartenlänge | 200 bis 360 mm | Frontlüfter kosten 25 mm, ein Radiator vorn rund 55 mm |
| Kartendicke | 2 bis 3,5 Slots | Verdeckt den Slot darunter und die unteren Lüfteranschlüsse |
| Kartenhöhe | 110 bis 150 mm | Stecker und Kabelbogen brauchen bis zur Scheibe noch Platz |
| Kühlerhöhe | 45 bis 168 mm | Vorderer Lüfter kann auf hohem RAM sitzen und höher rücken |
| Netzteillänge | 140 bis 180 mm | Kabel brauchen dahinter noch einmal gut 5 cm |

<Model3d swap="card" caption="Dieselbe Grafikkarte wirkt im Datenblatt harmlos. Im Gehäuse siehst du, wie viel Platz nach vorn bleibt." />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Grafikkarten hängen durch</AlertTitle>

Schwere Karten über etwa 1,2 kg biegen sich mit der Zeit nach unten. Eine Stütze kostet wenig und liegt vielen großen Karten bei.

</AlertContent>
</Alert>

## Radiatorplatz {#radiatorplatz}

Ein Radiator für drei 120er Lüfter heißt 360er, ist aber rund 395 mm lang. Dazu kommen etwa 27 mm Dicke plus 25 mm für die Lüfter.

- **Oben** kollidiert er gern mit hohem RAM oder den Kühlkörpern der Spannungswandler. Das Gehäuse sollte dort mindestens 55 mm bis zum Board lassen.
- **Vorn** passt er fast immer, nimmt aber der Grafikkarte Länge weg.
- **Die Pumpe** sollte nie der höchste Punkt im Kreislauf sein, sonst sammelt sich dort Luft. Beim Einbau vorn gehört der Radiator so hinein, dass sein oberes Ende über der Pumpe liegt.

<Checklist id="masse" title="Maße abgleichen" items={[
"Boardformat steht in der Liste des Gehäuses",
"Kartenlänge plus Lüfter oder Radiator kleiner als der Platz",
"Kühlerhöhe kleiner als die Angabe des Gehäuses",
"RAM-Höhe passt unter den Kühler",
"Netzteil samt Kabeln passt vor den Laufwerkskäfig"
]} />

Ob ein großer Luftkühler oder eine AiO die bessere Wahl ist, klärt [CPU-Kühler kaufen](/kaufen/kaufberatung/kuehler-kaufen/).
