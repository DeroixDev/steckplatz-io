---
title: "Systematisch vorgehen"
description: "Beobachten, eingrenzen, testen, notieren."
updated: 2026-12-21
related:
  - /fehler/diagnose/minimalsystem/
  - /fehler/diagnose/protokolle-auswerten/
  - /fehler/diagnose/diagnose-tools/
sources:
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
---

Die meisten kaputten PCs sind nicht kaputt. Ein Kabel sitzt locker, ein Treiber spinnt, eine Einstellung stimmt nicht. Teuer wird es erst, wenn man auf Verdacht Teile tauscht. Mit etwas Methode findest du die Ursache fast immer selbst.

<Facts items={[
["Wichtigste Regel", "Eine Änderung", "dann testen"],
["Reihenfolge", "Kostenlos zuerst", "dann billig, dann teuer"],
["Werkzeug", "Zettel und Stift", "oder die Notizen im Handy"],
["Meistens schuld", "Sitz und Einstellung", "selten ein Defekt"]
]} />

<ButtonLink href="/fehlerfinder/">Fehlerfinder starten</ButtonLink>

## Symptom genau beschreiben {#symptom-genau-beschreiben}

"Er geht nicht" hilft niemandem. Diese vier Fragen machen daraus etwas Brauchbares:

<Flow steps={[
["Was passiert genau?", "Geht er aus, startet er neu, friert er ein, kommt ein Bluescreen? Das sind vier verschiedene Fehler."],
["Wann passiert es?", "Beim Start, im Leerlauf, unter Last, nach einer bestimmten Zeit?"],
["Seit wann?", "Was war kurz davor? Neues Teil, Update, Umzug, Gewitter?"],
["Kannst du es auslösen?", "Ein Fehler, den du wiederholen kannst, ist schon halb gefunden."]
]} />

<Decide question="Wann tritt dein Fehler auf?" options={[
["Direkt beim Einschalten", "Hardware oder Stecker", "Windows hat damit noch nichts zu tun. Schau auf die Status-LEDs am Board.", "/fehler/diagnose/debug-leds-und-pieptoene/", "Debug-LEDs lesen"],
["Beim Laden von Windows", "Treiber, Laufwerk oder RAM-Profil", "Startet er im abgesicherten Modus, ist die Hardware meist in Ordnung.", "/fehler/startprobleme/bootschleife/", "Bootschleife"],
["Nur unter Last", "Temperatur oder Strom", "Beides lässt sich gezielt testen.", "/fehler/abstuerze/absturz-unter-last/", "Abstürze unter Last"],
["Zufällig, auch im Leerlauf", "RAM, Undervolting, Laufwerk", "Setz zuerst alle Tuning-Einstellungen zurück und teste dann den Speicher.", "/fehler/abstuerze/freeze/", "PC friert ein"]
]} />

<Causes title="Was am Ende meistens dahintersteckt" items={[
["Etwas sitzt nicht richtig", "oft", "Der Fehler begann nach einem Umbau, Transport oder einer Reinigung.", "Alle Stecker und Karten einmal lösen und neu einsetzen."],
["Eine Einstellung ist zu scharf", "oft", "Speicherprofil, Undervolting oder Übertaktung sind aktiv. Der Fehler tritt unter Last oder unregelmäßig auf.", "BIOS auf Standardwerte, dann erneut testen."],
["Treiber oder Software", "oft", "Der Fehler begann nach einem Update oder einer Installation und betrifft nur Windows.", "Update zurücknehmen, Treiber sauber neu installieren."],
["Wärme", "manchmal", "Der Fehler kommt erst nach einigen Minuten Last und verschwindet nach einer Pause.", "Temperaturen auslesen, reinigen, Lüfter prüfen."],
["Ein Teil ist defekt", "selten", "Der Fehler bleibt bei Standardwerten, frischem Windows und nach dem Umstecken.", "Teil durch Tauschen eingrenzen und reklamieren."]
]} />

## Immer nur eine Änderung {#immer-nur-eine-aenderung}

Das ist die wichtigste Regel. Steckst du den RAM um, spielst ein BIOS-Update ein und tauschst das Kabel in einem Rutsch, weißt du hinterher nicht, was geholfen hat. Und der Fehler kommt vielleicht zurück.

Beginne mit dem, was **kostenlos und umkehrbar** ist:

1. Neu starten, vollständig ausschalten
2. Stecker und Sitz aller Karten prüfen
3. Übertaktung, Undervolting und Speicherprofil zurücksetzen
4. Letzte Änderung rückgängig machen
5. Treiber sauber neu installieren
6. Teile ausbauen und einzeln testen, siehe [Minimalsystem aufbauen](/fehler/diagnose/minimalsystem/)
7. Erst jetzt Ersatz kaufen oder leihen

<Example title="Vier Maßnahmen, null Erkenntnis">

Ein PC stürzt gelegentlich ab. An einem Abend werden der Grafiktreiber erneuert, das BIOS aktualisiert, der RAM umgesteckt und Windows zurückgesetzt. Danach läuft er.

Zwei Wochen später ist der Fehler wieder da, und niemand weiß, welche der vier Maßnahmen geholfen hatte oder ob es Zufall war. Mit einer Änderung pro Durchgang hätte die Suche einen Abend länger gedauert und wäre damit erledigt gewesen.

</Example>

## Protokoll führen {#protokoll-fuehren}

Ein Zettel reicht. Nach dem vierten Versuch weiß niemand mehr, was er schon probiert hat.

```text
20.12., 14:10  Absturz nach 12 Min. Spiel, Bild schwarz, Lüfter voll
20.12., 14:30  Speicherprofil aus                     -> Absturz nach 15 Min.
20.12., 15:00  Leistungslimit Grafikkarte auf 70 %    -> 60 Min. stabil
Vermutung: Strom oder Karte. Als Nächstes: anderes PCIe-Kabel
```

<Checklist id="systematik" title="Bevor du um Hilfe bittest" items={["Symptom in einem Satz aufgeschrieben", "Alle Teile mit genauem Modell notiert", "Letzte Änderung benannt", "Liste der Versuche mit Ergebnis", "Stoppcode oder Foto der Anzeige"]} />

Mit so einer Liste bekommst du im Forum in Minuten brauchbare Antworten. Und bei einer [Reklamation](/fehler/reparatur/rma/) erspart sie dir Rückfragen.

<Quiz id="fehlersuche" />

<Myths items={[
["Bei einem Fehler zuerst Windows neu installieren", "falsch", "Das kostet Stunden und löscht alle Spuren. Sinnvoll ist es erst, wenn klar ist, dass die Hardware in Ordnung ist."],
["Wenn es einmal lief, kann es kein Sitzproblem sein", "falsch", "Stecker lockern sich durch Wärme, Transport und Vibration. Ein Riegel, der monatelang knapp hielt, kann von heute auf morgen den Kontakt verlieren."],
["Das teuerste Teil ist am ehesten schuld", "falsch", "Statistisch sind es Kabel, Einstellungen und Treiber. Teile tauschen kommt ganz am Ende."],
["Ein Fehler, der nur manchmal auftritt, lässt sich nicht finden", "teils", "Es dauert länger. Mit einem Protokoll erkennst du aber nach einigen Tagen ein Muster: Uhrzeit, Programm, Last, Temperatur."]
]} />
