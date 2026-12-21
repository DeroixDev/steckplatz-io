---
title: "CPU-Kühler und Wärmeleitpaste"
published: 2026-12-19
description: "Halterung, Paste und gleichmäßiger Anpressdruck."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/kuehler-kaufen/
  - /bauen/optimieren/luefterkurven/
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
sources:
  - title: "Noctua: AMD AM5, alles was du wissen musst"
    url: "https://noctua.at/de/am5"
  - title: "Noctua: Versetzte Montage auf AM5, technischer Hintergrund"
    url: "https://noctua.at/de/offset-am5-mounting-technical-backgrounds"
  - title: "Noctua: Was die versetzten Montagebügel bringen"
    url: "https://www.noctua.at/en/support/faqs/why-should-i-use-the-offset-mounting-bars-and-what-can-i-expect"
  - title: "Noctua: Wärmeleitpaste auftragen und entfernen"
    url: "https://www.noctua.at/en/support/faqs/how-should-i-apply-the-nt-h1-or-nt-h2-thermal-paste-on-the-cpu-and-how-can-i-remove-it"
  - title: "Corsair: Wie du eine AiO-Wasserkühlung montierst"
    url: "https://www.corsair.com/explorer/diy-builder/cpu-coolers/how-should-you-mount-your-aio/"
---

Die CPU sitzt im Sockel, vor dir liegt der Kühlerkarton. Darin: Bügel, Schrauben und Rückplatten für ein halbes Dutzend Sockel, von denen du genau einen brauchst. Hier entscheidet sich, ob dein Prozessor unter Last entspannt bleibt oder an seiner Temperaturgrenze klebt. Mit Geschick hat das wenig zu tun, es kommt auf drei Dinge an: eine feste Halterung, eine dünne Schicht Paste und gleichmäßigen Druck.

Die Bilder zeigen einen Turmkühler. Für eine Wasserkühlung gelten Halterung, Paste und Druck genauso, die Unterschiede stehen weiter unten.

## Warum Druck und Paste zählen {#warum-druck-und-paste-zaehlen}

Die Wärme entsteht in den Rechenkernen unter dem Metalldeckel der CPU. Von dort muss sie durch den Deckel, über einen Spalt in den Kühlerboden und dann über Heatpipes in die Lamellen. Der Spalt ist das schwächste Glied.

Metall auf Metall klingt nach perfektem Kontakt, ist es aber nicht. Beide Flächen sind unter dem Mikroskop rau, und in den Lücken sitzt Luft, die Wärme kaum leitet. Die <GlossaryTooltip termKey="waermeleitpaste">Wärmeleitpaste</GlossaryTooltip> verdrängt diese Luft. Sie leitet aber deutlich schlechter als Metall. Das Ziel ist also nicht viel Paste, sondern eine Schicht, die gerade alle Lücken füllt und so dünn wie möglich ist.

Dafür sorgt der Anpressdruck. Er quetscht überschüssige Paste an den Rand. Ist er auf einer Seite stärker als auf der anderen, kippt der Kühler minimal, und auf der schwachen Seite bleibt eine dickere Schicht stehen. Genau deshalb wird über Kreuz angezogen.

<Flow title="Der Weg der Wärme" steps={[
["Rechenkerne", "Hier entsteht die Wärme, bei aktuellen Ryzen nicht in der Mitte, sondern zum unteren Rand hin."],
["Metalldeckel", "Verteilt die Wärme auf eine größere Fläche."],
["Wärmeleitpaste", "Füllt die Lücken zwischen Deckel und Kühlerboden. Je dünner, desto besser."],
["Kühlerboden und Heatpipes", "Nehmen die Wärme auf und tragen sie nach oben."],
["Lamellen und Lüfter", "Geben die Wärme an die Luft ab, die der Lüfter durchschiebt."]
]} />

## 1. Halterung montieren {#halterung-montieren}

<BuildStep id="kuehler-halterung" />

Welche Teile du brauchst, hängt vom Sockel ab:

