---
title: "Grafikfehler und Artefakte"
description: "Streifen, Punkte, Flackern oder Treiberabstürze."
updated: 2026-12-20
related:
  - /fehler/abstuerze/absturz-unter-last/
  - /fehler/reparatur/rma/
  - /bauen/optimieren/undervolting/
---

<Figure scene="gpu" alt="Grafikkarte mit drei Lüftern" />

## Kabel und Monitor ausschließen {#kabel-und-monitor-ausschliessen}

Erst die billigen Teile, dann die teuren. Mach einen **Screenshot** vom Fehler und sieh ihn dir auf dem Handy an:

<Decide question="Ist der Fehler im Screenshot zu sehen?" options={[
["Nein, nur auf dem Monitor", "Kabel, Anschluss oder Monitor", "Die Grafikkarte rechnet richtig, das Bild geht unterwegs kaputt. Anderes Kabel, anderen Anschluss, anderen Monitor testen."],
["Ja", "Treiber oder Grafikkarte", "Der Fehler entsteht beim Rechnen. Weiter mit dem Treiber."],
["Nur in einem Spiel", "Spiel oder Einstellung", "Dateien prüfen, Upscaling und Raytracing ausschalten, anderes Spiel testen.", "/fehler/abstuerze/spiele-stuerzen-ab/", "Spiele stürzen ab"],
["Schon im BIOS", "Hardware", "Ohne Treiber, ohne Windows: Karte, Kabel oder Monitor."]
]} />

| Muster | Verdacht |
| --- | --- |
| Kurzes Schwarzwerden, dann wieder da | Kabel, zu hohe Bildrate, Stromsparen |
| Flackern nur in dunklen Szenen | Adaptive Sync bei stark schwankenden FPS |
| Bunte Punkte, Schachbrett, Streifen | Grafikspeicher |
| Gezackte Dreiecke, die durchs Bild schießen | Grafikchip, Übertaktung |
| Waagerechter Riss in Bewegung | Kein Defekt, Synchronisation fehlt |

## Treiber sauber neu installieren {#treiber-sauber-neu-installieren}

<Flow steps={[
["Neuen Treiber und DDU herunterladen", "Danach die Internetverbindung trennen."],
["Abgesicherter Modus", "Umschalt gedrückt halten und auf Neu starten klicken, dann Starteinstellungen."],
["DDU ausführen", "'Säubern und neu starten'."],
["Treiber installieren", "Ohne Zusatzprogramme, sofern du sie nicht brauchst."],
["Internet wieder verbinden", "Sonst hätte Windows inzwischen einen alten Treiber geholt."]
]} />

Begann das Problem nach einem Update, nimm bewusst die Version davor.

## Grafikspeicher testen {#grafikspeicher-testen}

1. Übertaktung und [Undervolting](/bauen/optimieren/undervolting/) auf null.
2. **OCCT, Test "VRAM"** eine halbe Stunde laufen lassen. Er zählt Fehler.
3. Speichertakt in MSI Afterburner um 200 MHz **senken**. Verschwinden die Fehler, ist der Speicher angeschlagen.
4. Temperatur des Speichers in HWiNFO ansehen. Dauerhaft über 100 Grad ist zu viel.

Zeigen sich Fehler bei Werkseinstellung, ist die Karte defekt. Da hilft kein Treiber. "Backen" im Ofen ist ein Gerücht, das giftige Dämpfe und einen Totalschaden bringt.

<Checklist id="grafikfehler" title="Bevor du die Karte einschickst" items={["Anderes Kabel und anderer Anschluss getestet", "Anderer Monitor getestet", "Treiber mit DDU entfernt und neu installiert", "Ohne jede Übertaktung getestet", "Karte neu eingesetzt, Stromstecker geprüft", "In einem anderen PC ausprobiert", "Fehler als Foto oder Video festgehalten"]} />

Damit bist du gut vorbereitet für [Defektes Teil reklamieren](/fehler/reparatur/rma/).
