---
title: "Mainboard"
description: "Die Platine, die alles verbindet, vom Sockel bis zur Anschlussblende."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
sources:
  - title: "ASUS: Fehlersuche mit den Q-LEDs des Mainboards"
    url: "https://www.asus.com/us/support/FAQ/1042678"
  - title: "AMD: Chipsätze für Sockel AM5"
    url: "https://www.amd.com/en/products/processors/chipsets/am5.html"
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

## Was ein teureres Board mehr kann {#was-ein-teureres-board-mehr-kann}

Ein Mainboard macht den PC nicht schneller. Ein Prozessor rechnet auf einem günstigen Board genauso schnell wie auf dem Spitzenmodell, solange die Spannungsversorgung ausreicht. Der Aufpreis kauft Anschlüsse, Komfort und Reserve.

<Tiers pick="Mittelklasse" items={[
["Einstieg", "Büro-PC und sparsame Prozessoren", ["Ein bis zwei M.2-Slots", "Zwei bis vier RAM-Slots", "Wenige Lüfteranschlüsse", "Meist ohne WLAN und ohne Kühlkörper auf den Wandlern"]],
["Mittelklasse", "Fast jeder Spiele- und Arbeits-PC", ["Zwei bis drei M.2-Slots mit Kühlern", "Wandler mit Kühlkörpern, genug für Achtkerner und mehr", "USB-C für die Gehäusefront", "Debug-LEDs und BIOS-Update ohne CPU"]],
["Oberklasse", "Spitzen-CPU, viele Laufwerke, Übertakten", ["Vier und mehr M.2-Slots", "Sehr viele und schnelle USB-Buchsen", "Schnelleres LAN und neuestes WLAN", "Zweistellige Fehleranzeige, Taster direkt auf dem Board"]]
]} />

Zwei unscheinbare Funktionen sind ihr Geld oft wert. **Debug-LEDs** zeigen bei einem Startproblem, ob CPU, RAM, Grafik oder Laufwerk hakt. Und ein **BIOS-Update ohne CPU**, je nach Hersteller Flashback oder Q-Flash Plus genannt, rettet dich, wenn das Board einen neueren Prozessor ab Werk noch nicht kennt.

## Spannungsversorgung verstehen {#spannungsversorgung-verstehen}

Das Netzteil liefert 12 Volt. Die CPU braucht etwas über 1 Volt, dafür bei 140 Watt weit über 100 Ampere. Diese Umwandlung übernehmen die <GlossaryTooltip termKey="vrm">Spannungswandler</GlossaryTooltip>, kurz VRM. Dabei entsteht Wärme, deshalb sitzen Kühlkörper darauf.

Mehr Phasen verteilen den Strom auf mehr Schultern. Eine Zahl wie 14+2+1 ist trotzdem kein Qualitätssiegel, weil Hersteller unterschiedlich zählen. Verlässlich sind Tests, in denen die Temperatur der Wandler unter Last gemessen wird. Wie Hersteller Phasen zählen und welche Angaben im Datenblatt etwas sagen, steht in der Vertiefung [Spannungswandler auf dem Mainboard](/grundlagen/komponenten/spannungswandler/).

Für einen sparsamen Sechs- oder Achtkerner genügt fast jedes Board ab der Mittelklasse. Erst bei Prozessoren mit 200 Watt und mehr lohnt sich ein genauer Blick. Was du dir sparen kannst, steht unter [Mainboard kaufen](/kaufen/kaufberatung/mainboard-kaufen/).

<Alert variant="update">
<AlertContent>
<AlertTitle>Das BIOS gehört zum Board</AlertTitle>

Der Funktionsumfang steckt auch in der Software. Regelmäßige Updates bringen Unterstützung für neue Prozessoren und stabileren Speicher. Wie das geht: [BIOS aktualisieren](/bauen/erster-start/bios-update/).

</AlertContent>
</Alert>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Brauche ich WLAN auf dem Board?", "Nur, wenn kein Netzwerkkabel bis zum PC reicht. Ein Board mit WLAN bringt immer auch Bluetooth mit, das ist für Controller und Kopfhörer praktisch. Nachrüsten geht per Steckkarte oder USB-Stick."],
["Wie viele Lüfter kann ich anschließen?", "Zähl die vierpoligen Anschlüsse im Datenblatt. Reichen sie nicht, versorgt ein Y-Kabel oder ein kleiner Verteiler mehrere Lüfter an einem Anschluss."],
["Was bedeutet die Zahl hinter dem Chipsatz-Buchstaben?", "Die Generation. Der Buchstabe steht für die Klasse, die Zahl dafür, zu welcher Prozessorfamilie der Chipsatz gehört."],
["Kann ein Mainboard die Spieleleistung bremsen?", "Nur indirekt: wenn die Wandler unter einer sehr starken CPU überhitzen und drosseln oder wenn das BIOS veraltet ist. Bei passender Kombination nicht."]
]} />

Welche Kombinationen aus Sockel und Chipsatz es gibt, steht unter [Sockel und Chipsatz](/grundlagen/kompatibilitaet/sockel-und-chipsatz/). Worauf du beim Kauf achtest, unter [Mainboard kaufen](/kaufen/kaufberatung/mainboard-kaufen/).
