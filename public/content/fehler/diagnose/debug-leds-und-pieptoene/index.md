---
title: "Debug-LEDs, Codes und Pieptöne"
published: 2026-12-20
description: "Was dir das Mainboard vor dem ersten Bild sagt."
updated: 2026-12-21
related:
  - /fehler/startprobleme/kein-bild/
  - /fehler/diagnose/minimalsystem/
  - /fehler/startprobleme/ram-nicht-vollstaendig/
sources:
  - title: "ASUS: Fehlersuche mit den Q-LEDs des Mainboards"
    url: "https://www.asus.com/us/support/FAQ/1042678"
  - title: "ASUS: Häufige Q-Codes und Fehlersuche"
    url: "https://www.asus.com/support/faq/1043948/"
  - title: "ASRock: Piep- und Debugcodes der AMI-UEFI-Firmware"
    url: "https://www.asrock.com/support/faq.asp?k=beep+code"
  - title: "Guru3D: ASRock nennt Trainingszeiten für DDR5 beim ersten Start (September 2022)"
    url: "https://www.guru3d.com/news-story/asrock-x670e-steel-legend-motherboard-memory-training-requires-hundreds-of-seconds-at-first-boot.html"
---

Nur die LED, die dauerhaft leuchtet, zählt. Bevor ein Bild erscheint, prüft das Mainboard nacheinander Prozessor, Speicher, Grafik und Laufwerk. Das heißt <GlossaryTooltip termKey="post">POST</GlossaryTooltip>. Bei jeder Station leuchtet kurz eine LED auf und erlischt wieder, sobald die Station geschafft ist. Bleibt der Start an einer Stelle hängen, bleibt deren LED an.

Sie nennt dir die Station, nicht zwingend das kaputte Teil. Eine CPU-LED leuchtet auch, wenn nur der Stromstecker des Prozessors fehlt, und auf AMD-Systemen hängt der Speicher so eng am Prozessor, dass sich beide gegenseitig verdächtig machen.

<Diagram name="debug-leds" />

## Erst warten {#erst-warten}

Leuchtet die DRAM-LED bei einem frisch gebauten PC, nach einem Speichertausch oder einem BIOS-Update, ist das zunächst normal. Das Board misst den Speicher aus, und bei DDR5 dauert das. ASRock nennt für eines seiner AM5-Boards rund 100 Sekunden mit zwei Riegeln und um die sieben Minuten mit vier doppelseitigen. Der Bildschirm bleibt so lange schwarz.

Wer in dieser Zeit ausschaltet, schickt das Board zurück an den Anfang. Gib ihm zehn Minuten, bevor du schraubst.

<Example title="Drei Minuten Geduld">

Ein frisch gebauter PC zeigt kein Bild, die gelbe LED für den Speicher leuchtet. Nach dreißig Sekunden wird ausgeschaltet, der Speicher umgesteckt, wieder eingeschaltet. Dasselbe. Nach dem fünften Versuch landet der Speicher in der Reklamation.

Der Ersatz verhält sich genauso. Diesmal bleibt der PC einfach an. Nach knapp drei Minuten erlischt die LED, das Bild erscheint. Jedes Ausschalten hatte das Ausmessen von vorn beginnen lassen.

</Example>

## Die vier Status-LEDs {#die-vier-status-leds}

Sie sitzen meist am rechten Rand des Boards, in der Nähe des breiten Stromsteckers, und heißen CPU, DRAM, VGA und BOOT.

