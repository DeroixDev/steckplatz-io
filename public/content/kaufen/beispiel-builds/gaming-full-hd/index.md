---
title: "Build: Gaming in Full HD"
published: 2026-12-20
pruefen_bis: 2026-12-28
description: "Der günstige Einstieg ins flüssige Spielen."
updated: 2026-12-21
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

<PartsList note="Ohne Windows, Monitor und Versand. Wo ein Teil von GameStar nicht mit Herstellerangaben in unserer Teiledatenbank steht, haben wir ein vergleichbares belegtes Teil gewählt. Dessen Preis bleibt offen, statt geschätzt zu werden." prices={{ gs: ["GameStar", "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html", "2026-11-16"] }} plan={{ cpu: "r7-5700x", board: "asus-prime-b550m-a-wifi-ii", ram: "kingston-kf432c16bbk2-32", grafik: "gigabyte-9060-xt-gaming-oc-16g", kuehler: "thermalright-peerless-assassin-120-se", gehaeuse: "endorfy-ventum-200-solid", netzteil: "bq-system-power-11-550" }} rows={[
["Grafikkarte", "Gigabyte Radeon RX 9060 XT Gaming OC 16G", "Stark genug für Full HD, und der große Speicher hält Texturen auf hoher Stufe. 281 mm lang, ein 8-Pin-Stecker.", 661, "gs"],
["Prozessor", "AMD Ryzen 7 5700X", "Acht Kerne, 65 W. Bremst diese Karte in Full HD selten aus.", 201, "gs"],
["Arbeitsspeicher", "Kingston FURY Beast DDR4 32 GB (2 x 16 GB), DDR4-3200 CL16", "Ersatz: GameStar nimmt 16 GB DDR4-3600 von Patriot für 143 €. Für dieses Kit fanden wir keine Herstellerseite. 32 GB reichen auch mit Browser und Chat neben dem Spiel.", null],
["SSD", "Kingston NV3 1 TB", "Windows und vier bis sechs große Spiele. Ersatz für die Acer Predator GM7 bei GameStar (179 €), die in der Datenbank fehlt.", null],
["Mainboard", "ASUS Prime B550M-A WiFi II", "Micro-ATX mit WLAN und zwei M.2-Slots. Alles Nötige an Bord.", 74, "gs"],
["Netzteil", "be quiet! System Power 11, 550 W", "Rund 330 W Last plus Reserve, zwei 8-Pin-Stecker.", 55, "gs"],
["Gehäuse", "ENDORFY Ventum 200 Solid", "Karten bis 315 mm, Kühler bis 161 mm. Offene Front ist wichtiger als die Optik.", 39, "gs"],
["Kühler", "Thermalright Peerless Assassin 120 SE", "Doppelturm, 155 mm hoch. Für diese CPU mehr als genug, dafür leise.", 35, "gs"]
]} />

## Zwei Weggabelungen {#weggabelungen}

**Arc B580 statt RX 9060 XT.** Die ASRock Arc B580 Challenger kostete bei GameStar am 16. November 459 €, die RX 9060 XT in der Liste 661 €. Das sind 202 € weniger, dafür 12 statt 16 GB Grafikspeicher. Spielst du vor allem Mehrspielertitel, nimm die Arc. Für große Einzelspielertitel der nächsten Jahre bleib bei 16 GB.

**Ryzen 7 5800X3D statt 5700X.** 332 € statt 201 € bei GameStar am selben Tag, also 131 € mehr. Beide haben acht Kerne, der 5800X3D hat 96 statt 32 MB L3-Cache und hebt vor allem die langsamsten Bilder. Er braucht 105 statt 65 W, der Kühler in der Liste schafft das. Lohnt sich, wenn du CPU-lastige Spiele wie Strategie oder Simulationen spielst.

<Compare sides={[
["AM4 mit DDR4", ["Mehrere hundert Euro billiger beim RAM", "Ausgereift und unkompliziert"], ["Keine neuen Prozessoren mehr", "Beim nächsten großen Umbau sind Board und RAM fällig"]],
["AM5 mit DDR5", ["CPU-Tausch bis mindestens 2029 möglich", "Etwas schneller"], ["RAM kostet ein Vielfaches", "Weniger Geld für die Grafikkarte"]]
]} />

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

1. **Ryzen 7 5700X3D oder 5800X3D**, falls günstig gebraucht zu finden. Der große Cache hebt vor allem die langsamsten Bilder.
2. **Zweite SSD** für die Spielesammlung, das Board hat einen zweiten M.2-Slot.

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
