# Gutachten STECKPLATZ, Dezember 2026

Unabhängige Prüfung der Website https://deroixdev.github.io/steckplatz-io/
Prüftag: 21. Dezember 2026. Geprüfter Stand: Commit `1569223` (Fußzeile der Seite: „Stand 21. Dezember 2026“).

Der Bericht hat zwei Teile. Teil 1 entstand vollständig, bevor Quellcode oder README geöffnet wurden, und wurde danach nicht mehr verändert. Teil 2 übersetzt die Befunde in Aufgaben.

---

# Teil 1: Eindruck als Besucher

## So wurde geprüft

- Die Live-Seite war erreichbar. Startseite und 3D-PC wurden dort im Browser bei 390 px geladen, um zu bestätigen, dass sie dem geprüften Stand entspricht. Danach trennte sich das Gerät mit dem Browser. Ein zweiter Versuch bestätigte nur noch, dass die 3D-Ansicht der Bauanleitung live startet, die Bildschirmfotos von dort waren nicht mehr verwertbar.
- Die Sichtprüfung lief deshalb auf dem gebauten Stand desselben Commits (`pnpm build`, Ordner `out/`, lokal ausgeliefert) mit Playwright und Chromium: 390 px und 1280 px, hell und dunkel. Geöffnet wurde nur die gebaute Seite.
- Alle 145 Seiten wurden in beiden Breiten automatisch vermessen: Überlauf, Fehler in der Konsole, tote Links, Überschriften, Bilder, Seitengewicht.
- 15 Seiten liefen zusätzlich durch axe-core (WCAG 2 A und AA), hell und dunkel.
- 23 Artikel und alle 3 News wurden im Volltext gelesen, mit aufgeklappten Fragen. Vier Themen mit Tagesbezug wurden per Websuche gegengeprüft: RAM-Preise, Grafikkartenpreise, Kaufrecht 2026, Prozessor-Fahrplan.
- Alle Werkzeuge wurden bedient. Der Fehlerfinder wurde vollständig durchlaufen, alle 29 Endpunkte.

Was nicht geprüft werden konnte:

- Das Ziehen von Teilen in der Bauanleitung und in der Trockenübung der Startseite. Wiedergabe, Schrittwechsel und Texte wurden geprüft, die Zieh-Geste nicht.
- Die Bildrate der 3D-Ansichten auf echten Handys. In der Prüfumgebung rendert 3D per Software, im Live-Browser lief die Seite im Hintergrund. Beide Werte sind nicht aussagekräftig.
- Die Funktion „Als Video speichern“ im Sandkasten.

Noten: 1 ist unbrauchbar, 10 ist hervorragend.

## Kurzurteil

STECKPLATZ ist als Produkt deutlich weiter, als man bei einem Projekt auf einer github.io-Adresse erwartet. Die Texte sind fachlich sauber und aktuell, die 3D-Werkzeuge sind eine echte Eigenleistung, das Erscheinungsbild ist eigenständig und durchgehalten. Kaputt ist fast nichts: kein toter interner Link in den Inhalten, kein Fehler in der Konsole, kein horizontales Scrollen der Seite.

Livegangsreif ist die Seite trotzdem nicht. Das Impressum besteht aus Platzhaltern, die Datenschutzerklärung ist ein Entwurf, niemand steht mit Namen für die Inhalte, und drei Viertel der Artikel nennen keine Quelle. Dazu kommt ein inhaltliches Muster: Alle 102 Artikel sind gleich kurz und gleich gebaut. Für Einsteiger ist das gut, für Fortgeschrittene ist nach vier Minuten Schluss.

| Kriterium | Note | Ein Satz |
|---|---|---|
| 1. Inhalt | 7 | Richtig, aktuell, nützlich, aber durchgehend flach und mit Zahlen, die sich gegenseitig widersprechen |
| 2. Kreativität | 8 | 3D-Bauanleitung, Sandkasten und Suchbild gibt es so auf Deutsch nicht, das Artikelgerüst wiederholt sich |
| 3. Lesbarkeit | 8 | Kurze Sätze, klare Sprache, gute Gliederung, am Handy stören klebende Leisten und sehr lange Seiten |
| 4. Spannung | 6 | Die Startseite zieht, die Artikel sind in sich rund, aber es gibt keinen Lernpfad und keinen Grund wiederzukommen |
| 5. Design | 8 | Eigenständig und konsistent, mit Schwächen bei Kontrast und Dunkelmodus |
| 6. Bedienung | 6 | Navigation und Suche funktionieren, Teiledatenbank und Sandkasten sind am Handy schlecht gelöst |
| 7. Vertrauen | 4 | Impressum und Datenschutz unfertig, kein Autor, wenige Quellen, öffentliche Statistik mit erfundenen Zahlen |

## 1. Inhalt: Note 7

### Was stimmt

In 26 gelesenen Texten fand sich kein grober fachlicher Fehler. Beispiele für Stellen, an denen schwächere Ratgeber falsch liegen und STECKPLATZ richtig:

- Flaschenhals: „Die Auflösung belastet nur die Grafikkarte“, Online-Rechner mit Prozentzahl werden zu Recht verworfen (`/grundlagen/leistung/flaschenhals/`).
- VRAM: Überlauf führt zu einzelnen langen Bildern statt zu niedrigem Durchschnitt, die Anzeige im Overlay zeigt Reservierung und nicht Bedarf (`/grundlagen/leistung/vram/`).
- PCIe: Länge des Slots sagt nichts über die Anbindung, GPU-Z zeigt im Leerlauf eine niedrigere Generation (`/grundlagen/kompatibilitaet/pcie-lanes/`).
- Debug-LEDs: Speichertraining bei DDR5 kann Minuten dauern, erst warten, dann schrauben (`/fehler/diagnose/debug-leds-und-pieptoene/`).
- Netzteil: Adapter von Laufwerkssteckern auf Grafikkarte werden klar abgelehnt (`/kaufen/kaufberatung/netzteil-kaufen/`).

Die Gegenprüfung der tagesaktuellen Angaben ging gut aus:

- RAM: Die Seite nennt für 32 GB DDR5-6000 im Dezember 525 bis 620 Euro und einen Spotpreis von gut 56 Dollar je 16-Gbit-Chip am 9. Dezember. Fachmedien berichten dasselbe Niveau.
- Kaufrecht: Die Verlängerung der Gewährleistung um zwölf Monate bei Reparatur für Käufe ab 31. Juli 2026 und die Widerrufs-Schaltfläche seit 19. Juni 2026 stimmen (`/kaufen/preise-und-deals/garantie-und-widerruf/`). Das hat kaum ein Hardware-Ratgeber so früh.
- Prozessoren: „Die nächsten Generationen beider Hersteller werden für 2027 erwartet“ deckt sich mit der Berichterstattung.

Die Texte erklären durchgehend erst das Warum und dann das Tun. Das versprechen viele, hier wird es eingehalten.

### Was nicht stimmt oder wackelt

Zahlen widersprechen sich innerhalb der Seite. Das ist der häufigste inhaltliche Mangel:

| Thema | Stelle A | Stelle B |
|---|---|---|
| 32 GB DDR5-6000 | Startseite: „ab 525 €“, `/preise/`: „525 bis 620 €“ | `/kaufen/planung/budget-aufteilen/`: „519 €“ und „520 bis 680 Euro“, `/kaufen/beispiel-builds/gaming-wqhd/`: „499 €“ |
| RTX 5070 | Startseite und `/preise/`: „+43 %“ (seit April) | News vom 19. Dezember: „+47 Prozent“, Titel „um fast die Hälfte teurer“ (seit Juli) |
| Budget für Gaming | Rechner in `budget-aufteilen` bei 1.800 €: RAM 380 € | Dieselbe Seite nennt das günstigste 32-GB-Kit mit 519 €, der WQHD-Build kostet 2.285 € |
| RX 9070 GRE | WQHD-Build: 792 €, dazu „für rund 200 Euro mehr gab es im Herbst die RX 9070 XT“ | News: RX 9070 XT kostet 840 €. Die Händlerquelle führte die GRE im September noch bei 558 €. Der Preis 792 € ist nicht nachvollziehbar |
| Zahl der Bauschritte | Startseite: „27 Bauschritte in 3D“ | Trockenübung direkt darunter: „Schritt 1 von 26“ |
| Lesezeit | `/grundlagen/einstieg/was-steckt-im-pc/`, Kopfzeile: „3 Min. Lesezeit“ | Dieselbe Seite, Kachel: „Lesezeit 5 Minuten“ |

Jede Zeile für sich ist klein. Zusammen entsteht der Eindruck, dass Zahlen an vielen Stellen von Hand stehen und nicht aus einer Quelle kommen.

Weitere Einzelpunkte:

- `/bauen/erster-start/bios-grundeinstellungen/`, Prüfliste: „CPU-Temperatur im BIOS liegt unter 50 Grad“. Aktuelle Prozessoren liegen im BIOS ohne Stromsparzustände oft darüber. Ein Einsteiger hält seinen gesunden PC dann für defekt.
- `/bauen/zusammenbau/frontpanel-anschliessen/`: „Die Leiste hat zwei Reihen mit neun Pins“ liest sich wie zwei mal neun. Gemeint sind neun Pins in zwei Reihen. Die Tabelle darunter beschriftet Spalten mit „Pin 1 und 2“, die Zeilen sind aber die Reihen. Das verwirrt genau an der Stelle, an der Einsteiger ohnehin hängen.
- `/kaufen/beispiel-builds/gaming-wqhd/`: Der Kasten „Euro pro FPS vergleichen“ zeigt die Platzhalter „Karte A 800 €, 100 FPS“ und „Karte B 1.000 €, 118 FPS“. In einem Build mit konkreter Karte erwartet man die Zahlen dieser Karte.
- Der WQHD-Build empfiehlt RX 9070 GRE und Ryzen 5 7500X3D. Beide lassen sich im PC-Planer nicht als echtes Teil wählen.

### Tiefe und Vollständigkeit

- Alle 102 Artikel liegen zwischen 445 und 821 Wörtern sichtbarem Text. Die angezeigte Lesezeit: 2 Artikel mit 2 Minuten, 53 mit 3, 43 mit 4, 4 mit 5. Lange Artikel gibt es nicht.
- 74 Artikel sind als Einsteiger markiert, 24 als Fortgeschritten, 4 als Profi.
- Für Fortgeschrittene fehlt die zweite Ebene: kein Text geht bei Speicher-Timings, Curve Optimizer je Kern, Spannungswandlern oder Lüfterauswahl über die Übersicht hinaus. `/bauen/optimieren/undervolting/` erklärt das Prinzip sehr gut und endet bei „Beginne bei 10“.
- Eigene Messwerte gibt es nirgends. Alle Zahlen sind Richtwerte oder aus zweiter Hand. Das ist ehrlich gekennzeichnet, begrenzt aber den Nutzen bei Kaufentscheidungen.
- Themen, die fehlen: Tastatur, Maus und Headset, Gehäuselüfter als Kaufthema, WLAN und Netzwerk beim Kauf (Wi-Fi 7 kommt auf der ganzen Seite nicht vor), Windows-Lizenz, eigene Wasserkühlung, PC für lokale KI-Modelle, Streaming-Setup.
- News: 3 Meldungen vom 18. und 19. Dezember mit 163 bis 210 Wörtern, alle zum Thema Preise. Als Rubrik in der Hauptnavigation ist das zu wenig Bestand.
- Quiz: 17 Fragen in 4 Runden. Nett, in fünf Minuten durch.
- Glossar: 48 Begriffe, kurz und richtig, viele mit Link zum Artikel.

## 2. Kreativität: Note 8

Eigenständig:

