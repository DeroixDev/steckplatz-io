import type { SceneName } from "@/components/Illustration"

/**
 * Die komplette Themenstruktur. Menü, Footer, Bereichs- und Kategorieseiten,
 * Seitenleiste, Brotkrumen, Suche und Sitemap lesen alle von hier.
 *
 * Neuer Artikel: Eintrag ergänzen, dann `pnpm artikel` ausführen. Das Skript
 * legt fehlende Markdown-Dateien unter public/content an und überschreibt nie
 * vorhandene. Ob ein Artikel als fertig gilt, steht nur im Markdown
 * (`incomplete: true`).
 */
/**
 * `vertiefung` ist eine eigene Artikelart: 1.500 bis 2.500 Wörter für Leser,
 * die nach dem Grundartikel weiter wollen. Jede Vertiefung wird von ihrem
 * Grundartikel aus im Text verlinkt.
 */
export type Level = "einsteiger" | "fortgeschritten" | "profi" | "vertiefung"

export type GuideArticle = {
  slug: string
  title: string
  description: string
  level: Level
  /** Geplante Abschnitte, werden zu den Überschriften des Gerüsts */
  outline: string[]
}

export type GuideCategory = {
  slug: string
  title: string
  description: string
  articles: GuideArticle[]
}

export type SectionKey = "grundlagen" | "kaufen" | "bauen" | "fehler"

export type GuideSection = {
  key: SectionKey
  /** Kurz, für Menü und Brotkrumen */
  label: string
  title: string
  description: string
  intro: string
  categories: GuideCategory[]
}

const a = (
  slug: string,
  title: string,
  description: string,
  level: Level,
  outline: string[]
): GuideArticle => ({ slug, title, description, level, outline })

const E = "einsteiger"
const F = "fortgeschritten"
const P = "profi"
const V = "vertiefung"

