---
title: "Systematisch vorgehen"
published: 2026-12-20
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

Ein PC stürzt gelegentlich ab. An einem Abend werden der Grafiktreiber erneuert, das BIOS aktualisiert, der Speicher umgesteckt und Windows zurückgesetzt. Danach läuft er. Zwei Wochen später ist der Fehler wieder da, und niemand weiß, welche der vier Maßnahmen geholfen hatte, oder ob es Zufall war.

Mit einer Änderung pro Durchgang hätte die Suche einen Abend länger gedauert und wäre damit erledigt gewesen. Fast alle Fehler lassen sich selbst finden, wenn du drei Dinge beachtest: das Symptom genau beschreiben, immer nur eine Sache ändern und mitschreiben.

## Symptom genau beschreiben {#symptom-genau-beschreiben}

„Er geht nicht“ hilft niemandem, auch dir selbst nicht. Diese vier Fragen machen daraus etwas Brauchbares:

<Flow steps={[
["Was passiert genau?", "Geht er aus, startet er neu, friert er ein, kommt ein Bluescreen? Das sind vier verschiedene Fehler mit verschiedenen Ursachen."],
["Wann passiert es?", "Beim Start, im Leerlauf, unter Last, nach einer bestimmten Zeit, nach dem Aufwachen?"],
["Seit wann?", "Was war kurz davor? Neues Teil, Update, Umzug, Gewitter, eine Einstellung im BIOS?"],
["Kannst du es auslösen?", "Ein Fehler, den du gezielt wiederholen kannst, ist schon halb gefunden."]
]} />

Mit den Antworten auf die ersten beiden Fragen führt dich der Fehlerfinder direkt zum passenden Artikel.

<ButtonLink href="/fehlerfinder/">Fehlerfinder starten</ButtonLink>

## Immer nur eine Änderung {#immer-nur-eine-aenderung}

Das ist die wichtigste Regel. Änderst du drei Dinge auf einmal, weißt du hinterher nicht, was geholfen hat, und der Fehler kommt vielleicht zurück. Beginne mit dem, was nichts kostet und sich rückgängig machen lässt:

1. Vollständig ausschalten und neu starten.
2. Stecker und Sitz aller Karten und Riegel prüfen.
3. Übertaktung, Undervolting und Speicherprofil zurücksetzen.
4. Die letzte Änderung rückgängig machen.
5. Treiber sauber neu installieren.
6. Teile ausbauen und einzeln testen, siehe [Minimalsystem aufbauen](/fehler/diagnose/minimalsystem/).
7. Erst jetzt Ersatz kaufen oder leihen.

Die Reihenfolge folgt einer einfachen Beobachtung: Die meisten kaputten PCs sind nicht kaputt.

<Causes title="Was am Ende meistens dahintersteckt" items={[
["Etwas sitzt nicht richtig", "oft", "Der Fehler begann nach einem Umbau, Transport oder einer Reinigung.", "Alle Stecker und Karten einmal lösen und neu einsetzen."],
["Eine Einstellung ist zu scharf", "oft", "Speicherprofil, Undervolting oder Übertaktung sind aktiv. Der Fehler tritt unter Last oder unregelmäßig auf.", "BIOS auf Standardwerte, dann erneut testen."],
["Treiber oder Software", "oft", "Der Fehler begann nach einem Update oder einer Installation und betrifft nur Windows.", "Update zurücknehmen, Treiber sauber neu installieren."],
["Wärme", "manchmal", "Der Fehler kommt erst nach einigen Minuten Last und verschwindet nach einer Pause.", "Temperaturen auslesen, reinigen, Lüfter prüfen."],
["Ein Teil ist defekt", "selten", "Der Fehler bleibt bei Standardwerten, frischem Windows und nach dem Umstecken.", "Teil durch Tauschen eingrenzen und reklamieren."]
]} />

Ein Stecker, der monatelang gehalten hat, kann trotzdem von heute auf morgen den Kontakt verlieren. Wärme, Transport und Vibration lockern ihn. „Es lief doch“ schließt einen Sitzfehler also nicht aus.

## Protokoll führen {#protokoll-fuehren}

Ein Zettel reicht. Nach dem vierten Versuch weiß niemand mehr, was er schon probiert hat, und gerade Fehler, die nur manchmal auftreten, zeigen ihr Muster erst nach einigen Tagen: immer zur selben Uhrzeit, mit demselben Programm, bei derselben Temperatur.

```text
20.12., 14:10  Absturz nach 12 Min. Spiel, Bild schwarz, Lüfter voll
20.12., 14:30  Speicherprofil aus                     -> Absturz nach 15 Min.
20.12., 15:00  Leistungslimit Grafikkarte auf 70 %    -> 60 Min. stabil
Vermutung: Strom oder Karte. Als Nächstes: anderes PCIe-Kabel
```

Windows schreibt übrigens selbst mit. Was du dort rund um einen Absturz findest, steht unter [Protokolle auswerten](/fehler/diagnose/protokolle-auswerten/).

<Checklist id="systematik" title="Bevor du um Hilfe bittest" items={["Symptom in einem Satz aufgeschrieben", "Alle Teile mit genauem Modell notiert", "Letzte Änderung benannt", "Liste der Versuche mit Ergebnis", "Stoppcode oder Foto der Anzeige"]} />

Mit so einer Liste bekommst du im Forum schnell brauchbare Antworten, und bei einer [Reklamation](/fehler/reparatur/rma/) erspart sie dir Rückfragen. Windows neu zu installieren gehört übrigens nicht an den Anfang: Es kostet Stunden und löscht alle Spuren. Sinnvoll ist es erst, wenn feststeht, dass die Hardware in Ordnung ist.

<Quiz id="fehlersuche" />