- Die Bauanleitung als durchgehende 3D-Werkstatt mit 27 Schritten, Wiedergabe, Rückspulen und Abhaken (`/bauanleitung/`, Beleg b07). Die Schritte erscheinen als Ausschnitt wieder in den Artikeln, etwa „Schritt 9 von 27“ in `cpu-kuehler-montieren`. Das verbindet Werkzeug und Text besser als bei jedem deutschen Mitbewerber, den ich kenne.
- Der 3D-Sandkasten mit Passprüfung in Millimetern, geschätzter Temperatur, Luftstrom, Kamerafahrt und teilbarem Link (`/3d-pc/`). Eine 359 mm lange Karte im kleinsten Gehäuse ergibt „10 mm Luft nach vorn“ und „das Stromkabel muss eng abknicken“. Das ist verspielt und zugleich nützlich.
- „Finde den Fehler“: ein fertig gebauter PC mit drei versteckten Fehlern je Runde (`/suchbild/`). Die Idee ist neu und trifft die echten Anfängerfehler.
- Die Fehlercodes mit anklickbarer LED-Leiste und Piepmustern zum Anhören (`/fehlercodes/`).
- Kleine interaktive Modelle in den Artikeln: Regler für CPU- und GPU-Limit im Flaschenhals-Artikel, füllbarer Grafikspeicher im VRAM-Artikel, belegbare M.2-Slots im PCIe-Artikel, Wartezeiten der Cache-Stufen (Beleg b08).
- Die Kästen „Aus der Praxis“. Kurze Fälle mit Auflösung, etwa „Drei Minuten Geduld“. Das sind die besten Absätze der Seite.
- Eine eigene, durchgehaltene Bildsprache aus isometrischen Illustrationen und einer erfundenen Hausmarke auf allen Teilen.
- Die 404-Seite: „Dieser Steckplatz ist leer“.

Austauschbar:

- Das Artikelgerüst. Fast jeder Text besteht aus denselben Bausteinen in derselben Reihenfolge: vier Kennzahl-Kacheln, Tabelle, „Aus der Praxis“, „Stimmt das?“, Merksatz, „Passt dazu“. „Passt dazu“ steht in 102 von 102 Artikeln, „Häufige Fragen“ in 58. Nach fünf Artikeln erkennt man das Muster, nach zehn überspringt man die Kacheln.
- Der Fehlerfinder. 16 der 29 Ergebnisse kommen nach zwei Klicks und bestehen aus drei Stichpunkten plus Link zum Artikel. Das ist ein Inhaltsverzeichnis in Frageform. Nur der Zweig „kein Bild“ ist mit vier Ebenen wirklich ein Entscheidungsbaum.
- Die Beispiel-Builds. Sie übernehmen Zusammenstellung und Preise laut eigener Angabe von einem großen Magazin, „Stand Oktober und November 2026“.
- Die News. Drei Zusammenfassungen fremder Meldungen mit einem Absatz Einordnung.

## 3. Lesbarkeit: Note 8

- Sprache: kurze Hauptsätze, durchgehend „du“, kaum Füllwörter. Beispiel: „Jeder PC hat einen Flaschenhals. Immer.“ Fachbegriffe werden beim ersten Auftreten erklärt oder sind als Glossarbegriff unterstrichen.
- Der Ton ist ruhig und nimmt Angst, ohne zu verniedlichen: „Atme durch. Ein einzelner schiefer Kontakt ist oft zu retten.“
- Gliederung: Zwischenüberschriften sagen, was kommt („Die Länge des Slots täuscht“). Am Handy klappt „Auf dieser Seite“ als Sprungliste auf, am Desktop steht sie rechts.
- Scanbarkeit am Handy: gut. Tabellen sind schmal gehalten, Schrittfolgen nummeriert, Warnungen farblich abgesetzt.

Abzüge:

- Am Handy bleiben Kopfzeile und Bereichsleiste stehen, zusammen rund 125 von 844 px. In der Bauanleitung kommen 3D-Ansicht und Steuerleiste dazu, dann bleiben etwa 410 px für Text (Beleg b07). Überschriften rutschen beim Springen unter die Leiste.
- Schmale Tabellenspalten trennen hart: „Pro-gramm“, „zwei-ten“ (`/grundlagen/komponenten/prozessor/`, Tabelle „Einsatz“).
- Drei Überschriften brechen am Handy mitten im Wort, weil das Wort breiter ist als die Spalte: „Hardwaremar/kt“ auf der Startseite (Beleg b01), „Leistungsaufnahme“ in `tdp-und-verbrauch`, „Grundeinstellungen“ in `bios-grundeinstellungen`.
- Die Startseite ist am Handy 16.783 px hoch, das sind 20 Bildschirme. Die Fußzeile allein braucht fast drei.
- In Listen des Planers stehen Rohdaten: „msi MAG B650 TOMAHAWK WIFI“, „Corsair Corsair Vengeance“, „56.75 mm hoch“ mit Punkt statt Komma.

## 4. Spannung: Note 6

Was zieht:

- Die Startseite hat einen klaren Bogen: verstehen, ansehen, prüfen, bauen, kaufen, Fehler finden. Jeder Abschnitt führt zu genau einem Werkzeug.
- Der Hinweisbalken „RAM und Grafikkarten sind so teuer wie lange nicht“ gibt der Seite einen Anlass im Hier und Jetzt.
- Die 3D-Ansichten laden zum Anfassen ein. „Bau ihn erst mal hier“ ist die stärkste Aufforderung der Seite.
- Praxisfälle und „Stimmt das?“ erzeugen kleine Aha-Momente im Text.

Was fehlt:

- Kein Lernpfad. Die Artikel stehen nebeneinander. Es gibt nirgends „Du bist bei 3 von 5 im Einstieg“ oder eine empfohlene Reihenfolge über Bereiche hinweg. Die Bauanleitung merkt sich abgehakte Schritte, die Artikel merken sich nichts.
- Kein Grund wiederzukommen. Drei News, ein RSS-Feed, kein Rhythmus, keine Ankündigung, was als Nächstes kommt.
- Die Gleichförmigkeit der Artikel nimmt die Neugier. Wer weiß, dass jeder Text nach drei bis vier Minuten mit drei Kacheln endet, klickt seltener weiter.
- Die Werkzeuge enden in Sackgassen. Der Fehlerfinder schickt in einen Artikel, der Artikel schickt nicht zurück in den nächsten Prüfschritt. Das Quiz zeigt am Ende keinen Weg zu den Artikeln, in denen die falschen Antworten erklärt werden.
- Die Beispiel-Builds sind der Ort, an dem Leser eine Entscheidung treffen. Dort fehlt jede Dramaturgie: keine Abwägung zweier echter Alternativen mit Zahlen, sondern eine Liste.

## 5. Design: Note 8

- Gesamteindruck: ruhig, technisch, freundlich. Petrol und Orange auf hellem Grüngrau, feines Raster im Hintergrund, kräftige Überschriften, isometrische Illustrationen. Das sieht nicht nach Vorlage aus (Beleg b15).
- Typografie: Fließtext am Handy 16 px in Inter mit Zeilenabstand 1,6, gut lesbar. Überschriften sehr fett gesetzt, klare Hierarchie.
- Abstände und Raster sind konsistent. Am Desktop hat der Artikel drei Spalten: Bereichsnavigation, Text, Sprungliste.
- Der Dunkelmodus folgt dem System und lässt sich umschalten. Text, Karten und 3D-Ansichten sind sauber umgesetzt.

Abzüge:

- Kontrast: Das Grün `#16a249` der Markierung „EINSTEIGER“ auf `#e8f0ed` erreicht 2,87 zu 1, gefordert sind 4,5 zu 1 (Beleg b09). axe meldet auf 15 geprüften Seiten 107 Stellen im hellen Design. Im dunklen sind es 98 Stellen auf 4 Seiten.
- Dunkelmodus: Alle Illustrationen bleiben hell. Auf der Startseite und auf jeder Bereichsseite steht oben ein greller pastellfarbener Block im dunklen Umfeld (Belege b13, b14). Das ist der einzige Bruch im sonst guten Dunkelmodus.
- Kennzahl-Kacheln: vier Kacheln im Dreierraster, die vierte steht allein in der zweiten Zeile (`/grundlagen/kompatibilitaet/pcie-lanes/`, 1280 px).
- Auswahlfelder im Planer und Sandkasten sind Standardfelder des Browsers und fallen aus dem Stil. Mit 118 Prozessoren und 261 Grafikkarten ohne Gruppierung sind sie auch funktional am Ende.
- Vorschaubilder in Artikellisten sind enge Ausschnitte der großen Illustrationen und kaum zu erkennen (`/grundlagen/`, `/artikel/`).
- Am Desktop liegt auf `/3d-pc/` zwischen Einleitung und Modell viel Leerraum, das Modell beginnt erst bei etwa 490 px.

## 6. Bedienung: Note 6

Funktioniert:

- Hauptnavigation am Desktop mit sechs Punkten, „Nachschlagen“ bündelt Wissen, Werkzeuge und Projekt. Am Handy ein Vollbildmenü mit beschrifteten Karten und Umschalter für hell und dunkel.
- Brotkrumen auf jeder Seite, Sprunglink „Zum Inhalt springen“, sichtbarer Fokusrahmen bei Tastaturbedienung.
- Suche: öffnet sofort, gruppiert nach Seiten, Bauanleitung, Artikel, Glossar und News, versteht „Waermeleitpaste“ ohne Umlaut, Enter öffnet den ersten Treffer.
- PC-Planer: „Beispiel laden“ zeigt sofort ein Ergebnis mit einem absichtlich zu hohen Kühler. Ein falscher Sockel wird rot gemeldet, mit Begründung und Link „Warum das so ist“ (Beleg b11). Eingaben bleiben im Browser erhalten.
- Kein einziger toter interner Link in Inhalten, keine Fehlermeldung in der Konsole, kein seitliches Scrollen der ganzen Seite bei 390 px.

Hängt oder ist schlecht gelöst:

- Teiledatenbank am Handy (`/teile/`): 66.633 px hoch, das sind 79 Bildschirme. Keine Suche, kein Filter. Die Tabellen sind 640 px breit in 356 px Platz, der Tabellenkopf scrollt weg. Man sieht Zahlenkolonnen ohne Spaltennamen, die Spalte „Quelle“ liegt außerhalb des Bildes (Beleg b04). So ist die Seite am Handy nicht benutzbar.
- Sandkasten (`/3d-pc/`): Die Einstellungen liegen unter dem Modell. Wer Gehäuse, Lüfter oder Karte ändert, sieht das Modell nicht mehr, am Handy wie am Desktop bei 800 px Höhe (Belege b06, b16). Die Bauanleitung löst genau das mit einer klebenden Ansicht.
- Suche: durchsucht nur Titel und Stichworte. „Bluescreen WHEA“ findet nichts, obwohl der Code im Bluescreen-Artikel und bei den Fehlercodes steht. „9800X3D“ findet nichts, obwohl die Teiledatenbank ihn führt. „Grafikarte“ mit Tippfehler findet nichts (Beleg b10). „coil whine“ findet nichts, „Spulenfiepen“ schon. „AM5“ findet nur das Glossar, nicht den Artikel zu Sockel und Chipsatz. „Impressum“ findet nichts.
- Fehlerfinder: Der Stand steht nicht in der Adresse. Die Zurück-Taste des Browsers verlässt die Seite, ein Ergebnis lässt sich nicht verschicken.
- Auswahl echter Teile: 118 Prozessoren und 261 Grafikkarten in einem einfachen Auswahlfeld ohne Suche und ohne Gruppen.
- Seitengewicht: Jede Seite lädt mindestens 1,0 MB Skripte, komprimiert rund 335 KB. Ein Artikel lädt 1,65 MB Skripte, komprimiert rund 500 KB. Die Bauanleitung liegt bei 2,5 MB Skripten. Die Startseiten-Illustration `home.svg` mit 328 KB wird auf jeder Seite vorab geladen, auch dort, wo sie nie erscheint. Der Browser meldet das selbst als ungenutzt.
- Startseite am Handy: 20 Bildschirme, davon fast 3 Fußzeile.

## 7. Vertrauen: Note 4

Was Vertrauen schafft:

