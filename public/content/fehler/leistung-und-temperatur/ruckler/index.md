---
title: "Ruckler trotz hoher FPS"
description: "Frametimes, Hintergrundlast und VRAM als übliche Verdächtige."
updated: 2026-12-20
related:
  - /grundlagen/leistung/fps-und-frametimes/
  - /grundlagen/leistung/vram/
  - /fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/
---

Die Anzeige sagt 110 FPS, und trotzdem hakt es. Dann kommen die Bilder ungleichmäßig. Der Durchschnitt verschweigt das, die Bildzeiten nicht.

<Diagram name="frametimes" />

## Frametimes messen {#frametimes-messen}

Blende im Overlay die Frametime-Kurve ein, zum Beispiel mit RTSS oder CapFrameX. Das Muster verrät viel:

<Decide question="Wie sehen die Zacken aus?" options={[
["Einzelne, nur an neuen Orten", "Shader und Nachladen", "Beim zweiten Mal an derselben Stelle ist es weg. Siehe unten."],
["Regelmäßig, alle paar Sekunden", "Ein Hintergrundprogramm", "Überwachung, RGB-Software oder Sicherung. Alles beenden und einzeln wieder starten."],
["Heftig, wenn du dich schnell drehst", "VRAM voll", "Texturen eine Stufe senken und das Spiel neu starten.", "/grundlagen/leistung/vram/", "VRAM-Bedarf prüfen"],
["Dauerhaft unruhig in vollen Szenen", "CPU am Limit", "FPS begrenzen, Sichtweite und Menschenmengen senken.", "/grundlagen/leistung/flaschenhals/#cpu-limit-erkennen", "CPU-Limit erkennen"],
["Kurve ist glatt, es wirkt trotzdem unrund", "Monitor und Synchronisation", "Adaptive Sync einschalten und FPS knapp unter die Bildrate begrenzen."]
]} />

## Shader und Nachladen {#shader-und-nachladen}

Shader sind kleine Programme, die für deine Grafikkarte übersetzt werden müssen. Manche Spiele tun das erst in dem Moment, in dem ein Effekt zum ersten Mal auftaucht.

- **Shader-Vorbereitung abwarten**, auch wenn der Startbildschirm zehn Minuten braucht.
- **Nach einem Treiberupdate** sind die ersten Minuten immer ruckelig. Das ist normal.
- **Shader-Cache im Treiber** auf unbegrenzt oder mindestens 10 GB stellen.
- **Spiel auf die SSD.** Offene Welten auf einer Festplatte ruckeln beim Nachladen zwangsläufig.

Manche Spiele ruckeln allerdings auf jedem PC. Such nach dem Namen und "Traversal Stutter", bevor du Hardware kaufst.

## Hintergrundprozesse {#hintergrundprozesse}

<Flow title="Sauberer Start zum Testen" steps={[
["Autostart leeren", "Task-Manager, Autostart von Apps. Alles Verzichtbare deaktivieren."],
["Neu starten", "Nichts öffnen außer dem Spiel."],
["Testen", "Ruckelt es nicht mehr, hast du die Richtung."],
["Halbieren", "Die Hälfte wieder einschalten und testen. So findest du das Programm in wenigen Schritten."]
]} />

Häufige Täter: RGB- und Mausprogramme, mehrere Überwachungstools gleichzeitig, Browser mit Video auf dem zweiten Monitor, Cloud-Abgleich, Aufnahmefunktion im Hintergrund.

<Checklist id="ruckler" title="Außerdem prüfen" items={["RAM läuft mit zwei Riegeln und Speicherprofil", "Temperaturen: Taktet die CPU unter Last herunter?", "Maus mit 8.000 Hz testweise auf 1.000 Hz", "Frame Generation testweise aus", "Energieplan auf 'Ausbalanciert' oder 'Höchstleistung'", "BIOS und Chipsatztreiber aktuell"]} />

Stimmt die Leistung insgesamt nicht, geht es weiter mit [Weniger Leistung als erwartet](/fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/). Die Grundlagen zu Bildzeiten stehen unter [FPS und Frametimes](/grundlagen/leistung/fps-und-frametimes/).
