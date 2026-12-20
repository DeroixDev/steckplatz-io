---
title: "Debug-LEDs, Codes und Pieptöne"
description: "Was dir das Mainboard vor dem ersten Bild sagt."
updated: 2026-12-20
related:
  - /fehler/startprobleme/kein-bild/
  - /fehler/diagnose/minimalsystem/
  - /fehler/startprobleme/ram-nicht-vollstaendig/
---

Bevor ein Bild erscheint, prüft das Mainboard nacheinander CPU, Speicher, Grafik und Laufwerk. Das heißt <GlossaryTooltip termKey="post">POST</GlossaryTooltip>. Bleibt es an einer Stelle hängen, zeigt es dir, wo.

## Die vier Status-LEDs {#die-vier-status-leds}

Sie sitzen meist am rechten Rand, in der Nähe des 24-poligen Steckers. Beim Start leuchten sie kurz nacheinander auf. Entscheidend ist die, die **dauerhaft** anbleibt.

<Diagram name="debug-leds" />

<Alert variant="update">
<AlertContent>
<AlertTitle>Erst warten, dann schrauben</AlertTitle>

Nach einem Umbau oder BIOS-Reset trainiert das Board den Speicher. Bei DDR5 bleibt die DRAM-LED dabei bis zu zehn Minuten an, während der Bildschirm schwarz ist. Das ist normal und kommt beim nächsten Start nicht wieder.

</AlertContent>
</Alert>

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
