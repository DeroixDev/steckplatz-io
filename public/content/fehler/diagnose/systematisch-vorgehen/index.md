---
title: "Systematisch vorgehen"
description: "Beobachten, eingrenzen, testen, notieren."
updated: 2026-12-20
related:
  - /fehler/diagnose/minimalsystem/
  - /fehler/diagnose/protokolle-auswerten/
  - /fehler/diagnose/diagnose-tools/
---

Die meisten kaputten PCs sind nicht kaputt. Ein Kabel sitzt locker, ein Treiber spinnt, eine Einstellung stimmt nicht. Teuer wird es erst, wenn man auf Verdacht Teile tauscht. Mit etwas Methode findest du die Ursache fast immer selbst.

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