- Preise stehen mit Datum und Quelle da, Prognosen sind als Einschätzung markiert, Eigeninteressen von Herstellern werden benannt (`/news/speicherpreise-prognose-2027/`).
- Die Teiledatenbank verlinkt in jeder Zeile die Herstellerseite. Das ist vorbildlich.
- Der Rechtsartikel sagt klar: gilt für Deutschland, Stand Dezember 2026, keine Rechtsberatung.
- Keine Werbung, keine Partnerlinks, keine Cookies, keine fremden Schriften.
- Die Schätzwerte im Sandkasten sind als „grobe Schätzung, keine Messung“ markiert.

Was es zerstört:

- Impressum: besteht aus Platzhaltern. „Vor der Veröffentlichung ausfüllen“, „[Vorname Nachname]“, „[Straße und Hausnummer]“ (`/impressum/`, Beleg b02). Die Seite ist öffentlich erreichbar.
- Datenschutz: als „Entwurf“ markiert, Verantwortlicher und Hosting sind Platzhalter (`/datenschutz/`, Beleg b03). Der Text beschreibt eine Reichweitenmessung „mit einem eigenen Dienst auf demselben Server“. Auf der Live-Seite war kein solcher Aufruf zu beobachten. Erklärung und Betrieb passen also nicht zusammen.
- Statistik: `/statistik/` ist öffentlich abrufbar. Die Seite zeigt 1.844 Besucher und 5.186 Seitenaufrufe und erklärt in einem Kasten, alle Zahlen seien erfunden (Beleg b05). Die Unterzeile sagt „Nur für dich“. Zwei Links dort führen ins Leere: `/fehler/pc-startet-nicht/` und `/kaufen/grafikkarte/`.
- Kein Mensch. `/ueber/` hat 119 Wörter und nennt keinen Namen, keine Erfahrung, keinen Kontakt. Wer hat das geschrieben und warum sollte man ihm glauben?
- `/ueber/` verspricht zwei Kennzeichnungen, die es nirgends gibt: Artikel „In Arbeit“ und „automatisch erstellte Texte“. Kein einziger Text trägt eine davon.
- Alle 102 Artikel tragen „Stand: 20. Dezember 2026“. Ein Datum, das überall gleich ist, sagt nichts über Prüfung aus. In Verbindung mit dem einheitlichen Aufbau liegt der Verdacht nahe, dass die Texte in einem Zug maschinell entstanden sind. Die Qualität spricht nicht dagegen, das Schweigen darüber schon.
- Quellen: 77 von 102 Artikeln haben keinen einzigen externen Link. Wo Quellen stehen, sind sie gemischt: neben ComputerBase, Microsoft und der Verbraucherzentrale auch ein Händlerblog als einzige Preisquelle für Grafikkarten, eine Drohnen-Website als Quelle für RAM-Preise und mehrere Ratgeberseiten ohne erkennbare Redaktion. Im VRAM-Artikel heißt es „Fachmagazine raten“, verlinkt sind zwei solche Seiten.
- Die Zahlenwidersprüche aus Abschnitt 1.
- Der Sandkasten bietet eine Liste „Echtes Gehäuse“ mit 39 Markenmodellen. Der Hinweis darunter sagt, es seien „eigene Entwürfe ohne Vorbild eines bestimmten Herstellers“. Gemeint ist vermutlich, dass nur die Maße echt sind. So steht es nicht da.

## Seite für Seite

### Startseite, Bereiche, Navigation, Fußzeile

- Startseite: 14 Abschnitte, klare Reihenfolge, drei 3D-Einstiege. Am Desktop steht der Knopf „Hier starten“ bei 1280 × 800 knapp unter der Kante. Mängel: Überschriftenbruch (b01), Länge am Handy, zwei verschiedene Prozentzahlen zur RTX 5070 in Sichtweite.
- Bereichsseiten (`/grundlagen/`, `/kaufen/`, `/bauen/`, `/fehler/`): erst Karten je Unterbereich, dann dieselben Unterbereiche noch einmal mit allen Artikeln. `/grundlagen/` ist am Handy 10.417 px hoch. Die Karten oben sind dadurch überflüssig oder die Listen unten.
- Unterbereichsseiten haben 83 bis 110 Wörter. Sie sind reine Listen.
- `/artikel/`: alle 102 Artikel mit Textfilter und Filtern nach Bereich und Niveau. Gut. Am Handy 21.450 px, solange nichts gefiltert ist.
- Fußzeile: vollständige Seitenübersicht, am Handy sehr lang. Impressum und Datenschutz stehen ganz unten.
- Semantik: Startseite, Fehlerfinder, Planer, 3D-PC, Teiledatenbank und News haben keinen ausgezeichneten Hauptbereich. In der Navigation steckt eine zweite Navigation mit dem englischen Namen „Main“.

### Werkzeuge

| Werkzeug | Urteil | Wichtigster Mangel |
|---|---|---|
| Bauanleitung | Sehr gut. Das Kernstück der Seite | Am Handy bleibt wenig Platz für Text, Zieh-Geste ungeprüft |
| 3D-PC, Sandkasten, B-Roll | Sehr gut im Umfang, mittel in der Bedienung | Regler unter dem Modell, widersprüchlicher Hinweis zu echten Gehäusen |
| PC-Planer | Gut. Prüft Sockel, RAM-Typ, Format, Kühlerhöhe, Kartenlänge, Stecker, Netzteil | Auswahlfelder ohne Suche, Rohdaten in den Listen, empfohlene Teile fehlen |
| Fehlerfinder | Mittel | Zu flach, Stand nicht in der Adresse |
| Fehlercodes | Gut bis sehr gut. LEDs, Blinkmuster, Codes und Pieptöne an einem Ort, mit Herstellerquellen | Am Handy scrollen breite Tabellen seitlich |
| Suchbild | Gut. Tipp und Auflösen funktionieren, Lösungen auch ohne 3D lesbar | Nur 3 Runden |
| Teiledatenbank | Inhaltlich stark: 622 Einträge mit Quelle je Zeile | Am Handy unbenutzbar, keine Suche. Leere Zellen bei Referenzkarten, Dezimalzahlen mal mit Punkt, mal mit Komma |
| Quiz | Ordentlich, mit Erklärung zu jeder Antwort | 17 Fragen |
| Glossar | Gut | Keine Suche im Glossar selbst |
| Preisentwicklung | Gut. Verlauf, Tabelle, Prognosen, alles mit Quelle | Eine Händlerquelle und eine fachfremde Quelle tragen die ganze Seite |
| Suche | Schnell und sauber gruppiert | Nur Titel und Stichworte, keine Tippfehlertoleranz |

### Gelesene Artikel

| Artikel | Wörter | Urteil |
|---|---|---|
| `/grundlagen/komponenten/prozessor/` | 784 | Sehr gut. Namensschema, Cache, Temperaturskala |
| `/grundlagen/einstieg/was-steckt-im-pc/` | 583 | Gut. Zwei Lesezeiten auf einer Seite |
| `/grundlagen/leistung/flaschenhals/` | 660 | Sehr gut. Bester Einsteigertext zum Thema, den ich kenne |
| `/grundlagen/kompatibilitaet/pcie-lanes/` | 754 | Sehr gut |
| `/grundlagen/leistung/vram/` | 678 | Gut. Schwache Quellen |
| `/grundlagen/kompatibilitaet/ram-kompatibilitaet/` | 891 | Sehr gut. Mit Fragen der längste gelesene Text |
| `/kaufen/planung/budget-aufteilen/` | 720 | Gut. Rechner passt nicht zu den eigenen Preisen |
| `/kaufen/kaufberatung/grafikkarte-kaufen/` | 741 | Gut |
| `/kaufen/kaufberatung/netzteil-kaufen/` | 628 | Gut. ATX 3.1 wird nicht genannt |
| `/kaufen/beispiel-builds/gaming-wqhd/` | 590 | Mittel. Preise aus zweiter Hand, ein Preis nicht nachvollziehbar, Platzhalter im Rechner |
| `/kaufen/preise-und-deals/garantie-und-widerruf/` | 835 | Sehr gut und aktuell |
| `/kaufen/kaufberatung/gehaeuse-kaufen/` | 519 | Gut, kurz |
| `/bauen/zusammenbau/cpu-kuehler-montieren/` | 893 | Sehr gut |
| `/bauen/zusammenbau/frontpanel-anschliessen/` | 678 | Gut. Tabelle der Pins unklar |
| `/bauen/erster-start/bios-grundeinstellungen/` | 568 | Gut. Temperaturgrenze zu streng |
| `/bauen/vorbereitung/werkzeug/` | 528 | Gut |
| `/bauen/optimieren/undervolting/` | 610 | Gut. Für das Niveau „Fortgeschritten“ zu knapp |
| `/bauen/erster-start/linux-installieren/` | 649 | Gut. Schwache Quellen |
| `/fehler/startprobleme/kein-bild/` | 736 | Sehr gut |
| `/fehler/abstuerze/bluescreen/` | 642 | Sehr gut. Quellen von Microsoft |
| `/fehler/diagnose/debug-leds-und-pieptoene/` | 666 | Sehr gut |
| `/fehler/reparatur/verbogene-pins/` | 604 | Gut. Einer von vier Texten für Profis |
| `/fehler/leistung-und-temperatur/pc-zu-laut/` | 511 | Gut |
| `/news/ram-preise-dezember-2026/` | 210 | Ordentlich, geprüft und richtig |
| `/news/grafikkarten-preise-dezember-2026/` | 171 | Ordentlich. Eine Händlerquelle |
| `/news/speicherpreise-prognose-2027/` | 163 | Ordentlich. Gute Einordnung der Eigeninteressen |

Wörter: sichtbarer Text mit aufgeklappten Fragen.

## Befundliste

Vertrauen und Recht

- B01 Impressum besteht aus Platzhaltern und ist öffentlich.
- B02 Datenschutzerklärung ist ein Entwurf. Die beschriebene Messung passt nicht zum Betrieb.
- B03 `/statistik/` ist öffentlich, zeigt erfundene Zahlen und zwei tote Links.
- B04 Kein Autor, kein Kontakt, `/ueber/` zu dünn und mit zwei Versprechen ohne Entsprechung.
- B05 Alle 102 Artikel tragen dasselbe Datum.
- B06 77 von 102 Artikeln ohne Quelle, teils schwache Quellen.
- B07 Zahlen widersprechen sich zwischen Startseite, Preisseite, News, Budget-Artikel und Build.

Inhalt

- B08 Einheitslänge 445 bis 821 Wörter, kaum Tiefe für Fortgeschrittene, keine eigenen Messwerte.
- B09 Themenlücken: Eingabegeräte, Lüfter, Netzwerk, Lizenz, Wasserkühlung, KI, Streaming.
- B10 News mit drei Meldungen aus zwei Tagen.
- B11 Fehlerfinder zu flach.
- B12 Quiz mit 17 Fragen, ohne Weg zurück in die Artikel.
- B13 WQHD-Build mit Platzhaltern im Rechner, einem nicht nachvollziehbaren Preis und Teilen, die der Planer nicht kennt.
- B14 Einzelfehler: Temperaturgrenze im BIOS, Formulierung und Tabelle zum Frontpanel, widersprüchlicher Hinweis zu echten Gehäusen.

Bedienung

- B15 Teiledatenbank am Handy unbenutzbar.
- B16 Sandkasten: Modell beim Einstellen nicht sichtbar.
- B17 Suche nur über Titel, ohne Tippfehlertoleranz, ohne Teile.
- B18 Fehlerfinder ohne Adresse je Stand, Zurück-Taste verlässt die Seite.
- B19 Auswahlfelder mit bis zu 261 Einträgen ohne Suche, Rohdaten in den Bezeichnungen.
- B20 Seitengewicht: mindestens 1 MB Skripte je Seite, `home.svg` auf jeder Seite.
- B21 Startseite und Bereichsseiten am Handy sehr lang, Fußzeile fast drei Bildschirme.
- B22 Überschriften brechen an drei Stellen mitten im Wort.
- B23 Kein Lernpfad, kein Fortschritt über Artikel hinweg.

Design und Zugänglichkeit

