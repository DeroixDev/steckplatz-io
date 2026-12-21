import type { Question, Quiz } from "@/lib/types"

/**
 * Antworten: [Text, Erklärung], die erste ist die richtige. Gemischt wird im
 * Quiz. `href` ist der Artikel, der die Frage beantwortet. Die Auswertung
 * verlinkt ihn bei jeder falsch beantworteten Frage.
 */
const q = (
  id: string,
  href: string,
  prompt: string,
  ...answers: [string, string][]
): Question => ({
  id,
  href,
  prompt,
  correctAnswerId: `${id}-0`,
  answers: answers.map(([label, explanation], i) => ({
    id: `${id}-${i}`,
    label,
    explanation,
  })),
})

export const QUIZZES: Quiz[] = [
  {
    id: "grundlagen",
    title: "Bauteile und ihre Aufgaben",
    level: "einsteiger",
    questions: [
      q(
        "g1",
        "/grundlagen/komponenten/grafikkarte/",
        "Welches Bauteil berechnet in Spielen den größten Teil des Bildes?",
        [
          "Die Grafikkarte",
          "Richtig. Die GPU berechnet das Bild, die CPU bereitet die Daten dafür vor.",
        ],
        ["Der Arbeitsspeicher", "RAM hält Daten nur bereit, er rechnet nicht."],
        [
          "Das Mainboard",
          "Das Mainboard verbindet die Teile, rechnet aber keine Bilder.",
        ]
      ),
      q(
        "g2",
        "/grundlagen/komponenten/arbeitsspeicher/",
        "Warum steckt man meist zwei RAM-Riegel statt einen?",
        [
          "Wegen Dual Channel, das verdoppelt die Bandbreite",
          "Genau. Beide Riegel arbeiten parallel.",
        ],
        [
          "Weil ein Riegel allein nicht startet",
          "Ein einzelner Riegel läuft, nur langsamer.",
        ],
        [
          "Damit der zweite als Ersatz dient",
          "RAM wird nicht als Reserve gehalten, beide werden genutzt.",
        ]
      ),
      q(
        "g3",
        "/grundlagen/komponenten/ssd-und-hdd/",
        "Was sagt die Bezeichnung M.2 über eine SSD aus?",
        [
          "Nur die Bauform",
          "Richtig. Eine M.2-SSD kann per NVMe oder per SATA angebunden sein.",
        ],
        [
          "Dass sie besonders schnell ist",
          "M.2 gibt es auch als langsamere SATA-Variante.",
        ],
        [
          "Dass sie zwei Terabyte hat",
          "Mit der Kapazität hat M.2 nichts zu tun.",
        ]
      ),
      q(
        "g4",
        "/grundlagen/komponenten/netzteil/",
        "Was bewertet das 80-PLUS-Siegel?",
        [
          "Die Effizienz des Netzteils",
          "Genau. Über Lautstärke oder Schutzschaltungen sagt es nichts.",
        ],
        [
          "Die Lebensdauer des Netzteils",
          "Die Haltbarkeit wird dabei nicht geprüft.",
        ],
        [
          "Die maximale Leistung",
          "Die Wattzahl steht auf dem Typenschild, nicht im Siegel.",
        ]
      ),
    ],
  },
  {
    id: "zusammenbau",
    title: "Zusammenbau",
    level: "einsteiger",
    questions: [
      q(
        "z1",
        "/bauen/zusammenbau/cpu-einsetzen/",
        "Wie findest du die richtige Ausrichtung der CPU?",
        [
          "Über die Dreiecksmarkierung an CPU und Sockel",
          "Richtig. Beide Dreiecke müssen übereinander liegen.",
        ],
        [
          "Die Schrift muss zum RAM zeigen",
          "Die Ausrichtung der Schrift ist kein verlässliches Merkmal.",
        ],
        [
          "Jede Richtung passt",
          "Nur eine Richtung ist richtig, sonst drohen Schäden am Sockel.",
        ]
      ),
      q(
        "z2",
        "/bauen/zusammenbau/ram-einbauen/",
        "In welche Slots gehören zwei RAM-Riegel bei den meisten Boards?",
        [
          "In den zweiten und vierten, gezählt von der CPU",
          "Genau. Das Handbuch nennt sie oft A2 und B2.",
        ],
        [
          "In die beiden direkt neben der CPU",
          "Dann arbeiten sie meist nicht im Dual Channel.",
        ],
        ["Das ist egal", "Die Slots entscheiden, ob Dual Channel aktiv ist."]
      ),
      q(
        "z3",
        "/bauen/zusammenbau/cpu-kuehler-montieren/",
        "Wie viel Wärmeleitpaste ist richtig?",
        [
          "Etwa ein erbsengroßer Klecks",
          "Richtig. Der Anpressdruck verteilt die Paste.",
        ],
        [
          "Eine möglichst dicke Schicht",
          "Zu viel Paste quillt heraus und bringt nichts.",
        ],
        [
          "Gar keine, der Kühler liegt plan auf",
          "Ohne Paste bleiben Luftlücken, die CPU überhitzt.",
        ]
      ),
      q(
        "z4",
        "/bauen/zusammenbau/grafikkarte-einbauen/",
        "Wo steckst du das Monitorkabel ein, wenn eine Grafikkarte verbaut ist?",
        [
          "An der Grafikkarte",
          "Genau. Sonst nutzt du die Grafikkarte gar nicht.",
        ],
        [
          "Am Mainboard",
          "Dann läuft das Bild über die integrierte Grafik oder bleibt schwarz.",
        ],
        [
          "Beides ist gleich schnell",
          "Am Mainboard fehlt dir die Leistung der Grafikkarte.",
        ]
      ),
      q(
        "z5",
        "/bauen/zusammenbau/netzteil-einbauen/",
        "Darfst du Kabel eines anderen modularen Netzteils verwenden?",
        [
          "Nein, die Belegung kann abweichen und Bauteile zerstören",
          "Richtig. Auch innerhalb einer Marke gibt es Unterschiede.",
        ],
        [
          "Ja, wenn der Stecker passt",
          "Der Stecker kann passen und trotzdem falsch belegt sein.",
        ],
        [
          "Ja, bei gleicher Wattzahl",
          "Die Wattzahl sagt nichts über die Belegung.",
        ]
      ),
    ],
  },
  {
    id: "kaufen",
    title: "Klug einkaufen",
    level: "fortgeschritten",
    questions: [
      q(
        "k1",
        "/kaufen/planung/bedarf-klaeren/",
        "Welche Frage steht am Anfang jeder Teileliste?",
        [
          "Wofür du den PC nutzt und auf welchem Monitor",
          "Genau. Daraus ergibt sich, wo das Geld hinmuss.",
        ],
        ["Welche CPU gerade neu ist", "Neu heißt nicht passend."],
        ["Welche Farbe das Gehäuse hat", "Schön, aber zum Schluss."]
      ),
      q(
        "k2",
        "/kaufen/preise-und-deals/deals-erkennen/",
        "Was vergleichst du bei einem angeblichen Rabatt?",
        [
          "Den Preisverlauf der letzten Wochen",
          "Richtig. Nur der echte Marktpreis zeigt, ob es ein Deal ist.",
        ],
        [
          "Den durchgestrichenen Preis",
          "Streichpreise sind oft Herstellerempfehlungen, die niemand zahlt.",
        ],
        [
          "Die Anzahl der Sternebewertungen",
          "Bewertungen sagen nichts über den Preis.",
        ]
      ),
      q(
        "k3",
        "/kaufen/preise-und-deals/gebraucht-kaufen/",
        "Welches Teil solltest du eher nicht gebraucht und ungeprüft kaufen?",
        [
          "Das Netzteil",
          "Genau. Alter und Vorgeschichte sind kaum prüfbar, ein Defekt trifft andere Teile mit.",
        ],
        ["Das Gehäuse", "Ein Gehäuse lässt sich leicht prüfen."],
        ["Die CPU", "CPUs gehen selten kaputt und lassen sich gut testen."]
      ),
      q(
        "k4",
        "/kaufen/kaufberatung/ram-kaufen/",
        "DDR5-6000 CL30 oder DDR5-6400 CL32: Welcher reagiert schneller?",
        [
          "Beide gleich schnell",
          "Richtig. In beiden Fällen sind es 10 Nanosekunden.",
        ],
        [
          "6400 CL32",
          "Der höhere Takt wird durch die höhere Latenz ausgeglichen, mehr Bandbreite hat er trotzdem.",
        ],
        [
          "6000 CL30",
          "Die niedrigere CL-Zahl allein reicht nicht, der Takt zählt mit.",
        ]
      ),
    ],
  },
  {
    id: "fehlersuche",
    title: "Fehlersuche",
    level: "fortgeschritten",
    questions: [
      q(
        "f1",
        "/fehler/startprobleme/kein-bild/",
        "Lüfter drehen, Monitor bleibt schwarz. Was prüfst du zuerst?",
        [
          "Ob das Monitorkabel an der Grafikkarte steckt",
          "Genau. Die einfachste Ursache zuerst, sie kostet nichts.",
        ],
        ["Ob die CPU defekt ist", "Defekte CPUs sind sehr selten."],
        [
          "Ob Windows neu installiert werden muss",
          "Ohne Bild im BIOS hat es nichts mit Windows zu tun.",
        ]
      ),
      q(
        "f2",
        "/fehler/diagnose/systematisch-vorgehen/",
        "Warum änderst du bei der Fehlersuche immer nur eine Sache?",
        [
          "Sonst weißt du nicht, was geholfen hat",
          "Richtig. Nur so lässt sich die Ursache eindeutig zuordnen.",
        ],
        [
          "Weil es schneller geht",
          "Pro Schritt dauert es eher länger, dafür ist das Ergebnis sicher.",
        ],
        [
          "Weil sonst die Garantie erlischt",
          "Mit der Garantie hat das nichts zu tun.",
        ]
      ),
      q(
        "f3",
        "/fehler/startprobleme/bootschleife/",
        "Der PC startet ständig neu, nachdem du EXPO oder XMP aktiviert hast. Was nun?",
        [
          "Profil abschalten und prüfen, ob er stabil läuft",
          "Genau. So klärst du, ob die RAM-Einstellung schuld ist.",
        ],
        ["Sofort neues Netzteil kaufen", "Erst eingrenzen, dann kaufen."],
        [
          "Grafiktreiber aktualisieren",
          "Der Treiber lädt erst später, der zeitliche Zusammenhang spricht für den RAM.",
        ]
      ),
      q(
        "f4",
        "/fehler/abstuerze/absturz-unter-last/",
        "Der PC geht nur beim Spielen schlagartig aus, ohne Bluescreen. Was ist besonders verdächtig?",
        [
          "Stromversorgung oder Überhitzung",
          "Richtig. Ein hartes Abschalten unter Last deutet auf eine Schutzschaltung hin.",
        ],
        [
          "Eine volle Festplatte",
          "Die macht den PC langsam, schaltet ihn aber nicht ab.",
        ],
        ["Ein falsches Monitorkabel", "Dann fehlt nur das Bild."]
      ),
    ],
  },
]

export const getQuiz = (id: string) => QUIZZES.find((quiz) => quiz.id === id)
