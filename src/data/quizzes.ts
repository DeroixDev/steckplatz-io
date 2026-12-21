import type { Question, Quiz } from "@/lib/types"

/**
 * Antworten: [Text, Erklärung], die erste ist die richtige. Gemischt wird im
 * Quiz. `href` ist der Artikel, der die Frage beantwortet. Die Auswertung
 * verlinkt ihn bei jeder falsch beantworteten Frage. Jede Runde zieht
 * QUESTIONS_PER_ROUND Fragen (src/components/Quiz/round.ts) aus dem Vorrat
 * eines Themas, offene zuerst.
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
      q(
        "g5",
        "/grundlagen/komponenten/netzteil/",
        "Was ändert sich am Stromverbrauch, wenn du ein Netzteil mit 850 statt 550 Watt einbaust?",
        [
          "Praktisch nichts",
          "Richtig. Die Wattzahl sagt, was das Netzteil liefern kann. Verbraucht wird nur, was die Teile gerade abrufen.",
        ],
        [
          "Er steigt um 300 Watt",
          "Die Zahl auf dem Etikett ist eine Obergrenze, kein Verbrauch.",
        ],
        [
          "Er sinkt, weil das große Netzteil weniger arbeiten muss",
          "Die Teile ziehen gleich viel Strom, egal wie groß das Netzteil ist.",
        ]
      ),
      q(
        "g6",
        "/grundlagen/komponenten/arbeitsspeicher/",
        "Du hast DDR5-6000 gekauft, der Task-Manager zeigt aber 4800. Was ist los?",
        [
          "Das Speicherprofil XMP oder EXPO ist nicht eingeschaltet",
          "Genau. DDR5 startet ab Werk meist mit 4800, die Werte von der Packung kommen erst mit dem Profil im BIOS.",
        ],
        [
          "Ein Riegel ist defekt",
          "Ein defekter Riegel fehlt eher in der Menge. Der Takt sagt darüber nichts.",
        ],
        [
          "Windows liest den Wert falsch aus",
          "Der Wert stimmt, der Speicher läuft wirklich im Schongang.",
        ]
      ),
      q(
        "g7",
        "/grundlagen/komponenten/arbeitsspeicher/",
        "Sind vier DDR5-Riegel schneller als zwei?",
        [
          "Nein, mit vier muss das Board den Takt oft senken",
          "Richtig. Vier Riegel belasten die Leitungen stärker. Zwei größere Riegel sind schneller und stabiler.",
        ],
        [
          "Ja, mehr Riegel bedeuten mehr Kanäle",
          "Übliche Desktop-Prozessoren haben zwei Speicherkanäle, mit vier Riegeln werden es nicht mehr.",
        ],
        [
          "Es macht keinen Unterschied",
          "Doch: Bei DDR5 muss das Board mit vier Riegeln den Takt oft senken.",
        ]
      ),
      q(
        "g8",
        "/grundlagen/komponenten/prozessor/",
        "Was heißt das F am Ende eines Prozessornamens meist?",
        [
          "Keine eingebaute Grafikeinheit",
          "Genau. Ohne eigene Grafikkarte bekommst du mit so einem Prozessor kein Bild.",
        ],
        ["Etwas mehr Takt", "Dafür steht bei AMD das X."],
        [
          "Offener Multiplikator zum Übertakten",
          "Das kennzeichnet bei Intel das K.",
        ]
      ),
      q(
        "g9",
        "/grundlagen/komponenten/prozessor/",
        "Wofür steht X3D bei AMD-Prozessoren?",
        [
          "Zusätzlichen Cache, die erste Wahl für Spiele",
          "Richtig. Spiele fragen ständig kleine, verstreute Daten ab. Genau dort hilft viel L3-Cache.",
        ],
        [
          "Drei zusätzliche Kerne",
          "X3D meint eine zusätzliche Cache-Schicht, keine Kerne.",
        ],
        [
          "Eine besonders starke integrierte Grafik",
          "Dafür steht bei AMD das G.",
        ]
      ),
      q(
        "g10",
        "/grundlagen/komponenten/kuehlung/",
        "Wozu dient Wärmeleitpaste zwischen CPU und Kühler?",
        [
          "Sie füllt winzige Unebenheiten und verdrängt die Luft",
          "Genau. Luft leitet Wärme sehr schlecht. Die Paste ist Lückenfüller, kein Kühlmittel.",
        ],
        [
          "Sie kühlt die CPU selbst",
          "Sie erzeugt keine Kälte. Deshalb arbeitet eine dünne Schicht besser als eine dicke.",
        ],
        [
          "Sie klebt den Kühler fest",
          "Halt gibt die Halterung. Die Paste verbessert nur den Kontakt.",
        ]
      ),
      q(
        "g11",
        "/grundlagen/komponenten/kuehlung/",
        "Was bringt leichter Überdruck im Gehäuse, also mehr Luft hinein als hinaus?",
        [
          "Staub kommt nur noch durch die Filter",
          "Richtig. Die überschüssige Luft drückt durch alle Ritzen nach außen.",
        ],
        [
          "Die Temperaturen sinken deutlich",
          "Für die Temperatur ist der Unterschied klein. Wichtiger ist, dass überhaupt genug Luft durchkommt.",
        ],
        [
          "Nichts, nur Unterdruck hilft",
          "Bei Unterdruck zieht das Gehäuse durch jede Öffnung Luft an, auch ungefiltert.",
        ]
      ),
      q(
        "g12",
        "/grundlagen/komponenten/ssd-und-hdd/",
        "Du wechselst von einer PCIe-4.0- auf eine PCIe-5.0-SSD. Was merkst du beim Start von Windows?",
        [
          "Praktisch nichts",
          "Genau. Bei kleinen Dateien liegen alle NVMe-SSDs nah beieinander. Das Tempo hilft vor allem beim Kopieren sehr großer Dateien.",
        ],
        [
          "Windows startet doppelt so schnell",
          "Die doppelte Leserate gilt nur für große, zusammenhängende Dateien.",
        ],
        [
          "Windows startet langsamer",
          "Langsamer wird es nicht, nur kaum schneller.",
        ]
      ),
      q(
        "g13",
        "/grundlagen/leistung/vram/",
        "Was passiert meist, wenn im Spiel der Grafikspeicher voll läuft?",
        [
          "Es ruckelt, weil Daten in den langsameren Arbeitsspeicher wandern",
          "Richtig. Jedes Mal, wenn die Karte eine ausgelagerte Textur braucht, wartet sie.",
        ],
        [
          "Das Spiel stürzt sofort ab",
          "Meist nicht. Der Treiber lagert stattdessen einen Teil der Daten aus.",
        ],
        [
          "Die Bildrate sinkt gleichmäßig auf die Hälfte",
          "Der Schnitt sinkt oft kaum. Auffällig sind einzelne, sehr lange Bilder.",
        ]
      ),
      q(
        "g14",
        "/grundlagen/komponenten/mainboard/",
        "Macht ein teureres Mainboard die CPU schneller?",
        [
          "Nein, es bringt vor allem Anschlüsse, Komfort und Reserve",
          "Genau. Solange die Spannungsversorgung reicht, rechnet die CPU auf einem günstigen Board genauso schnell.",
        ],
        [
          "Ja, die Bildrate steigt deutlich",
          "Das Board rechnet selbst nichts. Es verbindet, versorgt und steuert.",
        ],
        [
          "Ja, wegen des besseren Chipsatzes",
          "Der Chipsatz legt fest, was du anschließen kannst, nicht wie schnell die CPU rechnet.",
        ]
      ),
      q(
        "g15",
        "/grundlagen/komponenten/kuehlung/",
        "Welches Verschleißteil hat eine AiO-Wasserkühlung, das ein Turmkühler nicht hat?",
        [
          "Die Pumpe",
          "Richtig. Sie wird nach vielen Jahren manchmal lauter oder fällt aus. Auslaufen ist dagegen sehr selten.",
        ],
        ["Die Wärmeleitpaste", "Paste brauchen beide Kühlerarten."],
        [
          "Die Lüfter",
          "Lüfter haben beide. Beim Turmkühler lassen sie sich tauschen.",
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
      q(
        "z6",
        "/bauen/zusammenbau/m2-ssd-einbauen/",
        "In welchen M.2-Slot gehört die SSD mit Windows?",
        [
          "In den obersten, zwischen CPU und Grafikkarte",
          "Genau. Er hängt in der Regel direkt am Prozessor und ist der schnellste.",
        ],
        [
          "In den untersten, er ist am weitesten weg von der Grafikkarte",
          "Die unteren Slots laufen häufig über den Chipsatz und teilen sich dessen Anbindung mit USB, Netzwerk und SATA.",
        ],
        [
          "Das ist egal, alle Slots sind gleich",
          "Je nach Board teilt sich ein Slot Leitungen mit der Grafikkarte oder mit USB, oder er hängt am Chipsatz.",
        ]
      ),
      q(
        "z7",
        "/bauen/zusammenbau/m2-ssd-einbauen/",
        "Die SSD wird trotz Kühlkörper heiß und beim Kopieren langsam. Was hast du wahrscheinlich übersehen?",
        [
          "Die Schutzfolie auf dem Wärmepad",
          "Richtig. Sie ist durchsichtig, hat exakt die Form des Pads und isoliert die SSD vom Kühler.",
        ],
        [
          "Den Aufkleber auf der SSD",
          "Der bleibt dran. Er ist dünn genug und gehört oft zur Garantie.",
        ],
        [
          "Einen zweiten Kühlkörper obendrauf",
          "Nimm entweder den Kühlkörper der SSD oder den des Boards, nie beide übereinander.",
        ]
      ),
      q(
        "z8",
        "/bauen/zusammenbau/frontpanel-anschliessen/",
        "Wie herum steckst du den Stecker des Einschalters auf die Pins?",
        [
          "Egal, der Taster schließt nur einen Kontakt",
          "Genau. Nur bei den LEDs kommt es auf Plus und Minus an.",
        ],
        [
          "Das farbige Kabel muss auf Plus",
          "Das gilt für die LEDs, nicht für den Taster.",
        ],
        [
          "Die Beschriftung muss zum Board zeigen",
          "Beim Einschalter spielt die Richtung keine Rolle.",
        ]
      ),
      q(
        "z9",
        "/bauen/zusammenbau/frontpanel-anschliessen/",
        "Nach dem ersten Start leuchtet die Betriebs-LED nicht. Was tust du?",
        [
          "Ihren Stecker umdrehen",
          "Richtig. Eine LED lässt Strom nur in eine Richtung durch, Plus und Minus waren vertauscht.",
        ],
        [
          "Das Netzteil tauschen",
          "Der PC läuft, Strom ist also da. Die LED hängt nur an zwei kleinen Pins.",
        ],
        [
          "Das Gehäuse zurückschicken",
          "Meist steckt die LED nur falsch herum. Kaputt machen kannst du an dieser Leiste fast nichts.",
        ]
      ),
      q(
        "z10",
        "/bauen/zusammenbau/mainboard-einbauen/",
        "Wie fest ziehst du die Schrauben des Mainboards an?",
        [
          "Handfest: Sobald die Schraube anliegt, hörst du auf",
          "Genau. Fester verbiegt die Platine und frisst das Gewinde im dünnen Abstandshalter.",
        ],
        [
          "So fest es geht, damit nichts wackelt",
          "Das verbiegt die Platine und beschädigt das Gewinde.",
        ],
        [
          "Locker, und fünf Schrauben reichen",
          "In jedes Loch gehört eine Schraube. Sie verbinden das Board mit der Masse und stützen es beim Stecken.",
        ]
      ),
      q(
        "z11",
        "/bauen/zusammenbau/mainboard-einbauen/",
        "Alle Löcher im Board liegen um denselben Millimeter neben den Gewinden. Woran liegt es meist?",
        [
          "Die Anschlussblende drückt das Board zurück",
          "Richtig. Schieb das Board beim Ansetzen der ersten Schraube sanft Richtung Blende.",
        ],
        [
          "Das Board passt nicht ins Gehäuse",
          "Dann lägen die Löcher nicht alle gleich weit daneben.",
        ],
        [
          "Ein Abstandshalter fehlt",
          "Dann hätte ein einzelnes Loch nichts unter sich, die übrigen passten.",
        ]
      ),
      q(
        "z12",
        "/bauen/zusammenbau/cpu-kuehler-montieren/",
        "Du musstest den Kühler nach dem Aufsetzen noch einmal abnehmen. Wie geht es weiter?",
        [
          "Paste auf beiden Flächen abwischen und neu auftragen",
          "Genau. Einmal verteilte Paste schließt beim zweiten Aufsetzen Luft ein.",
        ],
        [
          "Einfach wieder aufsetzen",
          "Dann bleibt Luft in der Paste, und die CPU wird wärmer.",
        ],
        [
          "Noch etwas Paste dazugeben",
          "Mehr Paste hilft nicht. Das Ziel ist eine dünne Schicht ohne Luft.",
        ]
      ),
      q(
        "z13",
        "/bauen/zusammenbau/cpu-kuehler-montieren/",
        "Wie ziehst du die Schrauben des CPU-Kühlers an?",
        [
          "Abwechselnd mit ein bis zwei Umdrehungen, bis sie stoppen",
          "Richtig. Bei vier Schrauben über Kreuz. So bleibt der Druck gleichmäßig und die Paste überall dünn.",
        ],
        [
          "Erst eine ganz, dann die andere",
          "Dann kippt der Kühler und schiebt die Paste zur Seite.",
        ],
        [
          "Über den Anschlag hinaus, für mehr Druck",
          "Federn oder Anschläge begrenzen den Druck. Nach dem Stopp drehst du nicht weiter.",
        ]
      ),
      q(
        "z14",
        "/bauen/zusammenbau/test-ausserhalb/",
        "Beim Testlauf auf dem Karton fehlt der Gehäusetaster. Wie schaltest du ein?",
        [
          "Die beiden Pins PWR_SW kurz mit einem Schraubendreher verbinden",
          "Genau. Mehr macht der Taster auch nicht. Auf der Leiste liegen nur wenige Volt an.",
        ],
        [
          "Den Schalter am Netzteil zweimal umlegen",
          "Der Schalter gibt nur den Strom frei. Das Startsignal kommt über die Pins am Board.",
        ],
        [
          "Gar nicht, ohne Taster startet kein PC",
          "Doch. Der Taster verbindet nur kurz zwei Pins, das kannst du selbst.",
        ]
      ),
      q(
        "z15",
        "/bauen/vorbereitung/arbeitsplatz-und-esd/",
        "Worauf legst du das Mainboard für die ersten Arbeitsschritte?",
        [
          "Auf seinen eigenen Karton",
          "Richtig. Pappe leitet nicht, federt und hebt das Board etwas an.",
        ],
        [
          "Auf die Antistatiktüte",
          "Die Tüte schirmt nach innen ab, ihre Außenseite ist leitfähig.",
        ],
        ["Auf den Teppich", "Auf Teppich lädst du dich leicht statisch auf."]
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
      q(
        "k5",
        "/kaufen/kaufberatung/netzteil-kaufen/",
        "Grafikkarten ziehen kurze Lastspitzen. Worauf achtest du deshalb beim Netzteil?",
        [
          "Auf ATX 3.0 oder 3.1 im Datenblatt",
          "Genau. Diese Netzteile sind für solche Spitzen gebaut und liefern kurz das Doppelte ihrer Nennleistung.",
        ],
        [
          "Auf mindestens 1.000 Watt",
          "Die Reserve steckt bei ATX 3 in der Bauart. 1.000 Watt brauchen nur Spitzenkarten.",
        ],
        [
          "Auf das Siegel 80 PLUS Titanium",
          "Das Siegel bewertet nur den Wirkungsgrad.",
        ]
      ),
      q(
        "k6",
        "/kaufen/kaufberatung/netzteil-kaufen/",
        "Am alten Netzteil fehlt der Stecker für die neue Grafikkarte. Was tust du?",
        [
          "Ein passendes Netzteil kaufen",
          "Richtig. Fehlt ein Stecker, ist das Netzteil für diese Karte nicht gedacht.",
        ],
        [
          "Einen Adapter von zwei Laufwerkssteckern nehmen",
          "Deren dünne Leitungen sind für solche Ströme nicht gebaut. So ein Adapter kann heiß werden und schmelzen.",
        ],
        [
          "Irgendeinen Adapter, Hauptsache der Stecker passt",
          "Ein Netzteil mit eigenem Kabel für die Karte ist sauberer als jeder Adapter.",
        ]
      ),
      q(
        "k7",
        "/kaufen/preise-und-deals/garantie-und-widerruf/",
        "Wie lange kannst du einen Onlinekauf ohne Angabe von Gründen widerrufen?",
        [
          "14 Tage nach Erhalt",
          "Genau. Du musst den Widerruf ausdrücklich erklären, per Schaltfläche, Formular oder E-Mail.",
        ],
        [
          "30 Tage nach der Bestellung",
          "Die gesetzliche Frist beträgt 14 Tage und beginnt mit dem Erhalt der Ware.",
        ],
        [
          "Gar nicht, nur bei einem Defekt",
          "Online gibt es das Widerrufsrecht ohne Grund. Im Laden dagegen nicht.",
        ]
      ),
      q(
        "k8",
        "/kaufen/preise-und-deals/garantie-und-widerruf/",
        "Ein Teil fällt nach acht Monaten aus. An wen wendest du dich zuerst?",
        [
          "An den Händler, wegen der Gewährleistung",
          "Richtig. In den ersten zwölf Monaten wird vermutet, dass der Mangel von Anfang an da war.",
        ],
        [
          "Nur an den Hersteller",
          "Die Garantie ist ein zusätzlicher Weg. Der Händler darf ihn vorschlagen, verlangen kann er ihn nicht.",
        ],
        [
          "An niemanden, nach sechs Monaten zahlst du selbst",
          "Die Vermutung zu deinen Gunsten gilt zwölf Monate.",
        ]
      ),
      q(
        "k9",
        "/kaufen/preise-und-deals/gebrauchte-grafikkarte-pruefen/",
        "Eine gebrauchte Karte soll verschickt werden, der Verkäufer will das Geld per PayPal an Freunde und Familie. Was ist das Problem?",
        [
          "Dabei entfällt der Käuferschutz",
          "Genau. Diese Zahlungsart ist nicht für Käufe gedacht. Zahl lieber einen kleinen Aufpreis für den geschützten Weg.",
        ],
        [
          "Keins, das spart nur Gebühren",
          "Gebühren spart der Verkäufer. Du verlierst den Schutz, falls nichts oder etwas Kaputtes ankommt.",
        ],
        [
          "Die Zahlung dauert zu lange",
          "Am Tempo liegt es nicht, sondern am fehlenden Käuferschutz.",
        ]
      ),
      q(
        "k10",
        "/kaufen/preise-und-deals/gebrauchte-grafikkarte-pruefen/",
        "Beim Probelauf einer gebrauchten Karte wird das Bild unter Last zweimal kurz schwarz. Kaufst du?",
        [
          "Nein, die Karte hält die Last vermutlich nicht stabil",
          "Richtig. Windows setzt den Treiber zurück, wenn die Karte zu lange nicht reagiert. Unter Last ist das verdächtig.",
        ],
        [
          "Ja, das ist nur ein Treiberfehler",
          "Das lässt sich vor Ort nicht klären, und das Risiko trägst du allein.",
        ],
        [
          "Ja, wenn der Preis stimmt",
          "Ein Privatverkäufer haftet später kaum. Kein stabiler Lauf unter Last, kein Kauf.",
        ]
      ),
      q(
        "k11",
        "/kaufen/planung/budget-aufteilen/",
        "Wo kannst du beim Spiele-PC sparen, ohne ein Bild weniger zu sehen?",
        [
          "Beim Mainboard",
          "Genau. Ein solides Board der Mittelklasse liefert dieselben FPS wie eines für den doppelten Preis.",
        ],
        [
          "Bei der Grafikkarte",
          "Sie entscheidet am stärksten, wie viele Bilder du bekommst.",
        ],
        [
          "Beim Netzteil",
          "Dort wird Sparen teuer. Es versorgt alle anderen Teile.",
        ]
      ),
      q(
        "k12",
        "/kaufen/planung/budget-aufteilen/",
        "Wie groß sollte die SSD in einem neuen PC mindestens sein?",
        [
          "1 TB",
          "Richtig. Windows, Programme und drei große Spiele füllen schon 500 GB.",
        ],
        [
          "256 GB",
          "Viel zu knapp. Schon Windows, Programme und drei große Spiele brauchen 500 GB.",
        ],
        [
          "500 GB",
          "Die sind mit Windows, Programmen und drei großen Spielen bereits voll.",
        ]
      ),
      q(
        "k13",
        "/kaufen/planung/windows-lizenz/",
        "Du willst das Mainboard tauschen. Was erledigst du vorher am alten PC für Windows?",
        [
          "Die Lizenz mit dem Microsoft-Konto verknüpfen",
          "Genau. Nach dem Tausch erkennt Windows den PC nicht wieder. Mit verknüpfter Lizenz klappt die neue Aktivierung.",
        ],
        [
          "Windows deinstallieren",
          "Nicht nötig. Wichtig ist, dass die Lizenz mit deinem Konto verknüpft ist.",
        ],
        [
          "Gleich einen neuen Key kaufen",
          "Probier zuerst, die vorhandene Lizenz mitzunehmen.",
        ]
      ),
      q(
        "k14",
        "/kaufen/kaufberatung/grafikkarte-kaufen/",
        "Eine Grafikkarte mit 8 GB liefert die meisten Bilder pro Euro. Lohnt sie sich Ende 2026?",
        [
          "Nein, 8 GB sind schon in Full HD teilweise zu wenig",
          "Richtig. ComputerBase rät deshalb von Karten mit 8 GB ab.",
        ],
        [
          "Ja, Bilder pro Euro sind das wichtigste Kriterium",
          "Der Speicher ist auf die Karte gelötet. Was jetzt fehlt, fehlt für die ganze Nutzungszeit.",
        ],
        [
          "Ja, aber nur für 4K",
          "In 4K braucht eine Karte eher mehr Speicher, 16 GB gelten dort als Minimum.",
        ]
      ),
      q(
        "k15",
        "/kaufen/kaufberatung/ssd-kaufen/",
        "Was zählt bei einer SSD für Spiele am meisten?",
        [
          "Dass sie per NVMe angebunden ist",
          "Genau. Ob PCIe 3.0, 4.0 oder 5.0, spielt für Spiele im Allgemeinen keine Rolle. Den Sprung gibt es gegenüber SATA und Festplatte.",
        ],
        [
          "Die höchste Leserate auf der Packung",
          "Die größte Zahl auf der Packung merkst du beim Spielen praktisch nicht.",
        ],
        [
          "Ein eigener DRAM-Chip",
          "Für Systemplatte und Spiele genügt TLC ohne eigenen DRAM.",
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
      q(
        "f5",
        "/fehler/startprobleme/pc-geht-nicht-an/",
        "Der PC ist tot, nichts leuchtet, nichts dreht. Wo beginnst du?",
        [
          "An der Steckdose, mit einer Lampe als Test",
          "Richtig. Geh den Weg von der Wand nach innen: Steckdose, Netzkabel, Schalter am Netzteil.",
        ],
        [
          "Beim Prozessor",
          "Ohne Strom startet gar nichts. Prüf erst den Weg bis zum Netzteil.",
        ],
        [
          "Bei der Grafikkarte",
          "Bei einem völlig dunklen PC ist sie nicht der erste Verdächtige.",
        ]
      ),
      q(
        "f6",
        "/fehler/startprobleme/pc-geht-nicht-an/",
        "Ein frisch gebauter PC: Die Lüfter zucken kurz und stehen sofort still. Was steckt meist dahinter?",
        [
          "Ein Kurzschluss, etwa eine lose Schraube am Board",
          "Genau. Das Netzteil schaltet zum Schutz ab. Meist berührt etwas das Board, das es nicht berühren sollte.",
        ],
        [
          "Ein fehlender Grafiktreiber",
          "Treiber spielen erst unter Windows eine Rolle. Hier schaltet schon das Netzteil ab.",
        ],
        [
          "Der Speicher wird ausgemessen",
          "Dann laufen die Lüfter weiter, nur das Bild bleibt eine Weile schwarz.",
        ]
      ),
      q(
        "f7",
        "/fehler/diagnose/debug-leds-und-pieptoene/",
        "Neuer PC, kein Bild, die DRAM-LED leuchtet. Was tust du zuerst?",
        [
          "Warten, bis zu zehn Minuten",
          "Richtig. Das Board misst den Speicher aus. Jedes Ausschalten lässt es von vorn beginnen.",
        ],
        [
          "Den Speicher sofort reklamieren",
          "Beim ersten Start ist die leuchtende DRAM-LED zunächst normal.",
        ],
        [
          "Mehrmals aus- und einschalten",
          "Damit beginnt das Ausmessen jedes Mal von vorn.",
        ]
      ),
      q(
        "f8",
        "/fehler/diagnose/debug-leds-und-pieptoene/",
        "Beim Start leuchten die Debug-LEDs nacheinander kurz auf. Welche zählt?",
        [
          "Nur die, die dauerhaft leuchtet",
          "Genau. Jede Station leuchtet kurz und erlischt, sobald sie geschafft ist. Hängt der Start, bleibt ihre LED an.",
        ],
        [
          "Die erste, die aufleuchtet",
          "Das kurze Aufleuchten jeder Station ist normal.",
        ],
        [
          "Alle, die einmal geleuchtet haben",
          "Nur die LED, an der der Start hängen bleibt, nennt dir die Station.",
        ]
      ),
      q(
        "f9",
        "/fehler/diagnose/debug-leds-und-pieptoene/",
        "Die zweistellige Anzeige bleibt bei AA stehen, der Bildschirm ist schwarz. Wo suchst du?",
        [
          "Bei Monitor, Kabel oder Treiber",
          "Richtig. AA heißt, der Start wurde an das Betriebssystem übergeben. An der Hardware liegt es dann nicht.",
        ],
        [
          "Beim Arbeitsspeicher",
          "AA ist kein Fehlercode, der Start ist schon durch.",
        ],
        [
          "Beim Prozessor",
          "Der Start ist bis zum Betriebssystem gekommen. Der Prozessor arbeitet also.",
        ]
      ),
      q(
        "f10",
        "/fehler/startprobleme/ram-nicht-vollstaendig/",
        "Windows zeigt nur 16 von 32 GB. Was ist die häufigste Ursache?",
        [
          "Ein Riegel sitzt nicht ganz im Slot",
          "Genau. Er braucht mehr Druck, als man sich traut, und eine Seite bleibt gern einen Millimeter zu hoch stehen.",
        ],
        [
          "Windows kann nicht mehr als 16 GB nutzen",
          "Fehlt die Hälfte, wird ein Riegel nicht erkannt. An Windows liegt das nicht.",
        ],
        [
          "Die Grafik im Prozessor belegt die Hälfte",
          "Die zweigt sich nur ein bis zwei Gigabyte ab.",
        ]
      ),
      q(
        "f11",
        "/fehler/startprobleme/ram-nicht-vollstaendig/",
        "Beim Einzeltest fällt ein Riegel in beiden Slots aus. Was folgt daraus?",
        [
          "Der Riegel ist defekt, tausch das ganze Kit um",
          "Richtig. Nicht den einzelnen Riegel ersetzen, sondern das Kit.",
        ],
        ["Der Slot ist defekt", "Dann fiele ein Slot mit beiden Riegeln aus."],
        [
          "Das Speicherprofil ist zu schnell",
          "Darauf deutet es, wenn einzeln alles läuft und nur beide zusammen nicht.",
        ]
      ),
      q(
        "f12",
        "/fehler/anschluesse-und-netzwerk/monitor-hertz/",
        "Dein neuer Monitor kann 165 Hz, wirkt aber nicht flüssiger als der alte. Was prüfst du zuerst?",
        [
          "Die Aktualisierungsrate in den Anzeigeeinstellungen von Windows",
          "Genau. Windows startet einen neuen Monitor oft mit sicheren 60 Hz.",
        ],
        [
          "Die FPS-Anzeige im Spiel",
          "Sie zeigt, wie viele Bilder die Grafikkarte rechnet, nicht, wie viele der Monitor zeigt.",
        ],
        [
          "Ob die Grafikkarte zu langsam ist",
          "Erst die Einstellung prüfen. Die dauert dreißig Sekunden.",
        ]
      ),
      q(
        "f13",
        "/fehler/anschluesse-und-netzwerk/monitor-hertz/",
        "Bei hoher Bildrate wird das Bild über DisplayPort zwischendurch kurz schwarz. Was verdächtigst du zuerst?",
        [
          "Das Kabel",
          "Richtig. Für hohe Bildraten zählt ein zertifiziertes Kabel. Längere oder namenlose Kabel sind dann oft der Engpass.",
        ],
        [
          "Die Grafikkarte",
          "Erst das einfachste Teil prüfen. Bei kurzen Aussetzern ist das Kabel der erste Verdächtige.",
        ],
        [
          "Das Netzteil",
          "Kurze Aussetzer bei hoher Bildrate deuten auf die Übertragung, also das Kabel.",
        ]
      ),
      q(
        "f14",
        "/fehler/leistung-und-temperatur/pc-zu-heiss/",
        "Die CPU springt in wenigen Sekunden auf 90 Grad, schon im BIOS. Wo liegt das Problem?",
        [
          "Die Wärme kommt nicht vom Chip zum Kühler",
          "Genau. Prüf Schutzfolie, Sitz des Kühlers, Paste und ob Lüfter oder Pumpe laufen.",
        ],
        [
          "Das Gehäuse hat zu wenig Lüfter",
          "Fehlt der Luftwechsel, steigen die Temperaturen langsam über Minuten.",
        ],
        [
          "Der Kühler ist verstaubt",
          "Auch das zeigt sich als langsamer Anstieg, nicht als Sprung in Sekunden.",
        ]
      ),
      q(
        "f15",
        "/fehler/abstuerze/bluescreen/",
        "Bluescreens kommen alle paar Tage, jedes Mal mit einem anderen Code. Was steckt meist dahinter?",
        [
          "Hardware, besonders der Arbeitsspeicher",
          "Richtig. Verfälscht der Speicher hin und wieder ein Bit, trifft es jedes Mal eine andere Stelle.",
        ],
        [
          "Ein einzelner fehlerhafter Treiber",
          "Ein Treiber stolpert immer an derselben Stelle und erzeugt deshalb immer denselben Code.",
        ],
        [
          "Ein einmaliger Zufall",
          "Bei einem einzigen Bluescreen ja. Eine Häufung mit wechselnden Codes spricht für Hardware.",
        ]
      ),
    ],
  },
]

export const getQuiz = (id: string) => QUIZZES.find((quiz) => quiz.id === id)
