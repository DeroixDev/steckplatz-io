---
title: "Was steckt in einem PC?"
description: "Alle Bauteile eines Desktop-PCs und ihre Aufgabe im Überblick."
updated: 2026-12-20
related:
  - /grundlagen/einstieg/wie-teile-zusammenarbeiten/
  - /grundlagen/einstieg/selbst-bauen-oder-fertig-kaufen/
  - /kaufen/planung/bedarf-klaeren/
---

<Figure scene="board" alt="Mainboard mit CPU-Kühler, zwei RAM-Riegeln und eingesteckter Grafikkarte" caption="So sieht das Herz des PCs aus, bevor es ins Gehäuse wandert." />

<Facts items={[
["Hauptbauteile", "8", "alle genormt und einzeln tauschbar"],
["Pflicht zum Starten", "5", "CPU, Board, RAM, Netzteil, Kühler"],
["Werkzeug", "1 Schraubendreher", "mehr braucht es nicht"],
["Lesezeit", "5 Minuten", "danach kennst du jedes Teil"]
]} />

Ein Desktop-PC besteht aus acht Hauptbauteilen. Sie lassen sich einzeln kaufen, einzeln tauschen und fast alle passen nur an genau eine Stelle. Das macht den Eigenbau einfacher, als er aussieht.

## Die acht Hauptbauteile {#die-acht-hauptbauteile}

| Bauteil | Aufgabe | Woran du es erkennst |
| --- | --- | --- |
| [Prozessor (CPU)](/grundlagen/komponenten/prozessor/) | Führt Programme aus und verteilt die Arbeit | Kleines Quadrat mit Metalldeckel |
| [Grafikkarte (GPU)](/grundlagen/komponenten/grafikkarte/) | Berechnet das Bild | Größte Steckkarte, meist zwei bis drei Lüfter |
| [Mainboard](/grundlagen/komponenten/mainboard/) | Verbindet alle Teile | Große Platine mit vielen Steckplätzen |
| [Arbeitsspeicher (RAM)](/grundlagen/komponenten/arbeitsspeicher/) | Hält bereit, was gerade gebraucht wird | Schmale Riegel, meist paarweise |
| [SSD](/grundlagen/komponenten/ssd-und-hdd/) | Speichert System, Programme und Dateien | Kaugummistreifen großes Kärtchen (M.2) |
| [Netzteil](/grundlagen/komponenten/netzteil/) | Macht aus Netzspannung passende Gleichspannung | Metallkasten mit Lüfter und vielen Kabeln |
| [Kühlung](/grundlagen/komponenten/kuehlung/) | Führt Wärme ab | Metallturm oder Radiator mit Lüftern |
| [Gehäuse](/grundlagen/komponenten/gehaeuse/) | Hält alles zusammen und lenkt die Luft | Das, was du von außen siehst |

<Matrix title="Welches Teil du wobei merkst" corner="Bauteil" cols={["Bildrate in Spielen", "Ladezeiten", "Viele Programme gleichzeitig", "Lautstärke"]} rows={[
["Grafikkarte", "ja", "nein", "nein", "ja"],
["Prozessor", "ja", "teils", "ja", "teils"],
["Arbeitsspeicher", "teils", "nein", "ja", "nein"],
["SSD", "nein", "ja", "teils", "nein"],
["Mainboard", "nein", "nein", "nein", "nein"],
["Netzteil", "nein", "nein", "nein", "teils"],
["Kühler und Gehäuse", "nein", "nein", "nein", "ja"]
]} note="Das Mainboard taucht nirgends auf, ist aber die Voraussetzung dafür, dass alles andere zusammenpasst." />

## Was Pflicht ist und was optional {#was-pflicht-ist-und-was-optional}

Ohne CPU, Mainboard, RAM, Netzteil und Kühler startet kein PC. Eine SSD brauchst du für das Betriebssystem.

Die Grafikkarte ist optional, wenn der Prozessor eine eigene Grafikeinheit mitbringt. Für Büro, Videos und Surfen reicht das völlig. Für aktuelle Spiele oder 3D führt kaum ein Weg an einer eigenen Karte vorbei.

<Alert variant="update">
<AlertContent>
<AlertTitle>Vor dem Kauf prüfen</AlertTitle>

Nicht jede CPU hat eine Grafikeinheit. Ein F am Ende des Modellnamens bedeutet bei Intel und bei AMD-Prozessoren für AM5: keine eigene Grafik. Schau im Zweifel ins Datenblatt.

</AlertContent>
</Alert>

## Was nicht im Karton steckt {#was-nicht-im-karton-steckt}

Wer zum ersten Mal Teile bestellt, vergisst gern, was außer den acht Bauteilen noch dazugehört.

- **Betriebssystem.** Windows kostet extra, lässt sich aber zunächst ohne Schlüssel installieren. Linux ist kostenlos.
- **Monitor, Tastatur, Maus.** Sie gehören nicht zum PC, bestimmen aber, was du von ihm hast. Der Monitor entscheidet sogar mit, welche Grafikkarte sinnvoll ist.
- **Bildkabel.** Liegt dem Monitor bei, nicht der Grafikkarte.
- **Netzkabel.** Liegt dem Netzteil bei.
- **USB-Stick.** Für die Installation von Windows, mindestens 8 GB.
- **Lüfter.** Manche Gehäuse kommen ohne oder mit nur einem.

## Wo die Teile im Gehäuse sitzen {#wo-die-teile-im-gehaeuse-sitzen}

<Figure scene="gehaeuse" alt="Fertiger PC mit Glasseite, Blick auf Kühler, Grafikkarte und Netzteil" caption="Kühle Luft kommt vorne herein und verlässt das Gehäuse hinten und oben." />

Das Mainboard steht senkrecht an der Gehäusewand. Oben sitzt die CPU unter ihrem Kühler, rechts daneben der Arbeitsspeicher. Die Grafikkarte steckt waagerecht darunter und das Netzteil liegt ganz unten, meist hinter einer Abdeckung.

<ButtonLink href="/3d-pc/">In 3D ansehen</ButtonLink>

<Quiz id="grundlagen" />

<Myths title="Was Einsteiger oft glauben" items={[
["Das Mainboard bestimmt, wie schnell der PC ist", "falsch", "Es verbindet nur. Tempo kommt von Prozessor, Grafikkarte, Speicher und SSD."],
["Die Grafikkarte ist nur zum Spielen da", "teils", "Auch Videoschnitt, 3D und viele KI-Anwendungen nutzen sie. Für Büro und Surfen reicht die Grafikeinheit im Prozessor."],
["Mehr Gigabyte heißt schnellerer PC", "falsch", "Gigabyte messen Platz, nicht Tempo. Wichtig ist, genug davon zu haben. Darüber hinaus bringt mehr nichts."],
["Ein großes Gehäuse bedeutet einen starken PC", "falsch", "Die Größe sagt nur, wie viel hineinpasst. In sehr kleinen Gehäusen stecken teils die schnellsten Rechner."]
]} />

<Rule text="Acht Teile, genormte Stecker, ein Schraubendreher. Ein PC ist weniger Hexerei, als er von außen aussieht." />
