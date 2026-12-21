---
title: "Ruckler trotz hoher FPS"
published: 2026-12-20
description: "Frametimes, Hintergrundlast und VRAM als übliche Verdächtige."
updated: 2026-12-21
related:
  - /grundlagen/leistung/fps-und-frametimes/
  - /grundlagen/leistung/vram/
  - /fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/
sources:
  - title: "Epic Games: Shader-Ruckler und wie Unreal Engine sie vermeidet"
    url: "https://www.unrealengine.com/en-US/tech-blog/game-engines-and-shader-stuttering-unreal-engines-solution-to-the-problem"
  - title: "TechSpot: Ein Riegel gegen Dual Channel mit DDR5 (Dezember 2025)"
    url: "https://www.techspot.com/article/3066-single-stick-vs-dual-channel-ram/"
---

Meistens sind es Shader, die das Spiel erst in dem Moment übersetzt, in dem ein Effekt zum ersten Mal auftaucht, oder ein voller Grafikspeicher. Beides erzeugt einzelne lange Bilder zwischen vielen kurzen. Der FPS-Zähler zeigt dann 110, weil er über eine Sekunde mittelt, und verschweigt die eine Zehntelsekunde, in der nichts passiert ist. Die Bildzeiten verschweigen sie nicht.

<Diagram name="frametimes" />

## Erst messen {#frametimes-messen}

Blende im Overlay die Kurve der Bildzeiten ein, zum Beispiel mit RTSS oder CapFrameX, und spiel die Stelle, an der es hakt. Das Muster verrät die Ursache:

<Decide question="Wie sehen die Zacken aus?" options={[
["Einzelne, nur an neuen Orten", "Shader und Nachladen", "Beim zweiten Mal an derselben Stelle ist es weg.", "#shader-und-nachladen", "Shader und Nachladen"],
["Heftig, wenn du dich schnell drehst", "Grafikspeicher voll", "Texturen eine Stufe senken und das Spiel neu starten.", "#vram", "Grafikspeicher"],
["Regelmäßig, alle paar Sekunden", "Ein Programm im Hintergrund", "Überwachung, Beleuchtung, Sicherung. Alles beenden und einzeln wieder starten.", "#hintergrundprozesse", "Programme im Hintergrund"],
["Dauerhaft unruhig in vollen Szenen", "Prozessor am Limit", "Bildrate begrenzen, Sichtweite und Menschenmengen senken, Speicherprofil prüfen.", "/grundlagen/leistung/flaschenhals/#cpu-limit-erkennen", "CPU-Limit erkennen"],
["Kurve ist glatt, es wirkt trotzdem unrund", "Monitor und Synchronisation", "Adaptive Sync einschalten und die Bildrate knapp unter die des Monitors begrenzen."]
]} />

## Shader und Nachladen {#shader-und-nachladen}

Shader sind kleine Programme, die für deine Grafikkarte und deinen Treiber übersetzt werden müssen. Viele Spiele erledigen das vorab, manche erst, wenn ein Effekt zum ersten Mal gebraucht wird. Dann hakt es genau einmal, an jeder neuen Stelle.

- **Shader-Vorbereitung abwarten,** auch wenn der Startbildschirm zehn Minuten braucht.
- **Nach einem Treiberupdate** sind die ersten Minuten in jedem Spiel ruckelig, weil der Cache neu aufgebaut wird.
- **Shader-Cache im Treiber** auf unbegrenzt oder mindestens 10 GB stellen.
- **Spiel auf die SSD.** Offene Welten auf einer Festplatte ruckeln beim Nachladen zwangsläufig.

Manche Spiele ruckeln allerdings auf jedem PC. Such nach dem Namen und „Traversal Stutter“, bevor du Hardware kaufst. Dann hilft nur ein Patch.

## Grafikspeicher voll {#vram}

Läuft der Grafikspeicher über, muss die Karte Texturen aus dem Arbeitsspeicher nachholen. Typisch sind Hänger beim schnellen Drehen der Kamera und in neuen Gebieten, die mit der Spielzeit zunehmen. Eine Stufe weniger bei den Texturen löst das meist, ohne dass du viel davon siehst. Warum die Anzeige im Overlay hier in die Irre führt, erklärt [Wie viel VRAM ist genug?](/grundlagen/leistung/vram/).

## Programme im Hintergrund {#hintergrundprozesse}

Zacken in festen Abständen kommen fast nie vom Spiel. Häufige Täter sind Programme für Beleuchtung und Maus, mehrere Überwachungstools gleichzeitig, Cloud-Abgleich, eine Aufnahmefunktion im Hintergrund und ein Video im Browser auf dem zweiten Monitor. Beim Browser ist es oft die Hardwarebeschleunigung, die sich mit dem Spiel um die Grafikkarte streitet. Schalte sie dort testweise ab.

<Flow title="Den Störenfried in wenigen Schritten finden" steps={[
["Autostart leeren", "Task-Manager, Autostart von Apps. Alles Verzichtbare deaktivieren."],
["Neu starten", "Nichts öffnen außer dem Spiel."],
["Testen", "Ruckelt es nicht mehr, liegt es an einem der Programme."],
["Halbieren", "Die Hälfte wieder einschalten und testen, dann die verdächtige Hälfte wieder halbieren."]
]} />

<Example title="Die Maus war es">

In mehreren Spielen stockt das Bild immer dann, wenn die Maus schnell bewegt wird. Steht die Maus still, läuft alles glatt.

Die Maus meldete ihre Position 8.000 Mal pro Sekunde. Einige Spiele und ältere Prozessoren kommen mit dieser Flut nicht zurecht. Im Programm der Maus auf 1.000 Hertz gestellt, war das Ruckeln verschwunden.

</Example>

## Wenn es überall ruckelt {#ueberall}

Ruckelt es in jedem Spiel, auch in alten und einfachen, bremst etwas am ganzen System. Prüf der Reihe nach:

- Läuft der Arbeitsspeicher mit zwei Riegeln und eingeschaltetem Speicherprofil? Fehlt eins davon, leiden vor allem die langsamsten Bilder.
- Taktet der Prozessor unter Last herunter, weil er zu heiß wird?
- Steht Windows auf einem Energiesparmodus? Ausbalanciert ist in Ordnung.
- Ist Frame Generation an? Testweise ausschalten.
- Sind BIOS und Chipsatztreiber aktuell?
- Stimmt die Bildrate des Monitors in Windows?

Stimmt die Leistung insgesamt nicht, geht es weiter mit [Weniger Leistung als erwartet](/fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/). Die Grundlagen zu Bildzeiten stehen unter [FPS und Frametimes](/grundlagen/leistung/fps-und-frametimes/).
