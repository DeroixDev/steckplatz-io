---
title: "Gehäuse kaufen"
description: "Airflow, Platz und Verarbeitung vor Optik."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/gehaeuse/
  - /bauen/zusammenbau/gehaeuse-vorbereiten/
  - /fehler/leistung-und-temperatur/pc-zu-laut/
sources:
  - title: "Gamers Nexus: Airflow- gegen Silent-Gehäuse bei gleicher Lautstärke"
    url: "https://www.gamersnexus.net/guides/3391-airflow-vs-silent-cases-noise-normalized-thermals-silent-base-601"
---

## Maße abgleichen {#masse-abgleichen}

Zuerst die Zahlen, dann die Optik. Leg dir diese Werte deiner Teile bereit:

| Dein Teil | Muss kleiner sein als |
| --- | --- |
| Boardformat | Größtes unterstütztes Format |
| Länge der Grafikkarte, plus Frontlüfter oder Radiator | Maximale Kartenlänge |
| Höhe des CPU-Kühlers | Maximale Kühlerhöhe |
| Länge des Netzteils, plus etwa 5 cm für Kabel | Platz in der Netzteilkammer |

Der [PC-Planer](/planer/) nimmt dir den Vergleich für Karte und Kühler ab. Mehr zu den Maßen steht unter [Formfaktoren und Einbaumaße](/grundlagen/kompatibilitaet/formfaktoren-und-masse/).

## Frontgitter und Lüfter {#frontgitter-und-luefter}

Nichts beeinflusst die Temperaturen so stark wie die Front. Schalt die Lüfter ein und wechsle zwischen Mesh, Silent und Panorama:

<Model3d swap="case" air caption="Gleiche Teile, anderes Gehäuse. Achte auf die Luftmenge und darauf, wo sie hereinkommt." />

- **Mesh:** offenes Gitter vorn, kühl und unkompliziert. Die sichere Wahl.
- **Panorama:** Glas über Eck, Luft von unten und der Seite. Sieht gut aus und kühlt Grafikkarten ordentlich, braucht aber viele Lüfter, die extra kosten.
- **Silent:** gedämmt und geschlossen. Schluckt Geräusche, lässt die Lüfter aber schneller drehen. Lohnt sich nur bei sparsamen PCs.

Rechne die Lüfter mit. Ein Gehäuse für 70 Euro mit drei guten Lüftern ist billiger als eines für 60 Euro mit einem einzigen.

<Matrix title="Bauarten im Vergleich" corner="Bauart" cols={["Kühlung", "Leise unter Last", "Einfacher Bau", "Wenig Staub"]} rows={[
["Tower mit Gitterfront", "ja", "ja", "ja", "teils"],
["Panorama mit zwei Glasseiten", "teils", "teils", "ja", "teils"],
["Gedämmter Tower", "teils", "teils", "ja", "ja"],
["Kompaktgehäuse", "teils", "nein", "nein", "teils"]
]} note="Tendenzen. Einzelne Modelle weichen in beide Richtungen ab, deshalb zählt am Ende ein Test." />

## Details, die beim Bauen helfen {#details-die-beim-bauen-helfen}

<Checklist id="gehaeuse-kauf" title="Darüber freust du dich beim Einbau" items={[
"Staubfilter vorn und unten, ohne Werkzeug herausnehmbar",
"Mindestens 18 mm Platz hinter dem Träger für Kabel",
"Durchführungen mit Gummilippen neben dem Board",
"Ausschnitt hinter dem CPU-Sockel für die Kühlerhalterung",
"Seitenteile mit Scharnier oder Rändelschrauben",
"Wiederverwendbare Slotblenden zum Schrauben, nicht zum Herausbrechen",
"USB-C vorn, passend zum Anschluss auf dem Board",
"Frontpanel-Stecker als ein Block statt einzeln"
]} />

Videos vom Einbau verraten mehr als Produktfotos. Achte darauf, ob die Person flucht, wenn sie die Kabel verlegt.

<Example title="Der Karton ohne Lüfter">

Ein günstiges Gehäuse sieht auf den Fotos gut aus und hat eine Gitterfront. Nach dem Zusammenbau werden CPU und Grafikkarte sehr heiß. Im Gehäuse sitzt ein einziger Lüfter hinten.

Die Front war für drei Lüfter vorbereitet, geliefert wurde keiner. Mit zwei nachgekauften Lüftern lagen die Temperaturen im normalen Bereich. Lies den Lieferumfang und rechne fehlende Lüfter auf den Preis.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Glas oder geschlossenes Seitenteil?", "Glas ändert an den Temperaturen fast nichts, solange die Front offen ist. Es ist schwerer und zeigt jeden Kabelsalat. Entscheide nach Geschmack."],
["Wie viele Lüfter sollten dabei sein?", "Zwei vorn und einer hinten sind eine gute Grundausstattung. Alles darüber bringt wenig."],
["Sind die mitgelieferten Lüfter gut genug?", "Bei Markengehäusen meist ja. Bei sehr günstigen Modellen sind sie oft laut und nur über drei Pins angeschlossen."],
["Kann ich mein altes Gehäuse behalten?", "Wenn Board, Karte und Kühler hineinpassen und die Front Luft durchlässt, spricht nichts dagegen. Neue Staubfilter und Lüfter wirken oft Wunder."]
]} />
