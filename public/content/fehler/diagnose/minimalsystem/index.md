---
title: "Minimalsystem aufbauen"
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
---

Ein PC besteht aus vielen möglichen Fehlerquellen. Das Minimalsystem dreht die Suche um: Du nimmst alles weg, was zum Starten nicht nötig ist, und fügst danach ein Teil nach dem anderen hinzu. Tritt der Fehler wieder auf, war es das letzte Teil.

<Facts items={[
["Idee", "Alles raus, was nicht nötig ist", "dann einzeln zurück"],
["Dauer", "30 bis 60 Minuten", "gründlich statt schnell"],
["Kosten", "Keine", "nur Geduld"],
["Ergebnis", "Ein schuldiges Teil", "oder der Beweis, dass keines es ist"]
]} />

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

<Example title="Schuld war das Gehäuse">

Ein PC startet nicht. Als Minimalsystem auf dem Karton läuft er sofort. Zurück im Gehäuse: wieder nichts. Board, CPU, RAM und Netzteil waren also in Ordnung.

Der Fehler steckte im Gehäuse selbst. Der Einschalter an der Front hatte einen Wackelkontakt. Ein Teil gar nicht erst auf die Liste der Verdächtigen zu setzen, ist der häufigste Denkfehler bei der Suche. Das Minimalsystem prüft auch Dinge, an die niemand denkt: Taster, Abstandshalter, Kabel der Front.

</Example>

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

<Matrix title="Was ein Kreuztest beweist" corner="Ergebnis" cols={["Das Teil ist", "Nächster Schritt"]} rows={[
["Fehler wandert mit dem Teil in den zweiten PC", "defekt", "reklamieren"],
["Teil läuft im zweiten PC einwandfrei", "in Ordnung", "im eigenen PC weitersuchen"],
["Fremdes Teil läuft im eigenen PC", "eigenes Teil verdächtig", "Gegenprobe im zweiten PC"],
["Fremdes Teil zeigt denselben Fehler im eigenen PC", "nicht schuld", "Board, Netzteil, Einstellungen prüfen"]
]} />

<Rule text="Ein Teil ist erst dann defekt, wenn der Fehler mit ihm umzieht." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Ich habe keinen zweiten PC und keine Ersatzteile.", "Dann hilft das Ausschlussverfahren trotzdem weit: einzelne Riegel, andere Slots, Prozessorgrafik statt Karte. Für den Rest fragen viele kleine PC-Läden nur eine geringe Prüfpauschale."],
["Muss ich das Board dafür ausbauen?", "Zuerst nicht. Teile abziehen genügt. Startet es auch dann nicht, lohnt der Aufbau auf dem Karton, weil er das Gehäuse als Ursache ausschließt."],
["Kann ich ohne RAM oder ohne CPU testen?", "Ohne RAM ja: Das Board sollte dann mit der Speicher-LED oder Pieptönen reagieren. Das zeigt, dass Board und CPU leben. Ohne CPU reagieren die meisten Boards gar nicht."],
["Wie oft darf ich Teile ein- und ausbauen?", "So oft wie nötig. Die Steckplätze sind für viele Steckvorgänge ausgelegt. Nur beim CPU-Sockel gilt: so selten wie möglich."]
]} />