- B24 Kontrast der grünen Markierungen 2,87 zu 1.
- B25 Illustrationen bleiben im Dunkelmodus hell.
- B26 Sechs Seiten ohne Hauptbereich, Navigation mit englischem Namen, scrollbare Tabellen nicht per Tastatur erreichbar, fehlerhafte Definitionsliste auf der Startseite, leere Spaltenköpfe in der Teiledatenbank.
- B27 Kleinigkeiten: vierte Kachel allein, harte Trennungen in Tabellen, Leerraum auf `/3d-pc/` am Desktop.

Auffindbarkeit

- B28 `robots.txt` liegt unter `/steckplatz-io/` und wirkt auf der jetzigen Adresse nicht, weil Suchmaschinen sie nur an der Wurzel des Hosts lesen. 36 von 141 Einträgen der Sitemap haben kein Änderungsdatum.

Nicht geprüft

- B29 Zieh-Geste, Bildrate auf echten Handys und Videoexport sind offen und müssen von Hand geprüft werden.

## Belege

Alle Bilder liegen in `docs/bericht/2026-12-belege/`.

| Nr. | Datei | Zeigt |
|---|---|---|
| b01 | [b01-start-ueberschrift-umbruch.jpg](2026-12-belege/b01-start-ueberschrift-umbruch.jpg) | Startseite, 390 px: „Hardwaremar/kt“ |
| b02 | [b02-impressum-platzhalter.jpg](2026-12-belege/b02-impressum-platzhalter.jpg) | Impressum mit Platzhaltern |
| b03 | [b03-datenschutz-entwurf.jpg](2026-12-belege/b03-datenschutz-entwurf.jpg) | Datenschutz als Entwurf |
| b04 | [b04-teiledatenbank-handy.jpg](2026-12-belege/b04-teiledatenbank-handy.jpg) | Teiledatenbank, 390 px: Zahlen ohne Spaltenkopf |
| b05 | [b05-statistik-beispieldaten.jpg](2026-12-belege/b05-statistik-beispieldaten.jpg) | Öffentliche Statistik mit erfundenen Zahlen |
| b06 | [b06-sandkasten-regler-ohne-modell.jpg](2026-12-belege/b06-sandkasten-regler-ohne-modell.jpg) | Sandkasten, 390 px: Regler ohne Modell im Bild |
| b07 | [b07-bauanleitung-handy.jpg](2026-12-belege/b07-bauanleitung-handy.jpg) | Bauanleitung, 390 px: klebende 3D-Ansicht |
| b08 | [b08-artikel-prozessor-cache.jpg](2026-12-belege/b08-artikel-prozessor-cache.jpg) | Prozessor-Artikel: Wartezeiten der Cache-Stufen |
| b09 | [b09-kontrast-badge.jpg](2026-12-belege/b09-kontrast-badge.jpg) | Markierung „EINSTEIGER“ mit schwachem Kontrast |
| b10 | [b10-suche-tippfehler.jpg](2026-12-belege/b10-suche-tippfehler.jpg) | Suche nach „Grafikarte“: nichts gefunden |
| b11 | [b11-planer-ergebnis-fehler.jpg](2026-12-belege/b11-planer-ergebnis-fehler.jpg) | Planer meldet falschen Sockel |
| b12 | [b12-budget-rechner.jpg](2026-12-belege/b12-budget-rechner.jpg) | Budget-Rechner: RAM 380 € bei 1.800 € |
| b13 | [b13-dunkelmodus-start.jpg](2026-12-belege/b13-dunkelmodus-start.jpg) | Startseite dunkel: helle Illustration |
| b14 | [b14-dunkelmodus-bereich.jpg](2026-12-belege/b14-dunkelmodus-bereich.jpg) | Bereich Kaufen dunkel: helle Illustration |
| b15 | [b15-start-desktop.jpg](2026-12-belege/b15-start-desktop.jpg) | Startseite, 1280 px |
| b16 | [b16-sandkasten-desktop.jpg](2026-12-belege/b16-sandkasten-desktop.jpg) | Sandkasten, 1280 px: Regler ohne Modell im Bild |

Ende von Teil 1.

---

# Teil 2: Roadmap

Teil 1 steht unverändert im Commit `c93e706`. Erst danach wurden README und Quellcode gelesen.

## Was der Code am Bild ändert

Sechs Punkte ließen sich von außen nicht sehen. Sie ändern keine Note, aber mehrere Aufgaben.

- N1 Die Bauanleitung lässt sich nicht mit dem Finger bedienen. Die README sagt: „Teile und Blick lassen sich in der Anleitung nicht mit dem Finger bewegen.“ Der Übungsmodus (`practice`) wird nur in `src/components/Home/BuildSimulator.tsx` gesetzt. Die Seite `/bauanleitung/` verspricht trotzdem: „Zieh die Teile selbst an ihren Platz oder spiel den Schritt ab“ (`app/bauanleitung/page.tsx`, Zeile 29). Das ist ein falsches Versprechen am wichtigsten Werkzeug. Der offene Punkt B29 verkleinert sich damit auf die Trockenübung der Startseite.
- N2 `/statistik/` ist für einen eigenen Server mit Passwortschutz durch nginx gedacht. Öffentlich und mit Beispieldaten ist die Seite nur in der Fassung auf GitHub Pages. Der Befund B03 bleibt, die Lösung ist einfach.
- N3 Die Einheitslänge ist eine Regel aus der README: „500 bis 900 Wörter und vier bis sieben Bausteine“. Befund B08 ist also gewollt und lässt sich durch eine zweite Artikelart beheben, ohne die Regel zu kippen.
- N4 `updated` ist ein von Hand gesetztes Feld im Kopf jeder Artikeldatei. Alle 102 stehen auf `2026-12-20`.
- N5 Der Suchindex (`src/lib/search.ts`) enthält Titel, Beschreibung und Zwischenüberschriften. Fließtext, Teile, Fehlercodes und Rechtsseiten fehlen. Die Trefferlogik (`src/components/Search/SearchDialog.tsx`) verlangt, dass jedes Wort wörtlich vorkommt.
- N6 Es gibt keine Tests. Die Prüfung in `.github/workflows/check.yml` besteht aus Typprüfung, Lint und Build. Widersprüche in Zahlen und Platzhalter in Rechtstexten fängt nichts ab.

Zwei Ursachen sind Vermutungen und in den Aufgaben als solche markiert: das Vorladen von `home.svg` (A12) und die Zusammensetzung des Skriptgewichts (B10).

## Die fünf Aufgaben mit dem besten Verhältnis von Wirkung zu Aufwand

| Rang | Aufgabe | Wirkung | Aufwand | Warum zuerst |
|---|---|---|---|---|
| 1 | A01 Rechtstexte fertigstellen und Veröffentlichung sperren, solange Platzhalter stehen | hoch | S | Ohne Impressum ist jeder weitere Tag online ein Risiko |
| 2 | A02 Statistik aus der öffentlichen Fassung nehmen | hoch | S | Erfundene Besucherzahlen unter eigener Adresse kosten Glaubwürdigkeit, die Lösung ist eine Bedingung |
| 3 | A03 Über-Seite ehrlich machen: Mensch, Entstehung, Kennzeichnung | hoch | S | Der billigste Vertrauensgewinn der ganzen Liste |
| 4 | A06 Kontrast der grünen Markierungen | mittel | S | Eine Farbvariable behebt 107 gemeldete Stellen |
| 5 | A04 Zahlen an eine Quelle hängen | hoch | M | Jeder Widerspruch, den ein Leser findet, entwertet zehn richtige Absätze |

## Alle Aufgaben im Überblick

| Nr. | Aufgabe | Befund | Wirkung | Aufwand |
|---|---|---|---|---|
| A01 | Rechtstexte und Veröffentlichungssperre | B01, B02, B28 | hoch | S |
| A02 | Statistik nicht öffentlich | B03 | hoch | S |
| A03 | Über-Seite: Mensch, Entstehung, Kennzeichnung | B04 | hoch | S |
| A04 | Zahlen an eine Quelle hängen | B07 | hoch | M |
| A05 | Falsches Versprechen in der Bauanleitung | N1 | mittel | S |
| A06 | Kontrast der grünen Markierungen | B24 | mittel | S |
| A07 | Überschriften brechen nicht im Wort | B22 | mittel | S |
| A08 | Teiledatenbank am Handy benutzbar | B15 | hoch | M |
| A09 | Sandkasten: Modell bleibt beim Einstellen sichtbar | B16, B14 | hoch | M |
| A10 | Suche über Volltext, Teile und Tippfehler | B17 | hoch | M |
| A11 | Hauptbereich und kleine Zugänglichkeitsfehler | B26 | mittel | S |
| A12 | `home.svg` nicht auf jeder Seite laden | B20 | mittel | S |
| A13 | Einzelfehler in Texten | B13, B14 | mittel | S |
| A14 | Saubere Bezeichnungen in Auswahllisten | B19 | gering | S |
| A15 | Prüfung auf echten Geräten | B29 | hoch | S |
| B01 | Quellen nachziehen, schwache ersetzen | B06 | hoch | L |
| B02 | Ehrliche Datumsangaben | B05 | mittel | M |
| B03 | Vertiefungen für Fortgeschrittene | B08 | hoch | L |
| B04 | Themenlücken schließen | B09 | mittel | L |
| B05 | Fehlerfinder vertiefen, Stand in die Adresse | B11, B18 | hoch | M |
| B06 | Lernpfad und Fortschritt | B23, B12 | mittel | M |
| B07 | Beispiel-Builds mit eigener Aussage | B13 | hoch | M |
| B08 | Auswahlfelder mit Suche | B19 | mittel | M |
| B09 | Illustrationen im Dunkelmodus | B25 | mittel | M |
| B10 | Seitengewicht senken | B20 | mittel | M |
| B11 | Startseite, Bereichsseiten und Fußzeile am Handy kürzen | B21 | mittel | M |
| B12 | News mit Rhythmus oder raus aus der Hauptnavigation | B10 | mittel | M |
| B13 | Inhaltsprüfung im Build | N6, B07 | mittel | M |
| B14 | Bauanleitung am Handy: mehr Platz für Text | B22, B27 | mittel | M |
| B15 | Rückkanal je Artikel | B04 | gering | S |
| B16 | Sitemap und Kleinigkeiten im Layout | B27, B28 | gering | S |
| C01 | Eigene Messwerte | B08 | hoch | L |
| C02 | Quiz und Suchbild ausbauen | B12 | gering | M |
| C03 | Glossar mit Suche und mehr Begriffen | Teil 1, Werkzeuge | gering | M |
| C04 | Bauanleitung für die Werkbank: Druck und Offline | Teil 1, Spannung | mittel | L |
| C05 | Preisreihen mit zwei Quellen je Reihe | B06 | mittel | L |

Aufwand: S bis zu einem halben Tag, M ein bis drei Tage, L mehr als drei Tage.

Aufgaben mit dem Vermerk „braucht Angaben vom Betreiber“ kann ein Modell vorbereiten, aber nicht abschließen.

---

## Stufe 1: Vor dem Livegang

### A01 Rechtstexte fertigstellen und Veröffentlichung sperren

- Problem: `/impressum/` besteht aus Platzhaltern, `/datenschutz/` ist ein Entwurf (B01, B02, Belege b02, b03). Die Datenschutzerklärung beschreibt die Reichweitenmessung immer, auch wenn sie nicht läuft: `src/lib/statistik.ts` misst nur bei `NEXT_PUBLIC_STATISTIK=1`. Die `robots.txt` der Pages-Fassung liegt in einem Unterordner und wirkt nicht (B28).
- Ergebnis:
  1. Der Betreiber trägt in `public/content/impressum/index.md` Name, Anschrift, E-Mail und Telefon ein und in `public/content/datenschutz/index.md` Verantwortlichen und Hosting. Braucht Angaben vom Betreiber.
  2. Der Abschnitt „Reichweitenmessung“ samt `<StatistikSchalter />` erscheint nur, wenn mit `NEXT_PUBLIC_STATISTIK=1` gebaut wurde. Sonst steht dort ein Satz: „Diese Fassung misst nichts.“
  3. Ein neues Skript `scripts/pruefen.ts` bricht mit Fehler ab, wenn eine der beiden Dateien `[` gefolgt von einem Großbuchstaben oder die Wörter „Entwurf“ oder „Vor der Veröffentlichung ausfüllen“ enthält und `NEXT_PUBLIC_SITE_URL` nicht mit `http://localhost` beginnt und nicht auf `.github.io` endet.
  4. Solange die Adresse auf `.github.io` endet, setzt `src/lib/utils/metadata.ts` für jede Seite `robots: noindex, follow`.
