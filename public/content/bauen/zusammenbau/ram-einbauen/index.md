---
title: "RAM einbauen"
description: "Die richtigen Slots und das Klicken, auf das du wartest."
updated: 2026-12-20
related:
  - /grundlagen/komponenten/arbeitsspeicher/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/startprobleme/ram-nicht-vollstaendig/
---

Arbeitsspeicher ist schnell eingebaut. Zwei Fehler passieren dabei besonders oft: die falschen Slots und ein Riegel, der nicht ganz eingerastet ist.

<Facts items={[
["Dauer", "2 Minuten", "am besten vor dem Einbau des Boards"],
["Werkzeug", "Keines", "nur beide Daumen"],
["Schwierigkeit", "Leicht", "braucht mehr Kraft als gedacht"],
["Häufigster Fehler", "Falsche Slots", "oder nicht ganz eingerastet"]
]} />

## Die richtigen Slots {#die-richtigen-slots}

<BuildStep id="ram-slots" />

Der Grund liegt in der Verdrahtung: Je zwei Slots teilen sich einen Speicherkanal. Stecken beide Riegel im selben Kanal, arbeitet nur einer davon und die Bandbreite halbiert sich. Das heißt <GlossaryTooltip termKey="dual-channel">Dual Channel</GlossaryTooltip>. Der jeweils hintere Slot eines Kanals liegt elektrisch am Ende der Leitung und läuft mit hohem Takt am stabilsten, deshalb 2 und 4 statt 1 und 3.

<Matrix title="Welche Slots du belegst" corner="Anzahl Riegel" cols={["A1", "A2", "B1", "B2"]} rows={[
["Ein Riegel", "", "ja", "", ""],
["Zwei Riegel", "", "ja", "", "ja"],
["Vier Riegel", "ja", "ja", "ja", "ja"]
]} note="Gezählt von der CPU aus. Die Beschriftung steht klein neben den Slots, oft sind die richtigen zusätzlich farbig markiert." />

## Einsetzen {#einsetzen}

<BuildStep id="ram-einbauen" />

### Wie viel Kraft ist richtig? {#wie-viel-kraft-ist-richtig}

Mehr, als sich gut anfühlt. Ein Riegel braucht je nach Board einen kräftigen, gleichmäßigen Druck mit beiden Daumen an den äußeren Enden. Das Board darf dabei leicht nachgeben. Liegt es noch außerhalb des Gehäuses auf dem Karton, ist das am einfachsten, weil es von unten gestützt wird.

Die Kerbe im Riegel sitzt nicht in der Mitte. Passt sie nicht über den Steg im Slot, ist der Riegel verdreht. Dann hilft kein Druck, sondern nur Umdrehen.

Viele aktuelle Boards haben nur noch auf einer Seite einen beweglichen Riegel. Die andere Seite ist fest. Dort setzt du den Speicher zuerst ein und drückst dann die Seite mit dem Riegel herunter, bis er zuschnappt.

## Sitz prüfen {#sitz-pruefen}

Schau von der Seite auf die Riegel. Beide müssen gleich hoch stehen, alle Klammern geschlossen sein und von den goldenen Kontakten darf fast nichts mehr zu sehen sein.

<Alert variant="info">
<AlertContent>
<AlertTitle>Nach dem ersten Start</AlertTitle>

Der Speicher läuft zunächst mit niedrigem Standardtakt. Den beworbenen Takt bekommst du erst, wenn du im BIOS das Profil <GlossaryTooltip termKey="expo-xmp">EXPO oder XMP</GlossaryTooltip> aktivierst.

</AlertContent>
</Alert>

<Causes title="Wenn der Speicher nicht erkannt wird" items={[
["Nicht ganz eingerastet", "oft", "Die Verriegelung steht noch schräg, am Rand sind die goldenen Kontakte zu sehen.", "Herausnehmen und kräftiger einsetzen, bis es klickt."],
["Falsche Slots", "oft", "Der PC startet, läuft aber langsamer, oder das Profil lässt sich nicht aktivieren.", "Zweiten und vierten Slot von der CPU aus belegen."],
["Erster Start dauert", "manchmal", "Schwarzes Bild, die RAM-LED leuchtet.", "Bis zu fünf Minuten warten, das Board misst den Speicher aus."],
["Riegel verdreht angesetzt", "selten", "Er geht auch mit Druck nicht hinein.", "Umdrehen. Die Kerbe muss zum Steg passen."]
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Muss ich die Riegel in einer bestimmten Reihenfolge stecken?", "Nein. Bei einem Kit aus zwei Riegeln sind beide gleich."],
["Der Kühler ragt über den ersten Slot.", "Dann zuerst den RAM einsetzen und danach den Lüfter des Kühlers aufstecken, notfalls ein Stück höher."],
["Kann ich RAM bei eingeschaltetem Netzteil wechseln?", "Nein. Schalter auf 0, kurz warten. Auf dem Board liegt sonst weiter eine Bereitschaftsspannung an."]
]} />
