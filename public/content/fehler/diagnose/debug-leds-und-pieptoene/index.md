---
title: "Debug-LEDs, Codes und Pieptöne"
description: "Was dir das Mainboard vor dem ersten Bild sagt."
updated: 2026-12-21
related:
  - /fehler/startprobleme/kein-bild/
  - /fehler/diagnose/minimalsystem/
  - /fehler/startprobleme/ram-nicht-vollstaendig/
sources:
  - title: "ASUS: Fehlersuche mit den Q-LEDs des Mainboards"
    url: "https://www.asus.com/us/support/FAQ/1042678"
---

Bevor ein Bild erscheint, prüft das Mainboard nacheinander CPU, Speicher, Grafik und Laufwerk. Das heißt <GlossaryTooltip termKey="post">POST</GlossaryTooltip>. Bleibt es an einer Stelle hängen, zeigt es dir, wo.

<Facts items={[
["Wo", "Rechter Rand des Boards", "beim breiten Stromstecker"],
["Reihenfolge", "CPU, RAM, Grafik, Laufwerk", "von oben nach unten"],
["Normal", "Alle gehen aus", "nach wenigen Sekunden"],
["Fehler", "Eine bleibt an", "sie nennt die Station"]
]} />

## Die vier Status-LEDs {#die-vier-status-leds}

Sie sitzen meist am rechten Rand, in der Nähe des 24-poligen Steckers. Beim Start leuchten sie kurz nacheinander auf. Entscheidend ist die, die **dauerhaft** anbleibt.

<Diagram name="debug-leds" />

<Alert variant="update">
<AlertContent>
<AlertTitle>Erst warten, dann schrauben</AlertTitle>

Nach einem Umbau oder BIOS-Reset trainiert das Board den Speicher. Bei DDR5 bleibt die DRAM-LED dabei bis zu zehn Minuten an, während der Bildschirm schwarz ist. Das ist normal und kommt beim nächsten Start nicht wieder.

</AlertContent>
</Alert>

<Tabs title="Was du bei welcher LED prüfst" tabs={[
["CPU", ["Beide Stromstecker oben am Board eingerastet?", "Kennt das BIOS den Prozessor? Supportliste prüfen", "Prozessor herausnehmen, Sockel im Licht auf verbogene Kontakte ansehen", "Kühler zu fest oder schief angezogen?"]],
["DRAM", ["Beim ersten Start bis zu fünf Minuten warten", "Riegel herausnehmen und kräftig neu einsetzen", "Nur einen Riegel im zweiten Slot von der CPU aus testen", "BIOS zurücksetzen, wenn zuvor ein Profil aktiviert wurde"]],
["VGA", ["Monitorkabel an der Grafikkarte, nicht am Board?", "Stromstecker der Karte vollständig eingerastet?", "Karte herausnehmen und neu einsetzen, bis der Riegel am Slot klickt", "Anderes Kabel und anderen Eingang am Monitor probieren"]],
["BOOT", ["Wird die SSD im BIOS angezeigt?", "Ist überhaupt schon ein Betriebssystem installiert? Ohne leuchtet diese LED zu Recht", "Startreihenfolge im BIOS prüfen", "SSD neu einsetzen, anderen M.2-Slot probieren"]]
]} />

## Zweistellige Codes {#zweistellige-codes}

Teurere Boards haben eine kleine Anzeige mit zwei Zeichen. Die Liste steht hinten im Handbuch. Bei vielen Boards mit AMI-BIOS bedeuten diese Bereiche:

| Code | Bereich | Erster Verdacht |
| --- | --- | --- |
| 00, FF | Gar kein Start | CPU, Stromstecker, BIOS |
| 15 bis 55 | Speicher wird eingerichtet | RAM, Profil, Slots |
| 92 bis 99 | Steckkarten | Grafikkarte, M.2 |
| A0 bis A9 | Laufwerke, Start | SSD, Bootreihenfolge |
| AA | Windows übernimmt | Alles in Ordnung |

Nach dem Start zeigen viele Boards an derselben Stelle die CPU-Temperatur. Eine 45 ist dann kein Fehlercode.

<Example title="Drei Minuten Geduld">

Ein frisch gebauter PC zeigt kein Bild, die gelbe LED für den Speicher leuchtet. Nach dreißig Sekunden wird ausgeschaltet, der RAM umgesteckt, wieder eingeschaltet. Dasselbe. Nach dem fünften Versuch landet der Speicher in der Reklamation.

Der Ersatz verhält sich genauso. Diesmal bleibt der PC einfach an. Nach knapp drei Minuten erlischt die LED, das Bild erscheint. Das Board hatte den Speicher ausgemessen, und jedes Ausschalten hatte den Vorgang von vorn beginnen lassen.

</Example>

## Pieptöne {#pieptoene}

Dafür braucht es einen kleinen Lautsprecher am Frontpanel-Anschluss. Den liefern Boards kaum noch mit, er kostet rund zwei Euro. Die Muster unterscheiden sich je nach BIOS:

| Ton | Häufige Bedeutung |
| --- | --- |
| Einmal kurz | Alles in Ordnung |
| Wiederholt lang | Speicher fehlt oder sitzt nicht |
| Einmal lang, zwei- oder dreimal kurz | Grafikkarte |
| Dauerton | Strom oder Speicher |

<Flow title="Keine LED, keine Anzeige, kein Ton?" steps={[
["Leuchtet überhaupt etwas am Board?", "Nein: weiter mit 'PC geht nicht an'."],
["CPU-Strom oben links prüfen", "Der häufigste Grund, wenn die Lüfter drehen und sonst nichts passiert."],
["Auf das Nötigste reduzieren", "CPU, Kühler, ein Riegel. Alles andere heraus."]
]} />

Die nächsten Schritte stehen unter [PC geht nicht an](/fehler/startprobleme/pc-geht-nicht-an/) und [PC läuft, aber kein Bild](/fehler/startprobleme/kein-bild/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Mein Board hat keine LEDs. Was dann?", "Dann hilft ein kleiner Lautsprecher für den Frontpanel-Anschluss, er kostet wenige Euro. Ohne beides bleibt das Ausschlussverfahren mit dem Minimalsystem."],
["Die LEDs wechseln ständig durch. Ist das ein Fehler?", "Kurzes Durchlaufen ist der normale Selbsttest. Wiederholt sich die Folge endlos, startet das Board immer wieder neu, siehe Bootschleife."],
["Eine weiße LED leuchtet dauerhaft, aber der PC läuft.", "Bei manchen Boards bleibt die letzte LED an, solange kein Betriebssystem gefunden wurde, oder sie zeigt nur an, dass Strom anliegt. Das Handbuch nennt die Bedeutung."],
["Kann ich mich auf die LED verlassen?", "Sie nennt die Station, an der es hakt, nicht immer das schuldige Teil. Eine CPU-LED kann auch ein fehlender Stromstecker sein."]
]} />