- Dateien: `public/content/impressum/index.md`, `public/content/datenschutz/index.md`, `src/components/Statistik/Schalter.tsx`, `src/lib/statistik.ts`, `src/lib/utils/metadata.ts`, `scripts/pruefen.ts` (neu), `package.json` (Skript `pruefen`), `.github/workflows/server.yml`, `deploy/hochladen.sh`, `README.md` (Abschnitt „Vor der Veröffentlichung“).
- Abnahme: `grep -n "\[" public/content/impressum/index.md` liefert keine Platzhalter. `NEXT_PUBLIC_SITE_URL=https://example.de pnpm pruefen` endet mit Fehler, solange Platzhalter stehen, und mit Erfolg danach. In `out/index.html` der Pages-Fassung steht `noindex`. In `out/datenschutz/index.html` ohne `NEXT_PUBLIC_STATISTIK` kommt „Besucherkennzeichen“ nicht vor.
- Wirkung hoch, Aufwand S.

### A02 Statistik nicht öffentlich

- Problem: `/statistik/` ist auf GitHub Pages ohne Schutz abrufbar und zeigt 1.844 erfundene Besucher (B03, Beleg b05). Der Hinweis auf Beispieldaten entsteht erst im Browser. Zwei Links in den Beispieldaten führen ins Leere: `/fehler/pc-startet-nicht/` und `/kaufen/grafikkarte/`.
- Ergebnis: Ohne `NEXT_PUBLIC_STATISTIK=1` ruft `app/statistik/page.tsx` beim Build `notFound()` auf, die Adresse zeigt dann die 404-Seite. Beispieldaten erscheinen nur bei `NODE_ENV=development`. Die Adressen in `src/lib/statistik-beispiel.ts` zeigen auf Seiten, die es gibt.
- Dateien: `app/statistik/page.tsx`, `src/components/Statistik/Dashboard.tsx`, `src/lib/statistik-beispiel.ts`, `README.md` (Abschnitt „Statistik“).
- Abnahme: Nach `pnpm build` ohne die Variable enthält `out/statistik/index.html` weder „1.844“ noch „Besucher“. Mit `NEXT_PUBLIC_STATISTIK=1` wird das Dashboard gebaut. Jede Adresse in `statistik-beispiel.ts`, die mit `/` beginnt, steht in `out/sitemap.xml`.
- Wirkung hoch, Aufwand S.

### A03 Über-Seite: Mensch, Entstehung, Kennzeichnung

- Problem: `/ueber/` hat 119 Wörter, nennt niemanden und verspricht zwei Kennzeichnungen, die nirgends vorkommen (B04). Kein Artikel trägt `incomplete: true`, keine Meldung trägt `auto: true`.
- Ergebnis: `public/content/ueber/index.md` beantwortet in dieser Reihenfolge: Wer schreibt hier und mit welcher Erfahrung. Wie entstehen die Texte, einschließlich einer klaren Aussage zum Einsatz von KI beim Schreiben und Prüfen. Woher kommen Zahlen. Was die Seite nicht kann: keine eigenen Messungen. Wie man Fehler meldet, mit Adresse. Der Satz zu „In Arbeit“ entfällt oder wird zu „Unfertige Artikel sind als solche markiert“, falls es welche gibt. Der Name erscheint zusätzlich als `author` in den strukturierten Daten. Braucht Angaben vom Betreiber: Name, zwei Sätze zur Erfahrung, Aussage zum Arbeitsablauf, Kontaktadresse.
- Dateien: `public/content/ueber/index.md`, `src/lib/utils/schema.ts`, `src/lib/constants.ts` (neue Konstante `SITE_AUTHOR`).
- Abnahme: `/ueber/` hat mindestens 300 Wörter und enthält einen Personennamen, eine Kontaktadresse und das Wort „KI“ oder „Sprachmodell“. `grep -c "In Arbeit" public/content/ueber/index.md` ergibt 0, solange kein Artikel `incomplete: true` trägt. Das JSON-LD eines Artikels enthält `author`.
- Wirkung hoch, Aufwand S.

### A04 Zahlen an eine Quelle hängen

- Problem: Sechs Widersprüche zwischen Startseite, Preisseite, News, Budget-Artikel und Build (B07, Tabelle in Teil 1, Abschnitt 1, Beleg b12).
- Ergebnis:
  1. Startseite und Diagramm beschriften die Prozentzahl mit ihrem Zeitraum: „+43 % seit April“. Datei `src/components/Home/PricePanel.tsx`, `src/components/Tools/GpuPriceChart.tsx`.
  2. `public/content/kaufen/planung/budget-aufteilen/index.md`: Der Satz „520 bis 680 Euro“ und die Balken nennen Datum und Quelle im Fließtext, dazu ein Halbsatz, dass die Preisseite eine andere Quelle und einen anderen Stichtag hat.
  3. Budget-Rechner `Budget` in `src/components/Article/Diagram.tsx`: Liegt der errechnete Betrag für RAM unter `RAM_PRICES.ranges` letzter Eintrag `low` aus `src/data/prices.ts`, erscheint unter dem Balken: „Dafür gibt es derzeit kein 32-GB-Kit mit DDR5. Rechne mit 16 GB oder DDR4.“
  4. `public/content/kaufen/beispiel-builds/gaming-wqhd/index.md`: Preis der RX 9070 GRE gegen die genannte Quelle prüfen. Lässt er sich nicht belegen, `null` eintragen, wie die README es vorsieht. Den Satz „Für rund 200 Euro mehr“ an die belegten Preise anpassen oder streichen.
  5. `public/content/grundlagen/einstieg/was-steckt-im-pc/index.md`, Zeile 17: Kachel „Lesezeit“ entfernen.
  6. `src/components/Home/BuildSimulator.tsx`: Beschriftung „Übung 1 von 26“ statt „Schritt 1 von 26“, dazu einmalig der Hinweis „Schritt 1 der Anleitung ist das Bereitlegen“.
- Dateien: wie genannt, dazu `src/data/prices.ts`.
- Abnahme: `grep -rn "Lesezeit" public/content/grundlagen/einstieg/was-steckt-im-pc/index.md` ist leer. Auf der Startseite steht neben „+43 %“ das Wort „April“. Im Budget-Rechner bei Gaming und 1.800 € erscheint der Hinweis zu RAM. Im WQHD-Build passt die Differenz zwischen GRE und XT zum Satz darunter oder der Satz fehlt. Auf der Startseite steht „Übung 1 von 26“.
- Wirkung hoch, Aufwand M.

### A05 Falsches Versprechen in der Bauanleitung

- Problem: `/bauanleitung/` kündigt an, man könne Teile selbst ziehen. Das geht nur in der Trockenübung der Startseite (N1).
- Ergebnis: Der Einleitungstext lautet sinngemäß: „27 Schritte vom Karton bis zum ersten Bild in einer durchgehenden 3D-Werkstatt. Jeder Schritt läuft als Animation, du kannst anhalten und zurückspulen. Selbst Hand anlegen kannst du in der Trockenübung.“ Das letzte Wort verlinkt auf den Abschnitt der Startseite, der dafür eine Sprungmarke `#trockenuebung` bekommt.
- Dateien: `app/bauanleitung/page.tsx`, `app/page.tsx`, `src/components/Home/BuildSimulator.tsx`, `src/lib/llms.ts` falls der Satz dort wiederholt wird.
- Abnahme: `grep -rn "Zieh die Teile selbst" app src` ist leer. `/#trockenuebung` springt zur Übung.
- Wirkung mittel, Aufwand S.

### A06 Kontrast der grünen Markierungen

- Problem: `#16a34a` auf `#e8f0ed` hat 2,87 zu 1 (B24, Beleg b09). axe meldet 107 Stellen im hellen und 98 im dunklen Design.
- Ergebnis: Im hellen Design zeigt `--success` auf `--green-700` oder dunkler, sodass Text auf `--success-light` und auf dem Seitenhintergrund mindestens 4,5 zu 1 erreicht. Im dunklen Design zeigt `--success` auf einen helleren Ton mit mindestens 4,5 zu 1 auf `#283233`. Die Variante in `src/components/ui/tag.tsx` Zeile 30 wird mitgeprüft.
- Dateien: `src/styles/semantic-tokens.css`, `src/styles/colors.css`, `src/components/ui/tag.tsx`.
- Abnahme: axe-core mit den Regeln `wcag2aa` meldet auf `/`, `/grundlagen/`, `/grundlagen/komponenten/prozessor/`, `/artikel/` und `/quiz/` bei 390 px in beiden Designs null Verstöße gegen `color-contrast`.
- Wirkung mittel, Aufwand S.

### A07 Überschriften brechen nicht im Wort

- Problem: „Hardwaremarkt“, „Leistungsaufnahme“ und „Grundeinstellungen“ werden bei 390 px mitten im Wort umbrochen (B22, Beleg b01). Ursache: `wrap-break-word` in `src/styles/base.css` Zeile 40 ohne Silbentrennung.
- Ergebnis: Überschriften bekommen `hyphens: auto`. Die Sprache ist mit `lang="de"` schon gesetzt. Zusätzlich skaliert die Schriftgröße von `h1` und `h2` unter 400 px mit `clamp()` so, dass ein Wort mit 18 Zeichen in 358 px passt.
- Dateien: `src/styles/base.css`, bei Bedarf `app/page.tsx` Zeile 116.
- Abnahme: Bei 360 px und 390 px ist auf `/`, `/grundlagen/leistung/tdp-und-verbrauch/` und `/bauen/erster-start/bios-grundeinstellungen/` kein Wort einer Überschrift ohne Trennstrich über zwei Zeilen verteilt. Prüfung per Bildschirmfoto.
- Wirkung mittel, Aufwand S.

### A08 Teiledatenbank am Handy benutzbar

- Problem: `/teile/` ist bei 390 px 66.633 px hoch, hat weder Suche noch Filter, der Tabellenkopf scrollt weg, die Quelle liegt außerhalb des Bildes (B15, Beleg b04). `app/teile/page.tsx` rendert neun Tabellen mit `min-w-[40rem]` am Stück.
- Ergebnis: Oben ein Suchfeld, das alle Tabellen nach Modell und Chip filtert. Jede Kategorie ist ein einklappbarer Abschnitt, beim Laden sind alle zu, die Sprungmarken oben öffnen den passenden. Tabellenkopf und erste Spalte bleiben beim Scrollen stehen. Unter 640 px wird jede Zeile zu einer Karte mit Modell als Überschrift, den drei wichtigsten Werten und dem Link „Quelle“. Leere Werte zeigen „k. A.“. Dezimalzahlen laufen durch `src/lib/utils/numbers.ts` und erscheinen mit Komma. Der Datenstand erscheint als „Dezember 2026“.
- Dateien: `app/teile/page.tsx`, `src/components/Tools/PartsTable.tsx` (neu, Client-Komponente), `src/lib/utils/numbers.ts`, `src/data/teile/stand.ts`.
- Abnahme: Bei 390 px ist die Seite nach dem Laden höchstens 5.000 px hoch. Die Eingabe „9800X3D“ zeigt genau die passenden Zeilen. Bei geöffneter Kategorie „Grafikkarten“ ist nach 3.000 px Scrollweg die Spaltenbeschriftung sichtbar. Kein Wert enthält einen Dezimalpunkt. axe meldet null Verstöße gegen `empty-table-header`.
- Wirkung hoch, Aufwand M.

### A09 Sandkasten: Modell bleibt beim Einstellen sichtbar

