---
title: "RAM einbauen"
published: 2026-12-19
description: "Die richtigen Slots und das Klicken, auf das du wartest."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/arbeitsspeicher/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/startprobleme/ram-nicht-vollstaendig/
---

Zwei Riegel in die beiden Slots direkt neben der CPU, beide klicken, der PC startet. Und läuft ab jetzt mit halber Speicherbandbreite. Das ist der häufigste Fehler beim RAM, und er meldet sich nicht einmal mit einer Fehlermeldung.

## Die richtigen Slots {#die-richtigen-slots}

<BuildStep id="ram-slots" />

Der Grund liegt in der Verdrahtung. Das Board hat zwei Speicherkanäle, A und B, die parallel arbeiten. An jedem Kanal hängen zwei Slots hintereinander. Stecken beide Riegel im selben Kanal, teilen sie sich eine Leitung, und der zweite Kanal bleibt leer. Die volle Kapazität ist da, aber nur die halbe Bandbreite. Mit einem Riegel pro Kanal läuft der Speicher im <GlossaryTooltip termKey="dual-channel">Dual Channel</GlossaryTooltip>.

Warum dann 2 und 4 statt 1 und 3? Der jeweils hintere Slot eines Kanals liegt elektrisch am Ende der Leitung, und dort läuft ein einzelner Riegel mit hohem Takt am stabilsten.

<Matrix title="Welche Slots du belegst" corner="Anzahl Riegel" cols={["A1", "A2", "B1", "B2"]} rows={[
["Ein Riegel", "", "ja", "", ""],
["Zwei Riegel", "", "ja", "", "ja"],
["Vier Riegel", "ja", "ja", "ja", "ja"]
]} note="Gezählt von der CPU aus. Die Beschriftung steht klein neben den Slots, oft sind die richtigen zusätzlich farbig markiert. Das Handbuch hat das letzte Wort." />

## Einsetzen {#einsetzen}

<BuildStep id="ram-einbauen" />

Die Kerbe sitzt nicht in der Mitte. Passt sie nicht über den Steg im Slot, ist der Riegel verdreht, dann hilft kein Druck, sondern nur Umdrehen.

### Wie viel Kraft ist richtig? {#wie-viel-kraft-ist-richtig}

Mehr, als sich gut anfühlt. Drück mit beiden Daumen kräftig und gleichmäßig auf die äußeren Enden, das Board darf dabei leicht nachgeben. Auf dem Karton geht das am besten, weil er das Board von unten stützt. Im Gehäuse fehlt diese Stütze, deshalb gehört der RAM vor dem Einbau aufs Board.

Viele aktuelle Boards haben nur noch auf einer Seite eine bewegliche Klammer. Dort setzt du die feste Seite zuerst ein und drückst dann die Seite mit der Klammer herunter, bis sie zuschnappt.

Ragt dein Kühler über den ersten Slot, steck den RAM vor dem Kühlerlüfter. Der Lüfter darf danach ein Stück höher sitzen.

## Sitz prüfen {#sitz-pruefen}

Schau von der Seite auf die Riegel. Beide stehen gleich hoch, alle Klammern sind geschlossen, von den goldenen Kontakten ist fast nichts mehr zu sehen. Steht eine Klammer noch schräg, sitzt der Riegel nicht, auch wenn er fest wirkt.

<Causes title="Wenn der Speicher nicht erkannt wird" items={[
["Nicht ganz eingerastet", "oft", "Die Klammer steht noch schräg, am Rand sind die goldenen Kontakte zu sehen.", "Herausnehmen und kräftiger einsetzen, bis es klickt."],
["Erster Start dauert", "oft", "Schwarzes Bild, die RAM-LED leuchtet.", "Mehrere Minuten warten, das Board misst den Speicher aus."],
["Falsche Slots", "manchmal", "Der PC startet, läuft aber langsamer, oder das Profil lässt sich nicht aktivieren.", "Zweiten und vierten Slot von der CPU aus belegen."]
]} />

Nach dem ersten Start läuft der Speicher mit niedrigem Standardtakt. Den beworbenen Takt bekommst du erst, wenn du im BIOS das Profil <GlossaryTooltip termKey="expo-xmp">EXPO oder XMP</GlossaryTooltip> aktivierst, siehe [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren). Und falls du später Riegel tauschst: Netzteilschalter auf 0 und kurz warten, sonst liegt auf dem Board weiter Bereitschaftsspannung an.