<Tabs title="Was du bei welcher LED prüfst" tabs={[
["CPU", ["Stromstecker des Prozessors oben links eingerastet? Bei zwei Buchsen beide belegen", "Kennt das BIOS den Prozessor? Liste der unterstützten Prozessoren auf der Supportseite des Boards prüfen", "Kühler gleichmäßig angezogen? Zu viel Druck auf einer Seite stört den Kontakt im Sockel", "Prozessor herausnehmen und den Sockel im schrägen Licht auf verbogene Kontakte ansehen"]],
["DRAM", ["Beim ersten Start bis zu zehn Minuten warten", "Riegel herausnehmen und kräftig neu einsetzen, bis beide Seiten klicken", "Nur einen Riegel im zweiten Slot von der CPU aus testen, dann den anderen", "BIOS zurücksetzen, wenn zuvor ein Speicherprofil aktiviert wurde"]],
["VGA", ["Monitorkabel an der Grafikkarte, nicht am Board?", "Stromstecker der Karte vollständig eingerastet?", "Karte herausnehmen und neu einsetzen, bis die Raste am Slot klickt", "Bei manchen Boards meldet die LED auch Probleme mit anderen Steckkarten oder M.2-Laufwerken"]],
["BOOT", ["Ist überhaupt schon ein Betriebssystem installiert? Ohne leuchtet diese LED zu Recht", "Wird die SSD im BIOS angezeigt?", "Startreihenfolge im BIOS prüfen", "SSD neu einsetzen und festschrauben, anderen M.2-Slot probieren"]]
]} />

Wie es nach der LED weitergeht, mit allen Handgriffen der Reihe nach, steht unter [PC läuft, aber kein Bild](/fehler/startprobleme/kein-bild/#debug-leds). Wechseln die LEDs in einer endlosen Folge immer wieder durch, startet das Board ständig neu: [Bootschleife](/fehler/startprobleme/bootschleife/).

## Zweistellige Codes {#zweistellige-codes}

Teurere Boards haben statt der LEDs oder zusätzlich eine kleine Anzeige mit zwei Zeichen. Beim Start laufen dort viele Codes durch. Das ist normal. Wichtig ist nur der Code, der am Ende stehen bleibt.

Zwei Dinge musst du dabei wissen. Erstens sind zwei Codes kein Fehler: A9 heißt, das BIOS-Setup ist offen, und AA, dass der Start an das Betriebssystem übergeben wurde. Bleibt bei AA das Bild schwarz, liegt es an Monitor, Kabel oder Treiber, nicht an der Hardware. Zweitens bedeutet derselbe Code auf Intel- und AMD-Boards nicht immer dasselbe. Bei ASUS steht 53 auf Intel-Boards für den Speicher, auf AMD-Boards für Prozessor oder Speicher. Schlag deshalb immer mit der richtigen Plattform nach, im Handbuch oder hier im Nachschlager:

<ButtonLink href="/fehlercodes/">Code nachschlagen</ButtonLink>

## Pieptöne {#pieptoene}

Pieptöne brauchen einen kleinen Lautsprecher am Frontpanel-Anschluss. Den liefern Boards kaum noch mit, er kostet wenige Euro und lohnt sich für jeden, der öfter schraubt.

Aktuelle Boards mit einer Firmware von AMI kennen nur wenige Muster. ASRock nennt drei lange Töne für fehlenden Speicher und fünf lange für eine fehlende Grafikkarte. Ältere Boards und andere Hersteller haben eigene, längere Listen, und die Bedeutung eines Musters kann sich zwischen ihnen unterscheiden. Zähl deshalb genau mit, kurze und lange Töne getrennt, und vergleich im Nachschlager mit dem Muster deines BIOS. Dort kannst du sie dir auch anhören.

## Nichts leuchtet, nichts piept {#nichts}

<Flow steps={[
["Leuchtet überhaupt etwas am Board?", "Nein: Dann fehlt Strom, weiter bei PC geht nicht an."],
["Stromstecker des Prozessors oben links prüfen", "Der häufigste Grund, wenn die Lüfter drehen und sonst nichts passiert."],
["Auf das Nötigste reduzieren", "Prozessor, Kühler, ein Riegel, Netzteil. Alles andere heraus."]
]} />

Die nächsten Schritte stehen unter [PC geht nicht an](/fehler/startprobleme/pc-geht-nicht-an/) und [Minimalsystem aufbauen](/fehler/diagnose/minimalsystem/).