- Problem: Das Bedienfeld liegt unter dem Modell. Wer etwas ändert, sieht die Wirkung nicht (B16, Belege b06, b16). Der Hinweis unter dem Sandkasten widerspricht der Liste „Echtes Gehäuse“ (B14).
- Ergebnis: Ab 1024 px zwei Spalten, links das Modell mit `position: sticky`, rechts das Bedienfeld. Darunter bleibt das Modell am oberen Rand stehen und schrumpft beim Scrollen auf höchstens 40 Prozent der Bildschirmhöhe, so wie die Ansicht in `src/components/Guide/GuideView.tsx` Zeile 169. Der Leerraum zwischen Einleitung und Modell am Desktop entfällt. Der Hinweistext in `app/3d-pc/page.tsx` lautet: „Die Modelle sind eigene Entwürfe. Wählst du ein echtes Gehäuse oder Teil, übernimmt der Sandkasten dessen Maße vom Hersteller, das Aussehen bleibt das der Vorlage.“
- Dateien: `src/components/Pc3d/PcViewer.tsx`, `src/components/Pc3d/SandboxPanel.tsx`, `app/3d-pc/page.tsx`.
- Abnahme: Bei 390 × 844 und bei 1280 × 800 sind gleichzeitig die Knöpfe unter „Gehäuselüfter“ und mindestens 200 px Höhe der 3D-Ansicht im Bild. Der Wechsel von „Schlicht“ auf „Leuchtende Blätter“ ist ohne Scrollen zu sehen. Vollbild funktioniert weiter.
- Wirkung hoch, Aufwand M.

### A10 Suche über Volltext, Teile und Tippfehler

- Problem: Die Suche kennt nur Titel, Beschreibung und Zwischenüberschriften und verlangt wörtliche Treffer (B17, N5, Beleg b10).
- Ergebnis:
  1. `getSearchIndex` nimmt je Artikel den Fließtext ohne Bausteine auf, gekürzt auf 4.000 Zeichen, als eigenes Feld mit Gewicht 0,5.
  2. Neue Gruppen: „Teile“ aus `src/data/teile` mit Ziel `/teile/#<id>`, „Fehlercodes“ aus `src/data/codes.ts` mit Ziel `/fehlercodes/`.
  3. Unter „Seiten“ kommen Impressum, Datenschutz, Über, Preise, Glossar, Quiz, Teiledatenbank, Suchbild und Fehlercodes dazu.
  4. Eine Liste gleichbedeutender Wörter in `src/lib/search.ts`, mindestens: coil whine und Spulenfiepen, PSU und Netzteil, GPU und Grafikkarte, CPU und Prozessor, RAM und Arbeitsspeicher, Mobo und Mainboard, BSOD und Bluescreen, Wakü und Wasserkühlung.
  5. Findet die wörtliche Suche nichts, läuft ein zweiter Durchgang, der bei Wörtern ab fünf Zeichen einen Tippfehler duldet.
  6. `suche.json` wird erst beim Öffnen der Suche geladen und bleibt komprimiert unter 250 KB.
- Dateien: `src/lib/search.ts`, `src/lib/content.ts`, `src/components/Search/SearchDialog.tsx`, `app/suche.json/route.ts`.
- Abnahme: Diese Eingaben liefern als ersten Treffer: „Grafikarte“ einen Artikel zur Grafikkarte, „Bluescreen WHEA“ `/fehler/abstuerze/bluescreen/`, „9800X3D“ einen Eintrag der Gruppe „Teile“, „coil whine“ `/fehler/leistung-und-temperatur/pc-zu-laut/`, „AM5“ unter anderem `/grundlagen/kompatibilitaet/sockel-und-chipsatz/`, „Impressum“ `/impressum/`. „xyzqq“ liefert weiter „Nichts gefunden“.
- Wirkung hoch, Aufwand M.

### A11 Hauptbereich und kleine Zugänglichkeitsfehler

- Problem: Startseite, Fehlerfinder, Planer, 3D-PC, Teiledatenbank und News haben kein `<main>`. Die Navigation von Radix trägt den Namen „Main“. Die Kennzahlen der Startseite sind eine fehlerhafte Definitionsliste. Scrollbare Tabellen sind per Tastatur nicht erreichbar (B26).
- Ergebnis: `src/components/MainArticle.tsx` rendert `<main id="main-content">`, außer wenn die Seite schon ein `<main>` enthält. Am einfachsten: Die Layouts mit eigenem `<main>` setzen dort die Kennung und nutzen `MainArticle` nicht mehr als äußere Hülle. Das Wurzelelement des Menüs in `src/components/Nav/Menu/index.tsx` bekommt `aria-label="Bereiche"`. In `src/components/Home/Overview.tsx` liegen `dt` und `dd` in einem `div` direkt unter `dl`, das Symbol außerhalb. Alle Hüllen mit `overflow-x-auto` um Tabellen bekommen `tabIndex={0}`, `role="region"` und einen Namen.
- Dateien: `src/components/MainArticle.tsx`, `src/layouts/*.tsx`, `src/components/Guide/SectionHub.tsx`, `src/components/Guide/CategoryPage.tsx`, `app/bauanleitung/page.tsx`, `app/glossar/page.tsx`, `src/components/Nav/Menu/index.tsx`, `src/components/Home/Overview.tsx`, `src/components/ui/table.tsx`, `app/fehlercodes/page.tsx`, `app/teile/page.tsx`.
- Abnahme: Jede Seite der Sitemap hat genau ein `<main>`. axe meldet auf den 15 Seiten aus Teil 1 null Verstöße gegen `landmark-one-main`, `dlitem`, `definition-list`, `scrollable-region-focusable`. Kein Element trägt `aria-label="Main"`.
- Wirkung mittel, Aufwand S.

### A12 `home.svg` nicht auf jeder Seite laden

- Problem: Jede Seite fordert `/illustrationen/home.svg` mit 328 KB an, der Browser meldet sie als ungenutzt (B20). Im ausgelieferten HTML steht der Verweis nicht, er entsteht im Browser. Vermutete Ursache: Der Link des Logos zur Startseite wird vorab geladen, und die Daten der Startseite enthalten einen Ladehinweis für das Bild mit `fetchPriority="high"` aus `src/components/Illustration/index.tsx`. Dasselbe gilt für `grundlagen.svg` und die anderen Bereichsbilder.
- Ergebnis: Auf Seiten, die ein Bild nicht zeigen, wird es nicht angefordert. Erster Versuch: `prefetch={false}` am Logo-Link in `src/components/Nav/index.tsx` und an den Links der Hauptnavigation. Reicht das nicht, `fetchPriority` nur noch auf der Seite setzen, die das Bild zeigt, und für die Vorabdaten weglassen.
- Dateien: `src/components/Nav/index.tsx`, `src/components/Nav/DesktopNav.tsx`, `src/components/Illustration/index.tsx`, `src/components/Home/HomeHero.tsx`, `src/components/Hero/HubHero/index.tsx`.
- Abnahme: Beim Laden von `/planer/` und `/fehlerfinder/` gibt es innerhalb von fünf Sekunden ohne Mausbewegung keine Anfrage an `home.svg`. Die Konsole zeigt keine Warnung „preloaded using link preload but not used“. Auf `/` lädt das Bild weiter mit hoher Priorität.
- Wirkung mittel, Aufwand S.

### A13 Einzelfehler in Texten

- Problem und Ergebnis je Stelle:
  1. `public/content/bauen/erster-start/bios-grundeinstellungen/index.md` Zeile 77: „unter 50 Grad“ ist zu streng. Neu: „CPU-Temperatur im BIOS pendelt sich ein und bleibt unter etwa 65 Grad“.
  2. `public/content/bauen/zusammenbau/frontpanel-anschliessen/index.md` Zeile 24: „Die Leiste hat neun Pins in zwei Reihen, an der zehnten Stelle fehlt einer.“ Zeile 26: Spaltenköpfe „1. Paar“ bis „5. Paar“ mit dem Zusatz „von links, Lücke rechts“.
  3. `public/content/kaufen/beispiel-builds/gaming-wqhd/index.md` Zeile 44: `<Calc kind="fps-euro" />` entfernen und durch einen Satz mit Link auf `/kaufen/kaufberatung/grafikkarte-kaufen/#fps-pro-euro` ersetzen. Die Sprungmarke anhand der Datei prüfen.
  4. RX 9070 GRE und Ryzen 5 7500X3D in `daten/teile/2026-12/chips.tsv`, `karten.tsv` und `cpus-amd.tsv` aufnehmen, jeweils mit Herstellerquelle, danach `pnpm teile`. Findet sich keine Herstellerseite, im Build einen Halbsatz ergänzen, dass das Teil im Planer von Hand einzutragen ist.
  5. `public/content/kaufen/kaufberatung/netzteil-kaufen/index.md`: bei „ATX 3.0 oder neuer“ ATX 3.1 mit dem Stecker 12V-2x6 in einem Satz einordnen.
  6. `public/content/grundlagen/leistung/vram/index.md`: „Fachmagazine raten“ nur behalten, wenn eine Fachredaktion verlinkt ist. Sonst umformulieren.
- Dateien: wie genannt.
- Abnahme: `grep -rn "unter 50 Grad\|zwei Reihen mit neun Pins" public/content` ist leer. Im WQHD-Build steht kein Rechner mit „Karte A“. Im Planer lassen sich beide Teile wählen oder der Build nennt den Grund.
- Wirkung mittel, Aufwand S.

### A14 Saubere Bezeichnungen in Auswahllisten

- Problem: „msi MAG B650 TOMAHAWK WIFI“, „Corsair Corsair Vengeance“, „56.75 mm hoch“ (B19).
- Ergebnis: Die Spalte `brand` in `daten/teile/2026-12/boards.tsv` trägt die Schreibweise der Hersteller: MSI, ASUS, Gigabyte, ASRock. `ramLabel` in `src/data/teile/ram.ts` stellt die Marke nur voran, wenn der Name nicht schon damit beginnt. Alle Maße in Bezeichnungen laufen durch die deutsche Zahlenformatierung. `scripts/teile.ts` bricht ab, wenn `brand` nur Kleinbuchstaben enthält.
- Dateien: `daten/teile/2026-12/boards.tsv`, `src/data/teile/boards.ts`, `src/data/teile/ram.ts`, `src/data/teile/*.ts` mit eigenen Bezeichnungen, `scripts/teile.ts`.
- Abnahme: Im gebauten `/planer/` und `/3d-pc/` kommen „msi MAG“, „Corsair Corsair“, „Kingston Kingston“ und das Muster Ziffer, Punkt, Ziffer vor „mm“ nicht vor.
- Wirkung gering, Aufwand S.

### A15 Prüfung auf echten Geräten

- Problem: Die Trockenübung der Startseite, die Bildrate der 3D-Ansichten und „Als Video speichern“ konnten nicht geprüft werden (B29). Nur von Hand möglich.
- Ergebnis: Der Betreiber prüft auf einem Android-Handy der Mittelklasse und einem iPhone: zehn Übungen der Trockenübung nacheinander, eine Minute Drehen im Sandkasten mit eingeschaltetem Luftstrom, alle 27 Schritte der Bauanleitung, Videoexport im Sandkasten. Ergebnis als kurze Liste in `docs/bericht/2026-12-handpruefung.md` mit Gerät, Browser, flüssig ja oder nein, Fehlern.
- Dateien: `docs/bericht/2026-12-handpruefung.md` (neu).
- Abnahme: Die Datei existiert und nennt zwei Geräte. Jeder Fehler daraus steht als neue Aufgabe in dieser Roadmap.
- Wirkung hoch, Aufwand S.

---

## Stufe 2: Erste Monate

### B01 Quellen nachziehen, schwache ersetzen

