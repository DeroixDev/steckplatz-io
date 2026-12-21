---
title: "Grafikfehler und Artefakte"
published: 2026-12-20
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

Mach einen Screenshot, während der Fehler zu sehen ist, und schau ihn dir auf dem Handy an. Diese Probe dauert zwei Minuten und klärt die wichtigste Frage: Entsteht der Fehler in der Grafikkarte, oder geht das Bild erst unterwegs zum Monitor kaputt? Der Screenshot kommt direkt aus dem Speicher der Karte. Was dort fehlt, hat sie richtig berechnet.

## Was der Screenshot zeigt {#kabel-und-monitor-ausschliessen}

<Decide question="Ist der Fehler im Screenshot zu sehen?" options={[
["Nein, nur auf dem Monitor", "Kabel, Anschluss oder Monitor", "Die Karte rechnet richtig, das Signal leidet auf dem Weg. Anderes Kabel, anderer Anschluss an Karte und Monitor, notfalls ein anderer Monitor.", "#kabel", "Weiter beim Kabel"],
["Ja, er ist im Bild", "Treiber, Einstellung oder Karte", "Der Fehler entsteht beim Rechnen. Erst den Treiber ersetzen, dann Übertaktung und Wärme prüfen.", "#treiber-sauber-neu-installieren", "Weiter beim Treiber"],
["Nur in einem Spiel", "Spiel oder Einstellung", "Dateien prüfen, Upscaling und Raytracing ausschalten, ein anderes Spiel testen.", "/fehler/abstuerze/spiele-stuerzen-ab/", "Spiele stürzen ab"],
["Schon im BIOS, vor Windows", "Hardware", "Ohne Treiber und ohne Windows bleiben nur Kabel, Monitor und die Karte selbst.", "#grafikspeicher-testen", "Weiter bei der Karte"]
]} />

Das Muster des Fehlers gibt einen zweiten Hinweis:

| Muster | Verdacht |
| --- | --- |
| Kurzes Schwarzwerden, dann wieder da | Kabel, zu hohe Bildrate für das Kabel, Stromsparen |
| Flackern nur in dunklen Szenen | Adaptive Sync bei stark schwankenden FPS |
| Bunte Punkte, Schachbrett, Streifen | Grafikspeicher |
| Gezackte Dreiecke, die durchs Bild schießen | Grafikchip, Übertaktung |
| Waagerechter Riss bei Bewegung | Kein Defekt, die Synchronisation fehlt |

## Nur auf dem Monitor: das Kabel {#kabel}

Erst die billigen Teile, dann die teuren. Hohe Bildraten und Auflösungen bringen eine Verbindung an ihre Grenze, und ein schwaches Kabel fällt genau dort aus. Teste ein anderes Kabel, am besten das, das dem Monitor beilag, und einen anderen Ausgang der Karte. Verschwindet der Fehler mit niedrigerer Bildrate, ist das ein starkes Zeichen für das Kabel. Welches Kabel welche Bildrate schafft, steht unter [Monitor läuft nur mit 60 Hz](/fehler/anschluesse-und-netzwerk/monitor-hertz/#kabel-und-standard).

<Example title="Flackern nur bei 144 Hertz">

Ein Monitor zeigt bei voller Bildrate alle paar Minuten ein kurzes schwarzes Bild. Bei 60 Hz läuft er fehlerfrei. Die Grafikkarte wird verdächtigt.

Schuld war ein drei Meter langes, altes DisplayPort-Kabel. Mit einem kurzen, zertifizierten Kabel war das Problem behoben.

</Example>

## Im Bild: Treiber sauber neu installieren {#treiber-sauber-neu-installieren}

Ein Treiber, der über einen alten installiert wurde, nimmt manchmal dessen Fehler mit. Das Programm Display Driver Uninstaller, kurz DDU, entfernt ihn restlos.

<Flow steps={[
["Neuen Treiber und DDU herunterladen", "Danach die Internetverbindung trennen."],
["Abgesicherter Modus", "Umschalt gedrückt halten und auf Neu starten klicken, dann Problembehandlung, Erweiterte Optionen, Starteinstellungen."],
["DDU ausführen", "Säubern und neu starten wählen."],
["Treiber installieren", "Ohne Zusatzprogramme, sofern du sie nicht brauchst."],
["Internet wieder verbinden", "Erst jetzt. Sonst hätte Windows inzwischen selbst einen Treiber geholt."]
]} />

Begann das Problem nach einem Update, nimm bewusst die Version davor. Gelegentlich bringt gerade der neueste Treiber den Fehler mit.

## Übertaktung und Wärme {#uebertaktung-und-waerme}

Glitzernde Punkte, flackernde Flächen und Treiberabstürze unter Last sind typisch für eine Karte, die zu schnell oder mit zu wenig Spannung läuft. Setz alle Regler auf Werk zurück, auch ein [Undervolting](/bauen/optimieren/undervolting/), das monatelang stabil schien.

Tauchen die Fehler erst nach längerem Spielen auf und verschwinden nach einer Pause, ist der Grafikspeicher zu heiß. Dann helfen eine Reinigung, eine steilere Lüfterkurve und mehr Frischluft im Gehäuse.

## Grafikspeicher testen {#grafikspeicher-testen}

1. Übertaktung und Undervolting auf null.
2. **OCCT, Test VRAM,** eine halbe Stunde laufen lassen. Er zählt gefundene Fehler.
3. Speichertakt in MSI Afterburner um 200 MHz **senken**. Verschwinden die Fehler, ist der Speicher angeschlagen.
4. Temperatur des Speichers in HWiNFO ansehen. Dauerhaft über 100 Grad ist zu viel.

Zeigen sich Fehler bei Werkseinstellung, mit neuem Treiber und in einem anderen PC, ist die Karte defekt. Da hilft kein Treiber.

<Checklist id="grafikfehler" title="Bevor du die Karte einschickst" items={["Anderes Kabel und anderer Anschluss getestet", "Anderer Monitor getestet", "Treiber mit DDU entfernt und neu installiert", "Ohne jede Übertaktung getestet", "Karte neu eingesetzt, Stromstecker geprüft", "In einem anderen PC ausprobiert", "Fehler als Foto oder Video festgehalten"]} />

Damit bist du gut vorbereitet für [Defektes Teil reklamieren](/fehler/reparatur/rma/).

<Myths items={[
["Eine defekte Karte lässt sich im Backofen reparieren", "falsch", "Der Trick hat früher manchmal für Tage geholfen und die Karte danach endgültig zerstört. Er setzt giftige Dämpfe frei und macht jede Reklamation unmöglich."],
["Bildfehler sind immer ein Zeichen für einen Defekt", "falsch", "Die Mehrzahl der Fälle sind Kabel, Treiber oder zu scharfe Einstellungen."],
["Die Karte lief drei Jahre, also kann es nicht an ihr liegen", "falsch", "Lötstellen und Speicherchips altern durch Wärmezyklen. Defekte nach Jahren kommen vor."]
]} />