| Sockel | Rückplatte |
| --- | --- |
| AMD AM5 | Die vorhandene bleibt am Board. Du löst nur die Kunststoffhalter auf der Vorderseite. |
| AMD AM4 | Wie AM5, aber die Rückplatte wird lose, sobald die Halter ab sind. Von hinten festhalten. |
| Intel LGA1700 und LGA1851 | Meist liegt eine eigene Rückplatte beim Kühler, sie kommt von hinten ans Board. |

Einzelne Kühler machen es anders, im Zweifel gilt ihre Anleitung. Leg die Teile für deinen Sockel heraus und pack den Rest zurück in den Karton, dann greifst du nicht versehentlich zur falschen Schraube.

Auf AM5 gibt es eine Feinheit. Die Rechenchips sitzen nicht unter der Mitte des Deckels, sondern zum Südrand hin, also Richtung Grafikkarte. Noctua bietet deshalb Bügel an, die den Kühler um 7 mm in diese Richtung versetzen. Der Hersteller nennt für Ryzen 7000 und 9000 realistisch 1 bis 3 Grad Vorteil. Wenn dein Kühler solche Bügel mitbringt, nimm sie. Nachkaufen musst du sie für einen ersten Bau nicht.

**Prüfpunkt:** Die Halterung sitzt fest und wackelt nicht. Die Gewindebolzen für den Kühler zeigen gerade nach oben.

**Was schiefgeht:** Bei AM4 fällt die Rückplatte heraus, während du vorn schraubst. Bei Intel sitzen die verschiebbaren Bolzen der Rückplatte auf der Markierung eines anderen Sockels, dann passen die Löcher nicht.

## 2. Kühlerboden prüfen {#kuehlerboden-pruefen}

<BuildStep id="kuehler-unterseite" />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Folie ab?</AlertTitle>

Bleibt sie dran, überhitzt die CPU schon nach kurzer Zeit. Beim ersten Bau passiert das erstaunlich oft, weil die Folie durchsichtig ist und exakt die Form des Bodens hat.

</AlertContent>
</Alert>

Ist auf dem Boden schon ein graues Raster aufgedruckt, ist das vorab aufgetragene Paste. Dann gibt es nichts aufzutragen, und Schritt 3 entfällt.

## 3. Wärmeleitpaste auftragen {#waermeleitpaste-auftragen}

<BuildStep id="waermeleitpaste" />

Der Klecks in der Mitte funktioniert. Auf den großen Deckeln aktueller CPUs verteilt sich die Paste aber nicht immer bis in die Ecken. Noctua empfiehlt für AM4, AM5, LGA1700 und LGA1851 deshalb fünf Punkte: einen größeren in der Mitte und vier kleinere Richtung Ecken. Für den mittleren reichen 3 bis 4 mm. Verstreichen musst du nichts, das erledigt der Druck.

Quillt am Ende ein wenig an der Seite heraus, schadet das bei üblicher Paste nicht, denn sie leitet keinen Strom. Flüssigmetall ist eine andere Sache und nichts für den ersten PC.

**Prüfpunkt:** Paste auf dem Deckel, kein Fingerabdruck auf dem Kühlerboden.

## 4. Aufsetzen und über Kreuz festziehen {#ueber-kreuz-festziehen}

<BuildStep id="kuehler-aufsetzen" />

Bevor du aufsetzt, entscheide die Richtung. Ein Turmkühler bläst nach hinten zum Hecklüfter. Die Schrift auf dem Kühler steht dann manchmal auf dem Kopf, das ist egal.

Setz ihn senkrecht von oben auf, ohne ihn auf der Paste zu verschieben. Dann beide Schrauben abwechselnd mit ein bis zwei Umdrehungen anziehen, bis sie von selbst stoppen. Bei vier Schrauben über Kreuz. Die Federn oder Anschläge begrenzen den Druck, nach dem Stopp drehst du nicht weiter.

**Prüfpunkt:** Wackel vorsichtig am Kühler. Ein wenig Spiel um die eigene Achse ist bei vielen Halterungen normal, abheben oder kippen darf er nicht.

