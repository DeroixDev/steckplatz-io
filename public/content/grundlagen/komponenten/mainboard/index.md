---
title: "Mainboard"
description: "Die Platine, die alles verbindet, vom Sockel bis zur Anschlussblende."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
---

<Model3d part="mainboard" caption="Ein ATX-Board von allen Seiten. Links die Anschlüsse nach außen, rechts oben der RAM." />

## Aufbau einer Platine {#aufbau-einer-platine}

Das Mainboard rechnet selbst nichts. Es verbindet, versorgt und steuert. Drehst du das Modell so, dass die Anschlüsse links liegen, findest du fast alles an derselben Stelle wie auf deinem eigenen Board:

<Flow title="Rundgang, oben links beginnend" steps={[
["CPU-Strom", "4+4 oder 8+8 Pin in der oberen linken Ecke. Wird am häufigsten vergessen."],
["Spannungswandler unter Kühlkörpern", "Sie machen aus 12 Volt die gut 1 Volt für die CPU."],
["Sockel", "Quadratischer Rahmen mit Hebel. Er bestimmt, welche Prozessoren passen."],
["RAM-Slots", "Zwei oder vier schmale Steckplätze rechts davon."],
["24-Pin-Strom", "Am rechten Rand. Daneben meist Status-LEDs."],
["M.2 und PCIe", "In der unteren Hälfte. Der oberste lange Slot ist für die Grafikkarte."],
["Frontanschlüsse", "Am unteren Rand: Taster, USB, Audio."]
]} />

## Chipsatz und Anschlüsse {#chipsatz-und-anschluesse}

Ein Teil der Leitungen kommt direkt aus der CPU: RAM, Grafikkarte und meist die erste <GlossaryTooltip termKey="m2">M.2-SSD</GlossaryTooltip>. Alles andere hängt am <GlossaryTooltip termKey="chipsatz">Chipsatz</GlossaryTooltip>. Er legt fest, wie viele schnelle USB-Anschlüsse, SATA-Ports und weitere SSDs möglich sind und ob du übertakten darfst.

Der Chipsatz gibt die Obergrenze vor. Was davon wirklich als Buchse auf dem Board landet, entscheidet der Hersteller. Vergleich deshalb immer die Anschlüsse und nicht nur den Chipsatznamen.

| Frage | Wo nachsehen |
| --- | --- |
| Wie viele M.2-Slots, und mit welcher Generation? | Datenblatt, Abschnitt Storage |
| Schaltet ein Slot andere ab? | Handbuch, Fußnoten bei Storage |
| WLAN eingebaut? | WiFi im Namen, Antennen hinten |
| USB-C für die Gehäusefront? | Anschluss "Type-C Front Panel" |
| Wie viele Lüfteranschlüsse? | Handbuch, meist CPU_FAN und SYS_FAN |

## Spannungsversorgung verstehen {#spannungsversorgung-verstehen}

Das Netzteil liefert 12 Volt. Die CPU braucht etwas über 1 Volt, dafür bei 140 Watt weit über 100 Ampere. Diese Umwandlung übernehmen die <GlossaryTooltip termKey="vrm">Spannungswandler</GlossaryTooltip>, kurz VRM. Dabei entsteht Wärme, deshalb sitzen Kühlkörper darauf.

Mehr Phasen verteilen den Strom auf mehr Schultern. Eine Zahl wie 14+2+1 ist trotzdem kein Qualitätssiegel, weil Hersteller unterschiedlich zählen. Verlässlich sind Tests, in denen die Temperatur der Wandler unter Last gemessen wird.

Für einen sparsamen Sechs- oder Achtkerner genügt fast jedes Board ab der Mittelklasse. Erst bei Prozessoren mit 200 Watt und mehr lohnt sich ein genauer Blick. Was du dir sparen kannst, steht unter [Mainboard kaufen](/kaufen/kaufberatung/mainboard-kaufen/).

<Alert variant="update">
<AlertContent>
<AlertTitle>Das BIOS gehört zum Board</AlertTitle>

Der Funktionsumfang steckt auch in der Software. Regelmäßige Updates bringen Unterstützung für neue Prozessoren und stabileren Speicher. Wie das geht: [BIOS aktualisieren](/bauen/erster-start/bios-update/).

</AlertContent>
</Alert>
