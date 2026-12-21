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
  g(
    "lga-1700",
    "LGA 1700",
    "Intel-Sockel für die Core-Prozessoren der 12. bis 14. Generation. Die Kontakte sitzen als Federn im Sockel, der Prozessor hat nur flache Kontaktflächen.",
    "/grundlagen/kompatibilitaet/sockel-und-chipsatz/"
  ),
  g(
    "lga-1851",
    "LGA 1851",
    "Intel-Sockel der Core-Ultra-200S-Prozessoren. Die Kühlerhalterung hat dieselben Lochabstände wie LGA 1700.",
    "/grundlagen/kompatibilitaet/sockel-und-chipsatz/"
  ),
  g(
    "am4",
    "AM4",
    "Älterer AMD-Sockel für Ryzen 1000 bis 5000 mit DDR4. Hier sitzen die Pins noch am Prozessor.",
    "/grundlagen/kompatibilitaet/sockel-und-chipsatz/"
  ),
  g(
    "ddr4",
    "DDR4",
    "Vorgänger von DDR5, bei AM4 und vielen Intel-Boards der 12. bis 14. Generation. DDR4 und DDR5 passen mechanisch nicht in denselben Steckplatz.",
    "/grundlagen/komponenten/arbeitsspeicher/"
  ),
  g(
    "gddr",
    "GDDR6 und GDDR7",
    "Speicherarten auf Grafikkarten, gebaut für hohe Bandbreite. GDDR7 steckt in den Karten der RTX-50-Reihe.",
    "/grundlagen/leistung/vram/"
  ),
  g(
    "mt-s",
    "MT/s",
    "Megatransfers pro Sekunde, die übliche Angabe für die Datenrate von Arbeitsspeicher. DDR5-6000 schafft 6000 MT/s, oft steht dafür fälschlich MHz.",
    "/grundlagen/komponenten/arbeitsspeicher/"
  ),
  g(
    "single-channel",
    "Single Channel",
    "Nur ein Speicherkanal ist belegt, meist weil nur ein Riegel steckt. Die Bandbreite ist dann nur halb so groß wie im Dual Channel.",
    "/bauen/zusammenbau/ram-einbauen/"
  ),
  g(
    "ecc",
    "ECC",
    "Fehlerkorrektur im Arbeitsspeicher. Am Desktop selten, weil Prozessor, Board und Riegel sie unterstützen müssen. Das On-Die-ECC jedes DDR5-Riegels ist etwas anderes.",
    "/grundlagen/komponenten/arbeitsspeicher/"
  ),
  g(
    "3d-v-cache",
    "3D V-Cache",
    "AMD-Technik, bei der zusätzlicher Cache auf den Prozessor gestapelt wird. Spiele profitieren besonders, erkennbar am X3D im Namen.",
    "/grundlagen/komponenten/prozessor/"
  ),
  g(
    "p-und-e-kerne",
    "P-Kerne und E-Kerne",
    "Intel kombiniert schnelle Performance-Kerne mit sparsamen Efficiency-Kernen. Windows verteilt die Arbeit, Spiele laufen vor allem auf den P-Kernen.",
    "/grundlagen/komponenten/prozessor/"
  ),
  g(
    "smt",
    "SMT und Hyper-Threading",
    "Ein Kern bearbeitet zwei Threads gleichzeitig. Das hilft vielen Programmen, in Spielen bringt es meist wenig.",
    "/grundlagen/komponenten/prozessor/"
  ),
  g(
    "igpu",
    "iGPU",
    "Im Prozessor eingebaute Grafik. Reicht für Büro und Video und hilft bei der Fehlersuche, wenn die Grafikkarte streikt.",
    "/grundlagen/komponenten/prozessor/"
  ),
  g(
    "boost-takt",
    "Boost-Takt",
    "Höchster Takt, den ein Chip erreicht, solange Temperatur und Stromgrenze es zulassen. Unter Dauerlast liegt der Takt oft darunter.",
    "/grundlagen/komponenten/prozessor/"
  ),
  g(
    "power-limit",
    "Power Limit",
    "Grenze, wie viel Leistung ein Prozessor dauerhaft und kurzzeitig aufnehmen darf, bei Intel PL1 und PL2, bei AMD PPT. Bestimmt Verbrauch und Wärme oft stärker als die TDP.",
    "/grundlagen/leistung/tdp-und-verbrauch/"
  ),
  g(
    "curve-optimizer",
    "Curve Optimizer",
    "AMD-Funktion im BIOS, mit der sich die Spannung je Kern absenken lässt. Zu viel Absenkung zeigt sich oft erst im Leerlauf als Absturz.",
    "/bauen/optimieren/undervolting/"
  ),
  g(
    "pbo",
    "PBO",
    "Precision Boost Overdrive: AMDs automatisches Übertakten über höhere Stromgrenzen. Mehr Wärme für meist nur wenige Prozent Leistung.",
    "/bauen/optimieren/uebertakten/"
  ),
  g(
    "v-sync",
    "V-Sync",
    "Gleicht die Bildausgabe an die Bildwiederholrate des Monitors an. Verhindert Bildrisse, verzögert aber die Reaktion auf Eingaben.",
    "/kaufen/kaufberatung/monitor-kaufen/"
  ),
  g(
    "vrr",
    "VRR (G-Sync, FreeSync)",
    "Der Monitor passt seine Bildwiederholrate an die Grafikkarte an. Keine Bildrisse und weniger Ruckeln als mit V-Sync.",
    "/kaufen/kaufberatung/monitor-kaufen/"
  ),
  g(
    "tearing",
    "Tearing",
    "Ein waagerechter Bildriss, wenn der Monitor Teile von zwei Bildern gleichzeitig zeigt. VRR oder V-Sync verhindern ihn.",
    "/kaufen/kaufberatung/monitor-kaufen/"
  ),
  g(
    "bildwiederholrate",
    "Bildwiederholrate",
    "Wie oft der Monitor pro Sekunde ein neues Bild zeigt, in Hertz. 144 Hz zeigen nur dann 144 Bilder, wenn der PC sie auch liefert.",
    "/fehler/anschluesse-und-netzwerk/monitor-hertz/"
  ),
  g(
    "upscaling",
    "Upscaling (DLSS, FSR, XeSS)",
    "Das Spiel rechnet in niedrigerer Auflösung, ein Verfahren rechnet das Bild auf die Bildschirmauflösung hoch. Mehr FPS bei fast gleichem Bild.",
    "/grundlagen/leistung/aufloesung-und-upscaling/"
  ),
  g(
    "frame-generation",
    "Frame Generation",
    "Die Grafikkarte berechnet zusätzliche Zwischenbilder. Die FPS-Zahl steigt, die Reaktion auf Eingaben wird dadurch aber nicht schneller.",
    "/grundlagen/leistung/aufloesung-und-upscaling/"
  ),
  g(
    "raytracing",
    "Raytracing",
    "Licht, Schatten und Spiegelungen werden über Strahlen berechnet. Sieht realistischer aus, kostet aber viel Leistung und Grafikspeicher.",
    "/grundlagen/komponenten/grafikkarte/"
  ),
  g(
    "wqhd",
    "WQHD",
    "Auflösung von 2560 × 1440 Bildpunkten. Gilt als guter Kompromiss aus Schärfe und Leistungsbedarf.",
    "/grundlagen/leistung/aufloesung-und-upscaling/"
  ),
  g(
    "uhd",
    "4K und UHD",
    "3840 × 2160 Bildpunkte, viermal so viele wie Full HD. Braucht für hohe Bildraten eine starke Grafikkarte oder Upscaling.",
    "/grundlagen/leistung/aufloesung-und-upscaling/"
  ),
  g(
    "ppi",
    "PPI",
    "Bildpunkte pro Zoll. Zusammen mit dem Sitzabstand bestimmt das, wie scharf ein Monitor wirkt.",
    "/kaufen/kaufberatung/monitor-kaufen/"
  ),
  g(
    "displayport",
    "DisplayPort",
    "Monitoranschluss, bei hohen Bildraten oft die sichere Wahl. Das Kabel gehört an die Grafikkarte, nicht an das Mainboard.",
    "/fehler/anschluesse-und-netzwerk/monitor-hertz/"
  ),
  g(
    "hdmi",
    "HDMI",
    "Anschluss für Monitore und Fernseher. Für hohe Bildraten in hoher Auflösung braucht es HDMI 2.1 an Karte, Kabel und Bildschirm.",
    "/fehler/anschluesse-und-netzwerk/monitor-hertz/"
  ),
  g(
    "pcie-generation",
    "PCIe 4.0 und 5.0",
    "Generationen der PCIe-Schnittstelle, jede verdoppelt die Datenrate je Lane. Alle passen zueinander, es gilt die niedrigere Generation.",
    "/grundlagen/kompatibilitaet/pcie-lanes/"
  ),
  g(
    "x16-slot",
    "x16-Steckplatz",
    "Langer PCIe-Steckplatz für die Grafikkarte. Ein langer Steckplatz kann elektrisch trotzdem nur mit vier oder acht Lanes angebunden sein.",
    "/grundlagen/kompatibilitaet/pcie-lanes/"
  ),
  g(
    "riser",
    "Riser-Kabel",
    "Verlängerung, mit der die Grafikkarte senkrecht oder versetzt eingebaut wird. Es muss zur PCIe-Generation von Board und Karte passen.",
    "/bauen/zusammenbau/grafikkarte-einbauen/"
  ),
  g(
    "eps",
    "EPS-Stecker (CPU 8-Pin)",
    "Stromstecker für den Prozessor, oben links auf dem Mainboard. Fehlt er, startet der PC meist ohne Bild.",
    "/bauen/zusammenbau/netzteil-einbauen/"
  ),
  g(
    "atx-24-pin",
    "24-Pin-Stecker",
    "Hauptstromstecker des Mainboards. Er muss vollständig einrasten, sonst startet der PC nicht oder nur sporadisch.",
    "/bauen/zusammenbau/netzteil-einbauen/"
  ),
  g(
    "pcie-8-pin",
    "PCIe 8-Pin",
    "Stromstecker für Grafikkarten, ausgelegt für bis zu 150 Watt je Stecker. Je Buchse an der Karte möglichst ein eigenes Kabel nutzen.",
    "/grundlagen/komponenten/netzteil/"
  ),
  g(
    "atx-3",
    "ATX 3.1",
    "Aktuelle Netzteilnorm. Sie verlangt Reserven für kurze Lastspitzen moderner Grafikkarten und bringt den Anschluss 12V-2x6 mit.",
    "/kaufen/kaufberatung/netzteil-kaufen/"
  ),
  g(
    "lastspitzen",
    "Lastspitzen",
    "Sehr kurze Stromspitzen der Grafikkarte, deutlich über ihrem Nennverbrauch. Ältere oder knapp bemessene Netzteile schalten dabei manchmal ab.",
    "/grundlagen/komponenten/netzteil/"
  ),
  g(
    "sfx",
    "SFX",
    "Kleine Netzteilbauform für kompakte Gehäuse. Bei gleicher Leistung meist teurer als ein ATX-Netzteil.",
    "/grundlagen/kompatibilitaet/formfaktoren-und-masse/"
  ),
  g(
    "micro-atx",
    "Micro-ATX",
    "Mainboardformat zwischen ATX und Mini-ITX. Weniger Steckplätze, dafür oft günstiger und in kleineren Gehäusen.",
    "/grundlagen/kompatibilitaet/formfaktoren-und-masse/"
  ),
  g(
    "e-atx",
    "E-ATX",
    "Breiteres Mainboardformat für viel Ausstattung. Passt nur in Gehäuse, die es ausdrücklich unterstützen.",
    "/grundlagen/kompatibilitaet/formfaktoren-und-masse/"
  ),
  g(
    "radiator",
    "Radiator",
    "Kühlkörper einer Wasserkühlung, durch den Lüfter Luft drücken. Die Größe richtet sich nach den Lüftern: 240, 280 oder 360 Millimeter.",
    "/grundlagen/komponenten/kuehlung/"
  ),
  g(
    "turmkuehler",
    "Turmkühler",
    "Luftkühler mit senkrechtem Lamellenblock und Heatpipes. Seine Bauhöhe muss ins Gehäuse passen.",
    "/kaufen/kaufberatung/kuehler-kaufen/"
  ),
  g(
    "statischer-druck",
    "Statischer Druck",
    "Wie gut ein Lüfter Luft gegen einen Widerstand drückt, etwa durch Radiator oder Staubfilter. Wichtiger als die reine Fördermenge, wo es eng wird.",
    "/bauen/optimieren/luefterkurven/"
  ),
  g(
    "luefterkurve",
    "Lüfterkurve",
    "Legt fest, wie schnell ein Lüfter bei welcher Temperatur dreht. Eine flache Kurve hält den PC im Alltag leise.",
    "/bauen/optimieren/luefterkurven/"
  ),
  g(
    "daisy-chain",
    "Daisy Chain",
    "Lüfter oder Beleuchtung werden hintereinander an ein Kabel gehängt. Das spart Anschlüsse am Mainboard und Kabel im Gehäuse.",
    "/bauen/zusammenbau/kabelmanagement/"
  ),
  g(
    "argb",
    "ARGB",
    "Adressierbare Beleuchtung, bei der jede LED einzeln steuerbar ist. Anschluss mit 5 Volt und drei Pins, nicht mit dem 12-Volt-RGB-Anschluss verwechseln.",
    "/bauen/zusammenbau/kabelmanagement/"
  ),
  g(
    "kabelmanagement",
    "Kabelmanagement",
    "Kabel hinter dem Mainboardschlitten verlegen und bündeln. Sieht ordentlich aus und lässt die Luft frei strömen.",
    "/bauen/zusammenbau/kabelmanagement/"
  ),
  g(
    "hdd",
    "HDD",
    "Festplatte mit drehenden Scheiben. Viel Platz für wenig Geld, aber deutlich langsamer als eine SSD.",
    "/grundlagen/komponenten/ssd-und-hdd/"
  ),
  g(
    "dram-cache",
    "DRAM-Cache",
    "Zwischenspeicher auf manchen SSDs für die Zuordnungstabelle. SSDs ohne ihn nutzen oft einen kleinen Teil des Arbeitsspeichers (HMB).",
    "/kaufen/kaufberatung/ssd-kaufen/"
  ),
  g(
    "slc-cache",
    "SLC-Cache",
    "Schneller Zwischenspeicher einer SSD beim Schreiben. Ist er voll, sinkt die Schreibrate oft deutlich.",
    "/kaufen/kaufberatung/ssd-kaufen/"
  ),
  g(
    "tlc-qlc",
    "TLC und QLC",
    "Wie viele Bits eine Speicherzelle hält, drei oder vier. QLC ist günstiger, verträgt aber weniger Schreibvorgänge und wird bei vollem Cache langsamer.",
    "/kaufen/kaufberatung/ssd-kaufen/"
  ),
  g(
    "smart",
    "SMART-Werte",
    "Gesundheitsdaten, die SSDs und Festplatten selbst aufzeichnen. Tools wie CrystalDiskInfo lesen sie aus.",
    "/fehler/diagnose/diagnose-tools/"
  ),
  g(
    "gpt",
    "GPT und MBR",
    "Zwei Arten, ein Laufwerk aufzuteilen. Windows 11 startet nur von GPT und mit UEFI.",
    "/bauen/erster-start/windows-installieren/"
  ),
  g(
    "secure-boot",
    "Secure Boot",
    "UEFI-Funktion, die beim Start nur signierte Programme zulässt. Windows 11 verlangt einen PC, der sie beherrscht.",
    "/bauen/erster-start/bios-grundeinstellungen/"
  ),
  g(
    "tpm",
    "TPM",
    "Sicherheitschip, heute meist im Prozessor eingebaut, bei AMD als fTPM, bei Intel als PTT. Windows 11 verlangt TPM 2.0.",
    "/bauen/erster-start/windows-installieren/"
  ),
  g(
    "cmos-reset",
    "CMOS-Reset",
    "Setzt das BIOS auf Werkseinstellungen zurück, per Jumper, Taster oder durch Entfernen der Knopfzelle.",
    "/fehler/startprobleme/kein-bild/"
  ),
  g(
    "q-code",
    "Q-Code",
    "Zweistellige Anzeige auf manchen Mainboards, die zeigt, an welcher Stelle der Start hängt. Auch POST-Code genannt.",
    "/fehlercodes/#code"
  ),
  g(
    "debug-leds",
    "Debug-LEDs",
    "Vier Leuchten für CPU, DRAM, VGA und BOOT. Die Leuchte, die stehen bleibt, zeigt das Problem.",
    "/fehler/diagnose/debug-leds-und-pieptoene/"
  ),
  g(
    "minimalsystem",
    "Minimalsystem",
    "Nur Prozessor, Kühler, ein RAM-Riegel, Netzteil und bei Bedarf die Grafikkarte. Damit grenzt man Startprobleme ein.",
    "/fehler/diagnose/minimalsystem/"
  ),
  g(
    "treiber",
    "Treiber",
    "Software, über die das Betriebssystem ein Gerät anspricht. Grafiktreiber kommen direkt von AMD, Intel oder Nvidia.",
    "/bauen/erster-start/treiber-und-updates/"
  ),
  g(
    "chipsatztreiber",
    "Chipsatztreiber",
    "Treiber für die Funktionen des Mainboards. Fehlt er, laufen USB oder die Energieverwaltung oft nicht rund.",
    "/bauen/erster-start/treiber-und-updates/"
  ),
  g(
    "ereignisanzeige",
    "Ereignisanzeige",
    "Windows-Protokoll aller Fehler und Warnungen. Zeigt, was kurz vor einem Absturz passiert ist.",
    "/fehler/diagnose/protokolle-auswerten/"
  ),
  g(
    "kernel-power-41",
    "Kernel-Power 41",
    "Windows-Eintrag nach einem unerwarteten Abschalten. Er sagt nur, dass der PC hart aus war, nicht warum.",
    "/fehler/abstuerze/absturz-unter-last/"
  ),
  g(
    "stoppcode",
    "Stoppcode",
    "Fehlername auf dem Bluescreen, etwa MEMORY_MANAGEMENT. Er gibt die Richtung der Suche vor.",
    "/fehler/abstuerze/bluescreen/"
  ),
  g(
    "stresstest",
    "Stresstest",
    "Volle Last über längere Zeit, um Stabilität und Temperaturen zu prüfen.",
    "/bauen/erster-start/stabilitaetstest/"
  ),
  g(
    "speichertest",
    "Speichertest",
    "Prüft den Arbeitsspeicher auf Fehler, etwa mit MemTest86. Mehrere Durchgänge finden auch seltene Fehler.",
    "/bauen/erster-start/stabilitaetstest/"
  ),
  g(
    "uebertakten",
    "Übertakten",
    "Den Takt über die Werkseinstellung anheben. Bringt etwas Leistung, kostet Strom und Wärme und kann die Stabilität gefährden.",
    "/bauen/optimieren/uebertakten/"
  ),
  g(
    "gewaehrleistung",
    "Gewährleistung",
    "Gesetzliche Pflicht des Händlers, für Mängel einzustehen, die schon beim Kauf da waren. Garantie ist dagegen eine freiwillige Zusage des Herstellers.",
    "/kaufen/preise-und-deals/garantie-und-widerruf/"
  ),
  g(
    "garantie",
    "Garantie",
    "Freiwillige Zusage des Herstellers, oft länger als die Gewährleistung. Die Bedingungen legt der Hersteller selbst fest.",
    "/kaufen/preise-und-deals/garantie-und-widerruf/"
  ),
  g(
    "widerrufsrecht",
    "Widerrufsrecht",
    "Bei Onlinekäufen kannst du in der EU binnen 14 Tagen ohne Angabe von Gründen vom Kauf zurücktreten.",
    "/kaufen/preise-und-deals/garantie-und-widerruf/"
  ),
  g(
    "1-prozent-low",
    "1%-Low",
    "Bildrate der langsamsten ein Prozent aller Bilder. Zeigt Ruckler besser als der Durchschnittswert.",
    "/grundlagen/leistung/fps-und-frametimes/"
  ),
  g(
    "latenz",
    "Latenz",
    "Beim Arbeitsspeicher die Wartezeit, bis Daten ankommen. Sie ergibt sich aus Datenrate und CL zusammen, nicht aus einem der beiden allein.",
    "/grundlagen/komponenten/arbeitsspeicher/"
  ),
  g(
    "shroud",
    "Netzteilabdeckung",
    "Blech über dem Netzteil, das Kabel versteckt und den Luftstrom lenkt. Im Englischen oft Shroud genannt.",
    "/grundlagen/komponenten/gehaeuse/"
  ),
  g(
    "staubfilter",
    "Staubfilter",
    "Gitter vor den Lufteinlässen, das Staub zurückhält. Regelmäßig reinigen, sonst fehlt dem PC Luft.",
    "/bauen/optimieren/reinigen-und-warten/"
  ),
  g(
    "ueberdruck",
    "Überdruck",
    "Mehr Luft wird hinein- als hinausgeblasen. Staub kommt dann vor allem durch die Filter ins Gehäuse.",
    "/grundlagen/komponenten/gehaeuse/"
  ),
  g(
    "wifi-7",
    "Wi-Fi 7",
    "Aktueller WLAN-Standard, der auch das 6-GHz-Band nutzt. Router und WLAN-Karte müssen ihn beide beherrschen.",
    "/fehler/anschluesse-und-netzwerk/wlan-und-lan/"
  ),
  g(
    "lan-2-5-gbit",
    "2,5-Gbit-LAN",
    "Netzwerkanschluss mit zweieinhalbfacher Gigabit-Geschwindigkeit, auf vielen aktuellen Boards Standard. Der Rest des Netzes muss mithalten, sonst bleibt es bei 1 Gbit/s.",
    "/fehler/anschluesse-und-netzwerk/wlan-und-lan/"
  ),
]

export const getTerm = (id: string) => GLOSSARY.find((entry) => entry.id === id)
