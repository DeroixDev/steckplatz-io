---
title: "Build: Office und Alltag"
published: 2026-12-20
pruefen_bis: 2026-12-28
description: "Leise, sparsam und ohne eigene Grafikkarte."
updated: 2026-12-21
related:
  - /kaufen/planung/bedarf-klaeren/
  - /grundlagen/einstieg/selbst-bauen-oder-fertig-kaufen/
  - /fehler/leistung-und-temperatur/pc-zu-laut/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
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

<PartsList note="Ohne Windows. Preise gibt es nur, wo eine Quelle genau dieses Teil mit Datum nennt. Für CPU, RAM und SSD lag uns kein solcher Preis vor." prices={{ gs: ["GameStar", "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html", "2026-11-16"] }} plan={{ cpu: "r5-5600gt", board: "asus-prime-b550m-a-wifi-ii", ram: "kingston-kf432c16bbk2-32", grafik: "keine", kuehler: "thermalright-peerless-assassin-120-se", gehaeuse: "endorfy-ventum-200-solid", netzteil: "bq-system-power-11-550" }} rows={[
["Prozessor", "AMD Ryzen 5 5600GT", "Sechs Kerne und Grafikeinheit. Reicht für alles im Alltag und ältere Spiele.", null],
["Mainboard", "ASUS Prime B550M-A WiFi II", "Zwei M.2-Slots, HDMI und WLAN. Der Bildausgang am Board ist hier Pflicht.", 74, "gs"],
["Arbeitsspeicher", "Kingston FURY Beast DDR4 32 GB (2 x 16 GB), DDR4-3200 CL16", "Zwei Riegel sind hier Pflicht, weil die Grafikeinheit den RAM mitbenutzt. GameStar nimmt für seinen günstigen PC 16 GB für 143 €, dieses Kit fehlt in der Datenbank.", null],
["SSD", "Kingston NV3 1 TB", "System, Programme und Dokumente passen bequem auf ein Laufwerk.", null],
["Netzteil", "be quiet! System Power 11, 550 W", "Viel mehr als nötig. Kleinere gute Geräte sind kaum billiger.", 55, "gs"],
["Gehäuse", "ENDORFY Ventum 200 Solid", "Ein langsamer Lüfter ist dabei, ein zweiter vorn macht ihn noch leiser.", 39, "gs"],
["Kühler", "Thermalright Peerless Assassin 120 SE", "Freiwillig: Der Boxed-Version liegt ein brauchbarer Kühler bei. Der Doppelturm hält den PC auch unter Last fast lautlos.", 35, "gs"]
]} />

## Zwei Weggabelungen {#weggabelungen}

**Boxed-Kühler statt Doppelturm.** Der Kühler in der Packung des Prozessors genügt für 65 W. Der Thermalright kostet laut GameStar vom 16. November 35 € extra und lohnt sich, wenn der PC neben dir auf dem Tisch steht.

**Kleine Grafikkarte dazu.** Die ASRock Arc B580 Challenger kostete am selben Tag bei GameStar 459 €. Damit wird aus dem Büro-PC ein Full-HD-Spielerechner. Das Netzteil hat zwei 8-Pin-Stecker, die Karte braucht einen, und sie ist mit 249 mm kurz genug für das Gehäuse. Für 459 € lohnt sie sich aber nur, wenn du wirklich regelmäßig spielst.

<Alert variant="info">
<AlertContent>
<AlertTitle>Vergleiche mit dem Fertig-PC</AlertTitle>

Komplette PCs mit derselben CPU und 16 GB RAM gab es Anfang November 2026 ab 529 Euro. Selbst bauen ist in dieser Klasse derzeit keine Sparmaßnahme, sondern eine Frage der Teile und der Aufrüstbarkeit. Worauf du beim Fertiggerät achtest, steht unter [Selbst bauen oder fertig kaufen?](/grundlagen/einstieg/selbst-bauen-oder-fertig-kaufen/)

</AlertContent>
</Alert>

Ohne Grafikkarte zieht dieser PC am Desktop rund 25 bis 35 Watt. Das macht sich auf der Stromrechnung bemerkbar, wenn er den ganzen Tag läuft:

<Calc kind="strom" />

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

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
