---
title: "Stecker und Anschlüsse"
description: "Alle internen und externen Stecker mit Zweck und Verwechslungsgefahr."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /bauen/zusammenbau/netzteil-einbauen/
  - /fehler/anschluesse-und-netzwerk/monitor-hertz/
sources:
  - title: "Corsair: 12V-2x6-Kabel richtig biegen"
    url: "https://www.corsair.com/us/de/explorer/diy-builder/power-supply-units/is-bending-a-12v-2x6-cable-bad/"
---

Fast alle Stecker im PC sind so geformt, dass sie nur an die richtige Stelle passen. Ein paar Ausnahmen gibt es, und genau die solltest du kennen. Tipp dich durch:

<Diagram name="stecker" />

## Stromstecker {#stromstecker}

Drei Regeln decken fast alles ab:

1. **CPU und PCIe nie verwechseln.** Beide haben acht Pins. Der CPU-Stecker teilt sich in 4+4, der für die Grafikkarte in 6+2.
2. **Der <GlossaryTooltip termKey="12v-2x6">12V-2x6</GlossaryTooltip> muss ganz hinein.** Nach dem Einstecken darf kein Spalt zu sehen sein. Biege das Kabel erst nach etwa 4 cm.
3. **Nur Kabel des eigenen Netzteils verwenden.** Auf der Netzteilseite gibt es keinen Standard.

<Figure step="grafikkarte-strom" caption="So sitzt der große Stecker der Grafikkarte, mit einem weiten Bogen im Kabel." />

## Datenstecker {#datenstecker}

SATA-Kabel brauchst du nur noch für Festplatten und 2,5-Zoll-SSDs. M.2-SSDs kommen ohne Kabel aus. Vorsicht bei gewinkelten SATA-Steckern: Sie können den Anschluss darunter verdecken.

## Frontpanel {#frontpanel}

Taster und LEDs des Gehäuses hängen an winzigen Einzelsteckern. Bei Tastern ist die Richtung egal, bei LEDs nicht. Manche Gehäuse fassen alles in einem Block zusammen. Die genaue Belegung zeigt [Frontpanel anschließen](/bauen/zusammenbau/frontpanel-anschliessen/).

## Externe Anschlüsse {#externe-anschluesse}

| Anschluss | Wofür | Gut zu wissen |
| --- | --- | --- |
| USB-A | Maus, Tastatur, Sticks | Farbe ist nur ein Hinweis, die Beschriftung zählt |
| USB-C | Schnelle Laufwerke, Dockingstation | Die Form sagt nichts über das Tempo |
| USB4, Thunderbolt | Alles über ein Kabel | Bis 40 Gbit/s und mehr |
| DisplayPort | Monitor | Erste Wahl am PC |
| HDMI 2.1 | Fernseher, Monitor | Für 4K mit 120 Hz nötig |
| Klinke | Kopfhörer, Lautsprecher | Grün ist der Ausgang |
| RJ45 | Netzwerk | Stabiler als WLAN |

<Alert variant="update">
<AlertContent>
<AlertTitle>Welcher Bildschirmanschluss zählt</AlertTitle>

Hast du eine Grafikkarte, gehört das Monitorkabel an die Karte, nicht an das Mainboard. Das ist einer der häufigsten Gründe für einen schwarzen Bildschirm.

</AlertContent>
</Alert>

Welches Kabel welche Bildrate schafft, rechnet dir [Kabel und Standard](/fehler/anschluesse-und-netzwerk/monitor-hertz/#kabel-und-standard) aus.
