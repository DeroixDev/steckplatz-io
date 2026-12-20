---
title: "Build: Office und Alltag"
description: "Leise, sparsam und ohne eigene Grafikkarte."
updated: 2026-12-20
related:
  - /kaufen/planung/bedarf-klaeren/
  - /grundlagen/einstieg/selbst-bauen-oder-fertig-kaufen/
  - /fehler/leistung-und-temperatur/pc-zu-laut/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
  - title: "Geizhals: Komplettsysteme mit Ryzen 5 5600GT"
    url: "https://geizhals.de/komplettsystem-amd-ryzen-5-5600gt-igp-diverse-grafikkarten-a3101747.html"
---

<Model3d poster="build-office" build={{ case: "matx-mesh", cooler: "flach", card: "budget-2", fans: "budget" }} caption="Kompaktes mATX-Gehäuse mit flachem Kühler. Für den Office-PC lässt du die Grafikkarte einfach weg." />

<Facts items={[
["Einsatz", "Büro, Surfen, Video", "zwei Monitore kein Problem"],
["Grafik", "Im Prozessor", "keine Grafikkarte nötig"],
["Leistungsaufnahme", "25 bis 35 W", "am Desktop, geschätzt"],
["Lautstärke", "Fast lautlos", "mit Turmkühler"]
]} />

## Anforderungen {#anforderungen}

Surfen mit vielen Tabs, Office, Videokonferenzen, Filme, Fotos sortieren, zwei Monitore. Er soll sofort da sein, leise bleiben und wenig Strom ziehen. Eine Grafikkarte braucht das alles nicht, dafür eine CPU **mit Grafikeinheit**.

Für diesen Einsatz ist die ältere AM4-Plattform die vernünftigste Wahl, weil DDR4 deutlich weniger kostet als DDR5.

## Was dieser PC kann und was nicht {#was-dieser-pc-kann-und-was-nicht}

<Matrix corner="Aufgabe" cols={["Geht gut", "Hinweis"]} rows={[
["Office, Mail, Browser mit vielen Tabs", "ja", "auch nach Jahren noch flott"],
["Videokonferenzen, Filme in 4K", "ja", "die Prozessorgrafik dekodiert das nebenbei"],
["Fotos sortieren und leicht bearbeiten", "ja", "bei großen Rohdateien 32 GB RAM"],
["Ältere und einfache Spiele", "teils", "in Full HD mit niedrigen Details"],
["Aktuelle große Spiele", "nein", "dafür fehlt die Grafikkarte"],
["Videoschnitt in 4K", "nein", "siehe Kreativ-Build"]
]} />

## Teileliste und Begründung {#teileliste-und-begruendung}

<PartsList note="Preise für Board, RAM, Netzteil und Gehäuse laut GameStar (Oktober und November 2026), SSD laut ComputerBase (15. Dezember 2026). Für die CPU lag uns kein belegter Einzelpreis vor. Ohne Windows." rows={[
["Prozessor", "Ryzen 5 5600GT", "Sechs Kerne und Grafikeinheit. Reicht für alles im Alltag und ältere Spiele. Ein brauchbarer Kühler liegt der Boxed-Version bei.", null],
["Mainboard", "B550-Board in Micro-ATX", "Zwei M.2-Slots, HDMI und DisplayPort. Beide Bildausgänge vorher im Datenblatt prüfen.", 74],
["Arbeitsspeicher", "16 GB DDR4-3600, 2 x 8 GB", "Zwei Riegel sind hier Pflicht, weil die Grafikeinheit den RAM mitbenutzt.", 143],
["SSD", "1 TB NVMe, PCIe 4.0", "System, Programme und Dokumente passen bequem auf ein Laufwerk.", 146],
["Netzteil", "Markengerät mit 550 W", "Viel mehr als nötig. Kleinere gute Geräte sind kaum billiger.", 55],
["Gehäuse", "Schlichtes mATX-Gehäuse", "Zwei langsame Lüfter genügen.", 39]
]} />

<Alert variant="info">
<AlertContent>
<AlertTitle>Vergleiche mit dem Fertig-PC</AlertTitle>

Komplette PCs mit derselben CPU und 16 GB RAM gab es Anfang November 2026 ab 529 Euro. Selbst bauen ist in dieser Klasse derzeit keine Sparmaßnahme, sondern eine Frage der Teile und der Aufrüstbarkeit. Worauf du beim Fertiggerät achtest, steht unter [Selbst bauen oder fertig kaufen?](/grundlagen/einstieg/selbst-bauen-oder-fertig-kaufen/)

</AlertContent>
</Alert>

Ohne Grafikkarte zieht dieser PC am Desktop rund 25 bis 35 Watt. Das macht sich auf der Stromrechnung bemerkbar, wenn er den ganzen Tag läuft:

<Calc kind="strom" />

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

- **32 GB RAM**, wenn dauerhaft viele Programme offen sind. Dann gleich als Kit mit 2 x 16 GB.
- **Zweite SSD** im freien M.2-Slot, statt eine größere von Anfang an.
- **Kleine Grafikkarte** für gelegentliche Spiele. Das Netzteil reicht dafür bereits.
- **Leiser machen:** Meist genügt eine flachere [Lüfterkurve](/bauen/optimieren/luefterkurven/).

## Varianten {#varianten}

<Tabs tabs={[
["Noch sparsamer", ["Sehr kleines Gehäuse mit externem Netzteil", "Flachkühler statt Turm", "Gleiche Leistung, weniger Platzbedarf, etwas hörbarer unter Last"]],
["Mit Spielreserve", ["Netzteil und Gehäuse gleich so wählen, dass später eine Grafikkarte passt", "Kostet heute wenig Aufpreis", "Macht aus dem Büro-PC in zehn Minuten einen Spiele-PC"]],
["Für lange Arbeitstage", ["32 GB RAM als zwei Riegel", "Zweite SSD nur für Daten", "Automatische Sicherung auf ein externes Laufwerk einrichten"]]
]} />

<Faq items={[
["Warum kein fertiger Mini-PC?", "Für reines Büro ist er eine gute Alternative. Der Eigenbau lohnt sich, wenn du später erweitern willst oder Teile wiederverwenden kannst."],
["Reichen 16 GB wirklich?", "Für Büroarbeit ja. Wer dauerhaft sehr viele Tabs, Videokonferenz und große Tabellen gleichzeitig offen hat, ist mit 32 GB entspannter."],
["Brauche ich WLAN?", "Nur ohne Netzwerkkabel in Reichweite. Ein Board mit WLAN bringt Bluetooth für Headset und Maus gleich mit."]
]} />
