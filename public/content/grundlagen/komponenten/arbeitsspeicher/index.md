---
title: "Arbeitsspeicher (RAM)"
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

<Model3d part="ram" caption="Zwei Riegel DDR5 mit Kühlblech. Die Kerbe unten sitzt nicht in der Mitte, deshalb passt jeder Riegel nur in eine Richtung." />

## Wofür RAM da ist {#wofuer-ram-da-ist}

Im Arbeitsspeicher liegt alles, womit der PC gerade arbeitet: Windows, der Browser mit seinen Tabs, das Spiel, das Dokument. Er ist rund tausendmal reaktionsschneller als eine SSD, vergisst aber alles, sobald der Strom weg ist.

Wird er voll, schiebt Windows Teile auf die SSD. Der PC läuft weiter, fühlt sich aber an wie mit angezogener Handbremse. Mehr RAM als nötig macht dagegen nichts schneller.

## Kapazität, Takt und Latenz {#kapazitaet-takt-und-latenz}

| Menge | Reicht für |
| --- | --- |
| 16 GB | Büro, Surfen, ältere und viele aktuelle Spiele ohne viel nebenher |
| 32 GB | Gaming mit Browser und Chat im Hintergrund, der sinnvolle Standard |
| 64 GB | Videoschnitt, große Projekte, virtuelle Maschinen |

Bei der Geschwindigkeit gibt es zwei Zahlen. Die **Datenrate** in MT/s sagt, wie viel pro Sekunde durchpasst. Die <GlossaryTooltip termKey="cl">CL</GlossaryTooltip> sagt, wie viele Takte bis zur ersten Antwort vergehen. Erst zusammen ergeben sie eine Wartezeit:

<Calc kind="latenz" />

Probier DDR4-3200 mit CL16 und DDR5-6000 mit CL30: Beide warten 10 Nanosekunden, aber DDR5 liefert danach fast doppelt so viel. Darum ist ein hoher CL-Wert bei DDR5 kein Nachteil für sich.

Verkauft wird RAM mit MHz auf der Packung, gemeint sind MT/s. DDR5-6000 taktet mit 3.000 MHz und überträgt zweimal pro Takt. Zeigt ein Programm 3.000 an, ist alles in Ordnung.

## Profile: XMP und EXPO {#profile-xmp-und-expo}

Jeder Riegel startet zunächst mit einer sicheren Grundeinstellung, bei DDR5 meist mit 4800 MT/s. Die Werte von der Packung stehen als Profil in einem kleinen Chip auf dem Riegel und müssen im BIOS einmal eingeschaltet werden. Bei Intel heißt das Profil <GlossaryTooltip termKey="expo-xmp">XMP</GlossaryTooltip>, bei AMD EXPO. Viele Kits bringen beide mit.

<Path title="Speicherprofil einschalten" steps={["Entf beim Start", "BIOS", "Erweiterter Modus", "Speicher oder Tweaker", "XMP / EXPO"]} value="Profil 1" note="Die Menünamen unterscheiden sich je nach Hersteller. Oft gibt es schon auf der Startseite des BIOS einen Schalter dafür." />

Danach startet der PC neu und misst den Speicher einmal neu aus. Das kann eine Minute dauern. Kommt kein Bild, stellt sich das Board nach einigen Versuchen von selbst auf die Grundeinstellung zurück.

<Example title="Der teure RAM, der langsam lief">

Ein Rechner mit DDR5-6000 fühlt sich in Spielen zäher an als erwartet. Der Taskmanager zeigt unter Leistung und Arbeitsspeicher die Geschwindigkeit: 4800.

Das Profil war nie aktiviert worden. Nach einem Klick im BIOS stieg die niedrigste Bildrate in CPU-lastigen Spielen deutlich. Ob dein Speicher richtig läuft, siehst du also ohne Zusatzprogramm in zehn Sekunden.

</Example>

## Warum zwei Riegel besser sind als einer {#warum-zwei-riegel-besser-sind-als-einer}

Übliche Desktop-Prozessoren haben zwei Speicherkanäle. Mit einem Riegel bleibt einer leer.

<Diagram name="kanaele" />

In Spielen, die an der CPU hängen, kostet ein einzelner Riegel spürbar FPS, vor allem bei den langsamsten Bildern. Bei einer Grafikeinheit im Prozessor ist der Unterschied noch größer, weil sie den Arbeitsspeicher als VRAM benutzt.

Die Riegel gehören in den zweiten und vierten Slot von der CPU aus. Wie du sie einsetzt, zeigt [RAM einbauen](/bauen/zusammenbau/ram-einbauen/). Damit sie mit vollem Tempo laufen, musst du danach einmal das [Speicherprofil](/grundlagen/kompatibilitaet/ram-kompatibilitaet/#xmp-und-expo) einschalten.

<Alert variant="info">
<AlertContent>
<AlertTitle>Preise Ende 2026</AlertTitle>

Arbeitsspeicher kostet derzeit ein Vielfaches des Preises von 2025. Den Verlauf zeigt die Seite [Preisentwicklung](/preise/).

</AlertContent>
</Alert>

<Myths items={[
["Vier Riegel sind besser als zwei", "falsch", "Bei DDR5 ist es umgekehrt. Vier Riegel belasten die Leitungen stärker, das Board muss den Takt oft senken. Zwei größere Riegel sind schneller und stabiler."],
["Freier Arbeitsspeicher ist guter Arbeitsspeicher", "falsch", "Windows nutzt ungenutzten RAM als Zwischenspeicher für Dateien und gibt ihn sofort frei, wenn ein Programm ihn braucht. Eine hohe Belegung ist normal."],
["RAM braucht große Kühlkörper", "falsch", "Bei normalen Spannungen wird Speicher kaum warm. Hohe Kühlkörper stoßen eher an den CPU-Kühler, als dass sie etwas nützen."],
["Man kann zwei verschiedene Kits mischen", "teils", "Es läuft oft, aber ohne Garantie. Das Board richtet sich nach dem langsamsten Riegel, und Profile funktionieren dann häufig nicht mehr."]
]} />

Was beim Mischen und bei vier Riegeln genau passiert, steht unter [RAM-Kompatibilität](/grundlagen/kompatibilitaet/ram-kompatibilitaet/).
