---
title: "Stabilität und Temperaturen testen"
published: 2026-12-20
description: "Last erzeugen, Werte lesen, Probleme früh finden."
updated: 2026-12-21
related:
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
  - /fehler/abstuerze/absturz-unter-last/
  - /fehler/diagnose/diagnose-tools/
sources:
  - title: "PassMark: MemTest86, Laufzeit und Zahl der Durchgänge"
    url: "https://memtest86.com/tech_execution-time.html"
  - title: "TechPowerUp: Ryzen 9 7950X, Kühlung und Drosselung bei 95 Grad"
    url: "https://techpowerup.com/review/amd-ryzen-9-7950x-cooling-requirements-thermal-throttling"
  - title: "Tom's Hardware: Hot-Spot-Sensor bei RTX-50-Karten nicht mehr auslesbar"
    url: "https://www.tomshardware.com/pc-components/gpus/hotspot-temperature-sensor-on-nvidias-blackwell-gaming-gpus-is-still-accessible-if-you-have-access-to-nvidias-internal-mods-tool-nvidia-rtx-5070-ti-caught-throttling-at-107-c-over-poor-tim-application"
  - title: "Microsoft: Windows Hardware Error Architecture"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/whea/"
---

Der Rechner besteht Cinebench, 3DMark und eine Stunde Prime95. In einem bestimmten Spiel stürzt er trotzdem nach einer halben Stunde ab, jedes Mal, ohne Fehlermeldung. Ein langer Speichertest findet nach vierzig Minuten einen einzigen Fehler: Das Speicherprofil war für dieses Board eine Spur zu scharf. Eine Stufe weniger Takt, und das Spiel läuft.

Der Fehler, der hier passiert ist, ist der häufigste beim Testen: ein schneller Benchmark wird für einen Stabilitätstest gehalten. Plan einen Abend ein. Das meiste läuft von allein, und was du heute findest, musst du nicht in drei Wochen mitten im Spiel suchen.

## Warum ein Test allein nicht reicht {#warum-ein-test-nicht-reicht}

Instabilität heißt: Irgendwo im System kippt gelegentlich ein Bit. Wo das passiert, hängt an der Art der Last, und jedes Testprogramm belastet etwas anderes.

<Flow title="Was welcher Test findet" steps={[
["Speichertest", "Schreibt Muster in jeden Bereich des RAM und liest sie zurück. Findet Fehler, die nur bei bestimmten Bitmustern oder Adressen auftreten, also genau das, was ein zu scharfes Speicherprofil verursacht."],
["Prozessor unter Volllast", "Alle Kerne rechnen gleichzeitig. Das zieht maximalen Strom, erzeugt maximale Wärme und zeigt, ob Kühler und Spannungsversorgung mithalten."],
["Prozessor gründlich", "Programme wie OCCT oder Prime95 prüfen zusätzlich, ob die Ergebnisse stimmen. Sie finden Rechenfehler, die kein Absturz verrät."],
["Grafikkarte in Schleife", "Hohe Last über viele Minuten. Zeigt Abstürze, Bildfehler und ob die Karte ihre Temperatur hält."],
["Alles zusammen", "Erst im Spiel heizen CPU und Karte gemeinsam das Gehäuse auf. Manche Fehler zeigen sich nur, wenn alles warm ist."]
]} />

Deshalb gilt die Reihenfolge: zuerst der RAM, und zwar am längsten. Speicherfehler können schon die Windows-Installation beschädigen und sehen später aus wie alles Mögliche, vom Bluescreen bis zur kaputten Spieldatei.

## Die Tests {#welche-tests-sinnvoll-sind}

| Teil | Programm | Dauer | Zeigt |
| --- | --- | --- | --- |
| RAM | MemTest86 vom USB-Stick | 4 Durchgänge ab Werk, etwa 2 Stunden | Speicherfehler, zu scharfes Profil |
| CPU | Cinebench 2024 in Schleife | 10 Min. | Kühlung, grobe Instabilität |
| CPU, gründlich | OCCT oder Prime95 | 30 bis 60 Min. | Auch seltene Rechenfehler |
| Grafikkarte | 3DMark Steel Nomad in Schleife | 20 Min. | Abstürze, Bildfehler |
| Alles zusammen | Ein anspruchsvolles Spiel | 1 bis 2 Stunden | Das echte Leben |

<Timeline title="Ein Testabend" note="Die Zeiten sind Mindestwerte. Wer übertaktet oder undervoltet, testet länger." items={[
["Start", "Sensoren öffnen", "HWiNFO im Sensormodus starten und laufen lassen. Raumtemperatur merken."],
["1 bis 2 Stunden", "Arbeitsspeicher", "Speichertest über alle Riegel. Du kannst etwas anderes tun, nur nicht an diesem PC."],
["20 Minuten", "Prozessor", "Volllast auf allen Kernen. Temperatur und Takt beobachten."],
["20 Minuten", "Grafikkarte", "Fordernder Benchmark in Schleife. Auf Bildfehler und Temperatur achten."],
["30 Minuten oder mehr", "Alles zusammen", "Ein aufwendiges Spiel."],
["Zum Schluss", "Werte notieren", "Höchsttemperaturen und Benchmarkergebnis aufschreiben. Sie sind dein Vergleich für später."]
]} />

