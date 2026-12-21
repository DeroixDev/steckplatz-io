---
title: "Arbeitsspeicher (RAM)"
published: 2026-12-20
description: "Kapazität, Takt, Latenz und Dual Channel verständlich gemacht."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/ram-kaufen/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /bauen/zusammenbau/ram-einbauen/
sources:
  - title: "AMD: Ryzen 7 9700X, technische Daten mit Speicheranbindung"
    url: "https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9700X.html"
---

Drück <kbd>Strg</kbd> + <kbd>Umschalt</kbd> + <kbd>Esc</kbd>, geh im Task-Manager auf Leistung und dann auf Arbeitsspeicher. Rechts steht die Geschwindigkeit. Hast du ein Kit mit DDR5-6000 gekauft und dort steht 4800, läuft dein Speicher seit dem ersten Tag im Schongang. Das ist einer der häufigsten Gründe, warum ein neuer PC in Spielen zäher wirkt als erwartet, und er ist in einer Minute behoben.

## Profile: XMP und EXPO {#profile-xmp-und-expo}

Jeder Riegel startet zunächst mit einer sicheren Grundeinstellung, bei DDR5 meist mit 4800 MT/s. Die Werte von der Packung stehen als Profil in einem kleinen Chip auf dem Riegel und müssen im BIOS einmal eingeschaltet werden. Bei Intel heißt das Profil <GlossaryTooltip termKey="expo-xmp">XMP</GlossaryTooltip>, bei AMD EXPO. Viele Kits bringen beide mit.

<Path title="Speicherprofil einschalten" steps={["Entf beim Start", "BIOS", "Erweiterter Modus", "Speicher oder Tweaker", "XMP / EXPO"]} value="Profil 1" note="Die Menünamen unterscheiden sich je nach Hersteller. Oft gibt es schon auf der Startseite des BIOS einen Schalter dafür." />

Danach startet der PC neu und misst den Speicher einmal neu aus. Das kann eine Minute dauern. Kommt kein Bild, stellt sich das Board nach einigen Versuchen von selbst auf die Grundeinstellung zurück. Nach dem Einschalten steigt vor allem die niedrigste Bildrate in Spielen, die an der CPU hängen.

Warum der Unterschied überhaupt spürbar ist, erklärt der Rest dieses Artikels.

## Wofür RAM da ist {#wofuer-ram-da-ist}

Im Arbeitsspeicher liegt alles, womit der PC gerade arbeitet: Windows, der Browser mit seinen Tabs, das Spiel, das Dokument. Er ist rund tausendmal reaktionsschneller als eine SSD, vergisst aber alles, sobald der Strom weg ist.

Wird er voll, schiebt Windows Teile auf die SSD. Der PC läuft weiter, fühlt sich aber an wie mit angezogener Handbremse. Mehr RAM als nötig macht dagegen nichts schneller. Und eine hohe Belegung im Task-Manager ist kein Warnsignal: Windows nutzt freien Speicher als Zwischenspeicher für Dateien und gibt ihn sofort frei, wenn ein Programm ihn braucht.

| Menge | Reicht für |
| --- | --- |
| 16 GB | Büro, Surfen, ältere und viele aktuelle Spiele ohne viel nebenher |
| 32 GB | Gaming mit Browser und Chat im Hintergrund, der sinnvolle Standard |
| 64 GB | Videoschnitt, große Projekte, virtuelle Maschinen |

## Takt und Latenz {#kapazitaet-takt-und-latenz}

Bei der Geschwindigkeit gibt es zwei Zahlen. Die **Datenrate** in MT/s sagt, wie viel pro Sekunde durchpasst. Die <GlossaryTooltip termKey="cl">CL</GlossaryTooltip> sagt, wie viele Takte bis zur ersten Antwort vergehen. Erst zusammen ergeben sie eine Wartezeit:

<Calc kind="latenz" />

Probier DDR4-3200 mit CL16 und DDR5-6000 mit CL30: Beide warten 10 Nanosekunden, aber DDR5 liefert danach fast doppelt so viel. Darum ist ein hoher CL-Wert bei DDR5 kein Nachteil für sich.

Verkauft wird RAM mit MHz auf der Packung, gemeint sind MT/s. DDR5-6000 taktet mit 3.000 MHz und überträgt zweimal pro Takt. Zeigt ein Programm 3.000 an, ist alles in Ordnung.

## Warum zwei Riegel besser sind als einer {#warum-zwei-riegel-besser-sind-als-einer}

Übliche Desktop-Prozessoren haben zwei Speicherkanäle. Mit einem Riegel bleibt einer leer.

<Diagram name="kanaele" />

In Spielen, die an der CPU hängen, kostet ein einzelner Riegel spürbar FPS, vor allem bei den langsamsten Bildern. Bei einer Grafikeinheit im Prozessor ist der Unterschied noch größer, weil sie den Arbeitsspeicher als VRAM benutzt.

Vier Riegel sind dagegen nicht besser als zwei. Bei DDR5 ist es umgekehrt: Vier Riegel belasten die Leitungen stärker, das Board muss den Takt oft senken. Zwei größere Riegel sind schneller und stabiler. Auch zwei verschiedene Kits zu mischen läuft oft, aber ohne Garantie. Das Board richtet sich nach dem langsamsten Riegel, und Profile funktionieren dann häufig nicht mehr. Was dabei genau passiert, steht unter [RAM-Kompatibilität](/grundlagen/kompatibilitaet/ram-kompatibilitaet/).

Die Riegel gehören in den zweiten und vierten Slot von der CPU aus. Wie du sie einsetzt, zeigt [RAM einbauen](/bauen/zusammenbau/ram-einbauen/). Große Kühlkörper brauchen sie übrigens nicht. Bei normalen Spannungen wird Speicher kaum warm, hohe Kühlbleche stoßen eher an den CPU-Kühler, als dass sie etwas nützen.

<Alert variant="info">
<AlertContent>
<AlertTitle>Preise Ende 2026</AlertTitle>

Arbeitsspeicher kostet derzeit ein Vielfaches des Preises von 2025. Den Verlauf zeigt die Seite [Preisentwicklung](/preise/).

</AlertContent>
</Alert>
