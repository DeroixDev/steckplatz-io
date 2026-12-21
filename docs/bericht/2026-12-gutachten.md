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
