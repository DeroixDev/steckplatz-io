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

## Lüfter und Beleuchtung {#luefter-und-beleuchtung}

Hier sitzen die einzigen Stecker im PC, bei denen eine Verwechslung wirklich etwas zerstören kann.

Lüfter haben drei oder vier Pins. Beide passen auf dieselben Anschlüsse am Board, eine Führungsnase verhindert das Verdrehen. Vier Pins bedeuten, dass sich der Lüfter per <GlossaryTooltip termKey="pwm">PWM</GlossaryTooltip> fein regeln lässt.

Bei der Beleuchtung gibt es zwei Systeme, die sich nicht vertragen:

| | Adressierbar, ARGB | Klassisch, RGB |
| --- | --- | --- |
| Spannung | 5 Volt | 12 Volt |
| Stecker | 3 Pins, einer fehlt in der Reihe | 4 Pins in einer Reihe |
| Kann | jede LED einzeln ansteuern | nur eine Farbe für alle |

<Alert variant="error">
<AlertContent>
<AlertTitle>Niemals 5 Volt an 12 Volt stecken</AlertTitle>

Ein adressierbarer Streifen am 12-Volt-Anschluss ist sofort zerstört. Der fehlende Pin soll das verhindern, mit etwas Gewalt geht es trotzdem. Lies die Beschriftung auf dem Board: 5V oder ADD_GEN2 ist richtig für ARGB, 12V nicht.

</AlertContent>
</Alert>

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

## USB: viele Namen, fünf Geschwindigkeiten {#usb-viele-namen-fuenf-geschwindigkeiten}

Die Namen für USB wurden mehrfach geändert. Verlässlich ist nur die Angabe der Datenrate. Die Form des Steckers sagt darüber nichts aus.

<Bars title="USB nach Datenrate" unit=" Gbit/s" rows={[
["USB 2.0", 0.48, "Maus, Tastatur, Drucker. Meist schwarze Buchsen."],
["USB 5 Gbit/s", 5, "Früher USB 3.0. Meist blaue Buchsen."],
["USB 10 Gbit/s", 10, "Externe SSDs. Oft rot oder türkis."],
["USB 20 Gbit/s", 20, "Nur als USB-C."],
["USB4 und Thunderbolt", 40, "Nur als USB-C. Überträgt auch Bild."]
]} />

<Myths items={[
["Jedes USB-C-Kabel kann alles", "falsch", "Viele günstige Kabel übertragen Daten nur mit USB-2.0-Tempo und laden langsam. Für Bildschirme und schnelle SSDs brauchst du ein Kabel, das die Datenrate ausdrücklich nennt."],
["Vergoldete Stecker liefern ein besseres Bild", "falsch", "Digitale Signale kommen an oder nicht. Wichtig sind Länge und die zertifizierte Datenrate des Kabels."],
["Kabel modularer Netzteile sind genormt", "falsch", "Nur die Seite zum Bauteil ist genormt. Die Seite am Netzteil belegt jeder Hersteller anders. Ein fremdes Kabel kann Laufwerke und Board zerstören."],
["Ein USB-C-Anschluss an der Gehäusefront funktioniert an jedem Board", "falsch", "Das Board braucht dafür einen eigenen internen Anschluss, im Datenblatt als Typ-E oder Key-A bezeichnet."]
]} />
