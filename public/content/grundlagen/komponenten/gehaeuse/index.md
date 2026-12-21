---
title: "Gehäuse"
published: 2026-12-20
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

Ein Rechner mit geschlossener Glasfront erreicht beim Spielen 85 Grad an der Grafikkarte, die Lüfter heulen. Testweise nimmt der Besitzer die Frontscheibe ab. Die Temperatur fällt um mehr als zehn Grad, der PC wird leise. Die Lüfter waren in Ordnung, sie bekamen nur keine Luft.

Das Gehäuse hält die Teile, dämpft Geräusche und lenkt die Luft. Die dritte Aufgabe wird am meisten unterschätzt. Probier es selbst aus: gleiche Teile, sechs Gehäuse.

<Model3d swap="case" air caption="Sechs Gehäuse mit denselben Teilen. Blau ist kühle Luft, Rot ist warme." />

## Front aus Gitter, Glas oder Dämmung {#front-aus-gitter-glas-oder-daemmung}

Luft soll vorn und unten hinein und hinten und oben hinaus, vorbei an der Grafikkarte als größtem Heizkörper. Die Front entscheidet stärker über die Temperaturen als jede andere Eigenschaft.

<Tabs tabs={[
["Gitterfront", ["Luft strömt fast ungehindert zu den Lüftern", "Niedrigste Temperaturen, Lüfter können langsam drehen", "Staubfilter dahinter sollte abnehmbar sein", "Die Lüfter selbst sind etwas besser zu hören"]],
["Glasfront", ["Sieht aus wie ein Schaukasten", "Luft kommt nur durch seitliche Schlitze oder von unten", "Gut gelöst bei Gehäusen mit Lüftern an Seite und Boden", "Schlecht gelöst bei einer Scheibe direkt vor den Frontlüftern"]],
["Gedämmt", ["Geschlossene Front mit Dämmmatten", "Schluckt hohe Töne, etwa von Festplatten", "Staut Wärme, die Lüfter müssen schneller drehen", "Mit sparsamen Teilen leise, mit starker Grafikkarte oft lauter als ein Gittergehäuse"]]
]} />

Zwei Lüfter vorn und einer hinten genügen den meisten PCs. Der Hecklüfter ist Pflicht, er sitzt genau dort, wo die Wärme ankommt. Mehr dazu unter [Gehäuselüfter und Luftdruck](/grundlagen/komponenten/kuehlung/#gehaeuseluefter-und-luftdruck).

## Gehäusegrößen {#gehaeusegroessen}

| Klasse | Passende Boards | Für wen |
| --- | --- | --- |
| Mini-ITX | nur <GlossaryTooltip termKey="mini-itx">Mini-ITX</GlossaryTooltip> | Wenig Platz, etwas Bauerfahrung |
| Mini-Tower | bis Micro-ATX | Kompakt und trotzdem einfach zu bauen |
| Midi-Tower | bis <GlossaryTooltip termKey="atx">ATX</GlossaryTooltip> | Die meisten PCs |
| Full-Tower | bis E-ATX | Sehr große Kühlung, viele Laufwerke |

Größer ist nicht automatisch kühler. Ein kleines Gehäuse mit offener Front schlägt ein großes mit verschlossener.

## Platz für Kühler und Grafikkarte {#platz-fuer-kuehler-und-grafikkarte}

Im Datenblatt stehen die maximale Kartenlänge, die maximale Kühlerhöhe und die Radiatorplätze. Bei der Kartenlänge ziehst du 25 bis 30 mm ab, wenn vorn Lüfter sitzen, und rund 55 mm bei einem Radiator. Große Turmkühler sind 155 bis 168 mm hoch. Der [PC-Planer](/planer/) vergleicht beides für dich, die Einzelheiten stehen unter [Formfaktoren und Einbaumaße](/grundlagen/kompatibilitaet/formfaktoren-und-masse/).

## Kleinigkeiten, die den Bau angenehm machen {#kleinigkeiten-die-den-bau-angenehm-machen}

<Checklist id="gehaeuse-komfort" title="Daran erkennst du ein durchdachtes Gehäuse" items={[
"Mindestens 20 mm Platz hinter dem Mainboardträger für Kabel",
"Durchführungen mit Gummilippen an den richtigen Stellen",
"Staubfilter vorn und unten, ohne Werkzeug abnehmbar",
"Abdeckung über dem Netzteil, die Kabelsalat versteckt",
"USB-C an der Front, wenn dein Board den Anschluss dafür hat",
"Seitenteile mit Rändelschrauben oder Klickverschluss",
"Abstandshalter für das Mainboard schon eingeschraubt"
]} />

Ein gutes Gehäuse überlebt oft mehrere PCs. Es ist vernünftig, hier etwas mehr auszugeben und den übernächsten Rechner auch noch hineinzubauen. Eine Auswahlhilfe findest du unter [Gehäuse kaufen](/kaufen/kaufberatung/gehaeuse-kaufen/).
