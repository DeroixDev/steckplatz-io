---
title: "Ruckler trotz hoher FPS"
description: "Frametimes, Hintergrundlast und VRAM als übliche Verdächtige."
updated: 2026-12-21
related:
  - /grundlagen/leistung/fps-und-frametimes/
  - /grundlagen/leistung/vram/
  - /fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/
sources:
  - title: "Epic Games: Shader-Ruckler und wie Unreal Engine sie vermeidet"
    url: "https://www.unrealengine.com/en-US/tech-blog/game-engines-and-shader-stuttering-unreal-engines-solution-to-the-problem"
---

Die Anzeige sagt 110 FPS, und trotzdem hakt es. Dann kommen die Bilder ungleichmäßig. Der Durchschnitt verschweigt das, die Bildzeiten nicht.

<Facts items={[
["Messen mit", "Frametime-Kurve", "nicht mit dem FPS-Zähler"],
["Regelmäßige Zacken", "Hintergrundprogramm", "oder Laufwerk"],
["Zacken bei neuem Gebiet", "Shader oder VRAM", "Nachladen"],
["Auf jedem PC", "Fehler im Spiel", "Patch abwarten"]
]} />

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

<Causes items={[
["Shader werden beim Spielen übersetzt", "oft", "Ruckler beim ersten Auftreten eines Effekts, beim zweiten Mal nicht mehr.", "Shader-Vorbereitung im Menü abwarten. Nach Treiberupdates beginnt sie neu."],
["Grafikspeicher voll", "oft", "Hänger beim Drehen der Kamera und in neuen Gebieten, die mit der Spielzeit zunehmen.", "Texturqualität eine Stufe senken."],
["Speicherprofil aus oder nur ein Riegel", "oft", "Niedrige 1%-Lows bei ordentlichem Durchschnitt, vor allem in CPU-lastigen Spielen.", "Profil einschalten, zwei Riegel in die richtigen Slots."],
["Programm im Hintergrund", "manchmal", "Zacken in festen Abständen, etwa alle paar Sekunden.", "Sauberer Start, Programme einzeln wieder zuschalten."],
["Zu wenig Arbeitsspeicher", "manchmal", "Lange Hänger, die Laufwerksanzeige flackert, Belegung über 90 Prozent.", "Browser schließen, auf 32 GB aufrüsten."],
["Spiel auf einer Festplatte", "selten", "Texturen erscheinen spät, lange Hänger beim Betreten neuer Bereiche.", "Spiel auf eine SSD verschieben."]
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

<Example title="Die Maus war es">

In mehreren Spielen stockt das Bild immer dann, wenn die Maus schnell bewegt wird. Steht die Maus still, läuft alles glatt.

Die Maus meldete ihre Position 8.000 Mal pro Sekunde. Einige Spiele und ältere Prozessoren kommen mit dieser Flut nicht zurecht. Im Programm der Maus auf 1.000 Hertz gestellt, war das Ruckeln verschwunden. Einen Unterschied in der Steuerung bemerkt dabei kaum jemand.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Hilft der Spielmodus von Windows?", "Er schadet selten und hält Updates während des Spielens zurück. Wunder bewirkt er nicht."],
["Soll ich die Auslagerungsdatei abschalten?", "Nein. Manche Spiele stürzen ohne sie ab. Lass Windows die Größe verwalten."],
["Bringt ein Energiesparplan für höchste Leistung etwas?", "Am Desktop kaum messbar. Der ausbalancierte Plan ist in Ordnung. Wichtig ist nur, dass kein Stromsparmodus aktiv ist."],
["Ruckeln nur bei Videos im Browser während des Spielens?", "Das ist oft die Hardwarebeschleunigung des Browsers, die sich mit dem Spiel um die Grafikkarte streitet. Testweise im Browser abschalten."]
]} />
