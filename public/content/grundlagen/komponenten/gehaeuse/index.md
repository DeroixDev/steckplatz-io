---
title: "Gehäuse"
description: "Größen, Luftführung und worauf es beim Einbau ankommt."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/gehaeuse-kaufen/
  - /bauen/zusammenbau/gehaeuse-vorbereiten/
  - /grundlagen/kompatibilitaet/formfaktoren-und-masse/
---

Das Gehäuse hat drei Aufgaben: Es hält die Teile, es lenkt die Luft und es dämpft Geräusche. Die zweite wird am meisten unterschätzt. Probier es aus: Lass die Lüfter laufen und tausch das Gehäuse.

<Model3d swap="case" air caption="Sechs Gehäuse mit denselben Teilen. Blau ist kühle Luft, Rot ist warme." />

## Gehäusegrößen {#gehaeusegroessen}

| Klasse | Passende Boards | Für wen |
| --- | --- | --- |
| Mini-ITX | nur <GlossaryTooltip termKey="mini-itx">Mini-ITX</GlossaryTooltip> | Wenig Platz, etwas Bauerfahrung |
| Mini-Tower | bis Micro-ATX | Kompakt und trotzdem einfach zu bauen |
| Midi-Tower | bis <GlossaryTooltip termKey="atx">ATX</GlossaryTooltip> | Die meisten PCs |
| Full-Tower | bis E-ATX | Sehr große Kühlung, viele Laufwerke |

Größer ist nicht automatisch kühler. Ein kleines Gehäuse mit offener Front schlägt ein großes mit verschlossener.

## Airflow {#airflow}

Luft braucht einen Eingang, einen Weg und einen Ausgang. Üblich ist: vorn und unten hinein, hinten und oben hinaus. Das passt zur Physik, weil warme Luft ohnehin steigt.

<Flow title="Der Weg der Luft" steps={[
["Hinein durch Front oder Boden", "Je offener das Gitter, desto mehr kommt an. Glas und geschlossene Fronten lassen nur schmale Schlitze."],
["Über die Grafikkarte", "Sie ist der größte Heizkörper. Frische Luft sollte direkt bei ihren Lüftern ankommen."],
["Durch den CPU-Kühler", "Seine Lüfter zeigen nach hinten oder oben, also in Strömungsrichtung."],
["Hinaus nach hinten und oben", "Ein Hecklüfter ist Pflicht, er sitzt genau dort, wo die Wärme ankommt."]
]} />

Wie viele Lüfter du brauchst, klärt [Gehäuselüfter und Luftdruck](/grundlagen/komponenten/kuehlung/#gehaeuseluefter-und-luftdruck). Zwei vorn und einer hinten sind für die meisten PCs genug.

## Platz für Kühler und Grafikkarte {#platz-fuer-kuehler-und-grafikkarte}

Drei Maße stehen im Datenblatt jedes Gehäuses:

- **Maximale Kartenlänge.** Zieh 25 bis 30 mm ab, wenn vorn Lüfter sitzen, und rund 55 mm bei einem Radiator.
- **Maximale Kühlerhöhe.** Große Turmkühler sind 155 bis 168 mm hoch.
- **Radiatorplätze.** 240, 280 oder 360 mm, jeweils mit Angabe, ob oben oder vorn.

Der [PC-Planer](/planer/) vergleicht die ersten beiden für dich.
