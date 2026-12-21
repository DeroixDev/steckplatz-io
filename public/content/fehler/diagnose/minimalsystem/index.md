---
title: "Minimalsystem aufbauen"
published: 2026-12-19
description: "Mit so wenig Teilen wie möglich den Schuldigen finden."
updated: 2026-12-21
related:
  - /fehler/diagnose/systematisch-vorgehen/
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /fehler/reparatur/rma/
sources:
  - title: "ASUS: Fehlersuche mit den Q-LEDs des Mainboards"
    url: "https://www.asus.com/us/support/FAQ/1042678"
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
  - title: "NZXT: Modulare Netzteilkabel sind nicht austauschbar"
    url: "https://nzxt.com/blogs/news/psu-cable-compatibility"
---

Du nimmst alles weg, was zum Starten nicht nötig ist, und baust danach ein Teil nach dem anderen wieder an. Startet der PC erst nicht mehr, nachdem ein bestimmtes Teil dazugekommen ist, war es dieses Teil. Das klingt umständlich, ist aber der einzige Weg, der bei einem PC mit zwanzig möglichen Fehlerquellen sicher zu einer Antwort führt.

## Was drin bleibt {#was-bleibt-drin}

Schalt vor jedem Umbau das Netzteil aus und zieh das Netzkabel.

| Teil | Bleibt |
| --- | --- |
| Mainboard und Netzteil | ja, mit 24-Pin-Stecker und Stromstecker des Prozessors |
| Prozessor mit Kühler | ja |
| Arbeitsspeicher | ein Riegel, im Slot laut Handbuch, meist der zweite von der CPU aus |
| Grafikkarte | nur, wenn der Prozessor keine eigene Grafik hat |
| SSDs, Festplatten, Zusatzkarten | nein |
| USB-Geräte, Netzwerk- und Audiokabel | nein, bis auf eine Tastatur |
| Gehäuselüfter, Beleuchtung, Frontstecker | nein, bis auf den Einschalter |

Startet das Minimalsystem bis ins BIOS, baust du in dieser Reihenfolge wieder an und testest nach jedem Teil:

1. Zweiter Speicherriegel.
2. Grafikkarte, Monitor an die Karte umstecken.
3. SSD mit dem Betriebssystem.
4. Weitere Laufwerke.
5. USB-Geräte, Frontanschlüsse, Lüfter.

Immer nur ein Teil. Zwei auf einmal sparen eine Minute und kosten dich am Ende die Antwort.

<Example title="Schuld war das Gehäuse">

Ein PC startet nicht. Als Minimalsystem auf dem Karton läuft er sofort. Zurück im Gehäuse: wieder nichts. Board, Prozessor, Speicher und Netzteil waren also in Ordnung.

Der Einschalter an der Front hatte einen Wackelkontakt. Ein Teil gar nicht erst auf die Liste der Verdächtigen zu setzen, ist der häufigste Denkfehler bei der Suche.

</Example>

## Wenn auch das nicht startet {#wenn-auch-das-nicht-startet}

Dann bleiben wenige Verdächtige. Geh sie nach Aufwand durch:

1. Den anderen Speicherriegel probieren, danach einen anderen Slot.
2. [BIOS zurücksetzen](/fehler/startprobleme/kein-bild/#bios-zuruecksetzen).
3. Board [auf dem Karton](/bauen/zusammenbau/test-ausserhalb/) testen, um Gehäuse, Abstandshalter und Taster auszuschließen.
4. Ganz ohne Speicher starten. Meldet sich das Board dann mit der DRAM-LED oder mit Pieptönen, leben Board und Prozessor zumindest.
5. Prozessor ausbauen und den Sockel auf [verbogene Pins](/fehler/reparatur/verbogene-pins/) prüfen.

## Kreuztest {#kreuztest-mit-anderen-teilen}

Ein Teil gilt erst dann als defekt, wenn der Fehler mit ihm umzieht: wenn es auch in einem zweiten PC Probleme macht, oder wenn der Fehler mit einem Ersatzteil verschwindet. Beginne mit dem, was sich leicht tauschen lässt, also Speicher, Grafikkarte und Netzteil. Prozessor und Board kommen zuletzt, der Sockel verträgt so wenige Steckvorgänge wie möglich.

<Matrix title="Was ein Kreuztest beweist" corner="Ergebnis" cols={["Das Teil ist", "Nächster Schritt"]} rows={[
["Fehler wandert mit dem Teil in den zweiten PC", "defekt", "reklamieren"],
["Teil läuft im zweiten PC einwandfrei", "in Ordnung", "im eigenen PC weitersuchen"],
["Fremdes Teil läuft im eigenen PC", "eigenes Teil verdächtig", "Gegenprobe im zweiten PC"],
["Fremdes Teil zeigt denselben Fehler im eigenen PC", "nicht schuld", "Board, Netzteil, Einstellungen prüfen"]
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Beim Netzteiltausch</AlertTitle>

Immer auch dessen eigene Kabel verwenden. Die Buchsen am Netzteil sind nicht genormt: Auch wenn ein Kabel passt, kann es bei einem anderen Modell oder einer anderen Generation 12 Volt dorthin legen, wo Masse sein sollte. Das zerstört Netzteil und angeschlossene Teile.

</AlertContent>
</Alert>

Hast du kein zweites System, frag im Bekanntenkreis oder bei einem PC-Laden in der Nähe. Ein solcher Test kostet meist weniger als ein falsch bestelltes Ersatzteil.
