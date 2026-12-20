---
title: "PC wird zu heiß"
description: "Welche Temperaturen normal sind und was hilft."
updated: 2026-12-19
related:
  - /grundlagen/komponenten/kuehlung/
  - /bauen/optimieren/undervolting/
  - /bauen/optimieren/reinigen-und-warten/
---

Heiß ist nicht gleich zu heiß. Moderne Chips takten bewusst so hoch, wie Temperatur und Leistung es erlauben. Ein Problem hast du erst, wenn sie dauerhaft an ihrer Grenze hängen und langsamer werden. Das heißt <GlossaryTooltip termKey="thermal-throttling">Thermal Throttling</GlossaryTooltip>.

## Normale Werte {#normale-werte}

Miss mit einem Programm wie HWiNFO nach etwa 15 Minuten Last. Diese Bereiche sind grobe Richtwerte:

| | Leerlauf | Spiele | Genauer hinsehen |
| --- | --- | --- | --- |
| CPU | 30 bis 55 °C | 55 bis 80 °C | dauerhaft über 90 °C |
| Grafikkarte | 30 bis 55 °C | 60 bis 80 °C | dauerhaft über 85 °C |

Die zulässige Grenze hängt vom Modell ab und steht im Datenblatt. Ryzen-Prozessoren auf AM5 erreichen unter voller Last auf allen Kernen planmäßig bis zu 95 °C. In einem Stresstest ist das also kein Alarm, in Spielen schon eher ungewöhnlich.

## CPU zu heiß {#cpu-zu-heiss}

Entscheidend ist, wie schnell die Temperatur steigt.

**Sprung auf 90 Grad in wenigen Sekunden:** Der Kontakt zum Kühler fehlt. Prüf in dieser Reihenfolge:

1. Schutzfolie am Kühlerboden abgezogen?
2. Kühler gleichmäßig fest?
3. Genug Wärmeleitpaste? Nach dem Abnehmen immer reinigen und neu auftragen.
4. Dreht der Lüfter, läuft die Pumpe?

**Langsamer Anstieg über Minuten:** Die Wärme kommt zum Kühler, aber nicht weg. Dann ist er verstaubt, zu klein oder bekommt nur warme Luft.

Den Einbau zeigt [CPU-Kühler und Wärmeleitpaste](/bauen/zusammenbau/cpu-kuehler-montieren/).

## Grafikkarte zu heiß {#grafikkarte-zu-heiss}

Viele Karten lassen ihre Lüfter im Leerlauf stehen, das ist Absicht. Wird sie unter Last zu heiß, schau nach Staub und nach dem Platz darunter. Die Lüfter brauchen einige Zentimeter Luft.

Danach hilft eine steilere Lüfterkurve oder <GlossaryTooltip termKey="undervolting">Undervolting</GlossaryTooltip>. Dabei senkst du die Spannung, bis die Karte bei fast gleicher Leistung spürbar weniger Wärme erzeugt.

## Gehäuse als Ursache {#gehaeuse-als-ursache}

Ein Test ohne Werkzeug: Nimm das Seitenteil ab und wiederhol die Messung.

- **Fällt die Temperatur um mehr als etwa 5 Grad**, kommt zu wenig Luft durchs Gehäuse. Reinige die Filter, prüf die Richtung der Lüfter und ergänze vorne einen.
- **Ändert sich kaum etwas**, liegt es am Kühler selbst.

<Model3d swap="case" air caption="Gleiche Teile, anderes Gehäuse: So stark verändert die Front den Luftstrom." />

Wie die Luft strömen sollte, steht unter [Gehäuse vorbereiten](/bauen/zusammenbau/gehaeuse-vorbereiten/).

<ButtonLink href="/fehlerfinder/">Fehlerfinder starten</ButtonLink>
