---
title: "Formfaktoren und Einbaumaße"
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

## Mainboard-Formate {#mainboard-formate}

Das Format legt Größe, Schraublöcher und die Zahl der Steckplätze fest. Kleinere Boards passen immer in größere Gehäuse, umgekehrt nicht.

<Diagram name="formate" />

Leistung kostet ein kleines Format nicht. <GlossaryTooltip termKey="mini-itx">Mini-ITX</GlossaryTooltip> ist aber teurer, hat meist nur zwei RAM-Slots und einen Steckplatz. Micro-ATX ist der unterschätzte Favorit: etwas kleiner, oft günstiger, und den meisten fehlt nichts.

<Matrix title="Welches Board passt in welches Gehäuse" corner="Gehäuse" cols={["Mini-ITX", "Micro-ATX", "ATX", "E-ATX"]} rows={[
["Mini-ITX-Gehäuse", "ja", "nein", "nein", "nein"],
["Micro-ATX-Tower", "ja", "ja", "nein", "nein"],
["Midi-Tower", "ja", "ja", "ja", "teils"],
["Big-Tower", "ja", "ja", "ja", "ja"]
]} note="Kleinere Boards passen fast immer in größere Gehäuse, weil die Schraublöcher genormt sind. E-ATX ist nicht einheitlich breit, hier zählt das Maß im Datenblatt." />

Ein kleines Board in einem großen Gehäuse funktioniert, sieht aber verloren aus, und die Kabel von der Front reichen manchmal nur knapp.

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

## Netzteilformate {#netzteilformate}

Auch Netzteile gibt es in mehreren Größen. In normale Tower gehört ATX. Sehr kleine Gehäuse verlangen SFX oder das etwas längere SFX-L. Ein SFX-Netzteil passt mit einer Adapterblende in ein ATX-Gehäuse, umgekehrt geht es nicht.

Die Länge des Netzteils wird leicht übersehen. Starke ATX-Modelle sind bis zu 200 mm lang und stoßen in kompakten Gehäusen an den Festplattenkäfig. Rechne zur Länge noch etwa 30 mm für die Kabel dazu, die hinten herausragen.

<Example title="Zwei Millimeter zu viel">

Ein Turmkühler mit 160 mm Höhe soll in ein Gehäuse, das laut Datenblatt 160 mm erlaubt. Das Seitenteil lässt sich nur mit Druck schließen, die Glasscheibe steht unter Spannung.

Angaben in Datenblättern sind Höchstwerte ohne Toleranz. Plan bei der Kühlerhöhe 3 bis 5 mm Luft ein, bei der Kartenlänge mindestens 10 mm. Der [PC-Planer](/planer/) warnt, wenn es knapp wird.

</Example>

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

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Wie messe ich in meinem vorhandenen Gehäuse?", "Kühlerhöhe: von der Oberfläche des Prozessors bis zum Seitenteil. Kartenlänge: vom Slotblech bis zum ersten Hindernis vorn, also Lüfter, Radiator oder Laufwerkskäfig."],
["Was bedeutet die Angabe 2,5 Slots bei einer Grafikkarte?", "Die Dicke. Ein Slot entspricht rund 20 mm. Eine Karte mit 2,5 Slots verdeckt also zwei Steckplätze ganz und den dritten teilweise."],
["Passt jede AiO in jedes Gehäuse mit 360er-Platz?", "Nicht automatisch. Entscheidend sind Dicke von Radiator plus Lüfter und der Abstand zum Mainboard. Im Deckel sind oft nur 55 mm frei."],
["Sind kleine PCs lauter?", "Tendenziell ja. Weniger Raum heißt kleinere Kühler und höhere Drehzahlen. Mit sparsamen Teilen lässt sich das gut auffangen."]
]} />