export const GUIDE: GuideSection[] = [
  {
    key: "grundlagen",
    label: "Grundlagen",
    title: "PC-Grundlagen",
    description:
      "Was jedes Teil macht, wie die Teile zusammenspielen und was Datenblätter wirklich sagen.",
    intro:
      "Wer versteht, welche Aufgabe ein Bauteil hat und wo es an andere andockt, kauft gezielter, baut entspannter und findet Fehler schneller. Fang beim Einstieg an oder spring direkt zum Bauteil, das dich interessiert.",
    categories: [
      {
        slug: "einstieg",
        title: "Einstieg",
        description: "Der Überblick, bevor es an einzelne Teile geht.",
        articles: [
          a(
            "was-steckt-im-pc",
            "Was steckt in einem PC?",
            "Alle Bauteile eines Desktop-PCs und ihre Aufgabe im Überblick.",
            E,
            [
              "Die acht Hauptbauteile",
              "Was Pflicht ist und was optional",
              "Wo die Teile im Gehäuse sitzen",
            ]
          ),
          a(
            "wie-teile-zusammenarbeiten",
            "So arbeiten die Teile zusammen",
            "Der Weg der Daten von der SSD über RAM und CPU bis zum Bild.",
            E,
            [
              "Vom Doppelklick bis zum Bild",
              "Wer mit wem spricht",
              "Warum das langsamste Glied zählt",
            ]
          ),
          a(
            "selbst-bauen-oder-fertig-kaufen",
            "Selbst bauen oder fertig kaufen?",
            "Kosten, Aufwand, Garantie und Aufrüstbarkeit im ehrlichen Vergleich.",
            E,
            [
              "Was für den Eigenbau spricht",
              "Wann ein Fertig-PC sinnvoller ist",
              "Der Mittelweg: zusammenbauen lassen",
            ]
          ),
          a(
            "datenblaetter-lesen",
            "Datenblätter richtig lesen",
            "Welche Angaben zählen und welche nur Marketing sind.",
            E,
            [
              "Angaben, die wirklich zählen",
              "Typische Marketingzahlen",
              "Ein Datenblatt Zeile für Zeile",
            ]
          ),
          a(
            "typische-anfaengerfehler",
            "Typische Anfängerfehler",
            "Die häufigsten Denkfehler bei Planung, Kauf und Zusammenbau.",
            E,
            [
              "Fehler bei der Planung",
              "Fehler beim Kauf",
              "Fehler beim Zusammenbau",
            ]
          ),
        ],
      },
      {
        slug: "komponenten",
        title: "Komponenten",
        description:
          "Jedes Bauteil einzeln erklärt: Aufgabe, Bauformen, Kennzahlen.",
        articles: [
          a(
            "prozessor",
            "Prozessor (CPU)",
            "Kerne, Takt, Cache und warum mehr davon nicht immer hilft.",
            E,
            [
              "Aufgabe der CPU",
              "Kerne, Threads und Takt",
              "Cache und was er bringt",
              "Integrierte Grafik",
            ]
          ),
          a(
            "grafikkarte",
            "Grafikkarte (GPU)",
            "Was die GPU berechnet und welche Werte ihre Leistung bestimmen.",
            E,
            [
              "Aufgabe der GPU",
              "Speichermenge und Bandbreite",
              "Referenzdesign und Herstellermodelle",
            ]
          ),
          a(
            "mainboard",
            "Mainboard",
            "Die Platine, die alles verbindet, vom Sockel bis zur Anschlussblende.",
            E,
            [
              "Aufbau einer Platine",
              "Chipsatz und Anschlüsse",
              "Spannungsversorgung verstehen",
            ]
          ),
          a(
            "spannungswandler",
            "Spannungswandler auf dem Mainboard",
            "Phasen, Leistungsstufen und Kühlung: was die Angaben zur Stromversorgung der CPU wirklich bedeuten.",
            V,
            [
              "Was ein Spannungswandler tut",
              "Phasen und Leistungsstufen",
              "Zahlen im Datenblatt",
              "Wärme und Kühlung",
              "Wann es darauf ankommt",
            ]
          ),
          a(
            "arbeitsspeicher",
            "Arbeitsspeicher (RAM)",
            "Kapazität, Takt, Latenz und Dual Channel verständlich gemacht.",
            E,
            [
              "Wofür RAM da ist",
              "Kapazität, Takt und Latenz",
              "Warum zwei Riegel besser sind als einer",
            ]
          ),
          a(
            "ssd-und-hdd",
            "SSD und Festplatte",
            "NVMe, SATA und HDD: wo der Unterschied spürbar ist und wo nicht.",
            E,
            [
              "Arten von Speicher",
              "NVMe-Generationen im Alltag",
              "Haltbarkeit und TBW",
            ]
          ),
          a(
            "ssd-im-detail",
            "SSD im Detail",
            "Zellen, Controller, Zwischenspeicher und warum eine SSD beim Kopieren plötzlich langsam wird.",
            V,
            [
              "Wie Flash speichert",
              "Zellarten",
              "Der SLC-Zwischenspeicher",
              "Controller und DRAM",
              "Haltbarkeit",
              "Was Tests messen sollten",
            ]
          ),
          a(
            "netzteil",
            "Netzteil",
            "Leistung, Effizienz und Schutzschaltungen des am meisten unterschätzten Teils.",
            E,
            [
              "Aufgabe des Netzteils",
              "Effizienz und 80 PLUS",
              "Schutzschaltungen",
              "Modular oder fest verkabelt",
            ]
          ),
          a(
            "netzteil-im-detail",
            "Netzteil im Detail",
            "Schutzschaltungen, Lastspitzen, ATX 3.1 und was Tests messen, das die Packung nicht sagt.",
            V,
            [
              "Was im Netzteil passiert",
              "Lastspitzen und ATX 3",
              "Der Stecker 12V-2x6",
              "Schutzschaltungen",
              "Wirkungsgrad richtig lesen",
              "Was ein guter Test misst",
            ]
          ),
          a(
            "gehaeuse",
            "Gehäuse",
            "Größen, Luftführung und worauf es beim Einbau ankommt.",
            E,
            ["Gehäusegrößen", "Airflow", "Platz für Kühler und Grafikkarte"]
          ),
          a(
            "kuehlung",
            "Kühlung",
            "Luft, Wasser und Gehäuselüfter: wie Wärme aus dem PC kommt.",
            E,
            [
              "Der Weg der Wärme",
              "Luftkühler und AiO",
              "Gehäuselüfter und Luftdruck",
            ]
          ),
          a(
            "luefter-im-detail",
            "Lüfter im Detail",
            "Statischer Druck, Fördermenge und Kennlinien: wie Lüfter, Gehäuse und Kühler zusammenspielen.",
            V,
            [
              "Kennlinie des Lüfters",
              "Widerstand des Systems",
              "Drehzahl, Druck und Lärm",
              "Mehrere Lüfter",
              "Steuerung",
              "Was Datenblätter verschweigen",
            ]
          ),
        ],
      },
      {
        slug: "kompatibilitaet",
        title: "Kompatibilität",
        description: "Was zusammenpasst, was nicht und wo du es nachprüfst.",
        articles: [
          a(
            "sockel-und-chipsatz",
            "Sockel und Chipsatz",
            "Welche CPU auf welches Mainboard passt und wann ein BIOS-Update nötig ist.",
            E,
            [
              "Sockel bestimmen",
              "Was der Chipsatz festlegt",
              "CPU-Supportliste prüfen",
            ]
          ),
          a(
            "ram-kompatibilitaet",
            "RAM-Kompatibilität, XMP und EXPO",
            "DDR-Generation, QVL und Speicherprofile ohne Rätselraten.",
            F,
            [
              "DDR4 oder DDR5",
              "QVL richtig nutzen",
              "XMP und EXPO",
              "Vier Riegel als Sonderfall",
            ]
          ),
          a(
            "pcie-lanes",
            "PCIe: Generationen und Lanes",
            "Wann x8 statt x16 egal ist und wann ein Slot andere abschaltet.",
            F,
            [
              "Generation und Lane-Anzahl",
              "CPU-Lanes und Chipsatz-Lanes",
              "Geteilte Anbindung erkennen",
            ]
          ),
          a(
            "formfaktoren-und-masse",
            "Formfaktoren und Einbaumaße",
            "ATX, Micro-ATX, Mini-ITX und die drei Maße, die fast jeder vergisst.",
            E,
            [
              "Mainboard-Formate",
              "Kühlerhöhe, Kartenlänge, Netzteillänge",
              "Radiatorplatz",
            ]
          ),
          a(
            "stecker-und-anschluesse",
            "Stecker und Anschlüsse",
            "Alle internen und externen Stecker mit Zweck und Verwechslungsgefahr.",
            E,
            ["Stromstecker", "Datenstecker", "Frontpanel", "Externe Anschlüsse"]
          ),
        ],
      },
      {
        slug: "leistung",
        title: "Leistung verstehen",
        description:
          "FPS, Frametimes, Flaschenhals und Verbrauch richtig einordnen.",
        articles: [
          a(
            "flaschenhals",
            "Flaschenhals: Mythos und Realität",
            "Warum jeder PC ein Limit hat und wann es dich stören sollte.",
            E,
            [
              "Was Limit bedeutet",
              "CPU-Limit erkennen",
              "GPU-Limit erkennen",
              "Was Online-Rechner taugen",
            ]
          ),
          a(
            "fps-und-frametimes",
            "FPS und Frametimes",
            "Warum 100 FPS ruckeln können und was die 1%-Lows verraten.",
            F,
            [
              "Durchschnitt und Perzentile",
              "Frametimes messen",
              "FPS begrenzen",
            ]
          ),
          a(
            "frametimes-messen",
            "Frametimes selbst messen und auswerten",
            "Werkzeuge, saubere Messläufe und was 1%-Lows wirklich bedeuten.",
            V,
            [
              "Was ein Messprogramm sieht",
              "Werkzeuge",
              "Eine saubere Messung",
              "Kennzahlen richtig lesen",
              "Die Kurve deuten",
              "Zwei Messungen vergleichen",
            ]
          ),
          a(
            "aufloesung-und-upscaling",
            "Auflösung, Upscaling und Frame Generation",
            "Was DLSS, FSR und XeSS tun und was sie kosten.",
            F,
            [
              "Auflösung und GPU-Last",
              "Upscaling",
              "Frame Generation und Latenz",
            ]
          ),
          a(
            "vram",
            "Wie viel VRAM ist genug?",
            "Woran du zu wenig Grafikspeicher erkennst.",
            E,
            [
              "Was im VRAM liegt",
              "Symptome bei zu wenig VRAM",
              "Bedarf nach Auflösung",
            ]
          ),
          a(
            "tdp-und-verbrauch",
            "TDP, Leistungsaufnahme und Stromkosten",
            "Was TDP, PPT und TGP bedeuten und was der PC im Jahr kostet.",
            F,
            ["TDP ist kein Verbrauch", "Lastspitzen", "Stromkosten berechnen"]
          ),
          a(
            "benchmarks-lesen",
            "Benchmarks richtig lesen",
            "Testaufbau, Szene und Einstellungen verstehen statt Balken vergleichen.",
            F,
            [
              "Testsystem und Limit",
              "Synthetisch und praxisnah",
              "Mehrere Quellen abgleichen",
            ]
          ),
        ],
      },
    ],
  },
  {
    key: "kaufen",
    label: "Kaufen",
    title: "Richtig kaufen",
    description:
      "Budget planen, passende Teile wählen und nicht auf Lockangebote hereinfallen.",
    intro:
      "Der beste PC ist nicht der teuerste, sondern der, bei dem das Geld dort landet, wo du es merkst. Hier planst du vom Einsatzzweck rückwärts und prüfst jeden Preis, bevor du bestellst.",
    categories: [
      {
        slug: "planung",
        title: "Planung und Budget",
        description: "Erst der Zweck, dann das Budget, dann die Teile.",
        articles: [
          a(
            "bedarf-klaeren",
            "Bedarf klären",
            "Die Fragen, die vor jeder Einkaufsliste stehen.",
            E,
            [
              "Wofür nutzt du den PC?",
              "Monitor und Auflösung zuerst",
              "Was du schon hast",
            ]
          ),
          a(
            "budget-aufteilen",
            "Budget sinnvoll aufteilen",
            "Wie viel Anteil Grafikkarte, CPU und Rest je nach Zweck bekommen.",
            E,
            [
              "Aufteilung nach Einsatzzweck",
              "Wo Sparen nicht schadet",
              "Wo Sparen teuer wird",
            ]
          ),
          a(
            "teileliste-erstellen",
            "Teileliste erstellen und prüfen",
            "Von der leeren Liste zur geprüften Konfiguration.",
            E,
            [
              "Reihenfolge der Auswahl",
              "Kompatibilität gegenprüfen",
              "Liste gegenlesen lassen",
            ]
          ),
          a(
            "aufruestbar-planen",
            "Aufrüstbar planen",
            "Welche Reserven sich lohnen und welche verschenktes Geld sind.",
            F,
            ["Sockel mit Zukunft", "Netzteilreserve", "Freie Steckplätze"]
          ),
          a(
            "windows-lizenz",
            "Windows-Lizenz",
            "Welche Lizenz du brauchst, was Billig-Keys riskieren und wie der Umzug klappt.",
            E,
            ["Home oder Pro", "Lizenz mitnehmen", "Billige Keys"]
          ),
          a(
            "lokale-ki",
            "PC für lokale KI",
            "Sprachmodelle auf dem eigenen Rechner: warum der Grafikspeicher alles entscheidet.",
            F,
            [
              "Was ein Modell im Speicher braucht",
              "Grafikspeicher zuerst",
              "Was der Rest beiträgt",
            ]
          ),
          a(
            "streaming",
            "PC zum Streamen",
            "Spielen und senden auf einem Rechner: Encoder, Bitrate und was der PC dafür braucht.",
            F,
            [
              "Wer kodiert das Bild",
              "Bitrate und Upload",
              "Was der PC zusätzlich braucht",
            ]
          ),
        ],
      },
      {
        slug: "kaufberatung",
        title: "Kaufberatung Komponenten",
        description:
          "Für jedes Bauteil: was zählt, was egal ist, was du meiden solltest.",
        articles: [
          a(
            "prozessor-kaufen",
            "Prozessor kaufen",
            "Die passende CPU für Gaming, Arbeit und Mischbetrieb finden.",
            E,
            [
              "Nach Einsatzzweck wählen",
              "Boxed, Tray und WOF",
              "Worauf du verzichten kannst",
            ]
          ),
          a(
            "grafikkarte-kaufen",
            "Grafikkarte kaufen",
            "Leistung, VRAM, Kühler und Preis gegeneinander abwägen.",
            E,
            [
              "Nach Auflösung wählen",
              "FPS pro Euro",
              "Herstellermodelle unterscheiden",
            ]
          ),
          a(
            "mainboard-kaufen",
            "Mainboard kaufen",
            "Genug Anschlüsse, ordentliche Spannungswandler, kein Aufpreis für Deko.",
            E,
            ["Anschlüsse zählen", "Chipsatz wählen", "Teure Extras ohne Nutzen"]
          ),
          a(
            "ram-kaufen",
            "Arbeitsspeicher kaufen",
            "Kapazität, Takt und Timing nach Preis pro Nutzen.",
            E,
            [
              "Wie viel Kapazität?",
              "Der sinnvolle Taktbereich",
              "Kits statt Einzelriegel",
            ]
          ),
          a(
            "ssd-kaufen",
            "SSD kaufen",
            "Controller, Cache und TBW statt nur MB/s auf der Packung.",
            E,
            [
              "Welche Generation?",
              "DRAM-Cache und Zelltyp",
              "Kapazität und Preis pro TB",
            ]
          ),
          a(
            "netzteil-kaufen",
            "Netzteil kaufen",
            "Die richtige Wattzahl und Qualität ohne Angstzuschlag.",
            E,
            ["Wattzahl bestimmen", "Qualität erkennen", "Die passenden Stecker"]
          ),
          a(
            "gehaeuse-kaufen",
            "Gehäuse kaufen",
            "Airflow, Platz und Verarbeitung vor Optik.",
            E,
            [
              "Maße abgleichen",
              "Frontgitter und Lüfter",
              "Details, die beim Bauen helfen",
            ]
          ),
          a(
            "kuehler-kaufen",
            "CPU-Kühler kaufen",
            "Wann ein günstiger Turmkühler reicht und wann eine AiO Sinn ergibt.",
            E,
            ["Kühlleistung nach CPU", "Luft oder AiO", "Höhe und RAM-Freiheit"]
          ),
          a(
            "monitor-kaufen",
            "Monitor kaufen",
            "Panel, Auflösung, Hertz und Sync passend zum PC.",
            E,
            ["Auflösung und Größe", "Paneltypen", "Bildrate und Sync"]
          ),
          a(
            "luefter-kaufen",
            "Gehäuselüfter kaufen",
            "Größe, Anschluss und Bauart: welche Lüfter wohin gehören.",
            E,
            [
              "Druck oder Durchsatz",
              "Anschluss und Steuerung",
              "Wie viele und wohin",
            ]
          ),
          a(
            "tastatur-maus-headset",
            "Tastatur, Maus und Headset",
            "Worauf es bei Eingabegeräten ankommt und welche Zahlen nur Werbung sind.",
            E,
            ["Tastatur", "Maus", "Headset und Mikrofon"]
          ),
          a(
            "wlan-und-netzwerk",
            "WLAN und Netzwerk",
            "Wi-Fi 7, 2,5-Gbit-LAN und wann das Kabel gewinnt.",
            E,
            ["Kabel oder Funk", "WLAN-Standards", "Schnelles LAN"]
          ),
        ],
      },
      {
        slug: "preise-und-deals",
        title: "Preise und Deals",
        description:
          "Preisverläufe lesen, Lockangebote erkennen, Rechte kennen.",
        articles: [
          a(
            "richtiger-kaufzeitpunkt",
            "Der richtige Kaufzeitpunkt",
            "Wann Warten Geld spart und wann es nur Nerven kostet.",
            E,
            [
              "Typische Preiszyklen",
              "Vor und nach Neuvorstellungen",
              "Kaufen trotz hoher Preise",
            ]
          ),
          a(
            "preisvergleich-nutzen",
            "Preisvergleiche richtig nutzen",
            "Filter, Preisalarm und Preisverlauf als Werkzeug.",
            E,
            [
              "Filter richtig setzen",
              "Preisverlauf lesen",
              "Versand und Verfügbarkeit",
            ]
          ),
          a(
            "deals-erkennen",
            "Echte Deals und falsche Rabatte",
            "Streichpreise prüfen und Aktionsdruck ignorieren.",
            E,
            [
              "Streichpreis gegenprüfen",
              "Auslaufmodelle",
              "Bundles auseinanderrechnen",
            ]
          ),
          a(
            "gebraucht-kaufen",
            "Gebraucht kaufen",
            "Welche Teile sich gebraucht lohnen und wie du sie prüfst.",
            F,
            [
              "Was sich gebraucht lohnt",
              "Was du neu kaufen solltest",
              "Prüfung vor Ort",
              "Betrug erkennen",
            ]
          ),
          a(
            "gebrauchte-grafikkarte-pruefen",
            "Gebrauchte Grafikkarte prüfen",
            "Die Prüfliste für Abholung, Versand und die ersten Tage danach.",
            E,
            ["Vor dem Treffen", "Prüfung vor Ort", "Nach dem Kauf"]
          ),
          a(
            "garantie-und-widerruf",
            "Garantie, Gewährleistung und Widerruf",
            "Welche Rechte du beim Hardwarekauf hast und wie du sie nutzt.",
            E,
            [
              "Gewährleistung und Garantie",
              "Widerruf bei Onlinekauf",
              "Reklamation sauber melden",
            ]
          ),
        ],
      },
      {
        slug: "beispiel-builds",
        title: "Beispiel-Builds",
        description:
          "Fertige Konfigurationen nach Zweck, jede Entscheidung begründet.",
        articles: [
          a(
            "office-und-alltag",
            "Build: Office und Alltag",
            "Leise, sparsam und ohne eigene Grafikkarte.",
            E,
            [
              "Anforderungen",
              "Teileliste und Begründung",
              "Sinnvolle Erweiterungen",
            ]
          ),
          a(
            "gaming-full-hd",
            "Build: Gaming in Full HD",
            "Der günstige Einstieg ins flüssige Spielen.",
            E,
            [
              "Anforderungen",
              "Teileliste und Begründung",
              "Sinnvolle Erweiterungen",
            ]
          ),
          a(
            "gaming-wqhd",
            "Build: Gaming in WQHD",
            "Der Punkt mit dem besten Verhältnis aus Bild und Preis.",
            E,
            [
              "Anforderungen",
              "Teileliste und Begründung",
              "Sinnvolle Erweiterungen",
            ]
          ),
          a(
            "gaming-4k",
            "Build: Gaming in 4K",
            "Viel GPU, vernünftiger Rest.",
            F,
            [
              "Anforderungen",
              "Teileliste und Begründung",
              "Sinnvolle Erweiterungen",
            ]
          ),
          a(
            "kreativ-und-arbeit",
            "Build: Kreativ-Workstation",
            "Für Videoschnitt, 3D, Foto und Softwareentwicklung.",
            F,
            [
              "Anforderungen",
              "Teileliste und Begründung",
              "Sinnvolle Erweiterungen",
            ]
          ),
          a(
            "mini-itx",
            "Build: Mini-ITX",
            "Viel Leistung auf wenig Platz und der Preis dafür.",
            P,
            [
              "Anforderungen",
              "Teileliste und Begründung",
              "Besonderheiten beim Einbau",
            ]
          ),
        ],
      },
    ],
  },
  {
    key: "bauen",
    label: "Bauen",
    title: "PC selbst bauen",
    description:
      "Von der Vorbereitung über jeden Handgriff bis zum stabil laufenden System.",
    intro:
      "Ein PC besteht aus wenigen Teilen, die fast alle nur in eine Richtung passen. Plane für den ersten Bau einen ruhigen Nachmittag ein und geh die Schritte der Reihe nach durch.",
    categories: [
      {
        slug: "vorbereitung",
        title: "Vorbereitung",
        description:
          "Werkzeug, Arbeitsplatz und ein prüfender Blick auf die Teile.",
        articles: [
          a(
            "werkzeug",
            "Welches Werkzeug du brauchst",
            "Ein guter Schraubendreher und ein paar Kleinigkeiten reichen.",
            E,
            ["Das Minimum", "Nützliche Extras", "Was du nicht brauchst"]
          ),
          a(
            "arbeitsplatz-und-esd",
            "Arbeitsplatz und Schutz vor Entladung",
            "Wie du statische Aufladung ohne Hysterie in den Griff bekommst.",
            E,
            [
              "Der richtige Untergrund",
              "Erden im Alltag",
              "Teile richtig anfassen",
            ]
          ),
          a(
            "teile-pruefen",
            "Teile auspacken und prüfen",
            "Vollständigkeit, Schäden und Seriennummern vor dem Einbau.",
            E,
            [
              "Lieferung abgleichen",
              "Sichtprüfung",
              "Belege und Seriennummern sichern",
            ]
          ),
          a(
            "bauplan",
            "Bauplan und Reihenfolge",
            "Alle Schritte auf einer Seite, inklusive Zeitplan.",
            E,
            ["Reihenfolge im Überblick", "Zeitplan", "Haltepunkte zum Testen"]
          ),
        ],
      },
      {
        slug: "zusammenbau",
        title: "Zusammenbau",
        description:
          "Schritt für Schritt vom nackten Board zum fertigen Rechner.",
        articles: [
          a(
            "cpu-einsetzen",
            "CPU einsetzen",
            "Ausrichten, einlegen, verriegeln, ganz ohne Kraft.",
            E,
            ["Sockel öffnen", "Markierung ausrichten", "Verriegeln"]
          ),
          a(
            "ram-einbauen",
            "RAM einbauen",
            "Die richtigen Slots und das Klicken, auf das du wartest.",
            E,
            ["Die richtigen Slots", "Einsetzen", "Sitz prüfen"]
          ),
          a(
            "m2-ssd-einbauen",
            "M.2-SSD einbauen",
            "Kühlkörper, Schutzfolie und die winzige Schraube.",
            E,
            [
              "Den richtigen Slot wählen",
              "Einsetzen und befestigen",
              "Kühlkörper und Folie",
            ]
          ),
          a(
            "cpu-kuehler-montieren",
            "CPU-Kühler und Wärmeleitpaste",
            "Halterung, Paste und gleichmäßiger Anpressdruck.",
            E,
            [
              "Halterung montieren",
              "Wärmeleitpaste auftragen",
              "Über Kreuz festziehen",
              "Lüfter anschließen",
            ]
          ),
          a(
            "test-ausserhalb",
            "Testlauf außerhalb des Gehäuses",
            "Fehler finden, bevor alles verschraubt ist.",
            F,
            [
              "Warum sich der Test lohnt",
              "Aufbau auf dem Karton",
              "Ohne Taster einschalten",
            ]
          ),
          a(
            "gehaeuse-vorbereiten",
            "Gehäuse vorbereiten",
            "Abstandshalter, Anschlussblende und Lüfterposition.",
            E,
            [
              "Seitenteile und Laufwerkskäfige",
              "Abstandshalter setzen",
              "Lüfter ausrichten",
            ]
          ),
          a(
            "mainboard-einbauen",
            "Mainboard einbauen",
            "Absetzen, ausrichten, handfest verschrauben.",
            E,
            ["Einsetzen", "Verschrauben", "Sitz der Anschlussblende"]
          ),
          a(
            "netzteil-einbauen",
            "Netzteil einbauen und verkabeln",
            "Ausrichtung des Lüfters und alle Stromstecker.",
            E,
            ["Einbaurichtung", "Mainboard und CPU", "Grafikkarte"]
          ),
          a(
            "frontpanel-anschliessen",
            "Frontpanel anschließen",
            "Power, Reset, LEDs, USB und Audio ohne Handbuchfrust.",
            E,
            ["Pinbelegung lesen", "Plus und Minus", "USB und Audio"]
          ),
          a(
            "grafikkarte-einbauen",
            "Grafikkarte einbauen",
            "Slotblenden, Einrasten und der sichere Sitz des Stromsteckers.",
            E,
            [
              "Blenden entfernen",
              "Einsetzen und verschrauben",
              "Stromstecker vollständig einstecken",
            ]
          ),
          a(
            "kabelmanagement",
            "Kabelmanagement",
            "Ordnung für Luftstrom und spätere Wartung.",
            E,
            ["Kabelwege planen", "Hinter dem Tray", "Was optisch reicht"]
          ),
        ],
      },
      {
        slug: "erster-start",
        title: "Erster Start",
        description: "BIOS, Betriebssystem, Treiber und Stabilitätstest.",
        articles: [
          a(
            "erstes-einschalten",
            "Das erste Einschalten",
            "Checkliste vor dem Knopfdruck und was danach normal ist.",
            E,
            ["Checkliste", "Was normal ist", "Memory Training abwarten"]
          ),
          a(
            "bios-grundeinstellungen",
            "BIOS-Grundeinstellungen",
            "Die wenigen Optionen, die du wirklich anfassen solltest.",
            E,
            [
              "Ins BIOS kommen",
              "Speicherprofil aktivieren",
              "Secure Boot und TPM",
              "Lüfter und Boot-Reihenfolge",
            ]
          ),
          a(
            "bios-update",
            "BIOS aktualisieren",
            "Wann ein Update sinnvoll ist und wie es sicher läuft.",
            F,
            ["Wann aktualisieren?", "Update per USB", "BIOS Flashback"]
          ),
          a(
            "windows-installieren",
            "Windows installieren",
            "Vom USB-Stick bis zum ersten Desktop.",
            E,
            ["Stick erstellen", "Installation", "Erste Einstellungen"]
          ),
          a(
            "linux-installieren",
            "Linux installieren",
            "Distribution wählen, installieren, Grafiktreiber einrichten.",
            F,
            ["Distribution wählen", "Installation", "Grafiktreiber"]
          ),
          a(
            "treiber-und-updates",
            "Treiber und Updates",
            "Welche Treiber nötig sind und woher du sie bekommst.",
            E,
            [
              "Reihenfolge",
              "Offizielle Quellen",
              "Finger weg von Treiber-Tools",
            ]
          ),
          a(
            "stabilitaetstest",
            "Stabilität und Temperaturen testen",
            "Last erzeugen, Werte lesen, Probleme früh finden.",
            F,
            [
              "Welche Tests sinnvoll sind",
              "Werte beobachten",
              "Ergebnisse einordnen",
            ]
          ),
        ],
      },
      {
        slug: "optimieren",
        title: "Optimieren und Pflegen",
        description: "Leiser, kühler, sparsamer und später mal schneller.",
        articles: [
          a(
            "luefterkurven",
            "Lüfterkurven einstellen",
            "Leise im Alltag, kühl unter Last.",
            E,
            ["PWM und DC", "Eine Kurve bauen", "Hysterese gegen Aufheulen"]
          ),
          a(
            "eigene-wasserkuehlung",
            "Eigene Wasserkühlung",
            "Aufbau, Risiken und Wartung eines selbst gebauten Wasserkreislaufs.",
            V,
            [
              "Was ein Kreislauf braucht",
              "Materialien und Kühlmittel",
              "Planung",
              "Befüllen und Dichtigkeitstest",
              "Wartung",
              "Lohnt es sich",
            ]
          ),
          a(
            "undervolting",
            "Undervolting",
            "Weniger Spannung, weniger Wärme, fast gleiche Leistung.",
            F,
            [
              "Warum es funktioniert",
              "GPU undervolten",
              "CPU undervolten",
              "Stabilität prüfen",
            ]
          ),
          a(
            "curve-optimizer",
            "Curve Optimizer je Kern",
            "Die Spannungskurve von Ryzen-Prozessoren gezielt absenken und Instabilität bei wenig Last richtig deuten.",
            V,
            [
              "Was die Kurve ist",
              "Was Curve Optimizer verändert",
              "Vorbereitung",
              "Schritt für Schritt",
              "Instabilität bei wenig Last",
              "Wann es sich lohnt",
            ]
          ),
          a(
            "uebertakten",
            "Übertakten",
            "Was heute noch drin ist und welche Risiken bleiben.",
            P,
            ["Lohnt es sich noch?", "RAM, GPU und CPU", "Risiken und Garantie"]
          ),
          a(
            "speicher-timings",
            "Speicher-Timings von Hand einstellen und prüfen",
            "Was die Zahlen bedeuten, in welcher Reihenfolge du vorgehst und wie du Stabilität wirklich nachweist.",
            V,
            [
              "Was Timings sind",
              "Takt gegen Latenz",
              "Bevor du anfängst",
              "Schritt für Schritt",
              "Stabilität nachweisen",
              "Wann du aufhören solltest",
            ]
          ),
          a(
            "reinigen-und-warten",
            "PC reinigen und warten",
            "Staub, Filter und Wärmeleitpaste im Jahresrhythmus.",
            E,
            ["Wartungsplan", "Sicher reinigen", "Paste erneuern"]
          ),
          a(
            "aufruesten",
            "Aufrüsten statt neu kaufen",
            "Welches Teil den größten Sprung bringt.",
            E,
            [
              "Engpass finden",
              "Reihenfolge der Upgrades",
              "Wann ein Neubau sinnvoller ist",
            ]
          ),
        ],
      },
    ],
  },
  {
    key: "fehler",
    label: "Fehler beheben",
    title: "Fehler finden und beheben",
    description:
      "Vom Symptom zur Ursache: systematisch eingrenzen statt Teile auf Verdacht tauschen.",
    intro:
      "Fast jeder Fehler lässt sich eingrenzen, wenn du immer nur eine Sache veränderst und das Ergebnis notierst. Starte mit dem Fehlerfinder oder such dir direkt dein Symptom.",
    categories: [
      {
        slug: "diagnose",
        title: "Diagnose-Methoden",
        description: "Das Handwerkszeug, um Ursachen sauber einzugrenzen.",
        articles: [
          a(
            "systematisch-vorgehen",
            "Systematisch vorgehen",
            "Beobachten, eingrenzen, testen, notieren.",
            E,
            [
              "Symptom genau beschreiben",
              "Immer nur eine Änderung",
              "Protokoll führen",
            ]
          ),
          a(
            "minimalsystem",
            "Minimalsystem aufbauen",
            "Mit so wenig Teilen wie möglich den Schuldigen finden.",
            F,
            [
              "Was bleibt drin",
              "Schrittweise erweitern",
              "Kreuztest mit anderen Teilen",
            ]
          ),
          a(
            "debug-leds-und-pieptoene",
            "Debug-LEDs, Codes und Pieptöne",
            "Was dir das Mainboard vor dem ersten Bild sagt.",
            E,
            ["Die vier Status-LEDs", "Zweistellige Codes", "Pieptöne"]
          ),
          a(
            "protokolle-auswerten",
            "Protokolle auswerten",
            "Ereignisanzeige, WHEA-Fehler und Absturzabbilder lesen.",
            F,
            ["Ereignisanzeige", "WHEA-Meldungen", "Minidumps lesen"]
          ),
          a(
            "diagnose-tools",
            "Diagnose-Tools",
            "Bewährte Programme für RAM, SSD, Temperatur und Last.",
            E,
            ["Werte auslesen", "RAM testen", "SSD prüfen", "Last erzeugen"]
          ),
        ],
      },
      {
        slug: "startprobleme",
        title: "Startprobleme",
        description:
          "Der PC geht nicht an, zeigt kein Bild oder hängt beim Start.",
        articles: [
          a(
            "pc-geht-nicht-an",
            "PC geht nicht an",
            "Keine LED, kein Lüfter, kein Geräusch.",
            E,
            [
              "Strom bis zum Netzteil",
              "Taster und Frontpanel",
              "Netzteil prüfen",
              "Kurzschluss suchen",
            ]
          ),
          a(
            "kein-bild",
            "PC läuft, aber kein Bild",
            "Lüfter drehen, Monitor bleibt schwarz.",
            E,
            [
              "Das richtige Monitorkabel am richtigen Anschluss",
              "RAM neu einsetzen",
              "Grafikkarte eingrenzen",
              "BIOS zurücksetzen",
            ]
          ),
          a(
            "bootschleife",
            "Bootschleife",
            "Der PC startet immer wieder neu.",
            F,
            [
              "Vor oder nach dem BIOS?",
              "Speicherprofil abschalten",
              "Windows reparieren",
            ]
          ),
          a(
            "laufwerk-nicht-erkannt",
            "SSD wird nicht erkannt",
            "Im BIOS oder in Windows fehlt das Laufwerk.",
            E,
            [
              "Im BIOS sichtbar?",
              "Geteilte Anschlüsse",
              "Datenträger initialisieren",
            ]
          ),
          a(
            "ram-nicht-vollstaendig",
            "RAM wird nicht vollständig erkannt",
            "Es fehlt die Hälfte oder der Takt stimmt nicht.",
            E,
            ["Sitz und Slots", "Riegel einzeln testen", "Takt prüfen"]
          ),
        ],
      },
      {
        slug: "abstuerze",
        title: "Abstürze und Instabilität",
        description: "Bluescreens, Einfrieren und Neustarts unter Last.",
        articles: [
          a(
            "bluescreen",
            "Bluescreen verstehen",
            "Stoppcodes einordnen und die Ursache eingrenzen.",
            E,
            ["Stoppcode notieren", "Häufige Codes", "Hardware oder Treiber?"]
          ),
          a("freeze", "PC friert ein", "Alles steht, nur der Reset hilft.", F, [
            "Art des Einfrierens",
            "Laufwerk als Ursache",
            "Speicher und Spannung",
          ]),
          a(
            "absturz-unter-last",
            "Abstürze unter Last",
            "Der PC geht beim Spielen oder Rendern aus.",
            F,
            [
              "Temperatur oder Strom?",
              "Netzteil und Lastspitzen",
              "Gezielt Last erzeugen",
            ]
          ),
          a(
            "grafikfehler",
            "Grafikfehler und Artefakte",
            "Streifen, Punkte, Flackern oder Treiberabstürze.",
            F,
            [
              "Kabel und Monitor ausschließen",
              "Treiber sauber neu installieren",
              "Grafikspeicher testen",
            ]
          ),
          a(
            "spiele-stuerzen-ab",
            "Spiele stürzen ab",
            "Nur ein Spiel oder alle? Davon hängt alles ab.",
            E,
            [
              "Einzelfall oder Muster",
              "Dateien prüfen",
              "Overlays und Übertaktung",
            ]
          ),
        ],
      },
      {
        slug: "leistung-und-temperatur",
        title: "Leistung, Hitze, Lärm",
        description: "Der PC läuft, aber zu langsam, zu heiß oder zu laut.",
        articles: [
          a(
            "pc-zu-heiss",
            "PC wird zu heiß",
            "Welche Temperaturen normal sind und was hilft.",
            E,
            [
              "Normale Werte",
              "CPU zu heiß",
              "Grafikkarte zu heiß",
              "Gehäuse als Ursache",
            ]
          ),
          a(
            "pc-zu-laut",
            "PC ist zu laut",
            "Geräuschquelle finden: Lüfter, Pumpe, Spulen.",
            E,
            ["Quelle finden", "Lüfter zähmen", "Spulenfiepen"]
          ),
          a(
            "ruckler",
            "Ruckler trotz hoher FPS",
            "Frametimes, Hintergrundlast und VRAM als übliche Verdächtige.",
            F,
            ["Frametimes messen", "Shader und Nachladen", "Hintergrundprozesse"]
          ),
          a(
            "weniger-leistung-als-erwartet",
            "Weniger Leistung als erwartet",
            "Speicherprofil, Anbindung und Energieplan prüfen.",
            F,
            [
              "Vergleichswert finden",
              "Speicherprofil und Dual Channel",
              "PCIe-Anbindung und Drosselung",
            ]
          ),
        ],
      },
      {
        slug: "anschluesse-und-netzwerk",
        title: "Anschlüsse und Netzwerk",
        description: "Ton, USB, Monitor, WLAN und LAN.",
        articles: [
          a(
            "kein-ton",
            "Kein Ton",
            "Ausgabegerät, Treiber oder Frontanschluss.",
            E,
            ["Ausgabegerät", "Treiber", "Frontanschluss"]
          ),
          a(
            "usb-probleme",
            "USB-Geräte fallen aus",
            "Trennungen, zu wenig Strom, falscher Port.",
            E,
            [
              "Port und Kabel wechseln",
              "Energiesparen abschalten",
              "Zu viele Verbraucher",
            ]
          ),
          a(
            "monitor-hertz",
            "Monitor läuft nur mit 60 Hz",
            "Kabel, Anschluss und Windows-Einstellung.",
            E,
            [
              "Einstellung in Windows",
              "Kabel und Standard",
              "Adapter vermeiden",
            ]
          ),
          a(
            "wlan-und-lan",
            "WLAN oder LAN langsam",
            "Antennen, Treiber, Kabelkategorie und Router.",
            E,
            [
              "Antennen angeschlossen?",
              "Kabel und Aushandlung",
              "Treiber und Router",
            ]
          ),
        ],
      },
      {
        slug: "reparatur",
        title: "Reparatur und Reklamation",
        description: "Retten, tauschen oder einschicken.",
        articles: [
          a(
            "rma",
            "Defektes Teil reklamieren (RMA)",
            "Fehler belegen, Händler oder Hersteller, sicher verpacken.",
            E,
            [
              "Fehler dokumentieren",
              "Händler oder Hersteller?",
              "Sicher verpacken",
            ]
          ),
          a(
            "verbogene-pins",
            "Verbogene Pins",
            "Was sich retten lässt und wann du aufhören solltest.",
            P,
            ["Schaden einschätzen", "Pins richten", "Wann Schluss ist"]
          ),
          a(
            "misslungenes-bios-update",
            "BIOS-Update fehlgeschlagen",
            "Flashback, zweites BIOS und externe Programmierung.",
            P,
            ["Flashback", "Dual-BIOS", "Externer Programmer"]
          ),
          a(
            "daten-retten",
            "Daten retten",
            "Erst sichern, dann reparieren.",
            F,
            [
              "Nicht weiter schreiben",
              "Abbild erstellen",
              "Wann ein Profi ran muss",
            ]
          ),
        ],
      },
    ],
  },
]

