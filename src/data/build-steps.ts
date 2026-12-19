import type { SceneName } from "@/components/Illustration"

/**
 * Die bebilderte Bauanleitung. `legend` gehört zu den Nummern im Bild, die
 * Reihenfolge entspricht also den Markierungen der Szene in
 * src/illustrations/scenes.ts.
 */
export type BuildStep = {
  id: string
  scene: SceneName
  title: string
  /** Blickwinkel, erscheint als kleine Marke am Bild */
  view: string
  text: string
  legend: string[]
  tip?: string
  warning?: string
  /** Artikel mit allen Details */
  href?: string
}

export type BuildPhase = {
  id: string
  title: string
  description: string
  steps: BuildStep[]
}

const Z = "/bauen/zusammenbau"

export const BUILD_PHASES: BuildPhase[] = [
  {
    id: "vorbereiten",
    title: "Vorbereiten",
    description:
      "Alles auspacken, prüfen und griffbereit hinlegen. Danach geht es ohne Unterbrechung weiter.",
    steps: [
      {
        id: "teile",
        scene: "bau-teile",
        title: "Alle Teile bereitlegen",
        view: "Überblick",
        text: "Leg alle Teile aus und vergleiche sie mit deiner Bestellung. Wirf noch keine Verpackung weg, du brauchst sie im Garantiefall und gleich als Unterlage.",
        legend: [
          "Gehäuse",
          "Mainboard",
          "Prozessor (CPU)",
          "CPU-Kühler",
          "Arbeitsspeicher (RAM)",
          "M.2-SSD",
          "Grafikkarte",
          "Netzteil",
          "Kreuzschlitz-Schraubendreher (PH2)",
        ],
        tip: "Ein Schraubendreher mit magnetischer Spitze erspart dir das Angeln nach Schrauben im Gehäuse.",
        href: "/bauen/vorbereitung/teile-pruefen/",
      },
      {
        id: "board-auf-karton",
        scene: "bau-board-auf-karton",
        title: "Mainboard auf den Karton legen",
        view: "Schräg von oben",
        text: "Die ersten Bauteile setzt du außerhalb des Gehäuses ein, da hast du Platz und Licht. Der Mainboard-Karton ist dafür die ideale, nicht leitende Unterlage.",
        legend: [
          "Seite mit den externen Anschlüssen, zeigt später zur Gehäuserückwand",
          "RAM-Steckplätze",
          "Karton als Arbeitsfläche",
        ],
        warning:
          "Fass vorher kurz ein geerdetes Metallteil an, etwa einen unlackierten Heizkörper, und halte Platinen nur am Rand.",
        href: "/bauen/vorbereitung/arbeitsplatz-und-esd/",
      },
    ],
  },
  {
    id: "board-bestuecken",
    title: "Mainboard bestücken",
    description:
      "CPU, RAM, SSD und Kühler kommen aufs Board, solange es noch frei zugänglich ist.",
    steps: [
      {
        id: "sockel-oeffnen",
        scene: "bau-sockel-oeffnen",
        title: "CPU-Sockel öffnen",
        view: "Nahaufnahme Sockel",
        text: "Drück den Hebel leicht nach unten und zur Seite, dann schwenkst du ihn ganz nach oben. Jetzt lässt sich der Metallrahmen aufklappen.",
        legend: ["Sockelhebel", "Halterahmen", "Kontaktfeld, niemals berühren"],
        warning:
          "Die Kontakte im Sockel sind haarfein. Ein verbogener Kontakt kann das Board unbrauchbar machen.",
        href: `${Z}/cpu-einsetzen/`,
      },
      {
        id: "cpu-einsetzen",
        scene: "bau-cpu-einsetzen",
        title: "CPU einlegen",
        view: "Von vorne oben",
        text: "Auf der CPU und am Sockel gibt es je eine kleine Dreiecksmarkierung. Bring beide zur Deckung und lass die CPU senkrecht in den Sockel sinken. Sie liegt von selbst richtig, ganz ohne Druck.",
        legend: ["Dreieck auf der CPU", "Dreieck am Sockel"],
        warning:
          "Wenn die CPU nicht plan liegt, nimm sie wieder heraus und prüf die Ausrichtung. Niemals nachdrücken.",
        href: `${Z}/cpu-einsetzen/`,
      },
      {
        id: "sockel-schliessen",
        scene: "bau-sockel-schliessen",
        title: "Sockel verriegeln",
        view: "Von rechts",
        text: "Klapp den Rahmen über die CPU und führ den Hebel zurück, bis er unter der Haltenase einrastet. Der Widerstand dabei ist spürbar und normal. Eine Plastikabdeckung springt dabei meist von selbst ab.",
        legend: ["Hebel unter der Haltenase", "Rahmen liegt rundum auf"],
        tip: "Heb die Plastikabdeckung auf. Manche Händler verlangen sie bei einer Reklamation.",
        href: `${Z}/cpu-einsetzen/`,
      },
      {
        id: "ram-slots",
        scene: "bau-ram-slots",
        title: "Die richtigen RAM-Slots finden",
        view: "Draufsicht",
        text: "Bei zwei Riegeln nimmst du fast immer den zweiten und den vierten Slot, gezählt von der CPU aus. Nur so laufen beide im Dual-Channel-Modus. Das Handbuch zeigt die Belegung für dein Board.",
        legend: [
          "Slot 2 (A2): erster Riegel",
          "Slot 4 (B2): zweiter Riegel",
          "Halteklammern nach außen öffnen",
        ],
        href: `${Z}/ram-einbauen/`,
      },
      {
        id: "ram-einbauen",
        scene: "bau-ram-einbauen",
        title: "RAM einsetzen",
        view: "Seitlich, entlang der Slots",
        text: "Die Kerbe in der Kontaktleiste passt nur in einer Richtung. Setz den Riegel gerade auf und drück an beiden Enden gleichmäßig, bis die Klammern hörbar einrasten.",
        legend: [
          "Kerbe muss zum Steg im Slot passen",
          "Klammern rasten von selbst ein",
        ],
        tip: "Es braucht mehr Kraft, als die meisten erwarten. Steht eine Klammer noch offen, sitzt der Riegel nicht.",
        href: `${Z}/ram-einbauen/`,
      },
      {
        id: "ssd-einbauen",
        scene: "bau-ssd-einbauen",
        title: "M.2-SSD einbauen",
        view: "Explosionsansicht",
        text: "Nimm den Kühlkörper ab. Schieb die SSD leicht schräg in den Slot, drück sie flach herunter und befestige sie. Danach kommt der Kühlkörper wieder drauf.",
        legend: [
          "SSD mit den Kontakten voran in den Slot",
          "Kühlkörper, Schutzfolie an der Unterseite abziehen",
          "Haltepunkt am Ende der SSD",
        ],
        warning:
          "Die vergessene Folie unter dem Kühlkörper ist einer der häufigsten Fehler. Sie isoliert, statt Wärme zu leiten.",
        href: `${Z}/m2-ssd-einbauen/`,
      },
      {
        id: "kuehler-halterung",
        scene: "bau-kuehler-halterung",
        title: "Kühlerhalterung montieren",
        view: "Fast senkrecht von oben",
        text: "Jeder Kühler bringt eigene Haltebügel mit. Schraub sie links und rechts vom Sockel fest. Bei manchen Boards muss die Rückplatte von hinten festgehalten werden, damit sie nicht herausfällt.",
        legend: [
          "Vier Schrauben, erst alle ansetzen",
          "Dann über Kreuz festziehen",
          "Gewindebolzen für den Kühler",
        ],
        href: `${Z}/cpu-kuehler-montieren/`,
      },
      {
        id: "kuehler-unterseite",
        scene: "bau-kuehler-unterseite",
        title: "Kühlerboden prüfen",
        view: "Von unten",
        text: "Dreh den Kühler um und zieh die Schutzfolie von der Bodenplatte ab. Die Fläche muss sauber und fettfrei sein, also nicht mehr anfassen.",
        legend: [
          "Bodenplatte mit direkt aufliegenden Heatpipes",
          "Heatpipes leiten die Wärme nach oben in die Lamellen",
        ],
        href: `${Z}/cpu-kuehler-montieren/`,
      },
      {
        id: "waermeleitpaste",
        scene: "bau-waermeleitpaste",
        title: "Wärmeleitpaste auftragen",
        view: "Nahaufnahme CPU",
        text: "Ein erbsengroßer Klecks in die Mitte reicht. Der Anpressdruck verteilt ihn. Die Paste füllt nur winzige Unebenheiten zwischen CPU und Kühler.",
        legend: ["Etwa erbsengroß, mittig", "Spritze senkrecht ansetzen"],
        tip: "Ist auf dem Kühler schon Paste aufgetragen, brauchst du keine zusätzliche.",
        href: `${Z}/cpu-kuehler-montieren/`,
      },
      {
        id: "kuehler-aufsetzen",
        scene: "bau-kuehler-aufsetzen",
        title: "Kühler aufsetzen",
        view: "Flach von der Seite",
        text: "Setz den Kühler gerade von oben auf und dreh beide Schrauben abwechselnd mit je ein bis zwei Umdrehungen an. So verteilt sich der Druck gleichmäßig.",
        legend: ["Federschrauben treffen auf die Gewindebolzen"],
        warning:
          "Nicht wieder abheben und neu aufsetzen. Dabei entstehen Luftblasen, dann Paste entfernen und frisch auftragen.",
        href: `${Z}/cpu-kuehler-montieren/`,
      },
      {
        id: "kuehler-luefter",
        scene: "bau-kuehler-luefter",
        title: "Lüfter anklemmen und anschließen",
        view: "Von hinten rechts",
        text: "Klemm den Lüfter an den Turm, sodass er die Luft Richtung Gehäuserückseite bläst. Das Kabel gehört auf den Anschluss CPU_FAN.",
        legend: [
          "Anschluss CPU_FAN, vier Pins mit Führungsnase",
          "Luft strömt durch den Turm nach hinten",
        ],
        warning:
          "Ohne Signal an CPU_FAN melden viele Boards beim Start einen Fehler und halten an.",
        href: `${Z}/cpu-kuehler-montieren/`,
      },
    ],
  },
  {
    id: "ins-gehaeuse",
    title: "Ab ins Gehäuse",
    description:
      "Das Gehäuse liegt jetzt auf der Seite. Mainboard und Netzteil bekommen ihren Platz.",
    steps: [
      {
        id: "gehaeuse-vorbereiten",
        scene: "bau-gehaeuse-vorbereiten",
        title: "Gehäuse vorbereiten",
        view: "Draufsicht ins liegende Gehäuse",
        text: "Nimm beide Seitenteile ab und leg das Gehäuse flach hin. Kontrollier, ob die Abstandshalter genau dort sitzen, wo dein Mainboard Löcher hat.",
        legend: [
          "Abstandshalter, neun Stück bei ATX",
          "Öffnung für die Anschlussblende",
          "Kabeldurchführungen nach hinten",
        ],
        warning:
          "Ein Abstandshalter an falscher Stelle kann einen Kurzschluss verursachen. Überzählige herausdrehen.",
        href: `${Z}/gehaeuse-vorbereiten/`,
      },
      {
        id: "io-blende",
        scene: "bau-io-blende",
        title: "Anschlussblende einsetzen",
        view: "Aus dem Gehäuseinneren",
        text: "Die Blende wird von innen in die Öffnung gedrückt, bis alle vier Ecken einrasten. Bei vielen aktuellen Boards ist sie fest montiert, dann entfällt der Schritt.",
        legend: [
          "Blende, Audio-Buchsen zeigen Richtung Netzteil",
          "Öffnung in der Rückwand",
        ],
        tip: "Vorsicht an den Kanten, das dünne Blech ist scharf.",
        href: `${Z}/gehaeuse-vorbereiten/`,
      },
      {
        id: "mainboard-einsetzen",
        scene: "bau-mainboard-einsetzen",
        title: "Mainboard einsetzen",
        view: "Schräg ins offene Gehäuse",
        text: "Senk das Board leicht schräg ab, mit den Anschlüssen voran in die Blende. Dann legst du es auf die Abstandshalter. Alle Löcher müssen über einem Gewinde liegen.",
        legend: [
          "Anschlüsse zuerst in die Blende führen",
          "Bohrung über dem Abstandshalter",
        ],
        tip: "Greif nicht am Kühlerlüfter, sondern am Kühlerblock und am Platinenrand.",
        href: `${Z}/mainboard-einbauen/`,
      },
      {
        id: "mainboard-verschrauben",
        scene: "bau-mainboard-verschrauben",
        title: "Mainboard verschrauben",
        view: "Draufsicht mit Reihenfolge",
        text: "Dreh zuerst alle Schrauben locker ein und zieh sie dann in der gezeigten Reihenfolge handfest an. Handfest heißt: anliegend, nicht angeknallt.",
        legend: [
          "Mitte zuerst, das fixiert die Position",
          "Dann eine Ecke",
          "Diagonal gegenüber, danach die Ecken 4 und 5, zum Schluss 6 bis 9",
        ],
        href: `${Z}/mainboard-einbauen/`,
      },
      {
        id: "netzteil-einbauen",
        scene: "bau-netzteil-einbauen",
        title: "Netzteil einsetzen",
        view: "Von der Unterseite des Gehäuses",
        text: "Steck bei einem modularen Netzteil vorher die benötigten Kabel an. Der Lüfter zeigt zum Gehäuseboden, wenn dort ein Lüftungsgitter mit Staubfilter sitzt.",
        legend: ["Lüfter zum Gitter im Boden", "Kabelseite zeigt ins Gehäuse"],
        warning:
          "Nimm nur die Kabel, die beim Netzteil lagen. Kabel anderer Modelle passen oft mechanisch, sind aber anders belegt und zerstören Bauteile.",
        href: `${Z}/netzteil-einbauen/`,
      },
      {
        id: "netzteil-verschrauben",
        scene: "bau-netzteil-verschrauben",
        title: "Netzteil festschrauben",
        view: "Rückseite",
        text: "Vier Schrauben halten das Netzteil an der Rückwand. Setz alle an, bevor du die erste festziehst.",
        legend: [
          "Vier Schrauben an den Ecken",
          "Kaltgerätebuchse, hier kommt ganz zum Schluss der Strom",
        ],
        href: `${Z}/netzteil-einbauen/`,
      },
    ],
  },
  {
    id: "verkabeln",
    title: "Verkabeln",
    description:
      "Die wichtigsten Stecker sind verpolungssicher. Nur beim Frontpanel musst du genau hinschauen.",
    steps: [
      {
        id: "strom-mainboard",
        scene: "bau-strom-mainboard",
        title: "24-Pin-Strom fürs Mainboard",
        view: "Nahaufnahme rechte Boardkante",
        text: "Der breiteste Stecker versorgt das Board. Richte den Clip zur Nase an der Buchse aus und drück kräftig, bis er einrastet. Stütz das Board dabei mit der anderen Hand.",
        legend: ["Rastclip am Stecker", "Nase an der Buchse"],
        href: `${Z}/netzteil-einbauen/`,
      },
      {
        id: "strom-cpu",
        scene: "bau-strom-cpu",
        title: "8-Pin-Strom für die CPU",
        view: "Von der Oberkante aus",
        text: "Der CPU-Stecker sitzt oben links am Board und wird gern vergessen. Ohne ihn drehen zwar die Lüfter, aber es kommt kein Bild. Verleg das Kabel am besten vor dem Einbau des Mainboards.",
        legend: [
          "Buchse, meist mit CPU oder EPS beschriftet",
          "Stecker mit der Aufschrift CPU, nicht PCIe",
        ],
        warning:
          "CPU- und PCIe-Stecker sehen sich ähnlich, sind aber unterschiedlich belegt.",
        href: `${Z}/netzteil-einbauen/`,
      },
      {
        id: "frontpanel",
        scene: "bau-frontpanel",
        title: "Frontpanel anschließen",
        view: "Makro auf die Stiftleiste",
        text: "Taster und LEDs des Gehäuses hängen an winzigen Einzelsteckern. Welcher wohin gehört, steht im Handbuch unter F_PANEL oder JFP1. Üblich ist diese Anordnung:",
        legend: [
          "Einschalter (PWR_SW), Richtung egal",
          "Reset (RESET_SW), Richtung egal",
          "Laufwerks-LED (HDD_LED), Plus und Minus beachten",
          "Power-LED (PWR_LED), Plus und Minus beachten",
        ],
        tip: "Eine verpolte LED bleibt nur dunkel, kaputt geht nichts. Einfach umdrehen.",
        href: `${Z}/frontpanel-anschliessen/`,
      },
      {
        id: "grafikkarte-einbauen",
        scene: "bau-grafikkarte-einbauen",
        title: "Grafikkarte einsetzen",
        view: "Schräg ins Gehäuse",
        text: "Entfern die Slotblenden auf Höhe des obersten langen PCIe-Slots. Setz die Karte gerade auf und drück sie hinein, bis die Raste klickt. Dann am Slotblech verschrauben.",
        legend: [
          "Entfernte Slotblenden",
          "Raste am Ende des obersten PCIe-x16-Slots",
        ],
        tip: "Der oberste Slot ist meist direkt an die CPU angebunden und damit der schnellste.",
        href: `${Z}/grafikkarte-einbauen/`,
      },
      {
        id: "grafikkarte-strom",
        scene: "bau-grafikkarte-strom",
        title: "Grafikkarte mit Strom versorgen",
        view: "Nahaufnahme Oberkante der Karte",
        text: "Je nach Karte sind es ein bis drei 8-Pin-Stecker oder ein 12V-2x6-Stecker wie hier. Drück ihn vollständig ein, es darf kein Spalt bleiben.",
        legend: ["12V-2x6-Buchse an der Karte", "Stecker mit Rastclip"],
        warning:
          "Ein nicht ganz eingesteckter 12V-2x6-Stecker kann überhitzen und schmelzen. Direkt hinter dem Stecker nicht stark knicken.",
        href: `${Z}/grafikkarte-einbauen/`,
      },
      {
        id: "kabelmanagement",
        scene: "bau-kabelmanagement",
        title: "Kabel ordnen",
        view: "Rückseite des Mainboard-Trägers",
        text: "Führ die Kabel durch die Öffnungen nach hinten und bündel sie mit Klettband. Vorne bleibt der Luftstrom frei und hinten geht die Seitenwand noch zu.",
        legend: [
          "Hauptstrang entlang der Durchführungen",
          "Platz hinter dem Mainboard-Träger",
          "Überlänge im Bereich des Netzteils verstauen",
        ],
        href: `${Z}/kabelmanagement/`,
      },
    ],
  },
  {
    id: "starten",
    title: "Anschließen und starten",
    description:
      "Monitor, Strom, Knopfdruck. Beim ersten Mal braucht es Geduld.",
    steps: [
      {
        id: "anschliessen",
        scene: "bau-anschliessen",
        title: "Monitor richtig anschließen",
        view: "Rückseite des fertigen PCs",
        text: "Das Monitorkabel gehört an die Grafikkarte, nicht ans Mainboard. Danach Netzkabel einstecken und den Schalter am Netzteil auf I stellen.",
        legend: [
          "Richtig: Anschluss der Grafikkarte",
          "Falsch: Bildausgang des Mainboards",
          "Netzkabel und Netzteilschalter",
        ],
        href: "/bauen/erster-start/erstes-einschalten/",
      },
      {
        id: "einschalten",
        scene: "bau-einschalten",
        title: "Der erste Start",
        view: "Fertiger Arbeitsplatz",
        text: "Drück den Einschalter und warte. Beim ersten Start lernt das Board den Arbeitsspeicher an, das kann mehrere Minuten dauern. Der Bildschirm bleibt so lange schwarz. Danach erscheint das BIOS.",
        legend: [
          "Einschalter",
          "Im BIOS prüfen: CPU-Temperatur, RAM-Menge und Takt",
        ],
        tip: "Kein Bild nach zehn Minuten? Der Fehlerfinder führt dich Schritt für Schritt durch die Ursachen.",
        href: "/bauen/erster-start/erstes-einschalten/",
      },
    ],
  },
]

export const BUILD_STEPS = BUILD_PHASES.flatMap(({ steps }) => steps)
