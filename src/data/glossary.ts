export type GlossaryTerm = {
  id: string
  term: string
  definition: string
  href?: string
}

const g = (
  id: string,
  term: string,
  definition: string,
  href?: string
): GlossaryTerm => ({ id, term, definition, href })

const K = "/grundlagen/komponenten"

/** Begriffe für Glossarseite, Suche und Tooltips (`<GlossaryTooltip termKey="...">`) */
export const GLOSSARY: GlossaryTerm[] = [
  g(
    "80-plus",
    "80 PLUS",
    "Zertifikat für die Effizienz von Netzteilen. Je höher die Stufe (Bronze bis Titanium), desto weniger Strom geht als Wärme verloren. Über die Qualität der Bauteile sagt es nichts.",
    `${K}/netzteil/`
  ),
  g(
    "aio",
    "AiO",
    "All-in-One-Wasserkühlung: geschlossener Kreislauf aus Pumpe, Schläuchen und Radiator, fertig befüllt.",
    `${K}/kuehlung/`
  ),
  g(
    "airflow",
    "Airflow",
    "Der Luftstrom durchs Gehäuse. Üblich ist: vorne und unten rein, hinten und oben raus.",
    `${K}/gehaeuse/`
  ),
  g(
    "am5",
    "AM5",
    "Aktueller AMD-Sockel für Desktop-CPUs mit DDR5. Die Kontaktfedern sitzen im Mainboard, nicht an der CPU."
  ),
  g(
    "atx",
    "ATX",
    "Standard für Mainboards (30,5 × 24,4 cm), Netzteile und Gehäuse. Kleinere Formate sind Micro-ATX und Mini-ITX.",
    "/grundlagen/kompatibilitaet/formfaktoren-und-masse/"
  ),
  g(
    "abstandshalter",
    "Abstandshalter",
    "Kleine Gewindebolzen im Gehäuse, auf denen das Mainboard liegt. Sie verhindern Kontakt zwischen Platine und Blech."
  ),
  g(
    "bios",
    "BIOS / UEFI",
    "Die Firmware des Mainboards. Sie startet die Hardware, bevor Windows oder Linux übernimmt. Moderne Boards nutzen UEFI, der Name BIOS hat sich gehalten.",
    "/bauen/erster-start/bios-grundeinstellungen/"
  ),
  g(
    "bios-flashback",
    "BIOS Flashback",
    "Funktion, mit der sich das BIOS ohne CPU und Bild per USB-Stick aktualisieren lässt.",
    "/bauen/erster-start/bios-update/"
  ),
  g(
    "bluescreen",
    "Bluescreen",
    "Fehlerbild von Windows nach einem schweren Absturz. Der Stoppcode gibt einen ersten Hinweis auf die Ursache.",
    "/fehler/abstuerze/bluescreen/"
  ),
  g(
    "cache",
    "Cache",
    "Sehr schneller, kleiner Speicher direkt in der CPU. Viel L3-Cache hilft besonders in Spielen."
  ),
  g(
    "chipsatz",
    "Chipsatz",
    "Baustein auf dem Mainboard, der USB, SATA und zusätzliche PCIe-Lanes bereitstellt und festlegt, welche Funktionen verfügbar sind.",
    "/grundlagen/kompatibilitaet/sockel-und-chipsatz/"
  ),
  g(
    "cpu",
    "CPU",
    "Der Prozessor. Er führt Programme aus und bereitet die Daten für die Grafikkarte vor.",
    `${K}/prozessor/`
  ),
  g(
    "cl",
    "CL (CAS-Latenz)",
    "Wartezeit des Arbeitsspeichers in Takten. Nur zusammen mit dem Takt aussagekräftig: DDR5-6000 CL30 reagiert genauso schnell wie DDR5-6400 CL32."
  ),
  g(
    "ddr5",
    "DDR5",
    "Aktuelle Generation von Arbeitsspeicher. Mechanisch nicht mit DDR4 kompatibel, die Kerbe sitzt an anderer Stelle."
  ),
  g(
    "dual-channel",
    "Dual Channel",
    "Zwei RAM-Riegel arbeiten parallel und verdoppeln die Bandbreite. Dafür müssen sie in den richtigen Slots stecken, meist 2 und 4.",
    `${K}/arbeitsspeicher/`
  ),
  g(
    "dual-rank",
    "Dual Rank",
    "Aufbau eines RAM-Riegels mit zwei Speichergruppen. Kann etwas schneller sein, belastet aber den Speichercontroller stärker."
  ),
  g(
    "esd",
    "ESD",
    "Elektrostatische Entladung. Sie kann Bauteile beschädigen, oft ohne sichtbare Spur. Regelmäßiges Erden beugt vor.",
    "/bauen/vorbereitung/arbeitsplatz-und-esd/"
  ),
  g(
    "expo-xmp",
    "EXPO und XMP",
    "Gespeicherte Profile für den vollen RAM-Takt, EXPO von AMD, XMP von Intel. Ohne aktiviertes Profil läuft der Speicher langsamer als beworben.",
    "/grundlagen/kompatibilitaet/ram-kompatibilitaet/"
  ),
  g(
    "flaschenhals",
    "Flaschenhals",
    "Das Bauteil, das die Leistung gerade begrenzt. Je nach Spiel und Auflösung kann das wechseln.",
    "/grundlagen/leistung/flaschenhals/"
  ),
  g(
    "fps",
    "FPS",
    "Bilder pro Sekunde. Wichtiger für das Gefühl ist, wie gleichmäßig sie kommen.",
    "/grundlagen/leistung/fps-und-frametimes/"
  ),
  g(
    "frametime",
    "Frametime",
    "Zeit zwischen zwei Bildern in Millisekunden. Schwankt sie stark, ruckelt es trotz hoher FPS."
  ),
  g(
    "frontpanel",
    "Frontpanel",
    "Anschlüsse und Taster an der Gehäusevorderseite, verbunden über eine kleine Stiftleiste unten am Mainboard.",
    "/bauen/zusammenbau/frontpanel-anschliessen/"
  ),
  g(
    "gpu",
    "GPU",
    "Der Grafikprozessor. Er berechnet das Bild und bestimmt in Spielen meist die Leistung.",
    `${K}/grafikkarte/`
  ),
  g(
    "heatpipe",
    "Heatpipe",
    "Kupferrohr mit etwas Flüssigkeit im Inneren, das Wärme durch Verdampfen sehr schnell transportiert."
  ),
  g(
    "io-blende",
    "I/O-Blende",
    "Blech mit Aussparungen für die rückseitigen Anschlüsse des Mainboards. Heute oft schon am Board befestigt."
  ),
  g(
    "lane",
    "PCIe-Lane",
    "Eine einzelne Datenleitung des PCIe-Bus. x16 bedeutet 16 Lanes. Grafikkarten nutzen bis zu 16, NVMe-SSDs meist 4.",
    "/grundlagen/kompatibilitaet/pcie-lanes/"
  ),
  g(
    "m2",
    "M.2",
    "Bauform für flache Steckkarten, vor allem SSDs. M.2 sagt nur etwas über die Form, nicht über die Geschwindigkeit.",
    `${K}/ssd-und-hdd/`
  ),
  g(
    "memory-training",
    "Memory Training",
    "Beim ersten Start testet das Mainboard passende Einstellungen für den Arbeitsspeicher. Das kann mehrere Minuten dauern, der Bildschirm bleibt dabei schwarz."
  ),
  g(
    "mini-itx",
    "Mini-ITX",
    "Kleines Mainboard-Format mit 17 × 17 cm, einem PCIe-Slot und zwei RAM-Slots."
  ),
  g(
    "modular",
    "Modulares Netzteil",
    "Netzteil mit ansteckbaren Kabeln. Wichtig: Kabel nie zwischen verschiedenen Modellen tauschen.",
    `${K}/netzteil/`
  ),
  g(
    "nvme",
    "NVMe",
    "Protokoll für schnelle SSDs über PCIe. Deutlich schneller als SATA, im Alltag spürt man den Unterschied vor allem bei großen Dateien."
  ),
  g(
    "post",
    "POST",
    "Selbsttest beim Einschalten. Schlägt er fehl, zeigen Debug-LEDs oder Pieptöne, welches Bauteil hakt.",
    "/fehler/diagnose/debug-leds-und-pieptoene/"
  ),
  g(
    "pwm",
    "PWM",
    "Steuersignal für vierpolige Lüfter. Damit lässt sich die Drehzahl feiner regeln als über die Spannung."
  ),
  g(
    "qvl",
    "QVL",
    "Liste der vom Mainboard-Hersteller getesteten RAM-Kits. Was nicht draufsteht, kann trotzdem laufen."
  ),
  g(
    "ram",
    "RAM",
    "Arbeitsspeicher. Hält alles bereit, womit der PC gerade arbeitet, und vergisst es ohne Strom.",
    `${K}/arbeitsspeicher/`
  ),
  g(
    "rma",
    "RMA",
    "Rücksendenummer oder Vorgang für eine Reklamation beim Händler oder Hersteller.",
    "/fehler/reparatur/rma/"
  ),
  g(
    "sata",
    "SATA",
    "Älterer Anschluss für SSDs und Festplatten mit eigenem Daten- und Stromkabel."
  ),
  g(
    "sockel",
    "Sockel",
    "Steckplatz der CPU auf dem Mainboard. CPU und Board müssen denselben Sockel haben.",
    "/grundlagen/kompatibilitaet/sockel-und-chipsatz/"
  ),
  g(
    "spulenfiepen",
    "Spulenfiepen",
    "Hochfrequentes Geräusch von Grafikkarte oder Netzteil unter Last. Störend, aber kein Defekt.",
    "/fehler/leistung-und-temperatur/pc-zu-laut/"
  ),
  g(
    "tbw",
    "TBW",
    "Vom Hersteller garantierte Schreibmenge einer SSD in Terabyte. Privat erreicht man sie selten.",
    "/kaufen/kaufberatung/ssd-kaufen/"
  ),
  g(
    "tdp",
    "TDP",
    "Richtwert für die abzuführende Wärme. Der tatsächliche Verbrauch kann deutlich höher liegen.",
    "/grundlagen/leistung/tdp-und-verbrauch/"
  ),
  g(
    "thermal-throttling",
    "Thermal Throttling",
    "Bauteile senken ihren Takt, wenn sie zu heiß werden. Der PC wird langsamer, nimmt aber keinen Schaden."
  ),
  g(
    "undervolting",
    "Undervolting",
    "Absenken der Spannung bei gleicher oder fast gleicher Leistung. Spart Strom, Wärme und Lärm.",
    "/bauen/optimieren/undervolting/"
  ),
  g(
    "vram",
    "VRAM",
    "Eigener Speicher der Grafikkarte, vor allem für Texturen. Ist er voll, ruckelt es oder Texturen werden matschig.",
    "/grundlagen/leistung/vram/"
  ),
  g(
    "vrm",
    "VRM",
    "Spannungswandler auf dem Mainboard. Sie versorgen die CPU mit der passenden Spannung und werden dabei warm."
  ),
  g(
    "waermeleitpaste",
    "Wärmeleitpaste",
    "Füllt winzige Lücken zwischen CPU und Kühler. Ein erbsengroßer Klecks genügt.",
    "/bauen/zusammenbau/cpu-kuehler-montieren/"
  ),
  g(
    "whea",
    "WHEA-Fehler",
    "Von der Hardware gemeldete Fehler in der Windows-Ereignisanzeige, häufig bei instabilen Spannungen oder RAM-Einstellungen.",
    "/fehler/diagnose/protokolle-auswerten/"
  ),
  g(
    "12v-2x6",
    "12V-2x6",
    "16-poliger Stromstecker moderner Grafikkarten, Nachfolger von 12VHPWR. Muss ohne Spalt eingesteckt sein.",
    "/bauen/zusammenbau/grafikkarte-einbauen/"
  ),
]

export const getTerm = (id: string) => GLOSSARY.find((entry) => entry.id === id)