export type FlatArticle = GuideArticle & {
  href: string
  scene: SceneName
  section: GuideSection
  category: GuideCategory
}

/**
 * Banner heißen nach Bereich und Artikel, Kategorien nach `thema-…`. Ob jedes
 * existiert, prüft `pnpm illustrationen`.
 */
export const articleScene = (section: SectionKey, slug: string) =>
  `${section}-${slug}` as SceneName
export const categoryScene = (slug: string) => `thema-${slug}` as SceneName

export const categoryHref = (section: SectionKey, category: string) =>
  `/${section}/${category}/`

export const ARTICLES: FlatArticle[] = GUIDE.flatMap((section) =>
  section.categories.flatMap((category) =>
    category.articles.map((article) => ({
      ...article,
      scene: articleScene(section.key, article.slug),
      href: `${categoryHref(section.key, category.slug)}${article.slug}/`,
      section,
      category,
    }))
  )
)

export const getSection = (key: string) =>
  GUIDE.find((section) => section.key === key)

export const getCategory = (sectionKey: string, slug: string) =>
  getSection(sectionKey)?.categories.find((category) => category.slug === slug)

export const getArticle = (href: string) =>
  ARTICLES.find((article) => article.href === href)

export const LEVEL_LABEL: Record<Level, string> = {
  einsteiger: "Einsteiger",
  fortgeschritten: "Fortgeschritten",
  profi: "Profi",
  vertiefung: "Vertiefung",
}

export const LEVEL_STATUS = {
  einsteiger: "tag-green",
  fortgeschritten: "tag-yellow",
  profi: "tag-red",
  vertiefung: "primary",
} as const
