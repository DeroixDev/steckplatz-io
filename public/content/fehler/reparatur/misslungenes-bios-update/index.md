---
title: "BIOS-Update fehlgeschlagen"
description: "Flashback, zweites BIOS und externe Programmierung."
updated: 2026-12-21
related:
  - /bauen/erster-start/bios-update/
  - /fehler/startprobleme/kein-bild/
  - /fehler/reparatur/rma/
sources:
  - title: "ASUS: So nutzt du USB BIOS FlashBack"
    url: "https://www.asus.com/us/support/FAQ/1038568"
---

Schwarzer Bildschirm nach dem Update heißt noch nicht, dass das Board tot ist. Warte **dreißig Minuten**, bevor du irgendetwas tust. Manche Boards aktualisieren danach noch Teile der CPU-Verwaltung und trainieren den Speicher neu, ganz ohne Anzeige.

<Facts items={[
["Erste Regel", "Nicht in Panik", "die meisten Boards sind zu retten"],
["Bester Weg", "Taster am Board", "funktioniert ohne Bild und CPU"],
["Du brauchst", "USB-Stick", "klein, alt, FAT32"],
["Dauer", "5 bis 10 Minuten", "nicht unterbrechen"]
]} />

<Decide question="Was macht das Board jetzt?" options={[
["Startet immer wieder neu", "Vielleicht nur Einstellungen", "BIOS zurücksetzen: Strom weg, CLR_CMOS überbrücken. Mit einem RAM-Riegel starten.", "/fehler/startprobleme/kein-bild/#bios-zuruecksetzen", "BIOS zurücksetzen"],
["LEDs an, kein Bild, auch nach 30 Minuten", "Flashback versuchen", "Das ist der einfachste Rettungsweg und braucht keine funktionierende CPU."],
["Zwei BIOS-Chips oder ein Schalter auf dem Board", "Auf das zweite wechseln", "Manche Boards tun das nach mehreren Fehlstarts von selbst."],
["Gar keine Reaktion mehr", "Erst Strom ausschließen", "24 Pin, CPU-Strom und Netzteilschalter prüfen.", "/fehler/startprobleme/pc-geht-nicht-an/", "PC geht nicht an"]
]} />

## Flashback {#flashback}

Hat dein Board eine Taste mit der Aufschrift <GlossaryTooltip termKey="bios-flashback">Flashback</GlossaryTooltip>, Q-Flash Plus oder Flash BIOS, ist das Problem meist in zehn Minuten gelöst.

<Flow steps={[
["USB-Stick vorbereiten", "FAT32, möglichst klein, 32 GB oder weniger. Nur diese eine Datei darauf."],
["Datei umbenennen", "Der Name steht im Handbuch und muss exakt stimmen."],
["Richtigen Anschluss nehmen", "An der Rückseite markiert."],
["PC aus, Netzteil an", "24 Pin und CPU-Strom angeschlossen."],
["Taste drücken, bis die LED blinkt", "Bis zu zehn Minuten nichts anfassen."],
["LED geht aus", "Fertig. Der erste Start dauert wieder lange."]
]} />

Blinkt sie nur wenige Sekunden und geht dann aus oder leuchtet dauerhaft, wurde die Datei nicht angenommen. Bei ASUS heißt fünf Sekunden Blinken mit anschließendem Dauerlicht genau das. Versuch einen anderen Stick. Dieser Schritt scheitert häufiger am Stick als am Board.

