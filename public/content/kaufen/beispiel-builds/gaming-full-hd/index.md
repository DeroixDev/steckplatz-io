---
title: "Build: Gaming in Full HD"
description: "Der günstige Einstieg ins flüssige Spielen."
updated: 2026-12-20
related:
  - /kaufen/beispiel-builds/gaming-wqhd/
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /kaufen/preise-und-deals/gebraucht-kaufen/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
---

<Model3d poster="build-full-hd" build={{ case: "matx-mesh", cooler: "turm", card: "budget-2", fans: "budget" }} air caption="So ungefähr sieht der Full-HD-PC aus: kompaktes Mesh-Gehäuse, Turmkühler, Karte mit zwei Lüftern." />

<Facts items={[
["Ziel", "1920 × 1080", "hohe Details"],
["Bildrate", "60 bis 100 FPS", "in aktuellen Spielen"],
["Leistungsaufnahme", "250 bis 300 W", "unter Last, geschätzt"],
["Schwierigkeit", "Einsteigerfreundlich", "viel Platz im Gehäuse"]
]} />

## Anforderungen {#anforderungen}

Aktuelle Spiele in 1920 x 1080 mit hohen Details und 60 bis 100 FPS, E-Sport-Titel mit deutlich über 144. Der Preis soll so niedrig wie möglich bleiben, ohne dass der PC in zwei Jahren zu schwach ist.

Der Trick Ende 2026: **AM4 mit DDR4.** Die Plattform ist alt, aber ein Achtkerner reicht in Full HD noch gut. Das gesparte Geld landet in einer Grafikkarte mit 16 GB <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip>.

<Matrix title="Was du erwarten kannst" corner="Art von Spiel" cols={["Hohe Details", "Über 100 FPS"]} rows={[
["Mehrspielertitel wie Shooter und MOBAs", "ja", "ja"],
["Ältere große Spiele", "ja", "ja"],
["Aktuelle große Spiele", "ja", "teils"],
["Aktuelle Spiele mit Raytracing", "teils", "nein"],
["Dasselbe in WQHD", "teils", "nein"]
]} note="Grobe Einordnung der Klasse, keine Messwerte. Für dein Spiel hilft ein Test der Grafikkarte in Full HD." />

## Teileliste und Begründung {#teileliste-und-begruendung}

<PartsList note="Zusammenstellung und Preise angelehnt an GameStar, Stand Oktober und November 2026. Ohne Windows, Monitor und Versand. Preise ändern sich derzeit wöchentlich." rows={[
["Grafikkarte", "Radeon RX 9060 XT 16 GB", "Stark genug für Full HD, und der große Speicher hält Texturen auf hoher Stufe.", 661],
["Prozessor", "Ryzen 7 5700X", "Acht Kerne, 65 W. Bremst diese Karte in Full HD selten aus.", 201],
["SSD", "1 TB NVMe, PCIe 4.0", "Windows und vier bis sechs große Spiele.", 179],
["Arbeitsspeicher", "16 GB DDR4-3600, 2 x 8 GB", "Der Kompromiss in dieser Liste. Zwei weitere Riegel sind bei DDR4 meist kein Problem.", 143],
["Mainboard", "B550 in Micro-ATX mit WLAN", "Alles Nötige an Bord.", 74],
["Netzteil", "550 W, Markengerät", "Rund 330 W Last plus Reserve.", 55],
["Gehäuse", "Midi-Tower mit offener Front", "Wichtiger als die Optik.", 39],
["Kühler", "Doppelturm mit zwei Lüftern", "Für diese CPU mehr als genug, dafür leise.", 35]
]} />

<Compare sides={[
["AM4 mit DDR4", ["Mehrere hundert Euro billiger beim RAM", "Ausgereift und unkompliziert"], ["Keine neuen Prozessoren mehr", "Beim nächsten großen Umbau sind Board und RAM fällig"]],
["AM5 mit DDR5", ["CPU-Tausch bis mindestens 2029 möglich", "Etwas schneller"], ["RAM kostet ein Vielfaches", "Weniger Geld für die Grafikkarte"]]
]} />

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

1. **RAM auf 32 GB**, sobald Spiele mit Browser nebenher ruckeln.
2. **Ryzen 7 5700X3D oder 5800X3D**, falls günstig gebraucht zu finden. Der große Cache hebt vor allem die langsamsten Bilder.
3. **Zweite SSD** für die Spielesammlung.

Willst du in ein bis zwei Jahren auf WQHD wechseln, schau dir gleich den [WQHD-Build](/kaufen/beispiel-builds/gaming-wqhd/) an. Ist dein Budget noch knapper, spart eine [gebrauchte Grafikkarte](/kaufen/preise-und-deals/gebraucht-kaufen/) am meisten. Gebaut wird nach der [Bauanleitung in 3D](/bauanleitung/).

<Example title="Erst der Monitor, dann der Frust">

Zu einem Rechner dieser Klasse wird ein günstiger 4K-Monitor gekauft, weil er im Angebot war. In 4K schafft die Karte aktuelle Spiele nur mit niedrigen Details, in Full HD wirkt das Bild auf dem 4K-Monitor unscharf.

Monitor und Grafikkarte sind ein Paar. Zu diesem PC passt ein Full-HD-Monitor mit 144 Hz, höchstens WQHD mit Upscaling.

</Example>

<Faq items={[
["Ist eine alte Plattform nicht eine Sackgasse?", "Ja, und das ist hier einkalkuliert. Du sparst heute so viel bei Board und RAM, dass sich der spätere Wechsel der ganzen Plattform trotzdem rechnet."],
["Kann ich die Grafikkarte später tauschen?", "Ja. Das Netzteil in der Liste hat dafür Reserve. Bei sehr starken Karten bremst irgendwann der Prozessor."],
["Lohnen sich 8 GB VRAM noch?", "In Full HD mit hohen statt maximalen Texturen ja. Für mehr Spielraum sind 12 GB die bessere Wahl, wenn das Budget reicht."]
]} />
