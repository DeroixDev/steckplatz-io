---
title: "Wie viel VRAM ist genug?"
published: 2026-12-20
description: "Woran du zu wenig Grafikspeicher erkennst."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /fehler/leistung-und-temperatur/ruckler/
  - /grundlagen/leistung/aufloesung-und-upscaling/
sources:
  - title: "Tom's Hardware: RTX 5060 Ti 8GB struggles due to lack of VRAM"
    url: "https://www.tomshardware.com/pc-components/gpus/nvidia-rtx-5060-ti-8gb-struggles-due-to-lack-of-vram-and-not-just-at-4k-ultra"
---

Für eine neue Grafikkarte 2026 gilt: mindestens 12 GB, auch in günstigen Klassen. Gibt es ein Modell mit 8 und mit 16 GB, ist die größere Version fast immer ihren Aufpreis wert. Der Grund ist einfach: <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip> ist auf die Karte gelötet. Er ist die eine Eigenschaft, die du beim Kauf für die ganze Nutzungszeit festlegst.

| Auflösung | Minimum | Entspannt |
| --- | --- | --- |
| Full HD | 8 GB, mit Abstrichen bei Texturen | 12 GB |
| WQHD | 12 GB | 16 GB |
| 4K | 16 GB | 16 GB und mehr |

Umgekehrt lohnt es nicht, wegen 24 GB eine langsamere Karte zu nehmen. Mehr VRAM macht eine Karte nicht schneller, er verhindert nur, dass sie einbricht. Erst kommt der Chip, dann der Speicher, beides zusammen unter [Grafikkarte kaufen](/kaufen/kaufberatung/grafikkarte-kaufen/).

## Was im VRAM liegt {#was-im-vram-liegt}

Den größten Teil belegen Texturen, also die Oberflächen von Wänden, Gesichtern und Böden. Dazu kommen die Bilder, an denen gerade gearbeitet wird, Schatten und bei Raytracing eine zweite, vereinfachte Version der ganzen Szene. Füll den Speicher selbst:

<Diagram name="vram" />

Die Auflösung macht weniger aus, als viele denken. Der größte Hebel ist die Texturqualität.

## Was passiert, wenn er überläuft {#was-passiert-wenn-er-ueberlaeuft}

Ist der VRAM voll, stürzt das Spiel meist nicht ab. Der Treiber lagert einen Teil der Daten in den normalen Arbeitsspeicher aus. Der Weg dorthin führt über PCIe und ist um ein Vielfaches langsamer. Jedes Mal, wenn die Karte eine ausgelagerte Textur braucht, wartet sie. Die durchschnittliche Bildrate sinkt dabei oft kaum, aber einzelne Bilder dauern plötzlich fünfmal so lange. Manche Spiele laden stattdessen stillschweigend schlechtere Texturen. Dann bleibt das Bild flüssig, sieht aber matschig aus, obwohl im Menü Ultra steht.

<Example title="Nach zwanzig Minuten fängt es an">

Ein Spiel läuft auf einer Karte mit 8 GB zunächst einwandfrei. Nach etwa zwanzig Minuten beginnen kurze Hänger, die immer häufiger werden. Ein Neustart des Spiels behebt es, bis es wieder losgeht.

Während des Spielens sammeln sich immer mehr Texturen aus den besuchten Gebieten an. Der Speicher läuft langsam voll. Die Texturqualität eine Stufe zu senken löste das Problem dauerhaft.

</Example>

Die Anzeige im Overlay hilft nur bedingt. Viele Spiele reservieren, was da ist. 11 von 12 GB belegt ist also noch kein Problem. Verdächtig ist es, wenn der Wert am Anschlag klebt **und** es ruckelt. Dann hilft der Schnelltest:

<Flow title="Schnelltest" steps={[
["Texturen eine Stufe senken", "Nur diesen einen Regler."],
["Spiel neu starten", "Sonst bleibt der Speicher belegt."],
["Dieselbe Stelle spielen", "Sind die Ruckler weg, war es der VRAM."]
]} />

Von Ultra auf Hoch ist der Unterschied bei Texturen oft kaum zu sehen. Das ist der billigste Weg, eine Karte mit wenig Speicher weiterzunutzen. Ob dein Ruckeln wirklich daher kommt, prüfst du mit [Ruckler trotz hoher FPS](/fehler/leistung-und-temperatur/ruckler/).
