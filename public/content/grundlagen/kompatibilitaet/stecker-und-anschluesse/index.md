---
title: "Stecker und Anschlüsse"
published: 2026-12-20
description: "Alle internen und externen Stecker mit Zweck und Verwechslungsgefahr."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /bauen/zusammenbau/netzteil-einbauen/
  - /fehler/anschluesse-und-netzwerk/monitor-hertz/
sources:
  - title: "Corsair: 12V-2x6-Kabel richtig biegen"
    url: "https://www.corsair.com/us/de/explorer/diy-builder/power-supply-units/is-bending-a-12v-2x6-cable-bad/"
  - title: "VESA: DisplayPort 2.1, Kabel DP40 und DP80"
    url: "https://www.displayport.org/pr/vesa-releases-displayport-2-1-specification/"
  - title: "HDMI Licensing Administrator: Spezifikation und Kabelklassen"
    url: "https://hdmi.org/spec/hdmi2_1"
  - title: "Tom's Hardware: USB4 Version 2.0 und die neuen USB-Namen"
    url: "https://www.tomshardware.com/news/usb-4-version-2-spec-now-official"
---

Fast jeder Stecker im PC passt nur an eine Stelle. Die wenigen Ausnahmen kosten dafür richtig Geld: Ein adressierbarer Lichtstreifen am 12-Volt-Anschluss ist sofort zerstört, ein Netzteilkabel vom falschen Hersteller kann Laufwerke und Board mitnehmen. Dieser Artikel geht deshalb zuerst die Stecker im Inneren durch, mit Blick auf genau diese Fallen, und danach die Buchsen außen, bei denen die Falle eine andere ist: Gleiche Form heißt dort nicht gleiches Tempo.

Tipp dich zuerst durch die Stecker im Inneren:

<Diagram name="stecker" />

## Stromstecker {#stromstecker}

Drei Regeln decken fast alles ab:

1. **CPU und PCIe nie verwechseln.** Beide haben acht Pins. Der CPU-Stecker teilt sich in 4+4, der für die Grafikkarte in 6+2.
2. **Der <GlossaryTooltip termKey="12v-2x6">12V-2x6</GlossaryTooltip> muss ganz hinein.** Nach dem Einstecken darf kein Spalt zu sehen sein. Biege das Kabel erst nach etwa 4 cm, mehr dazu gleich.
3. **Nur Kabel des eigenen Netzteils verwenden.** Genormt ist nur die Seite zum Bauteil. Die Seite am Netzteil belegt jeder Hersteller anders.

<Figure step="grafikkarte-strom" caption="So sitzt der große Stecker der Grafikkarte, mit einem weiten Bogen im Kabel." />

### Warum der große Stecker so empfindlich ist {#warum-der-grosse-stecker-empfindlich-ist}

Der 12V-2x6 hat den älteren 12VHPWR an der Grafikkarte abgelöst. Corsair schreibt, dass das Risiko damit kleiner geworden, aber nicht verschwunden ist. Der Mechanismus ist einfach: Sitzt der Stecker nicht ganz oder zieht ein scharfer Knick am Kabel, haben einzelne Kontakte keinen sauberen Kontakt mehr. Der Strom verteilt sich dann ungleich, die übrigen Kontakte werden zu heiß, und die Verbindung kann schmelzen.

Daraus folgen drei Handgriffe. Steck den Stecker bis zum Anschlag. Lass rund 40 mm gerades Kabel vor der ersten Biegung und vermeide rechtwinklige Knicke. Und wenn das Seitenteil keinen Platz dafür lässt, gibt es Auswege: ein Kabel mit abgewinkeltem 12V-2x6-Stecker, eine Brücke, die das Kabel um 180 Grad umlenkt, oder eine senkrecht eingebaute Grafikkarte.

## Datenstecker {#datenstecker}

SATA-Kabel brauchst du nur noch für Festplatten und 2,5-Zoll-SSDs. M.2-SSDs kommen ohne Kabel aus. Vorsicht bei gewinkelten SATA-Steckern: Sie können den Anschluss darunter verdecken.

## Lüfter und Beleuchtung {#luefter-und-beleuchtung}

Lüfter haben drei oder vier Pins. Beide passen auf dieselben Anschlüsse am Board, eine Führungsnase verhindert das Verdrehen. Vier Pins bedeuten, dass sich der Lüfter per <GlossaryTooltip termKey="pwm">PWM</GlossaryTooltip> fein regeln lässt.

Bei der Beleuchtung gibt es zwei Systeme, die sich nicht vertragen. Hier sitzt die gefährlichste Verwechslung im ganzen PC:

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