- Problem: 77 von 102 Artikeln nennen keine Quelle. Sechsmal dient eine Drohnen-Website als Beleg für Speicherpreise, davon viermal in `src/data/prices.ts`. Dazu je ein bis zwei Verweise auf Ratgeberseiten ohne erkennbare Redaktion (B06).
- Ergebnis: Jeder Artikel der Bereiche Kaufen und Fehler und jeder Artikel mit Preis, Jahreszahl oder Herstellerangabe hat mindestens eine Quelle im Kopf. Rangfolge: Hersteller und Normgremien, dann Fachredaktionen mit eigenem Testlabor, dann Behörden und Verbraucherzentralen. Die Verweise auf `drohnen.de`, `setupking.de`, `gaming-insider.de`, `gamingpcguru.com` und `thelinuxlaptop.com` werden durch solche Quellen ersetzt. Für Speicherpreise bieten sich die monatlichen Preisübersichten der großen deutschen Hardware-Redaktionen an. `scripts/pruefen.ts` meldet Artikel aus Kaufen und Fehler ohne `sources` und jede Adresse aus einer Sperrliste.
- Dateien: `public/content/**/index.md`, `src/data/prices.ts`, `scripts/pruefen.ts`.
- Abnahme: Mindestens 80 von 102 Artikeln haben `sources`. `grep -rn "drohnen.de\|setupking\|gaming-insider\|gamingpcguru\|thelinuxlaptop" public/content src/data` ist leer. Jede neue Adresse antwortet mit Status 200.
- Wirkung hoch, Aufwand L.

### B02 Ehrliche Datumsangaben

- Problem: Alle 102 Artikel zeigen „Stand: 20. Dezember 2026“ (B05, N4).
- Ergebnis: Zwei Felder je Artikel. `published` ist das Datum der ersten Fassung. `updated` ändert sich nur bei inhaltlicher Änderung. Ein Skript `scripts/daten.ts` setzt `published` einmalig aus dem ersten Commit der Datei. Die Artikelseite zeigt „Veröffentlicht“ und, falls abweichend, „Zuletzt geändert“. Artikel mit Tagesbezug bekommen zusätzlich `pruefen_bis`. Nach diesem Datum zeigt die Seite einen Hinweis „Angaben zu Preisen und Modellen können veraltet sein“.
- Dateien: `scripts/daten.ts` (neu), `public/content/**/index.md`, `src/lib/content.ts`, `src/lib/types.ts`, `src/layouts/ArticleLayout.tsx`, `src/lib/utils/schema.ts`, `app/sitemap.ts`.
- Abnahme: `published` ist in allen 102 Dateien gesetzt. Eine Änderung an einem Artikel ohne Änderung von `updated` lässt `scripts/pruefen.ts` warnen. Ein Artikel mit abgelaufenem `pruefen_bis` zeigt den Hinweis.
- Wirkung mittel, Aufwand M.

### B03 Vertiefungen für Fortgeschrittene

- Problem: Kein Artikel hat mehr als 821 Wörter, nur 4 von 102 sind für Profis (B08, N3).
- Ergebnis: Eine zweite Artikelart „Vertiefung“ mit 1.500 bis 2.500 Wörtern, in `src/data/guide.ts` als eigenes Niveau und in Listen eigens markiert. Acht Stück zum Start, jede vom passenden Grundartikel aus verlinkt:
  1. Speicher-Timings von Hand einstellen und prüfen
  2. Curve Optimizer je Kern und was Leerlaufabstürze bedeuten
  3. Spannungswandler auf dem Mainboard lesen und bewerten
  4. Lüfter: statischer Druck, Fördermenge, Kennlinien
  5. SSD im Detail: Controller, Zellen, Zwischenspeicher, Schreibeinbruch
  6. Netzteil im Detail: Schutzschaltungen, ATX 3.1, Lastwechsel
  7. Frametimes selbst messen und auswerten
  8. Eigene Wasserkühlung: Aufbau, Risiken, Wartung
  Die README bekommt einen Absatz zur neuen Art.
- Dateien: `src/data/guide.ts`, `src/lib/types.ts`, `public/content/**/index.md` (acht neue), `src/illustrations/banners.ts`, `src/components/Guide/ArticleRow.tsx`, `app/artikel/page.tsx` (Filter), `README.md`.
- Abnahme: Acht Artikel mit je mindestens 1.500 Wörtern und mindestens drei Quellen. Der Filter auf `/artikel/` zeigt „Vertiefung (8)“. Jeder Grundartikel verlinkt seine Vertiefung im Text.
- Wirkung hoch, Aufwand L.

### B04 Themenlücken schließen

- Problem: Mehrere naheliegende Themen fehlen (B09).
- Ergebnis: Neue Artikel im üblichen Umfang:
  1. `/kaufen/kaufberatung/luefter-kaufen/`
  2. `/kaufen/kaufberatung/tastatur-maus-headset/`
  3. `/kaufen/kaufberatung/wlan-und-netzwerk/` mit Wi-Fi 7 und 2,5-Gbit-LAN
  4. `/kaufen/planung/windows-lizenz/`
  5. `/kaufen/beispiel-builds/lokale-ki/` mit Schwerpunkt Grafikspeicher
  6. `/kaufen/beispiel-builds/streaming/`
  7. `/kaufen/preise-und-deals/gebrauchte-grafikkarte-pruefen/` als Prüfliste
- Dateien: `src/data/guide.ts`, `public/content/kaufen/**`, `src/illustrations/banners.ts`.
- Abnahme: Sieben neue Adressen in `out/sitemap.xml`, jede mit Quelle und drei `related`. `grep -rli "Wi-Fi 7" public/content` liefert mindestens eine Datei.
- Wirkung mittel, Aufwand L.

### B05 Fehlerfinder vertiefen, Stand in die Adresse

- Problem: 16 von 29 Ergebnissen kommen nach zwei Klicks. Der Stand liegt nur im Speicher der Komponente, die Zurück-Taste verlässt die Seite (B11, B18).
- Ergebnis: Jeder Zweig stellt vor dem Ergebnis mindestens eine Frage, die zwei Ursachen trennt. Beispiele: bei „Absturz unter Last“ die Frage nach Temperatur über 90 Grad, bei „Kein Ton“ die Frage nach Anschluss vorn oder hinten, bei „WLAN oder LAN ist langsam“ die Frage Kabel oder Funk. Der Weg steht als `#weg=<kennung>.<kennung>` in der Adresse. Jede Antwort legt einen Eintrag im Verlauf an. Das Ergebnis hat einen Knopf „Link kopieren“. Am Ende jedes verlinkten Fehlerartikels steht ein Kasten „Nicht gelöst? Weiter im Fehlerfinder“ mit Link auf die passende Frage.
- Dateien: `src/data/fault-finder.ts`, `src/components/Tools/FaultFinder.tsx`, `src/components/Article/blocks.tsx`, die 21 verlinkten Artikel unter `public/content/fehler/**`.
- Abnahme: Ein Durchlauf aller Pfade ergibt: kein Ergebnis nach weniger als drei Klicks, mindestens 40 Ergebnisse. Das Neuladen einer Ergebnisadresse zeigt dasselbe Ergebnis. Die Zurück-Taste geht eine Frage zurück.
- Wirkung hoch, Aufwand M.

### B06 Lernpfad und Fortschritt

- Problem: Artikel stehen nebeneinander, nichts merkt sich, was gelesen wurde. Das Quiz endet ohne Weg zurück in die Artikel (B23, B12).
- Ergebnis: Ein Artikel gilt als gelesen, wenn das Ende sichtbar war. Der Stand liegt im lokalen Speicher. Bereichs- und Kategorieseiten zeigen „3 von 5 gelesen“ und einen Haken je Zeile. Am Artikelende steht groß „Weiter: <nächster Artikel der Kategorie>“, darunter klein der vorherige. Am Ende der letzten Kategorie eines Bereichs steht der Einstieg in den nächsten Bereich. Jede Quizfrage bekommt in `src/data/quizzes.ts` ein Feld `href`. Die Auswertung listet zu jeder falschen Antwort den passenden Artikel. Die Datenschutzerklärung nennt den neuen Eintrag im lokalen Speicher.
- Dateien: `src/hooks/useReadState.ts` (neu), `src/layouts/ArticleLayout.tsx`, `src/components/Guide/ArticleRow.tsx`, `src/components/Guide/SectionHub.tsx`, `src/components/Guide/CategoryPage.tsx`, `src/data/quizzes.ts`, `src/components/Quiz/QuizWidget.tsx`, `public/content/datenschutz/index.md`.
- Abnahme: Nach dem Lesen von zwei Artikeln aus „Einstieg“ zeigt `/grundlagen/einstieg/` „2 von 5 gelesen“. Jeder Artikel hat genau einen Link „Weiter:“. Nach einer falschen Quizantwort zeigt die Auswertung einen Artikellink.
- Wirkung mittel, Aufwand M.

### B07 Beispiel-Builds mit eigener Aussage

- Problem: Die Builds übernehmen Liste und Preise von einem Magazin, Stand Oktober und November, und enden ohne Entscheidungshilfe (B13).
- Ergebnis: Jeder der sechs Builds hat: Preise mit Datum je Zeile oder `null`. Eine Zeile „Stand der Preise“ mit Quelle. Zwei echte Weggabelungen mit Zahlen, etwa „XT statt GRE: X Euro mehr, 4 GB mehr Speicher“. Einen Knopf „Im Planer öffnen“, der die Teile über einen Parameter in der Adresse in den Planer lädt. Alle genannten Teile stehen in der Teiledatenbank. Die Summe wird aus den Zeilen berechnet.
- Dateien: `public/content/kaufen/beispiel-builds/*/index.md`, `src/components/Article/blocks.tsx` (`PartsList`), `src/components/Tools/PcPlanner.tsx`, `src/lib/build-check.ts`, `daten/teile/2026-12/*.tsv`.
- Abnahme: In allen sechs Builds führt „Im Planer öffnen“ zu einem Ergebnis ohne offenen Punkt. Kein Preis ist älter als sechs Wochen oder er ist als älter markiert. Die Summe entspricht der Addition.
- Wirkung hoch, Aufwand M.

### B08 Auswahlfelder mit Suche

- Problem: 118 Prozessoren und 261 Grafikkarten in einfachen Auswahlfeldern ohne Suche und Gruppen (B19).
- Ergebnis: Ein gemeinsames Suchfeld mit Liste auf Basis von `cmdk`, das schon im Projekt ist. Gruppen nach Serie, etwa „RTX 5070“ oder „Ryzen 9000“. Tippen filtert, am Handy öffnet es als Blatt von unten. Tastaturbedienung bleibt vollständig.
- Dateien: `src/components/ui/part-picker.tsx` (neu), `src/components/Tools/PcPlanner.tsx`, `src/components/Pc3d/SandboxPanel.tsx`.
- Abnahme: Im Planer findet die Eingabe „7800“ den Ryzen 7 7800X3D mit höchstens fünf Tastendrücken und Enter. axe meldet auf `/planer/` und `/3d-pc/` keine neuen Verstöße. In beiden Werkzeugen gibt es kein `<select>` mit mehr als 20 Einträgen.
- Wirkung mittel, Aufwand M.

### B09 Illustrationen im Dunkelmodus

- Problem: Alle Illustrationen bleiben hell und stehen im dunklen Design als grelle Blöcke (B25, Belege b13, b14).
- Ergebnis: `pnpm illustrationen` schreibt zu jedem Bild eine zweite Fassung `<name>-dunkel.svg` mit dunkler Grundfläche und gedämpften Flächenfarben aus einer zweiten Palette in `src/illustrations/engine.ts`. `src/components/Illustration/index.tsx` liefert beide über `<picture>` und wählt nach dem Design der Seite. Übergangslösung, falls das zu groß wird: im dunklen Design ein Filter mit verringerter Helligkeit auf dem Bild.
- Dateien: `src/illustrations/engine.ts`, `scripts/illustrationen.ts`, `src/illustrations/manifest.json`, `src/components/Illustration/index.tsx`, `public/illustrationen/*`.
- Abnahme: Im dunklen Design liegt die mittlere Helligkeit der Kopfillustration auf `/` und `/kaufen/` unter 45 Prozent. Im hellen Design ändert sich kein Bild.
- Wirkung mittel, Aufwand M.

### B10 Seitengewicht senken

