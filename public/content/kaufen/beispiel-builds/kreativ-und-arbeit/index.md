---
title: "Build: Kreativ-Workstation"
published: 2026-12-20
pruefen_bis: 2026-12-28
description: "Für Videoschnitt, 3D, Foto und Softwareentwicklung."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/prozessor-kaufen/
  - /kaufen/kaufberatung/ssd-kaufen/
  - /fehler/reparatur/daten-retten/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "Genie-PC: PC für Videoschnitt zusammenstellen, Oktober 2026"
    url: "https://genie-pc.de/blog/pc-fuer-videoschnitt-zusammenstellen/"
  - title: "PC Games Hardware: Core Ultra 200S Plus im Test"
    url: "https://www.pcgameshardware.de/Core-Ultra-7-270K-Plus-CPU-284188/Tests/5-250K-vs-265K-Preis-Release-Benchmark-1522821/2/"
---

<Model3d poster="build-kreativ" build={{ case: "atx-silent", cooler: "turm", card: "budget-3", fans: "premium" }} air caption="Gedämmtes Gehäuse für konzentriertes Arbeiten. Wechsle auf der 3D-Seite zu Mesh und sieh, was das bei Dauerlast ausmacht." />

<Facts items={[
["Einsatz", "Schnitt, 3D, Code", "Zeit ist hier Geld"],
["Schwerpunkt", "Kerne, RAM, Speicher", "Grafikkarte je nach Programm"],
["Leistungsaufnahme", "400 bis 500 W", "beim Rendern, geschätzt"],
["Pflicht", "Sicherung", "gehört zur Liste"]
]} />

## Anforderungen {#anforderungen}

Videoschnitt in 4K, 3D, große Fotobestände, Softwareentwicklung mit virtuellen Maschinen. Zeit ist hier Geld: Wartet man täglich zehn Minuten weniger, lohnt sich ein teureres Teil schnell. Was wie stark hilft, hängt vom Programm ab:

| Arbeit | Wichtigstes Teil | Danach |
| --- | --- | --- |
| Videoschnitt | Grafikkarte mit gutem Encoder, RAM | CPU, schnelle SSD |
| 3D-Rendering auf der GPU | Grafikkarte, VRAM | RAM |
| 3D-Rendering auf der CPU | viele Kerne | Kühlung |
| Fotobearbeitung | schnelle Einzelkerne, RAM | SSD |
| Kompilieren, virtuelle Maschinen | viele Kerne, RAM | SSD |

<Matrix title="Was welche Arbeit beschleunigt" corner="Arbeit" cols={["Mehr Kerne", "Stärkere Grafikkarte", "Mehr RAM", "Schnelle zweite SSD"]} rows={[
["Videoexport", "ja", "ja", "teils", "teils"],
["Flüssige Vorschau im Schnitt", "teils", "ja", "ja", "ja"],
["Rendern in 3D auf der Grafikkarte", "nein", "ja", "teils", "nein"],
["Fotos im Stapel entwickeln", "ja", "teils", "ja", "teils"],
["Kompilieren, virtuelle Maschinen", "ja", "nein", "ja", "teils"]
]} note="Welche Hardware dein Programm tatsächlich nutzt, steht in dessen Systemempfehlungen." />

## Teileliste und Begründung {#teileliste-und-begruendung}