**Was schiefgeht:** Eine Schraube wird sofort ganz angezogen, der Kühler kippt und schiebt die Paste zur Seite. Oder der Kühler wird noch einmal abgehoben, um nachzusehen. Dann zieht er Luft in die Paste. In beiden Fällen: abnehmen, Deckel und Boden reinigen, neu auftragen.

<Tabs title="Je nach Kühlerart" tabs={[
["Turmkühler", ["Lüfter für die Montage abnehmen, dann kommst du an die Schrauben", "Der Lüfter bläst Richtung Rückseite des Gehäuses", "Abstand zum RAM prüfen, bevor du festziehst", "Ragt der vordere Lüfter über den RAM, darf er ein Stück höher sitzen"]],
["Wasserkühlung", ["Erst den Radiator im Gehäuse befestigen, dann die Pumpe aufsetzen", "Radiator oben ist die beste Lage. Vorn montiert gehören die Schläuche nach unten", "Die Pumpe sitzt nie am höchsten Punkt: Dort sammelt sich Luft, und Luft in der Pumpe macht Geräusche", "Schläuche ohne Knick und ohne Zug verlegen"]],
["Beipackkühler", ["Paste ist bereits aufgetragen, nichts zusätzlich auftragen", "Bei AMD vier Schrauben über Kreuz, bei Intel vier Stifte diagonal eindrücken, bis sie klicken", "Bei Intel von der Rückseite prüfen, ob alle vier Stifte ganz durch das Board ragen"]]
]} />

## 5. Lüfter anschließen {#luefter-anschliessen}

<BuildStep id="kuehler-luefter" />

Die Blasrichtung erkennst du am Rahmen: Auf der Seite mit den Streben kommt die Luft heraus, oft ist zusätzlich ein Pfeil eingeprägt. Hat der Kühler zwei Lüfter, blasen beide in dieselbe Richtung. Bei einer Wasserkühlung kommt die Pumpe an den Anschluss, den ihr Handbuch nennt, meist AIO_PUMP oder CPU_FAN.

**Prüfpunkt:** Ein Kabel steckt auf CPU_FAN. Ohne Signal dort halten viele Boards beim Start an.

## Die erste Kontrolle {#wenn-die-temperatur-nicht-stimmt}

Beim ersten Start zeigt dir das BIOS die CPU-Temperatur. Steigt sie dort ohne Last schnell auf 80 Grad oder mehr, schalt aus und geh die Prüfpunkte von oben nach unten durch: Folie, Sitz, Lüfterkabel. Dass der Wert im BIOS höher liegt als später in Windows, ist dagegen normal, warum, steht unter [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/). Alles Weitere steht unter [PC wird zu heiß](/fehler/leistung-und-temperatur/pc-zu-heiss/).

<Example title="Dünn auf einer Seite, dick auf der anderen">

Ein Ryzen läuft unter Last ins Temperaturlimit, obwohl der Kühler für deutlich mehr Leistung ausgelegt ist. Folie ab, Lüfter dreht, Kabel stimmt.

Nach dem Abnehmen zeigt der Abdruck der Paste das Problem: Auf der einen Hälfte ist sie hauchdünn, auf der anderen steht ein dicker Rand. Eine Schraube war zuerst ganz angezogen worden. Deckel und Boden gereinigt, fünf Punkte gesetzt, abwechselnd angezogen: Unter derselben Last bleibt die CPU jetzt deutlich unter ihrer Grenze.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Paste ist danebengegangen. Was jetzt?", "Normale Paste leitet keinen Strom. Wisch sie mit einem trockenen Tuch oder etwas Isopropanol ab. Nur Flüssigmetall ist gefährlich für die Elektronik."],
["Ich musste den Kühler noch einmal abnehmen.", "Dann Paste auf beiden Flächen abwischen und neu auftragen. Einmal verteilte Paste schließt beim zweiten Aufsetzen Luft ein."]
]} />