- Problem: Jede Seite lädt mindestens 1,0 MB Skripte, ein Artikel 1,65 MB, die Bauanleitung 2,5 MB, jeweils unkomprimiert (B20). Die Zusammensetzung ist nicht untersucht.
- Ergebnis: Zuerst messen, mit einem Bundle-Analysewerkzeug für Next. Vermutete Kandidaten: `src/components/Article/Diagram.tsx` mit über 1.500 Zeilen lädt alle Schaubilder für jeden Artikel, `recharts` wird nur auf `/preise/` und in der Statistik gebraucht, `swiper` nur auf der Startseite, `motion` an wenigen Stellen. Jedes Schaubild und jeder Rechner wird einzeln nachgeladen, sobald er im Artikel vorkommt.
- Dateien: `next.config.js`, `src/components/Article/Diagram.tsx`, `src/components/Article/Calc.tsx`, `src/components/MdComponents/index.tsx`, `src/components/Tools/GpuPriceChart.tsx`, `src/components/Home/TopicCarousel.tsx`.
- Abnahme: Komprimierte Skripte beim ersten Laden: Artikel ohne 3D höchstens 300 KB, `/fehlerfinder/` höchstens 220 KB, Startseite höchstens 330 KB. Gemessen mit demselben Verfahren wie in Teil 1, die Messung liegt als Skript unter `scripts/gewicht.ts`.
- Wirkung mittel, Aufwand M.

### B11 Startseite, Bereichsseiten und Fußzeile am Handy kürzen

- Problem: Startseite 20 Bildschirme, `/grundlagen/` 12, Fußzeile fast 3 (B21).
- Ergebnis: Auf der Startseite zeigt „Acht Teile, ein PC“ unter 640 px eine waagerecht wischbare Reihe statt acht gestapelter Karten. „Such dir deinen Einstieg“ entfällt am Handy, weil die Kopfzeile dieselben drei Wege bietet. Bereichsseiten zeigen unter 768 px nur die Kategoriekarten, die Artikelliste klappt je Kategorie auf. Die Fußzeile zeigt unter 640 px die sechs Gruppen als aufklappbare Zeilen, Impressum und Datenschutz bleiben immer sichtbar.
- Dateien: `app/page.tsx`, `src/components/Home/ComponentGrid.tsx`, `src/components/Guide/SectionHub.tsx`, `src/components/Footer/index.tsx`.
- Abnahme: Bei 390 px ist `/` höchstens 11.000 px hoch, `/grundlagen/` höchstens 5.000 px, die Fußzeile höchstens 900 px. Am Desktop ändert sich nichts.
- Wirkung mittel, Aufwand M.

### B12 News mit Rhythmus oder raus aus der Hauptnavigation

- Problem: Drei Meldungen aus zwei Tagen, alle zu Preisen (B10). Die Automatik in `.github/workflows/news.yml` ist vorbereitet. Keine der drei Meldungen trägt `auto: true`.
- Ergebnis: Entscheidung des Betreibers, eine von zwei Fassungen. Fassung 1: Die Automatik läuft, jede so entstandene Meldung trägt `auto: true` und zeigt den Hinweis aus `src/layouts/NewsLayout.tsx`, der Betreiber gibt mindestens zwei Meldungen je Woche frei, davon höchstens eine zu Preisen. Fassung 2: „News“ verlässt die Hauptnavigation und steht unter „Nachschlagen“ als „Preise und Markt“, bis 15 Meldungen vorliegen. Braucht Angaben vom Betreiber.
- Dateien: `.github/workflows/news.yml`, `scripts/news/feeds.ts`, `scripts/news/write.ts`, `src/layouts/NewsLayout.tsx`, `src/lib/constants.ts` (`SECTION_LABELS`), `src/lib/nav/index.ts`, `public/content/ueber/index.md`.
- Abnahme: Fassung 1: Nach vier Wochen stehen mindestens acht Meldungen online, mindestens vier davon nicht zu Preisen, jede automatische ist gekennzeichnet. Fassung 2: Die Hauptnavigation hat fünf Punkte.
- Wirkung mittel, Aufwand M.

### B13 Inhaltsprüfung im Build

- Problem: Platzhalter, Zahlenwidersprüche und tote Verweise fängt nichts ab (N6).
- Ergebnis: `scripts/pruefen.ts` aus A01 wächst zu einer Prüfung, die in `check.yml` läuft: Platzhalter in Rechtstexten, gesperrte Quellen, `related` und Links im Text zeigen auf vorhandene Seiten, Summe in `PartsList` gleich Addition, `updated` nicht in der Zukunft, kein Wort in Titeln länger als 18 Zeichen ohne Trennstelle, jede Prozentangabe neben einem Preis hat einen Zeitraum. Dazu ein Durchlauf mit Playwright und axe-core über die 15 Seiten aus Teil 1 bei 390 px und 1280 px.
- Dateien: `scripts/pruefen.ts`, `scripts/a11y.ts` (neu), `package.json`, `.github/workflows/check.yml`.
- Abnahme: `pnpm pruefen` und `pnpm a11y` laufen in der Prüfung auf GitHub. Ein absichtlich eingebauter Platzhalter und ein absichtlich falscher Link lassen den Lauf scheitern.
- Wirkung mittel, Aufwand M.

### B14 Bauanleitung am Handy: mehr Platz für Text

- Problem: Kopfzeile, 3D-Ansicht und Steuerleiste belegen bei 390 × 844 rund 435 px. Überschriften rutschen beim Springen unter die Ansicht (B22, Beleg b07).
- Ergebnis: Unter 640 px schrumpft die Ansicht beim Scrollen im Text auf höchstens 30 Prozent der Bildschirmhöhe und wächst beim Antippen wieder. Die Steuerleiste zeigt im geschrumpften Zustand nur Abspielen und Schrittzahl. Alle Sprungziele der Seite bekommen einen Abstand in Höhe von Kopfzeile plus Ansicht.
- Dateien: `src/components/Guide/GuideView.tsx`, `src/components/Guide/StepStage.tsx`, `src/components/Guide/BuildStepCard.tsx`, `src/styles/base.css`.
- Abnahme: Bei 390 × 844 sind im geschrumpften Zustand mindestens 520 px Höhe für Text frei. Ein Sprung auf `#cpu-einsetzen` zeigt die Überschrift vollständig unter der Ansicht.
- Wirkung mittel, Aufwand M.

### B15 Rückkanal je Artikel

- Problem: Es gibt keinen Weg, einen Fehler zu melden (B04).
- Ergebnis: Am Ende jedes Artikels steht eine Zeile „Fehler gefunden? Schreib uns“ mit einem Link, der eine E-Mail mit dem Artikeltitel im Betreff öffnet. Ist `NEXT_PUBLIC_REPO_URL` gesetzt, kommt ein zweiter Link auf die Datei im Repository dazu. Braucht Angaben vom Betreiber: die Adresse.
- Dateien: `src/layouts/ArticleLayout.tsx`, `src/lib/constants.ts`.
- Abnahme: Jeder Artikel zeigt den Link, der Betreff enthält den Titel.
- Wirkung gering, Aufwand S.

### B16 Sitemap und Kleinigkeiten im Layout

- Problem: 36 Einträge der Sitemap ohne Änderungsdatum (B28). Vierte Kennzahl-Kachel steht allein, Tabellen trennen hart (B27).
- Ergebnis: `app/sitemap.ts` setzt für Werkzeug- und Übersichtsseiten das Datum des Builds. `Facts` in `src/components/Article/more.tsx` Zeile 35 nutzt ab 768 px bei vier Einträgen zwei oder vier Spalten, nie drei. Tabellenzellen in Artikeln bekommen `hyphens: manual` und eine Mindestbreite von 6 rem, die Tabelle scrollt dann seitlich.
- Dateien: `app/sitemap.ts`, `src/components/Article/more.tsx`, `src/components/ui/mdx-table-components.tsx`, `src/styles/base.css`.
- Abnahme: Jeder Eintrag in `out/sitemap.xml` hat `lastmod`. Bei 1280 px steht auf `/grundlagen/kompatibilitaet/pcie-lanes/` keine Kachel allein in einer Zeile. In der Tabelle „Einsatz“ des Prozessor-Artikels ist bei 390 px kein Wort getrennt.
- Wirkung gering, Aufwand S.

---

## Stufe 3: Später

### C01 Eigene Messwerte

- Problem: Alle Zahlen stammen aus zweiter Hand (B08). Das begrenzt die Glaubwürdigkeit bei Kaufberatung dauerhaft.
- Ergebnis: Ein kleines, wiederholbares Messprogramm an einem eigenen Testsystem. Start mit drei Reihen, die kein großes Labor brauchen: Temperatur und Lautstärke von fünf verbreiteten Kühlern, Wirkung von Gitterfront gegen geschlossene Front im selben Gehäuse, Wirkung von Undervolting auf Verbrauch und Bildrate an einer Karte. Methode, Geräte und Rohdaten stehen offen unter `daten/messungen/`. Braucht Hardware und Zeit des Betreibers.
- Dateien: `daten/messungen/` (neu), `src/data/messungen.ts` (neu), betroffene Artikel.
- Abnahme: Drei Artikel zeigen ein Diagramm mit dem Vermerk „eigene Messung“ und einem Link zur Methode.
- Wirkung hoch, Aufwand L.

### C02 Quiz und Suchbild ausbauen

- Problem: 17 Fragen, 3 Runden Suchbild (B12).
- Ergebnis: Ein Vorrat von mindestens 60 Fragen, je Runde werden fünf zufällig gezogen. Drei weitere Runden im Suchbild: Kühlung, Kabel, Frontpanel.
- Dateien: `src/data/quizzes.ts`, `src/components/Quiz/QuizHub.tsx`, `src/data/suchbild.ts`, `src/components/Tools/SearchPicture.tsx`.
- Abnahme: `/quiz/` zeigt „0/60“. `/suchbild/` zeigt „Runde 1 von 6“.
- Wirkung gering, Aufwand M.

### C03 Glossar mit Suche und mehr Begriffen

- Problem: 48 Begriffe, kein Suchfeld auf der Seite (Teil 1, Abschnitt Werkzeuge).
- Ergebnis: Suchfeld über der Liste, 120 Begriffe, jeder mit Link zum Artikel.
- Dateien: `src/data/glossary.ts`, `app/glossar/page.tsx`.
- Abnahme: Die Startseite nennt mindestens 120 erklärte Begriffe. Die Eingabe „PWM“ filtert die Liste.
- Wirkung gering, Aufwand M.

### C04 Bauanleitung für die Werkbank: Druck und Offline

- Problem: Wer baut, hat das Handy neben dem Gehäuse liegen, oft mit schlechtem Empfang. Die Anleitung braucht Netz und 2,5 MB Skripte (Teil 1, Abschnitte 4 und 6).
- Ergebnis: Eine Druckansicht der 27 Schritte mit den Standbildern aus `public/anleitung` auf vier Seiten. Ein Service Worker, der `/bauanleitung/`, `/fehlercodes/` und `/fehlerfinder/` nach dem ersten Besuch ohne Netz verfügbar macht.
- Dateien: `app/bauanleitung/page.tsx`, `src/styles/global.css` (Druckregeln), `public/sw.js` (neu), `app/layout.tsx`.
- Abnahme: Die Druckvorschau von `/bauanleitung/` hat höchstens fünf Seiten und zeigt jeden Schritt mit Bild. Im Flugmodus lädt `/bauanleitung/` nach einem früheren Besuch.
- Wirkung mittel, Aufwand L.

### C05 Preisreihen mit zwei Quellen je Reihe

- Problem: Die Grafikkartenpreise stammen von einem einzigen Händler, die Speicherpreise aus einer fachfremden Quelle. Die Pflege läuft von Hand (B06).
- Ergebnis: Jede Reihe in `src/data/prices.ts` hat mindestens zwei unabhängige Quellen je Messpunkt, eine davon eine Fachredaktion oder ein Preisvergleich. Die Seite zeigt die Spanne zwischen beiden. Ein monatlicher Lauf erinnert per Issue an die Pflege.
- Dateien: `src/data/prices.ts`, `app/preise/page.tsx`, `src/components/Tools/GpuPriceChart.tsx`, `.github/workflows/preise.yml` (neu).
- Abnahme: Jeder Messpunkt ab Januar 2027 nennt zwei Quellen. `/preise/` zeigt je Reihe eine Spanne.
- Wirkung mittel, Aufwand L.

Ende von Teil 2.