## Werte beobachten {#werte-beobachten}

Lass nebenher HWiNFO laufen, nur mit den Sensoren. Diese Zeilen zählen:

- **CPU Package oder Tctl/Tdie:** Temperatur der CPU
- **GPU Temperature:** Temperatur des Grafikchips, bei vielen Karten zusätzlich **Hot Spot**, die heißeste Stelle
- **Effective Clock:** der tatsächliche Takt, verrät Drosselung
- **CPU Package Power, GPU Power:** Leistungsaufnahme
- **WHEA Errors:** von der Hardware gemeldete Fehler, müssen auf null bleiben

Die letzte Zeile ist die wichtigste und die am meisten übersehene. WHEA ist die Schnittstelle, über die Windows Hardwarefehler meldet und wenn möglich behebt. Ein Eintrag dort heißt: Die Hardware hat einen Fehler bemerkt. Oft läuft der PC einfach weiter, und du merkst nichts. Stabil ist er trotzdem nicht.

<Bars title="Temperaturen unter Dauerlast, grob eingeordnet" unit=" °C" max={100} rows={[["CPU im Spiel, normal", 75], ["CPU im Stresstest, normal", 90, "AM5-Prozessoren regeln planmäßig bis 95 °C"], ["Grafikkarte, normal", 75], ["Grafikkarte, Hot Spot", 90, "10 bis 20 Grad über dem Chip sind üblich"], ["SSD, Grenze", 80]]} note="Maßgeblich ist das Datenblatt deines Modells." />

Zwei Feinheiten. Ein Ryzen wie der 9 7950X taktet unter Volllast so lange hoch, bis er 95 Grad erreicht, und hält dann genau diese Temperatur. Das ist so konstruiert und schadet ihm laut AMD auch im Dauerbetrieb nicht. Ein besserer Kühler senkt dort nicht die Temperatur, sondern hebt den Takt. Und bei Nvidias RTX-50-Karten zeigen die üblichen Programme wie HWiNFO keinen verlässlichen Hot Spot an, weil Nvidia die Anzeige entfernt hat. Dort bleibt dir nur die Chiptemperatur.

## Ergebnisse einordnen {#ergebnisse-einordnen}

<Decide question="Was ist passiert?" options={[
["Alles durchgelaufen", "Fertig", "Notier dir Temperaturen und Punkte. Sie sind später dein Vergleichswert, wenn sich etwas langsam anfühlt."],
["RAM-Fehler", "Profil eine Stufe senken", "Schon ein einziger Fehler ist zu viel. Teste ohne XMP oder EXPO. Bleibt er, ist ein Riegel defekt.", "/fehler/startprobleme/ram-nicht-vollstaendig/#riegel-einzeln-testen", "Riegel einzeln testen"],
["WHEA-Fehler ohne Absturz", "Nicht ignorieren", "Die Hardware meldet Fehler, die es nicht geben dürfte. Erste Verdächtige sind alle Änderungen an Takt und Spannung: Speicherprofil, Undervolting, Übertaktung. Eine davon zurücknehmen und neu testen."],
["PC geht schlagartig aus", "Strom oder Temperatur", "Kein Bluescreen, einfach aus: Das Netzteil oder der Hitzeschutz hat abgeschaltet.", "/fehler/abstuerze/absturz-unter-last/", "Abstürze unter Last"],
["Bluescreen", "Stoppcode notieren", "Er grenzt die Ursache ein.", "/fehler/abstuerze/bluescreen/", "Bluescreen verstehen"],
["Temperatur am Anschlag", "Kühler prüfen", "Besonders, wenn der Wert in Sekunden hochschießt.", "/fehler/leistung-und-temperatur/pc-zu-heiss/", "PC wird zu heiß"]
]} />

Vergleich dein Ergebnis in Cinebench oder 3DMark mit anderen PCs gleicher Ausstattung. Liegst du mehr als zehn Prozent darunter, stimmt etwas nicht: [Weniger Leistung als erwartet](/fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/). Weitere Programme listet [Diagnose-Tools](/fehler/diagnose/diagnose-tools/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Sind solche Tests schädlich?", "Nein. Sie erzeugen Last, für die die Teile gebaut sind. Die Schutzmechanismen greifen, bevor etwas zu heiß wird."],
["Wie oft sollte ich testen?", "Nach dem Bau, nach jedem BIOS-Update mit neuen Speichereinstellungen, nach jedem Hardwaretausch und nach jeder Änderung an Spannung oder Takt. Sonst nur bei Problemen."]
]} />
