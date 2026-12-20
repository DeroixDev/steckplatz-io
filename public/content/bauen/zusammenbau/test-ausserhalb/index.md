---
title: "Testlauf außerhalb des Gehäuses"
description: "Fehler finden, bevor alles verschraubt ist."
updated: 2026-12-19
related:
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /bauen/zusammenbau/gehaeuse-vorbereiten/
  - /fehler/diagnose/minimalsystem/
---

Bevor alles im Gehäuse verschwindet, kannst du Board, CPU, RAM und Netzteil auf dem Tisch starten. Das kostet eine Viertelstunde und ist freiwillig. Es erspart dir aber, bei einem Fehler alles wieder auszubauen.

## Warum sich der Test lohnt {#warum-sich-der-test-lohnt}

Startet der Aufbau auf dem Karton und später im Gehäuse nicht mehr, liegt es am Einbau: an einem falschen Abstandshalter, einem lockeren Stecker oder am Frontpanel. Startet er schon auf dem Karton nicht, bleiben nur wenige Teile als Ursache übrig. Du halbierst also die Fehlersuche, bevor sie beginnt.

## Aufbau auf dem Karton {#aufbau-auf-dem-karton}

<Figure step="board-auf-karton" caption="Der Karton isoliert. Die Antistatiktüte gehört nicht unter das Board, ihre Außenseite kann leiten." />

Das brauchst du:

1. Mainboard auf dem Karton, mit CPU, einem RAM-Riegel und montiertem Kühler.
2. Lüfterkabel auf CPU_FAN.
3. Netzteil daneben, noch ohne Netzkabel. Der Lüfter des Netzteils muss frei liegen.
4. 24-Pin-Stecker und CPU-Stecker am Board.
5. Monitor am Bildausgang des Boards, wenn deine CPU eine integrierte Grafik hat.

Ohne integrierte Grafik brauchst du die Grafikkarte im obersten Slot, samt Stromkabel. Stütz sie ab, denn ohne Gehäuse hält sie nur der Slot.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Niemals ohne Kühler</AlertTitle>

Eine CPU ohne Kühler wird in Sekunden zu heiß. Sie schaltet sich zwar ab, aber verlass dich nicht darauf.

</AlertContent>
</Alert>

## Ohne Taster einschalten {#ohne-taster-einschalten}

Der Einschalter am Gehäuse macht nichts anderes, als zwei Pins kurz zu verbinden. Das kannst du auch selbst:

1. Such im Handbuch die beiden Pins PWR_SW in der Leiste F_PANEL oder JFP1.
2. Steck das Netzkabel ein und stell den Schalter am Netzteil auf I.
3. Berühr mit der Spitze eines Schraubendrehers beide Pins gleichzeitig, etwa eine halbe Sekunde.

<Figure step="frontpanel" caption="Hier sitzen die beiden Pins. Punkt 1 ist der Einschalter." />

Auf der Leiste liegen nur wenige Volt an, für dich ist das ungefährlich. Rutsch aber nicht auf andere Pins ab. Manche Boards haben einen eigenen Startknopf, dann nimm den.

## Was du sehen solltest {#was-du-sehen-solltest}

Der CPU-Lüfter dreht sich, und irgendwann erscheint das BIOS oder eine Meldung, dass kein Laufwerk zum Starten gefunden wurde. Beides ist ein Erfolg. Bis dahin können durch das <GlossaryTooltip termKey="memory-training">Memory Training</GlossaryTooltip> mehrere Minuten vergehen.

Zum Ausschalten hältst du die Pins etwa fünf Sekunden verbunden. Danach Netzteil auf 0, Netzkabel ziehen und erst dann weiterbauen.

Bleibt der Bildschirm nach zehn Minuten dunkel, geht es hier weiter:

<ButtonLink href="/fehlerfinder/">Fehlerfinder starten</ButtonLink>
