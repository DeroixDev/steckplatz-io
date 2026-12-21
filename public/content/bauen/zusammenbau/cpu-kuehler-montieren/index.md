---
title: "CPU-Kühler und Wärmeleitpaste"
description: "Halterung, Paste und gleichmäßiger Anpressdruck."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/kuehler-kaufen/
  - /bauen/optimieren/luefterkurven/
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
sources:
  - title: "Noctua: AMD AM5, alles was du wissen musst"
    url: "https://noctua.at/de/am5"
---

Der Kühler soll die Wärme der CPU möglichst ohne Umweg aufnehmen. Dafür braucht es drei Dinge: eine feste Halterung, eine dünne Schicht Paste und gleichmäßigen Druck. Die Bilder zeigen einen Turmkühler. Für eine Wasserkühlung gelten Halterung, Paste und Reihenfolge genauso.

<Facts items={[
["Dauer", "10 bis 20 Minuten", "AiO etwas länger"],
["Werkzeug", "PH2-Schraubendreher", "lang und magnetisch"],
["Schwierigkeit", "Mittel", "Anleitung des Kühlers lesen"],
["Häufigster Fehler", "Schutzfolie vergessen", "am Kühlerboden"]
]} />

## Halterung montieren {#halterung-montieren}

<BuildStep id="kuehler-halterung" />

Welche Teile du brauchst, hängt vom Sockel ab. Der Kühlerkarton enthält Material für mehrere Plattformen, es bleibt also immer etwas übrig.

| Sockel | Rückplatte |
| --- | --- |
| AMD AM5 | Die vorhandene bleibt am Board. Du löst nur die Kunststoffhalter auf der Vorderseite. |
| AMD AM4 | Wie AM5, aber die Rückplatte wird lose, sobald die Halter ab sind. Von hinten festhalten. |
| Intel LGA1700 und LGA1851 | Meist liegt eine eigene Rückplatte beim Kühler, sie kommt von hinten ans Board. |

Einzelne Kühler machen es anders. Im Zweifel gilt die Anleitung des Kühlers.

## Kühlerboden prüfen {#kuehlerboden-pruefen}

<BuildStep id="kuehler-unterseite" />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Folie ab?</AlertTitle>

Bleibt sie dran, überhitzt die CPU schon nach kurzer Zeit. Beim ersten Einbau passiert das erstaunlich oft.

</AlertContent>
</Alert>

## Wärmeleitpaste auftragen {#waermeleitpaste-auftragen}

<BuildStep id="waermeleitpaste" />

Metall auf Metall klingt nach perfektem Kontakt, ist es aber nicht. Beide Flächen sind unter dem Mikroskop rau, und in den Lücken sitzt Luft, die Wärme kaum leitet. Die <GlossaryTooltip termKey="waermeleitpaste">Wärmeleitpaste</GlossaryTooltip> verdrängt sie. Sie leitet aber schlechter als Metall, deshalb hilft viel nicht viel.

Statt eines Kleckses kannst du auch fünf Punkte setzen: einen mit 3 bis 4 mm in die Mitte und je einen kleinen Richtung Ecken. Auf großen CPUs verteilt sich die Paste damit sicherer bis an den Rand. Quillt am Ende ein wenig an der Seite heraus, schadet das bei üblicher Paste nicht, denn sie leitet keinen Strom. Flüssigmetall ist eine andere Sache und nichts für den ersten PC.

## Über Kreuz festziehen {#ueber-kreuz-festziehen}

<BuildStep id="kuehler-aufsetzen" />

Ziehst du eine Seite sofort ganz fest, kippt der Kühler und schiebt die Paste auf eine Seite. Deshalb immer abwechselnd, bis die Schrauben von selbst stoppen. Die Federn begrenzen den Druck, danach nicht weiter drehen.

Wackel am Ende vorsichtig am Kühler. Er darf sich nicht auf der CPU verdrehen lassen.

<Tabs title="Je nach Kühlerart" tabs={[
["Turmkühler", ["Lüfter für die Montage abnehmen, dann kommst du an die Schrauben", "Der Lüfter bläst Richtung Rückseite des Gehäuses", "Abstand zum RAM prüfen, bevor du festziehst", "Schrauben abwechselnd anziehen, bis sie von selbst stoppen"]],
["Wasserkühlung", ["Erst den Radiator im Gehäuse befestigen, dann die Pumpe aufsetzen", "Schläuche ohne Knick und ohne Zug verlegen", "Pumpe nicht am höchsten Punkt des Kreislaufs: Radiator oben oder Schläuche unten am Frontradiator", "Pumpenkabel an den dafür vorgesehenen Anschluss, auf volle Drehzahl gestellt"]],
["Beipackkühler", ["Paste ist bereits aufgetragen, nichts zusätzlich auftragen", "Bei AMD vier Schrauben über Kreuz, bei Intel vier Stifte diagonal eindrücken, bis sie klicken", "Bei Intel von der Rückseite prüfen, ob alle vier Stifte ganz durch das Board ragen"]]
]} />

## Lüfter anschließen {#luefter-anschliessen}

<BuildStep id="kuehler-luefter" />

Die Richtung erkennst du am Rahmen: Auf der Seite mit den Streben kommt die Luft heraus. Oft ist zusätzlich ein Pfeil eingeprägt. Hat der Kühler zwei Lüfter, blasen beide in dieselbe Richtung. Ragt der vordere über den RAM, darf er ein Stück höher sitzen.

Bei einer Wasserkühlung kommt die Pumpe an den Anschluss, den ihr Handbuch nennt, meist AIO_PUMP oder CPU_FAN.

## Wenn die Temperatur nicht stimmt {#wenn-die-temperatur-nicht-stimmt}

Steigt die CPU im BIOS ohne Last schnell auf 80 Grad oder mehr, schalt aus und prüf Folie, Sitz und Lüfter. Alles Weitere steht unter [PC wird zu heiß](/fehler/leistung-und-temperatur/pc-zu-heiss/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Paste ist danebengegangen. Was jetzt?", "Normale Paste leitet keinen Strom. Wisch sie mit einem trockenen Tuch oder etwas Isopropanol ab. Nur Flüssigmetall ist gefährlich für die Elektronik."],
["Ich musste den Kühler noch einmal abnehmen.", "Dann Paste auf beiden Flächen abwischen und neu auftragen. Einmal verteilte Paste schließt beim zweiten Aufsetzen Luft ein."],
["Der Kühler lässt sich minimal drehen.", "Ein wenig Spiel um die eigene Achse ist bei vielen Halterungen normal. Abheben oder kippen darf er nicht."],
["An welchen Anschluss kommt der Lüfter?", "An CPU_FAN. Ohne Lüfter an diesem Anschluss melden viele Boards beim Start einen Fehler."]
]} />