Ein USB-C-Anschluss an der Gehäusefront funktioniert nicht an jedem Board. Das Board braucht dafür einen eigenen internen Anschluss, im Datenblatt als Typ-E oder Key-A bezeichnet.

## Externe Anschlüsse {#externe-anschluesse}

Außen ändert sich die Frage. Falsch einstecken kannst du kaum etwas, aber zwei gleich aussehende Buchsen können sehr verschieden viel leisten.

| Anschluss | Wofür | Gut zu wissen |
| --- | --- | --- |
| USB-A | Maus, Tastatur, Sticks | Farbe ist nur ein Hinweis, die Beschriftung zählt |
| USB-C | Schnelle Laufwerke, Dockingstation | Die Form sagt nichts über das Tempo |
| USB4, Thunderbolt | Alles über ein Kabel | Bis 40 Gbit/s und mehr |
| DisplayPort | Monitor | Erste Wahl am PC |
| HDMI 2.1 | Fernseher, Monitor | Für 4K mit 120 Hz nötig |
| Klinke | Kopfhörer, Lautsprecher | Grün ist der Ausgang |
| RJ45 | Netzwerk | Stabiler als WLAN |

Hast du eine Grafikkarte, gehört das Monitorkabel an die Karte, nicht an das Mainboard. Das ist einer der häufigsten Gründe für einen schwarzen Bildschirm.

## Bildanschlüsse: das Kabel zählt mit {#bildanschluesse}

Ob ein Monitor seine volle Bildrate bekommt, hängt an der Datenrate. Die muss jedes Glied der Kette schaffen: die Buchse an der Grafikkarte, das Kabel und die Buchse am Monitor. Beim Kabel helfen die Namen, die die Normgremien für zertifizierte Kabel vergeben:

<Bars title="Höchste Datenrate je Kabelklasse" unit=" Gbit/s" note="Nach den Angaben von VESA für DisplayPort und des HDMI-Lizenzgebers. Gemeint ist jeweils die höchste Datenrate, für die das zertifizierte Kabel ausgelegt ist." rows={[
["DisplayPort, Kabel DP40", 40, "vier Leitungen mit je 10 Gbit/s, Stufe UHBR10"],
["HDMI, Ultra High Speed", 48, "eingeführt mit HDMI 2.1"],
["DisplayPort, Kabel DP80", 80, "vier Leitungen mit je 20 Gbit/s, Stufe UHBR20"],
["HDMI, Ultra96", 96, "für alle Anwendungen von HDMI 2.2"]
]} />

Ein vergoldeter Stecker ändert daran nichts. Digitale Signale kommen an oder nicht. Wichtig sind Länge und die zertifizierte Datenrate des Kabels. Bei DisplayPort 2.1 hat VESA die Kabel überarbeitet, damit DP40-Kabel auch über zwei Meter und DP80-Kabel über einen Meter Länge ihr volles Tempo halten.

Welches Kabel welche Bildrate bei deinem Monitor schafft, rechnet dir [Kabel und Standard](/fehler/anschluesse-und-netzwerk/monitor-hertz/#kabel-und-standard) aus.

## USB: viele Namen, eine Zahl {#usb-viele-namen-fuenf-geschwindigkeiten}

Die Namen für USB wurden mehrfach geändert. Das zuständige Gremium, das USB Implementers Forum, empfiehlt den Herstellern deshalb inzwischen, nur noch die Datenrate zu nennen: USB 5 Gbps, 10 Gbps, 20 Gbps, 40 Gbps und mit USB4 Version 2.0 auch 80 Gbps. Verlass dich auf diese Zahl. Die Form des Steckers sagt darüber nichts aus.

<Bars title="USB nach Datenrate" unit=" Gbit/s" rows={[
["USB 2.0", 0.48, "Maus, Tastatur, Drucker. Meist schwarze Buchsen."],
["USB 5 Gbit/s", 5, "Früher USB 3.0. Meist blaue Buchsen."],
["USB 10 Gbit/s", 10, "Externe SSDs. Oft rot oder türkis."],
["USB 20 Gbit/s", 20, "Nur als USB-C."],
["USB4 und Thunderbolt", 40, "Nur als USB-C. Überträgt auch Bild."],
["USB4 Version 2.0", 80, "Nur als USB-C."]
]} />

Auch hier zählt das Kabel. Viele günstige USB-C-Kabel übertragen Daten nur mit USB-2.0-Tempo und laden langsam. Für Bildschirme und schnelle SSDs brauchst du ein Kabel, das die Datenrate ausdrücklich nennt. Zertifizierte Kabel tragen ein Logo mit Datenrate und Ladeleistung, etwa „80 Gbps, 240W“.
