---
title: "Build: Kreativ-Workstation"
description: "Für Videoschnitt, 3D, Foto und Softwareentwicklung."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/prozessor-kaufen/
  - /kaufen/kaufberatung/ssd-kaufen/
  - /fehler/reparatur/daten-retten/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
  - title: "Genie-PC: PC für Videoschnitt zusammenstellen, Oktober 2026"
    url: "https://genie-pc.de/blog/pc-fuer-videoschnitt-zusammenstellen/"
  - title: "PC Games Hardware: Core Ultra 200S Plus im Test"
    url: "https://www.pcgameshardware.de/Core-Ultra-7-270K-Plus-CPU-284188/Tests/5-250K-vs-265K-Preis-Release-Benchmark-1522821/2/"
---

<Model3d poster="build-kreativ" build={{ case: "atx-silent", cooler: "turm", card: "budget-3", fans: "premium" }} air caption="Gedämmtes Gehäuse für konzentriertes Arbeiten. Wechsle auf der 3D-Seite zu Mesh und sieh, was das bei Dauerlast ausmacht." />

## Anforderungen {#anforderungen}

Videoschnitt in 4K, 3D, große Fotobestände, Softwareentwicklung mit virtuellen Maschinen. Zeit ist hier Geld: Wartet man täglich zehn Minuten weniger, lohnt sich ein teureres Teil schnell. Was wie stark hilft, hängt vom Programm ab:

| Arbeit | Wichtigstes Teil | Danach |
| --- | --- | --- |
| Videoschnitt | Grafikkarte mit gutem Encoder, RAM | CPU, schnelle SSD |
| 3D-Rendering auf der GPU | Grafikkarte, VRAM | RAM |
| 3D-Rendering auf der CPU | viele Kerne | Kühlung |
| Fotobearbeitung | schnelle Einzelkerne, RAM | SSD |
| Kompilieren, virtuelle Maschinen | viele Kerne, RAM | SSD |

## Teileliste und Begründung {#teileliste-und-begruendung}

<PartsList note="Preise aus mehreren Quellen zwischen Oktober und 15. Dezember 2026, siehe unten. Ohne Windows, Monitor und Versand." rows={[
["Arbeitsspeicher", "64 GB DDR5, 2 x 32 GB", "Der größte Posten und hier trotzdem richtig. Prüf vorher, ob dir 32 GB reichen.", 1198],
["Grafikkarte", "GeForce RTX 5070 12 GB", "Viele Kreativprogramme sind auf CUDA ausgelegt. Für GPU-Rendering besser eine Karte mit 16 GB.", 827],
["SSD", "4 TB NVMe, PCIe 4.0", "Laufende Projekte auf einem schnellen Laufwerk.", 631],
["Prozessor", "Ryzen 9 9950X", "16 starke Kerne. Intels Core Ultra 7 270K Plus liegt in vielen Anwendungen gleichauf und kostet weniger, braucht aber ein LGA1851-Board.", 499],
["Mainboard", "B850 mit WLAN", "Drei M.2-Slots. Für USB4 ein X870-Board nehmen.", 172],
["Netzteil", "850 W, 80 PLUS Gold", "Reserve für eine größere Karte.", 123],
["Kühler", "Großer Doppelturm", "Dauerlast auf 16 Kernen will gute Kühlung.", 119],
["Gehäuse", "Midi-Tower mit 140er Lüftern", "Große, langsame Lüfter bleiben leise.", 91]
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Die Sicherung gehört in die Teileliste</AlertTitle>

Plan eine externe Festplatte und einen zweiten Ort für Kopien ein. Ein verlorenes Projekt kostet mehr als jedes Teil in dieser Liste. Siehe [Daten retten](/fehler/reparatur/daten-retten/).

</AlertContent>
</Alert>

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

- **Zweite SSD** für Zwischendateien. Getrennte Laufwerke für Quelle und Cache beschleunigen den Schnitt.
- **Grafikkarte mit mehr VRAM**, sobald 3D-Szenen nicht mehr hineinpassen.
- **Netzwerkspeicher** mit 2,5-Gigabit-LAN für Archiv und Sicherung.

<Checklist id="kreativ" title="Vor dem Kauf im eigenen Programm messen" items={["Task-Manager beim Export offen: Was ist ausgelastet?", "RAM-Verbrauch beim größten Projekt notiert", "Nachgesehen, welche Grafikkarten das Programm unterstützt", "Größe der laufenden Projekte addiert"]} />

Wie Kerne und Cache zusammenspielen, erklärt [Prozessor (CPU)](/grundlagen/komponenten/prozessor/).
