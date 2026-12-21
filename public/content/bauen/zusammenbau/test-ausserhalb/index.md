---
title: "Testlauf außerhalb des Gehäuses"
published: 2026-12-19
description: "Fehler finden, bevor alles verschraubt ist."
updated: 2026-12-21
related:
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /bauen/zusammenbau/gehaeuse-vorbereiten/
  - /fehler/diagnose/minimalsystem/
sources:
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
---

Ja, ein PC startet auch ohne Gehäuse und ohne Einschalter. Board, CPU, RAM, Kühler und Netzteil auf dem Tisch, ein Schraubendreher statt des Knopfs, und nach einer Viertelstunde weißt du, ob die teuren Teile funktionieren. Der Test ist freiwillig. Beim ersten Bau ist er die beste Viertelstunde des Tages.

## Warum sich der Test lohnt {#warum-sich-der-test-lohnt}

Ein PC, der nicht startet, hat zwei Arten möglicher Ursachen: ein defektes oder falsch gestecktes Teil, oder einen Fehler beim Einbau, etwa einen falschen Abstandshalter oder einen lockeren Frontpanel-Stecker. Im fertigen Gehäuse kannst du beides nicht auseinanderhalten.

Der Test auf dem Karton trennt die beiden Gruppen. Startet der Aufbau hier und später im Gehäuse nicht mehr, liegt es am Einbau. Startet er schon hier nicht, kommen nur noch eine Handvoll Teile infrage, und du musst nichts ausbauen, um an sie heranzukommen.

## Aufbau auf dem Karton {#aufbau-auf-dem-karton}

<Figure step="board-auf-karton" caption="Der Karton isoliert. Die Antistatiktüte gehört nicht unter das Board, ihre Außenseite kann leiten." />

<Flow title="So steht der Testaufbau" steps={[
["Board auf dem Karton", "Mit CPU, montiertem Kühler und einem RAM-Riegel im Slot, den das Handbuch für einen Riegel nennt."],
["Lüfterkabel auf CPU_FAN", "Ohne Signal dort halten viele Boards an."],
["Netzteil daneben, noch ohne Netzkabel", "Sein Lüfter muss frei liegen."],
["24-Pin und CPU-Stecker ans Board", "Beide müssen hörbar einrasten. Der CPU-Stecker ist der, der vergessen wird."],
["Bild anschließen", "Monitor an den Bildausgang des Boards, wenn die CPU eine integrierte Grafik hat. Sonst die Grafikkarte in den obersten Slot, mit Stromkabel, und abstützen, weil sie ohne Gehäuse nur der Slot hält."]
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Niemals ohne Kühler</AlertTitle>

Eine CPU ohne Kühler wird in Sekunden zu heiß. Sie schaltet sich zwar ab, aber verlass dich nicht darauf.

</AlertContent>
</Alert>

## Ohne Taster einschalten {#ohne-taster-einschalten}

Der Einschalter am Gehäuse macht nichts anderes, als zwei Pins kurz zu verbinden. Das kannst du selbst:

1. Such im Handbuch die beiden Pins PWR_SW in der Leiste F_PANEL oder JFP1.
2. Steck das Netzkabel ein und stell den Schalter am Netzteil auf I.
3. Berühr mit der Spitze eines Schraubendrehers beide Pins gleichzeitig, etwa eine halbe Sekunde.

<Figure step="frontpanel" caption="Hier sitzen die beiden Pins. Punkt 1 ist der Einschalter." />

Auf der Leiste liegen nur wenige Volt an, für dich ist das ungefährlich. Rutsch aber nicht auf andere Pins ab. Hat dein Board einen eigenen Startknopf, nimm den.

## Was du sehen solltest {#was-du-sehen-solltest}

Der CPU-Lüfter dreht, und irgendwann erscheint das BIOS oder die Meldung, dass kein Laufwerk zum Starten gefunden wurde. Beides ist ein Erfolg. Bis dahin können durch das <GlossaryTooltip termKey="memory-training">Memory Training</GlossaryTooltip> mehrere Minuten vergehen, in denen der Bildschirm schwarz bleibt. Warte sie ab, bevor du irgendetwas umsteckst.

Nutze die Gelegenheit: Steckt die SSD schon, siehst du im BIOS gleich, ob sie erkannt wird. Du kannst in diesem Aufbau auch das BIOS aktualisieren, wenn deine CPU das verlangt.

Zum Ausschalten hältst du die Pins etwa fünf Sekunden verbunden. Danach Netzteil auf 0, Netzkabel ziehen, und erst dann weiterbauen.

<Causes title="Wenn der Aufbau nicht startet" items={[
["Schalter am Netzteil steht auf 0", "oft", "Gar keine Reaktion, keine LED auf dem Board.", "Schalter auf I, Netzkabel an beiden Enden fest."],
["CPU-Stromstecker fehlt", "oft", "Lüfter drehen, kein Bild, CPU-LED leuchtet.", "Den 4+4-poligen Stecker oben am Board einstecken."],
["Speicher wird noch ausgemessen", "oft", "Alles läuft, das Bild bleibt minutenlang schwarz.", "Fünf Minuten warten."],
["Falsche Pins überbrückt", "manchmal", "Nichts passiert beim Berühren mit dem Schraubendreher.", "Im Handbuch die Lage von PWR_SW nachsehen."],
["Monitor am falschen Eingang", "manchmal", "Der Monitor meldet kein Signal.", "Am Monitor den richtigen Eingang wählen, Kabel an Board oder Karte prüfen."]
]} />

Bleibt der Bildschirm nach zehn Minuten dunkel, lies zuerst die Debug-LEDs auf dem Board ab, sie sagen dir, bei welchem Teil der Start hängt. Dann geht es hier weiter:

<ButtonLink href="/fehlerfinder/">Fehlerfinder starten</ButtonLink>
