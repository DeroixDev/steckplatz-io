---
title: "Minimalsystem aufbauen"
description: "Mit so wenig Teilen wie möglich den Schuldigen finden."
updated: 2026-12-19
related:
  - /fehler/diagnose/systematisch-vorgehen/
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /fehler/reparatur/rma/
---

Ein PC besteht aus vielen möglichen Fehlerquellen. Das Minimalsystem dreht die Suche um: Du nimmst alles weg, was zum Starten nicht nötig ist, und fügst danach ein Teil nach dem anderen hinzu. Tritt der Fehler wieder auf, war es das letzte Teil.

## Was bleibt drin {#was-bleibt-drin}

| Teil | Bleibt |
| --- | --- |
| Mainboard und Netzteil | ja, mit 24-Pin- und CPU-Stecker |
| CPU mit Kühler | ja |
| RAM | ein Riegel, im Slot laut Handbuch, meist der zweite von der CPU aus |
| Grafikkarte | nur, wenn die CPU keine integrierte Grafik hat |
| SSDs, Festplatten, USB-Geräte | nein |
| Gehäuselüfter, RGB, Frontstecker | nein, bis auf den Einschalter |

Schalt vor jedem Umbau das Netzteil aus und zieh das Netzkabel.

## Schrittweise erweitern {#schrittweise-erweitern}

Startet das Minimalsystem bis ins BIOS, baust du in dieser Reihenfolge wieder auf:

1. Zweiter RAM-Riegel.
2. Grafikkarte, Monitor an die Karte umstecken.
3. SSD mit dem Betriebssystem.
4. Weitere Laufwerke.
5. USB-Geräte, Frontanschlüsse und Lüfter.

Immer nur ein Teil, dann testen. Zwei auf einmal sparen eine Minute und kosten dich am Ende die Antwort.

## Wenn auch das nicht startet {#wenn-auch-das-nicht-startet}

Dann bleiben fünf Verdächtige. Geh sie nach Aufwand durch:

1. Den anderen RAM-Riegel probieren, danach einen anderen Slot.
2. [BIOS zurücksetzen](/fehler/startprobleme/kein-bild/).
3. Board [auf dem Karton](/bauen/zusammenbau/test-ausserhalb/) testen, um das Gehäuse auszuschließen.
4. CPU ausbauen und den Sockel auf [verbogene Pins](/fehler/reparatur/verbogene-pins/) prüfen.
5. Kreuztest.

## Kreuztest mit anderen Teilen {#kreuztest-mit-anderen-teilen}

Ein Teil gilt erst dann als defekt, wenn es auch in einem zweiten PC Probleme macht oder der Fehler mit einem Ersatzteil verschwindet. Beginne mit dem, was sich leicht tauschen lässt: RAM, Grafikkarte, Netzteil. CPU und Board kommen zuletzt.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Beim Netzteiltausch</AlertTitle>

Immer auch dessen eigene Kabel verwenden. Kabel eines anderen Modells können Bauteile zerstören.

</AlertContent>
</Alert>

Hast du kein zweites System, frag bei einem PC-Laden in der Nähe nach. Ein solcher Test kostet meist weniger als ein falsch bestelltes Ersatzteil.