<PartsList note="Ohne Windows, Monitor und Versand. Preise gibt es nur, wo eine Quelle genau dieses Teil mit Datum nennt. Für Prozessor, Grafikkarte und RAM lag uns kein solcher Preis vor." prices={{ gs: ["GameStar", "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html", "2026-11-16"] }} plan={{ cpu: "r9-9950x", board: "asus-tuf-gaming-b850-plus-wifi", ram: "kingston-kf560c36bbek2-64", grafik: "msi-5070-12g-ventus-2x", kuehler: "noctua-nh-d15", gehaeuse: "endorfy-arx-700-argb", netzteil: "msi-mag-a850gl-pcie5" }} rows={[
["Arbeitsspeicher", "Kingston FURY Beast 64 GB (2 x 32 GB), DDR5-6000 CL36", "Hier richtig, auch wenn RAM gerade teuer ist. Prüf vorher, ob dir 32 GB reichen. 35 mm hoch.", null],
["Grafikkarte", "MSI GeForce RTX 5070 12G Ventus 2X", "Viele Kreativprogramme sind auf CUDA ausgelegt. Für GPU-Rendering besser eine Karte mit 16 GB.", null],
["SSD", "Samsung 9100 PRO 2 TB", "Laufende Projekte auf einem schnellen Laufwerk. Archiv und Zwischendateien auf eine zweite SSD.", 399, "gs"],
["Prozessor", "AMD Ryzen 9 9950X", "16 starke Kerne. Intels Core Ultra 7 270K Plus liegt in vielen Anwendungen gleichauf, braucht aber ein LGA1851-Board.", null],
["Mainboard", "ASUS TUF Gaming B850-Plus WiFi", "Drei M.2-Slots. Für USB4 ein X870-Board nehmen.", 172, "gs"],
["Netzteil", "MSI MAG A850GL PCIE5, 850 W", "Reserve für eine größere Karte.", 123, "gs"],
["Kühler", "Noctua NH-D15 (bei GameStar als chromax.black)", "Dauerlast auf 16 Kernen will gute Kühlung. Den vorderen Lüfter für den RAM leicht höher setzen.", 119, "gs"],
["Gehäuse", "ENDORFY Arx 700 ARGB", "Große, langsame 140er Lüfter bleiben leise.", 91, "gs"]
]} />

## Zwei Weggabelungen {#weggabelungen}

**RTX 5080 statt RTX 5070.** Bei GameStar kostete am 16. November eine RTX 5080 (MSI Inspire 3X OC) 1.999 €, eine RTX 5070 (ASUS Dual OC) 905 €. Für 1.094 € mehr gibt es 16 statt 12 GB Grafikspeicher und deutlich mehr Rechenleistung. Das lohnt sich nur, wenn dein Programm auf der GPU rendert und die Szenen nicht mehr in 12 GB passen.

**X870E statt B850.** Das MSI MAG X870E Tomahawk WiFi kostete am selben Tag 286 €, das B850-Board in der Liste 172 €. 114 € mehr bringen USB4 und mehr Lanes für zusätzliche SSDs. Wer Material von schnellen externen Laufwerken schneidet, merkt das jeden Tag. Sonst bleib beim B850.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Die Sicherung gehört in die Teileliste</AlertTitle>

Plan eine externe Festplatte und einen zweiten Ort für Kopien ein. Ein verlorenes Projekt kostet mehr als jedes Teil in dieser Liste. Siehe [Daten retten](/fehler/reparatur/daten-retten/).

</AlertContent>
</Alert>

<Example title="Der Export, der nicht schneller wurde">

Ein Schnittrechner bekommt einen Prozessor mit doppelt so vielen Kernen. Der Export dauert fast genauso lange wie vorher.

Quellmaterial, Zwischendateien und Zieldatei lagen auf derselben, fast vollen SSD. Das Laufwerk war das Limit. Eine zweite SSD nur für Zwischendateien verkürzte den Export um ein Drittel. Miss nach, was bei deiner Arbeit wirklich ausgelastet ist, bevor du aufrüstest.

</Example>

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

- **Zweite SSD** für Zwischendateien. Getrennte Laufwerke für Quelle und Cache beschleunigen den Schnitt.
- **Grafikkarte mit mehr VRAM**, sobald 3D-Szenen nicht mehr hineinpassen.
- **Netzwerkspeicher** mit 2,5-Gigabit-LAN für Archiv und Sicherung.

<Checklist id="kreativ" title="Vor dem Kauf im eigenen Programm messen" items={["Task-Manager beim Export offen: Was ist ausgelastet?", "RAM-Verbrauch beim größten Projekt notiert", "Nachgesehen, welche Grafikkarten das Programm unterstützt", "Größe der laufenden Projekte addiert"]} />

Wie Kerne und Cache zusammenspielen, erklärt [Prozessor (CPU)](/grundlagen/komponenten/prozessor/).

<Faq items={[
["Brauche ich eine Workstation-Grafikkarte?", "Für die allermeisten Programme nicht. Normale Karten rechnen genauso schnell. Workstation-Modelle lohnen sich nur, wenn eine Software sie ausdrücklich verlangt."],
["64 oder 128 GB RAM?", "Schau im Taskmanager nach, wie viel deine größten Projekte heute belegen, und plan das Anderthalbfache ein. Mehr bleibt ungenutzt."],
["Wie sichere ich sinnvoll?", "Drei Kopien, zwei verschiedene Medien, eine davon außer Haus. Automatisch, sonst passiert es nicht."]
]} />
