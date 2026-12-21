---
title: "BIOS-Update fehlgeschlagen"
published: 2026-12-20
description: "Flashback, zweites BIOS und externe Programmierung."
updated: 2026-12-21
related:
  - /bauen/erster-start/bios-update/
  - /fehler/startprobleme/kein-bild/
  - /fehler/reparatur/rma/
sources:
  - title: "ASUS: So nutzt du USB BIOS FlashBack"
    url: "https://www.asus.com/us/support/FAQ/1038568"
  - title: "Guru3D: ASRock nennt Trainingszeiten für DDR5, BIOS-Updates setzen die Einstellungen zurück (September 2022)"
    url: "https://www.guru3d.com/news-story/asrock-x670e-steel-legend-motherboard-memory-training-requires-hundreds-of-seconds-at-first-boot.html"
  - title: "Hackster.io: Konstruktionsfehler beim Programmiergerät CH341A"
    url: "https://www.hackster.io/news/voltlog-addresses-a-ch341-usb-programmer-design-flaw-with-a-quick-and-easy-hack-91fff73012dc"
---

Der Fortschrittsbalken blieb stehen, der Strom fiel aus, oder das Update lief scheinbar durch, und seitdem bleibt der Bildschirm schwarz. Die Lüfter drehen, vielleicht leuchtet eine LED auf dem Board. Das sieht nach Totalschaden aus und ist es meistens nicht.

Bevor du irgendetwas tust: **warten.** Ein BIOS-Update setzt alle Einstellungen zurück, und danach misst das Board den Speicher neu aus. Bei DDR5 kann das mehrere Minuten mit schwarzem Bildschirm dauern. Manche Boards spielen nach dem eigentlichen Update noch weitere Teile ein. Gib dem PC eine halbe Stunde, ohne ihn auszuschalten. Erst wenn sich dann nichts getan hat, geht es weiter.

<Decide question="Was macht das Board jetzt?" options={[
["Startet immer wieder neu", "Vielleicht nur Einstellungen", "BIOS zurücksetzen und mit einem einzelnen Speicherriegel starten.", "/fehler/startprobleme/kein-bild/#bios-zuruecksetzen", "BIOS zurücksetzen"],
["LEDs an, kein Bild, auch nach 30 Minuten", "Flashback versuchen", "Der einfachste Rettungsweg, wenn das Board einen Taster dafür hat.", "#flashback", "Flashback"],
["Es hat zwei BIOS-Chips oder einen Schalter dafür", "Auf das zweite wechseln", "Manche Boards tun das nach mehreren Fehlstarts von selbst.", "#dual-bios", "Dual-BIOS"],
["Gar keine Reaktion mehr", "Erst den Strom ausschließen", "24-Pin-Stecker, Stromstecker des Prozessors und Netzteilschalter prüfen.", "/fehler/startprobleme/pc-geht-nicht-an/", "PC geht nicht an"]
]} />

## Flashback {#flashback}

Hat dein Board an der Rückseite einen Taster mit der Aufschrift <GlossaryTooltip termKey="bios-flashback">Flashback</GlossaryTooltip>, Q-Flash Plus oder Flash BIOS, kann es sich selbst neu beschreiben, ohne dass der Rest des PCs mitspielen muss. Der Ablauf ist bei allen Herstellern ähnlich, Einzelheiten stehen im Handbuch.

<Flow steps={[
["USB-Stick vorbereiten", "Mit FAT32 formatiert. ASUS verlangt mindestens 1 GB, ein kleiner, älterer Stick ist die sichere Wahl. Nur die BIOS-Datei darauf."],
["Datei richtig benennen", "Der Name steht im Handbuch und muss exakt stimmen. ASUS legt dem Download dafür ein eigenes Programm bei."],
["Richtigen Anschluss nehmen", "Nur die eigens markierte USB-Buchse an der Rückseite funktioniert."],
["PC aus, Netzteil an", "24-Pin- und Prozessor-Stecker angeschlossen, Netzkabel steckt."],
["Taster drücken, bis die LED blinkt", "Bei ASUS drei Sekunden. Dann nichts mehr anfassen, nicht ausschalten, den Stick nicht ziehen."],
["LED geht aus", "Fertig. Bei ASUS dauert das bis zu etwa acht Minuten. Der erste Start danach dauert wieder lange."]
]} />

