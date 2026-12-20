---
title: "Prozessor (CPU)"
description: "Kerne, Takt, Cache und warum mehr davon nicht immer hilft."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/prozessor-kaufen/
  - /bauen/zusammenbau/cpu-einsetzen/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
sources:
  - title: "AMD: AM5 wird bis 2029 unterstützt"
    url: "https://amd.com/en/blogs/2026/amd-computex-2026-10-years-of-am4-am5-support-through.html"
  - title: "PC Games Hardware: Core Ultra 200S Plus im Test"
    url: "https://www.pcgameshardware.de/Core-Ultra-7-270K-Plus-CPU-284188/Tests/5-250K-vs-265K-Preis-Release-Benchmark-1522821/2/"
---

<Model3d part="cpu" caption="Dreh den Prozessor um: Unten liegen die Kontaktflächen, oben der Metalldeckel." />

## Aufgabe der CPU {#aufgabe-der-cpu}

Der Prozessor führt Programme aus. Er liest Befehle aus dem Speicher, rechnet und entscheidet, was als Nächstes passiert. In Spielen kümmert er sich um alles, was nicht Bild ist: Gegner, Physik, Netzwerk und die Liste der Dinge, die die Grafikkarte zeichnen soll.

Er ist der Allrounder im PC. Eine Grafikkarte rechnet viel mehr, aber nur dann, wenn tausend gleiche Aufgaben gleichzeitig anfallen. Die CPU ist dort stark, wo ein Schritt vom vorherigen abhängt.

## Kerne, Threads und Takt {#kerne-threads-und-takt}

Ein **Kern** ist ein eigenständiges Rechenwerk. Ein **Thread** ist ein Arbeitsstrang. Viele Prozessoren bearbeiten pro Kern zwei Threads und füllen so Pausen. Der **Takt** sagt, wie viele Schritte pro Sekunde ein Kern macht. Wie viel er pro Schritt schafft, heißt IPC und steht nie auf der Packung.

Deshalb sind Gigahertz nur innerhalb derselben Baureihe vergleichbar. Ein neuer Prozessor mit 5 GHz schlägt einen alten mit 5 GHz deutlich.

| Einsatz | Sinnvoll | Warum |
| --- | --- | --- |
| Büro, Surfen, Video | 4 bis 6 Kerne | Kaum ein Programm nutzt mehr |
| Gaming | 6 bis 8 schnelle Kerne | Die meisten Spiele hängen an wenigen Threads |
| Streamen, viel nebenher | 8 Kerne | Luft für den zweiten Job |
| Videoschnitt, 3D, Kompilieren | 12 und mehr | Die Arbeit lässt sich gut aufteilen |

Intel mischt seit einigen Generationen große P-Kerne für Tempo mit kleinen E-Kernen für Nebenaufgaben. 24 Kerne dort und 8 Kerne bei AMD lassen sich deshalb nicht direkt vergleichen.

## Cache und was er bringt {#cache-und-was-er-bringt}

Der <GlossaryTooltip termKey="cache">Cache</GlossaryTooltip> ist ein kleiner, sehr schneller Speicher direkt im Chip. Findet die CPU dort, was sie braucht, spart sie den weiten Weg zum RAM.

<Bars title="So lange wartet ein Kern auf Daten" unit=" ns" note="Typische Größenordnungen aktueller Desktop-Prozessoren, gerundet." rows={[["L1-Cache", 1, "winzig, direkt am Kern"], ["L2-Cache", 3, "etwa 1 bis 3 MB je Kern"], ["L3-Cache", 11, "32 MB bis über 100 MB, geteilt"], ["Arbeitsspeicher", 75, "Gigabytes, aber weit weg"]]} />

Spiele fragen ständig kleine, verstreute Daten ab. Genau dort hilft viel L3-Cache. AMDs Modelle mit **X3D** im Namen haben eine zusätzliche Cache-Schicht auf oder unter dem Chip und führen deshalb Spieletests an. In vielen Anwendungen bringt der Zusatzcache dagegen wenig, dort sind mehr Kerne besser.

## Integrierte Grafik {#integrierte-grafik}

Viele Prozessoren haben eine kleine Grafikeinheit. Für Büro, Videos und mehrere Monitore reicht sie völlig. Außerdem ist sie ein Rettungsring: Fällt die Grafikkarte aus, hast du trotzdem ein Bild.

Ein **F** am Ende des Namens heißt meist: keine Grafikeinheit. Ein **G** bei AMD steht für eine besonders starke. Schau im Zweifel ins Datenblatt, bevor du ohne eigene [Grafikkarte](/grundlagen/komponenten/grafikkarte/) planst.

<Alert variant="info">
<AlertContent>
<AlertTitle>Stand Dezember 2026</AlertTitle>

Aktuell sind bei AMD Ryzen 7000 und 9000 auf <GlossaryTooltip termKey="am5">AM5</GlossaryTooltip>, bei Intel Core Ultra 200S auf LGA1851. Die nächsten Generationen beider Hersteller werden für 2027 erwartet. Was das für den Kauf bedeutet, steht unter [Prozessor kaufen](/kaufen/kaufberatung/prozessor-kaufen/).

</AlertContent>
</Alert>
