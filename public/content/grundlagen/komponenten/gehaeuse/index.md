---
title: "Gehäuse"
description: "Größen, Luftführung und worauf es beim Einbau ankommt."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/gehaeuse-kaufen/
  - /bauen/zusammenbau/gehaeuse-vorbereiten/
  - /grundlagen/kompatibilitaet/formfaktoren-und-masse/
sources:
  - title: "Gamers Nexus: Airflow- gegen Silent-Gehäuse bei gleicher Lautstärke"
    url: "https://www.gamersnexus.net/guides/3391-airflow-vs-silent-cases-noise-normalized-thermals-silent-base-601"
---

Das Gehäuse hat drei Aufgaben: Es hält die Teile, es lenkt die Luft und es dämpft Geräusche. Die zweite wird am meisten unterschätzt. Probier es aus: Lass die Lüfter laufen und tausch das Gehäuse.

<Facts items={[
["Wichtigstes Maß", "Länge der Grafikkarte", "dann Kühlerhöhe"],
["Gute Kühlung", "Offene Front", "zählt mehr als die Größe"],
["Lüfter ab Werk", "2 bis 3 genügen", "zwei vorn, einer hinten"],
["Lebensdauer", "10 Jahre und mehr", "überlebt mehrere PCs"]
]} />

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

## Front aus Gitter, Glas oder Dämmung {#front-aus-gitter-glas-oder-daemmung}

Die Front entscheidet stärker über die Temperaturen als jede andere Eigenschaft. Drei Bauarten sind üblich.

<Tabs tabs={[
["Gitterfront", ["Luft strömt fast ungehindert zu den Lüftern", "Niedrigste Temperaturen, Lüfter können langsam drehen", "Staubfilter dahinter sollte abnehmbar sein", "Die Lüfter selbst sind etwas besser zu hören"]],
["Glasfront", ["Sieht aus wie ein Schaukasten", "Luft kommt nur durch seitliche Schlitze oder von unten", "Gut gelöst bei Gehäusen mit Lüftern an Seite und Boden", "Schlecht gelöst bei einer Scheibe direkt vor den Frontlüftern"]],
["Gedämmt", ["Geschlossene Front mit Dämmmatten", "Schluckt hohe Töne, etwa von Festplatten", "Staut Wärme, die Lüfter müssen schneller drehen", "Mit sparsamen Teilen leise, mit starker Grafikkarte oft lauter als ein Gittergehäuse"]]
]} />

<Example title="Schöne Front, heiße Karte">

Ein Rechner mit geschlossener Glasfront erreicht beim Spielen 85 Grad an der Grafikkarte, die Lüfter heulen. Testweise nimmt der Besitzer die Frontscheibe ab: Die Temperatur fällt um mehr als zehn Grad, der PC wird leise.

Die Lüfter waren in Ordnung, sie bekamen nur keine Luft. Im [3D-PC](/3d-pc/) kannst du genau diesen Vergleich zwischen den Gehäusen durchspielen.

</Example>

## Platz für Kühler und Grafikkarte {#platz-fuer-kuehler-und-grafikkarte}

Drei Maße stehen im Datenblatt jedes Gehäuses:

- **Maximale Kartenlänge.** Zieh 25 bis 30 mm ab, wenn vorn Lüfter sitzen, und rund 55 mm bei einem Radiator.
- **Maximale Kühlerhöhe.** Große Turmkühler sind 155 bis 168 mm hoch.
- **Radiatorplätze.** 240, 280 oder 360 mm, jeweils mit Angabe, ob oben oder vorn.

Der [PC-Planer](/planer/) vergleicht die ersten beiden für dich.

## Kleinigkeiten, die den Bau angenehm machen {#kleinigkeiten-die-den-bau-angenehm-machen}

Auf Produktfotos sieht man sie kaum, beim Zusammenbau jeden Handgriff lang.

<Checklist id="gehaeuse-komfort" title="Daran erkennst du ein durchdachtes Gehäuse" items={[
"Mindestens 20 mm Platz hinter dem Mainboardträger für Kabel",
"Durchführungen mit Gummilippen an den richtigen Stellen",
"Staubfilter vorn und unten, ohne Werkzeug abnehmbar",
"Abdeckung über dem Netzteil, die Kabelsalat versteckt",
"USB-C an der Front, wenn dein Board den Anschluss dafür hat",
"Seitenteile mit Rändelschrauben oder Klickverschluss",
"Abstandshalter für das Mainboard schon eingeschraubt"
]} />

Ein gutes Gehäuse ist das Teil mit der längsten Nutzungsdauer. Es ist vernünftig, hier etwas mehr auszugeben und dafür den übernächsten PC auch noch hineinzubauen. Eine Auswahlhilfe findest du unter [Gehäuse kaufen](/kaufen/kaufberatung/gehaeuse-kaufen/).