Blinkt die LED nur ein paar Sekunden und leuchtet dann dauerhaft oder geht aus, wurde die Datei nicht angenommen. Bei ASUS bedeuten fünf Sekunden Blinken und danach Dauerlicht genau das. Dieser Schritt scheitert häufiger am Stick als am Board.

<Causes title="Warum Flashback nicht anläuft" items={[
["Falscher Dateiname", "oft", "Die LED blinkt wenige Sekunden und leuchtet dann dauerhaft oder geht aus.", "Datei exakt so benennen, wie es das Handbuch vorgibt. Auf doppelte Endungen achten, Windows blendet sie gern aus."],
["Stick falsch formatiert", "oft", "Dasselbe Bild: kurzes Blinken, dann nichts.", "Mit FAT32 formatieren. Sehr große Sticks lassen sich in Windows nicht direkt so formatieren, ein kleinerer löst das."],
["Datei für ein anderes Modell", "manchmal", "Dasselbe Bild trotz richtigem Namen.", "Modell und Revision auf dem Board selbst ablesen, nicht auf dem Karton."],
["Falsche USB-Buchse", "manchmal", "Die LED reagiert gar nicht.", "Nur die markierte Buchse an der Rückseite funktioniert."],
["Stromstecker fehlen", "manchmal", "Keine Reaktion auf den Taster.", "Der breite Stecker und der Stecker des Prozessors müssen sitzen, das Netzteil eingeschaltet sein."]
]} />

## Dual-BIOS {#dual-bios}

Einige Boards haben zwei BIOS-Chips. Entweder gibt es einen kleinen Schalter zum Umschalten, oder das Board springt nach mehreren Fehlstarts von selbst auf den zweiten. Das Handbuch nennt, wie du das auslöst. Läuft das zweite BIOS, kannst du von dort das erste neu beschreiben. Lass danach das zweite auf der alten Version. Es ist deine Versicherung.

## Externer Programmer {#externer-programmer}

Der letzte Weg für Geübte: Ein Programmiergerät mit einer Klammer, die direkt auf den BIOS-Chip gesetzt wird, beschreibt ihn ohne das Board. Verbreitet ist der günstige CH341A. Er hat einen bekannten Konstruktionsfehler: Seine Datenleitungen arbeiten mit 5 Volt, auch wenn der Chip mit 3,3 Volt versorgt wird. Für 3,3-Volt-Chips ist das ein Risiko. Eine einfache Änderung an der Platine behebt das. Anleitungen findest du unter dem Stichwort „CH341A 3.3V fix“.

| Was | Worauf achten |
| --- | --- |
| Spannung | Datenblatt des Chips lesen. Für Chips mit 1,8 Volt brauchst du einen Adapter, sonst zerstörst du sie |
| Chip finden | Acht Beine, Aufdruck oft mit 25Q im Namen |
| Vor dem Schreiben | Zweimal auslesen und vergleichen, die Sicherung behalten |
| Datei | Manche Downloads enthalten Kopfdaten, die vorher entfernt werden müssen |
| Persönliche Daten | MAC-Adresse und Seriennummer liegen im alten Abbild |

Traust du dir das nicht zu, beschreiben Fachbetriebe den Chip zum Festpreis. Hersteller übernehmen ein misslungenes Update manchmal als Garantie, manchmal kulant, manchmal nicht. Fragen kostet nichts: [Defektes Teil reklamieren](/fehler/reparatur/rma/).

<Example title="Stromausfall bei siebzig Prozent">

Während eines BIOS-Updates fällt im Haus kurz der Strom aus. Danach bleibt der Bildschirm schwarz, die Lüfter drehen, keine LED wechselt.

Das Board hatte einen Taster für Flashback. Mit der umbenannten Datei auf einem alten Stick lief der Vorgang in sechs Minuten durch, der PC startete wieder.

</Example>

Damit es nicht noch einmal passiert: nur die Datei für genau dieses Modell und diese Revision, Speicherprofil vor dem Update ausschalten, aus dem BIOS heraus aktualisieren statt unter Windows, und während des Updates nichts am PC anfassen. Den sicheren Ablauf zeigt [BIOS aktualisieren](/bauen/erster-start/bios-update/).