<Causes title="Warum das Update über den Taster nicht anläuft" items={[
["Falscher Dateiname", "oft", "Die LED blinkt wenige Sekunden und geht aus oder leuchtet dauerhaft.", "Datei exakt so benennen, wie es das Handbuch vorgibt. Auf doppelte Endungen achten."],
["Stick falsch formatiert", "oft", "Dasselbe Bild: kurzes Blinken, dann nichts.", "Stick mit FAT32 formatieren. Sticks über 32 GB in Windows vorher verkleinern oder einen kleineren nehmen."],
["Falsche USB-Buchse", "manchmal", "Die LED reagiert gar nicht.", "Nur die eigens markierte Buchse an der Rückseite funktioniert."],
["Stromstecker fehlen", "manchmal", "Keine Reaktion auf den Taster.", "Der breite Stecker und der CPU-Stromstecker müssen sitzen, das Netzteil eingeschaltet sein."],
["Stick wird nicht gelesen", "manchmal", "Die LED am Stick blinkt nie.", "Anderen, älteren USB-2.0-Stick probieren. Sehr neue und sehr große werden oft nicht erkannt."]
]} />

## Dual-BIOS {#dual-bios}

Einige Boards haben zwei Chips. Entweder gibt es einen kleinen Schalter, oder das Board springt nach mehreren Fehlstarts auf das zweite BIOS. Dafür schaltest du den PC dreimal ein und nach einigen Sekunden hart wieder aus.

Läuft das zweite, kannst du von dort das erste neu beschreiben. Lass danach das zweite auf der alten Version, es ist deine Versicherung.

## Externer Programmer {#externer-programmer}

Der letzte Weg für Geübte: Ein **CH341A-Programmer** für etwa zehn Euro mit Klammer beschreibt den Chip direkt.

| Was | Worauf achten |
| --- | --- |
| Spannung | Viele neue Chips laufen mit 1,8 Volt. Ohne Adapter zerstörst du sie |
| Chip finden | Acht Beine, Aufdruck oft mit 25Q im Namen |
| Vor dem Schreiben | Zweimal auslesen und vergleichen, dann Sicherung behalten |
| Datei | Manche Downloads enthalten Kopfdaten, die vorher entfernt werden müssen |
| Persönliche Daten | MAC-Adresse und Seriennummer liegen im alten Abbild |

Traust du dir das nicht zu, beschreiben Fachbetriebe den Chip zum Festpreis. Hersteller übernehmen ein misslungenes Update manchmal als Garantie, manchmal nicht. Fragen kostet nichts: [Defektes Teil reklamieren](/fehler/reparatur/rma/).

<Checklist id="bios-rettung" title="Damit es nicht noch einmal passiert" items={["Nur die Datei für genau dieses Modell und diese Revision", "Speicherprofil vor dem Update ausgeschaltet", "Nicht unter Windows aktualisiert, sondern im BIOS", "Nächstes Board mit Flashback gekauft"]} />

Der sichere Ablauf steht unter [BIOS aktualisieren](/bauen/erster-start/bios-update/).

<Example title="Stromausfall bei siebzig Prozent">

Während eines BIOS-Updates fällt im Haus kurz der Strom aus. Danach bleibt der Bildschirm schwarz, die Lüfter drehen, keine LED wechselt.

Das Board hatte einen Taster für das Update ohne CPU. Mit der umbenannten Datei auf einem alten Stick lief der Vorgang in sechs Minuten durch, der PC startete wieder. Wer häufig Stromschwankungen hat, macht Updates am besten nicht bei Gewitter und nicht, wenn im Haus gerade gearbeitet wird.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Wie lange darf die LED blinken?", "Drei bis acht Minuten sind üblich. Danach startet das Board meist von selbst neu oder die LED erlischt."],
["Kann ich während des Vorgangs etwas tun?", "Nein. Nicht ausschalten, den Stick nicht abziehen, nichts drücken."],
["Das Board hat weder Taster noch zweites BIOS.", "Dann bleiben der Hersteller, eine Fachwerkstatt oder das Programmiergerät. Frag zuerst beim Hersteller an, viele helfen kulant."],
["Wie vermeide ich das künftig?", "Datei nur von der Seite des Herstellers, für die exakt richtige Revision. Update im BIOS vom Stick starten und währenddessen die Finger vom PC lassen."]
]} />
