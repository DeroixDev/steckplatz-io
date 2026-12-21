---
title: "Grafikfehler und Artefakte"
description: "Streifen, Punkte, Flackern oder Treiberabstürze."
updated: 2026-12-21
related:
  - /fehler/abstuerze/absturz-unter-last/
  - /fehler/reparatur/rma/
  - /bauen/optimieren/undervolting/
sources:
  - title: "Wagnardsoft: Anleitung zu Display Driver Uninstaller"
    url: "https://www.wagnardsoft.com/content/ddu-guide-tutorial"
---

<Figure scene="gpu" alt="Grafikkarte mit drei Lüftern" />

<Facts items={[
["Erste Probe", "Screenshot", "Fehler drauf oder nicht?"],
["Billigster Verdacht", "Das Kabel", "zuerst tauschen"],
["Häufig", "Treiber und Übertaktung", "beides rückgängig machen"],
["Ernst", "Fehler bei Werkseinstellung", "dann ist es die Karte"]
]} />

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

<Causes items={[
["Kabel oder Anschluss", "oft", "Kurze schwarze Bilder, Flackern, bunte Pixel. Im Screenshot ist nichts davon zu sehen.", "Anderes Kabel, anderer Anschluss an Karte und Monitor."],
["Treiber", "oft", "Fehler in einzelnen Spielen oder seit einem Update.", "Treiber vollständig entfernen und eine bewährte Version installieren."],
["Übertaktung oder Undervolting", "manchmal", "Glitzernde Punkte, flackernde Flächen, Absturz des Treibers unter Last.", "Alle Regler auf Werk."],
["Überhitzter Grafikspeicher", "manchmal", "Fehler erst nach längerem Spielen, verschwinden nach einer Pause.", "Karte reinigen, Lüfterkurve anheben, Gehäuselüftung prüfen."],
["Defekte Karte", "selten", "Muster oder Streifen schon im BIOS oder beim Start, auch im Screenshot.", "Reklamieren."]
]} />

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

<Example title="Flackern nur bei 144 Hertz">

Ein Monitor zeigt bei voller Bildrate alle paar Minuten ein kurzes schwarzes Bild. Bei 60 Hz läuft er fehlerfrei. Die Grafikkarte wird verdächtigt.

Schuld war ein drei Meter langes, altes DisplayPort-Kabel. Hohe Bildraten bringen die Verbindung an ihre Grenze, und ein schwaches Kabel fällt genau dort aus. Mit einem kurzen, zertifizierten Kabel war das Problem behoben.

</Example>

<Myths items={[
["Eine defekte Karte lässt sich im Backofen reparieren", "falsch", "Der Trick hat früher manchmal für Tage geholfen und die Karte danach endgültig zerstört. Er macht jede Reklamation unmöglich."],
["Bildfehler sind immer ein Zeichen für einen Defekt", "falsch", "Die Mehrzahl der Fälle sind Kabel, Treiber oder zu scharfe Einstellungen."],
["Ein neuer Treiber ist immer besser", "falsch", "Gelegentlich bringt gerade der neueste den Fehler mit. Eine ältere, bewährte Version ist dann die Lösung."],
["Die Karte hat drei Jahre funktioniert, also kann es nicht an ihr liegen", "falsch", "Lötstellen und Speicherchips altern durch Wärmezyklen. Defekte nach Jahren kommen vor."]
]} />
