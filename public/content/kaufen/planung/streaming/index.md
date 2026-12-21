---
title: "PC zum Streamen"
published: 2026-12-21
description: "Spielen und senden auf einem Rechner: Encoder, Bitrate und was der PC dafür braucht."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /kaufen/kaufberatung/wlan-und-netzwerk/
  - /kaufen/kaufberatung/tastatur-maus-headset/
sources:
  - title: "OBS Studio: Hardware-Encoder"
    url: "https://obsproject.com/kb/hardware-encoding"
  - title: "YouTube-Hilfe: Encoder-Einstellungen, Bitraten und Auflösungen für Livestreams"
    url: "https://support.google.com/youtube/answer/2853702?hl=en"
---

Beim Streamen macht dein PC zwei Dinge gleichzeitig. Er berechnet das Spiel, und er verwandelt jedes fertige Bild in einen Videostrom, der durch deine Leitung passt. Dieses Verwandeln heißt Kodieren. Wer es übernimmt, entscheidet, ob das Spiel dabei langsamer wird. Die gute Nachricht: Mit einer aktuellen Grafikkarte brauchst du dafür keinen zweiten PC.

## Wer kodiert das Bild {#wer-kodiert-das-bild}

Es gibt zwei Wege. Der **Prozessor** kodiert per Software, in OBS heißt das x264. Das kostet Rechenleistung, die dem Spiel fehlt. Oder ein **eigener Baustein auf der Grafikkarte** übernimmt das. Bei Nvidia heißt er NVENC, bei AMD AMF, bei Intel Quick Sync. Er arbeitet neben den Recheneinheiten für das Spiel und belastet diese kaum.

OBS empfiehlt für die beste Leistung die Hardware-Encoder. Aktuelle Generationen liefern laut OBS eine sehr gute Bildqualität bei minimaler Last. Ältere Generationen sind eine Notlösung: Sie entlasten genauso, sehen bei gleicher Bitrate aber schlechter aus als x264.

<Matrix title="Hardware-Encoder in OBS" corner="Encoder" cols={["Läuft ab", "Gute Qualität ab", "Hinweis"]} rows={[
["Nvidia NVENC", "GeForce GTX 750 Ti und Serie 900", "6. Generation NVENC, also Turing", "Die GTX 1650 gibt es mit beiden Generationen"],
["AMD AMF", "laut Liste des AMF-Plugins", "keine Angabe von OBS", "Unterstützte Karten im Wiki des Plugins prüfen"],
["Intel Quick Sync", "Core i der 2. Generation", "Core i der 4. Generation", "Mit Nvidia- oder AMD-Karte deren Encoder nehmen"]
]} note="Stand der Wissensdatenbank von OBS. Treiber aktuell halten." />

Für den Kauf heißt das: Hast du eine aktuelle Grafikkarte, ist der Encoder schon da. Ein starker Prozessor nur fürs Streamen ist nicht nötig. Die Grafikkarte wählst du wie für einen reinen Spiele-PC, siehe [Grafikkarte kaufen](/kaufen/kaufberatung/grafikkarte-kaufen/).

## Bitrate und Upload {#bitrate-und-upload}

Die Bitrate legt fest, wie viele Daten pro Sekunde dein Stream verschickt. Mehr Bitrate bedeutet mehr Bildqualität, braucht aber mehr Upload. YouTube nennt für Livestreams diese Werte:

<Bars title="YouTube: Bitrate für 1080p mit 60 Bildern pro Sekunde" unit=" Mbit/s" rows={[["H.264, Minimum", 6], ["H.264, empfohlen", 17], ["AV1 oder H.265, Minimum", 4], ["AV1 oder H.265, empfohlen", 12]]} note="Quelle: Hilfe von YouTube zu Encoder-Einstellungen. Andere Plattformen haben eigene Grenzen, schau dort in die Hilfe." />

Die neueren Formate AV1 und H.265 schaffen dieselbe Qualität mit weniger Bitrate. Das hilft, wenn dein Upload knapp ist. Ob deine Plattform und deine Grafikkarte sie können, steht in der jeweiligen Hilfe und im Datenblatt.

Zwei weitere Werte aus der YouTube-Hilfe gehören in jede Einstellung:

- **Keyframe-Intervall:** 2 Sekunden empfohlen, höchstens 4.
- **Ton:** AAC mit 128 kbit/s für Stereo.

Dein Upload muss mehr hergeben als die Bitrate. Nebenher laufen Chat, Spiel und vielleicht ein Sprachprogramm. Miss deinen Upload am PC, nicht am Handy, und stell die Bitrate mit Abstand darunter ein. Ein Netzwerkkabel hilft mehr als jede Einstellung, weil WLAN schwankt. Mehr dazu unter [WLAN und Netzwerk](/kaufen/kaufberatung/wlan-und-netzwerk/).

## Was der PC zusätzlich braucht {#was-der-pc-zusaetzlich-braucht}

Neben dem Spiel laufen OBS, ein Browser mit dem Chat und oft ein Sprachprogramm. Das kostet Arbeitsspeicher und etwas Prozessorleistung, auch wenn die Grafikkarte kodiert.

<Tiers pick="Ein PC, Grafikkarte kodiert" items={[
["Ein PC, Prozessor kodiert", "Wer keine passende Grafikkarte hat", ["x264 in OBS", "Kostet spürbar Leistung im Spiel", "Nur mit vielen Kernen und Reserve sinnvoll"]],
["Ein PC, Grafikkarte kodiert", "Fast alle, die am PC spielen und streamen", ["NVENC, AMF oder Quick Sync", "Kaum Einbußen im Spiel", "Ein PC für alles"]],
["Konsole und Aufnahmekarte", "Wer auf der Konsole spielt", ["Die Konsole liefert das Bild per HDMI", "Der PC kodiert und sendet", "Aufnahmekarte muss Auflösung und Bildrate der Konsole schaffen"]]
]} />

<Checklist id="streaming-pc" title="Vor dem ersten Stream" items={[
"Encoder in OBS auf den Hardware-Encoder der Grafikkarte gestellt",
"Bitrate passend zur Plattform und mit Abstand unter dem gemessenen Upload",
"Keyframe-Intervall auf 2 Sekunden",
"PC per Kabel am Router",
"Mikrofon eingepegelt und Rauschen geprüft",
"Zweiter Bildschirm für Chat und OBS, falls vorhanden",
"Probestream ohne Publikum aufgezeichnet und angesehen"
]} />

<Example title="Ruckelnder Stream, flüssiges Spiel">

Ein Stream ruckelt für die Zuschauer, obwohl das Spiel auf dem eigenen Bildschirm flüssig läuft. OBS zeigt verworfene Bilder an, die Grafikkarte ist kaum ausgelastet.

Die Bitrate stand höher, als der WLAN-Upload im Schnitt schaffte. Der Encoder war nicht das Problem, die Leitung war es. Mit Kabel und einer Bitrate mit Abstand zum gemessenen Upload lief der Stream sauber.

</Example>

Für Mikrofon und Kopfhörer gilt dasselbe wie beim Spielen, nur dass andere mithören. Was ein Headset können sollte, steht unter [Tastatur, Maus und Headset](/kaufen/kaufberatung/tastatur-maus-headset/).
