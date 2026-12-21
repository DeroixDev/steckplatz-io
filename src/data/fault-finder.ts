import type { SceneName } from "@/components/Illustration"

export type FaultResult = {
  type: "result"
  title: string
  text: string
  checks: string[]
  href: string
  linkLabel: string
  /** Passende Stelle im Code-Nachschlager */
  codes?: string
}
export type FaultQuestion = {
  type: "question"
  question: string
  hint?: string
  scene: SceneName
  options: { label: string; next: string }[]
}
export type FaultNode = FaultQuestion | FaultResult

const ask = (
  question: string,
  scene: SceneName,
  options: [string, string][],
  hint?: string
): FaultQuestion => ({
  type: "question",
  question,
  scene,
  hint,
  options: options.map(([label, next]) => ({ label, next })),
})
const result = (
  title: string,
  text: string,
  checks: string[],
  href: string,
  linkLabel = "Zum ausführlichen Artikel",
  codes?: string
): FaultResult => ({
  type: "result",
  title,
  text,
  checks,
  href,
  linkLabel,
  codes,
})
const C = "/fehlercodes/"
const ARTICLE = "Zum ausführlichen Artikel"
const S = "/fehler/startprobleme"
const A = "/fehler/abstuerze"
const L = "/fehler/leistung-und-temperatur"
const N = "/fehler/anschluesse-und-netzwerk"

/** Entscheidungsbaum des Fehlerfinders, Start ist `start` */
export const FAULT_TREE: Record<string, FaultNode> = {
  start: ask("Was macht dein PC?", "bluescreen", [
    ["Er geht gar nicht an", "tot"],
    ["Er läuft, aber der Bildschirm bleibt schwarz", "schwarz"],
    ["Er stürzt ab oder friert ein", "absturz"],
    ["Er ist zu langsam, heiß oder laut", "leistung"],
    ["Ton, USB, Monitor oder Netzwerk spinnt", "geraete"],
  ]),
  tot: ask(
    "Passiert beim Drücken des Einschalters irgendetwas?",
    "netzteil-rueckseite",
    [
      ["Nein, überhaupt nichts", "tot-strom"],
      ["Lüfter zucken kurz, dann ist er wieder aus", "f-kurz"],
      ["Er startet immer wieder neu", "f-schleife"],
    ],
    "Achte auf LEDs am Mainboard, zuckende Lüfter und Geräusche."
  ),
  "tot-strom": ask(
    "Leuchtet am Mainboard eine LED, wenn das Netzteil eingeschaltet ist?",
    "mainboard",
    [
      ["Ja, etwas leuchtet", "r-taster"],
      ["Nein, alles dunkel", "r-strom"],
    ],
    "Viele Boards haben eine kleine Standby-LED. Im Zweifel steht es im Handbuch."
  ),
  schwarz: ask("Ist der PC neu gebaut oder lief er schon?", "board", [
    ["Neu gebaut oder frisch umgebaut", "schwarz-neu"],
    ["Er lief vorher problemlos", "schwarz-alt"],
  ]),
  "schwarz-neu": ask(
    "Steckt das Monitorkabel an der Grafikkarte und beide Stromstecker am Mainboard?",
    "gehaeuse-rueckseite",
    [
      ["Ja, beides geprüft", "schwarz-led"],
      ["Nein oder unsicher", "r-kabel"],
      ["Er piept beim Start", "r-piep"],
    ],
    "Gemeint sind der breite 24-Pin-Stecker und der 8-Pin-Stecker für die CPU oben links."
  ),
  "schwarz-led": ask(
    "Leuchtet eine der Debug-LEDs auf dem Mainboard dauerhaft?",
    "mainboard-oben",
    [
      ["DRAM", "r-ram"],
      ["VGA", "r-gpu"],
      ["CPU", "r-cpu"],
      ["BOOT", "r-boot"],
      ["Eine zweistellige Anzeige zeigt einen Code", "r-postcode"],
      ["Keine oder nicht vorhanden", "r-training"],
    ],
    "Meist vier kleine LEDs mit CPU, DRAM, VGA und BOOT am rechten Rand. Teurere Boards haben zusätzlich eine zweistellige Anzeige."
  ),
  "schwarz-alt": ask("Was hast du zuletzt verändert?", "werkzeug", [
    ["BIOS-Einstellungen oder RAM-Profil", "r-cmos"],
    ["Ein Bauteil getauscht oder den PC bewegt", "r-sitz"],
    ["Nichts", "r-kreuztest"],
  ]),
  absturz: ask("Wie sieht der Absturz aus?", "bluescreen", [
    ["Blauer oder schwarzer Bildschirm mit Fehlercode", "f-bluescreen"],
    ["PC geht schlagartig aus oder startet neu", "f-aus"],
    ["Bild steht, nichts reagiert", "f-freeze"],
    ["Streifen, Punkte oder Flackern im Bild", "f-grafik"],
    ["Nur ein einzelnes Spiel stürzt ab", "f-spiel"],
  ]),
  leistung: ask("Was stört dich am meisten?", "kuehler", [
    ["Es ruckelt trotz guter FPS", "f-ruckler"],
    ["Weniger FPS als erwartet", "f-fps"],
    ["Hohe Temperaturen", "f-heiss"],
    ["Lärm", "f-laut"],
  ]),
  geraete: ask("Was genau macht Probleme?", "peripherie", [
    ["Kein Ton", "f-ton"],
    ["USB-Geräte trennen sich", "f-usb"],
    ["Monitor läuft nur mit 60 Hz", "f-hertz"],
    ["WLAN oder LAN ist langsam", "f-netz"],
    ["Eine SSD fehlt", "f-ssd"],
  ]),

  // Zweite Ebene: jede Frage trennt zwei Ursachen, bevor ein Ergebnis kommt
  "f-kurz": ask(
    "Ist der PC neu gebaut oder lief er schon?",
    "netzteil-rueckseite",
    [
      ["Neu gebaut oder gerade umgebaut", "r-kurz-neu"],
      ["Er lief vorher problemlos", "r-kurz-alt"],
    ]
  ),
  "f-schleife": ask("Kommt zwischendurch ein Bild?", "board", [
    ["Nein, nie ein Bild", "r-schleife"],
    ["Ja, Windows lädt kurz und startet dann neu", "r-schleife-windows"],
    ["Seit einem BIOS-Update oder einer neuen Einstellung", "r-cmos"],
  ]),
  "f-bluescreen": ask(
    "Wann kommt der Bluescreen?",
    "bluescreen",
    [
      ["Beim Spielen oder unter Last", "r-bluescreen"],
      ["Im Leerlauf, beim Surfen oder über Nacht", "r-bs-leerlauf"],
      ["Seit einem neuen Treiber, Update oder Gerät", "r-bs-treiber"],
    ],
    "Den Stoppcode findest du auf dem Bluescreen oder später in der Ereignisanzeige."
  ),
  "f-aus": ask(
    "Wann geht er aus?",
    "netzteil-rueckseite",
    [
      ["Unter Last, CPU oder Grafikkarte über 90 Grad", "r-aus-hitze"],
      ["Unter Last, Temperaturen unauffällig", "r-last"],
      ["Auch im Leerlauf, ohne Muster", "r-aus-leerlauf"],
    ],
    "Temperaturen zeigt zum Beispiel HWiNFO. Lass es beim Spielen mitlaufen und schau nach dem Neustart auf die Höchstwerte."
  ),
  "f-freeze": ask("Läuft der Ton weiter, wenn das Bild steht?", "bluescreen", [
    ["Ja, Ton oder Sprachchat laufen weiter", "r-freeze-grafik"],
    ["Nein, alles steht, auch Maus und Ton", "r-freeze"],
  ]),
  "f-grafik": ask(
    "Siehst du die Fehler auch im BIOS, also vor Windows?",
    "gpu",
    [
      ["Ja, schon im BIOS", "r-grafik-hardware"],
      ["Nein, nur in Windows oder in Spielen", "r-grafik"],
    ]
  ),
  "f-spiel": ask("Was passiert genau?", "bluescreen", [
    ["Das Spiel schließt sich ohne Meldung", "r-spiel"],
    [
      "Eine Meldung nennt Grafiktreiber, DirectX oder „Gerät entfernt“",
      "r-spiel-treiber",
    ],
  ]),
  "f-ruckler": ask("Ruckelt es in allen Spielen?", "gpu", [
    ["Ja, überall, auch in alten oder einfachen Spielen", "r-ruckler-alle"],
    ["Nur in einzelnen, meist neuen Spielen", "r-ruckler"],
  ]),
  "f-fps": ask("War es schon immer so?", "gpu", [
    ["Ja, von Anfang an", "r-fps"],
    ["Nein, früher lief es besser", "r-fps-spaeter"],
  ]),
  "f-heiss": ask(
    "Welches Bauteil wird heiß?",
    "kuehler",
    [
      ["Der Prozessor", "r-heiss-cpu"],
      ["Die Grafikkarte", "r-heiss-gpu"],
      ["Alles gleichermaßen, auch SSD und Mainboard", "r-heiss"],
    ],
    "Die Temperaturen der einzelnen Teile zeigt zum Beispiel HWiNFO."
  ),
  "f-laut": ask("Wie und wann ist es laut?", "kuehler", [
    ["Rauschen schon im Leerlauf", "r-laut-leerlauf"],
    ["Rauschen oder Fiepen nur unter Last", "r-laut"],
    ["Klackern, Schleifen oder Brummen", "r-laut-mechanik"],
  ]),
  "f-ton": ask("Wo steckt dein Kopfhörer oder Lautsprecher?", "peripherie", [
    ["Vorne am Gehäuse", "r-ton-front"],
    ["Hinten am Mainboard, per USB oder über den Monitor", "r-ton"],
  ]),
  "f-usb": ask("Betrifft es ein Gerät oder mehrere?", "peripherie", [
    ["Nur ein bestimmtes Gerät", "r-usb"],
    ["Mehrere, vor allem an den vorderen Anschlüssen", "r-usb-front"],
  ]),
  "f-hertz": ask(
    "Kannst du in Windows mehr als 60 Hz auswählen?",
    "peripherie",
    [
      ["Nein, die Bildrate fehlt in der Liste", "r-hertz"],
      ["Ja, aber in Spielen bleibt es bei 60", "r-hertz-spiel"],
    ],
    "Einstellungen, System, Anzeige, Erweiterte Anzeige."
  ),
  "f-netz": ask("Bist du per Kabel oder per Funk verbunden?", "peripherie", [
    ["WLAN", "r-netz"],
    ["LAN-Kabel", "r-netz-lan"],
  ]),
  "f-ssd": ask(
    "Taucht die SSD im BIOS auf?",
    "board",
    [
      ["Ja, nur Windows zeigt sie nicht", "r-ssd-windows"],
      ["Nein, auch im BIOS fehlt sie", "r-ssd"],
    ],
    "Im BIOS steht die Liste meist unter Storage, NVMe oder Boot."
  ),
  "r-schleife": result(
    "Bootschleife eingrenzen",
    "Startet der PC immer neu, bevor ein Bild kommt, steckt meist der Arbeitsspeicher dahinter.",
    [
      "Bei einem neuen PC zuerst bis zu zehn Minuten warten, er könnte den RAM anlernen",
      "Mit nur einem RAM-Riegel im zweiten Slot starten",
      "BIOS zurücksetzen, damit EXPO oder XMP abgeschaltet ist",
    ],
    `${S}/bootschleife/`
  ),
  "r-kurz-neu": result(
    "Kurzschluss beim Einbau",
    "Zuckt ein neu gebauter PC nur kurz, schaltet meist das Netzteil wegen eines Kurzschlusses ab.",
    [
      "8-Pin-Stecker der CPU auf festen Sitz prüfen",
      "Auf lose Schrauben und falsch gesetzte Abstandshalter achten",
      "Board außerhalb des Gehäuses auf dem Karton testen",
    ],
    `${S}/pc-geht-nicht-an/`
  ),
  "r-taster": result(
    "Wahrscheinlich der Einschalter",
    "Das Board bekommt Strom, das Startsignal kommt aber nicht an.",
    [
      "Stecker PWR_SW am Frontpanel prüfen, Position laut Handbuch",
      "Die beiden PWR_SW-Pins kurz mit einem Schraubendreher überbrücken",
      "Startet der PC so, liegt es am Taster oder seinem Kabel",
    ],
    `${S}/pc-geht-nicht-an/`
  ),
  "r-strom": result(
    "Der Strom kommt nicht an",
    "Ohne Standby-LED endet die Suche meist vor dem Mainboard.",
    [
      "Schalter am Netzteil muss auf I stehen",
      "Andere Steckdose und anderes Kabel testen, ohne Steckdosenleiste",
      "24-Pin-Stecker am Mainboard fest einrasten lassen",
    ],
    `${S}/pc-geht-nicht-an/`
  ),
  "r-kabel": result(
    "Erst die Kabel, dann alles andere",
    "Das ist die häufigste Ursache bei neuen PCs und in einer Minute geprüft.",
    [
      "Monitorkabel an die Grafikkarte, nicht ans Mainboard",
      "8-Pin-Stecker der CPU oben links eingesteckt",
      "Stromkabel der Grafikkarte vollständig eingerastet",
    ],
    `${S}/kein-bild/`
  ),
  "r-ram": result(
    "Arbeitsspeicher sitzt nicht richtig",
    "Die DRAM-LED bedeutet in den meisten Fällen nur: Riegel neu einsetzen.",
    [
      "Strom trennen, beide Riegel heraus und fest wieder hinein, bis es klickt",
      "Mit nur einem Riegel im zweiten Slot testen, dann mit dem anderen",
      "BIOS zurücksetzen",
    ],
    `${S}/kein-bild/`,
    ARTICLE,
    `${C}#dram`
  ),
  "r-gpu": result(
    "Grafikkarte wird nicht erkannt",
    "Sitz und Stromversorgung sind die üblichen Verdächtigen.",
    [
      "Karte ausbauen und neu einsetzen, bis die Raste klickt",
      "Stromstecker ohne Spalt eingesteckt",
      "Wenn die CPU eine eigene Grafikeinheit hat: ohne Karte am Mainboard testen",
    ],
    `${S}/kein-bild/`,
    ARTICLE,
    `${C}#vga`
  ),
  "r-cpu": result(
    "CPU oder BIOS-Version",
    "Bei neuen CPUs ist oft nur das BIOS des Boards zu alt.",
    [
      "Supportliste des Mainboards prüfen: ab welcher BIOS-Version läuft deine CPU?",
      "BIOS Flashback nutzen, wenn vorhanden",
      "8-Pin-Stecker und Kontakte im Sockel kontrollieren",
    ],
    "/grundlagen/kompatibilitaet/sockel-und-chipsatz/",
    ARTICLE,
    `${C}#cpu`
  ),
  "r-boot": result(
    "Kein startfähiges Laufwerk",
    "Die Hardware ist durch, es fehlt nur etwas, von dem der PC starten kann.",
    [
      "Im BIOS nachsehen, ob die SSD erkannt wird",
      "M.2-SSD fest im Slot und verschraubt, SATA-Laufwerk mit Daten- und Stromkabel",
      "Installations-Stick in einen hinteren USB-Port stecken und als Startlaufwerk wählen",
    ],
    "/bauen/erster-start/windows-installieren/",
    ARTICLE,
    `${C}#boot`
  ),
  "r-postcode": result(
    "Den Code nachschlagen",
    "Die Anzeige verrät, bei welchem Schritt der Start hängt. Ein Code, der bleibt, ist der wichtige; durchlaufende Codes sind normal.",
    [
      "Notieren, welcher Code am Ende stehen bleibt",
      "Im Nachschlager eingeben, er nennt Bereich und Ursache",
      "Im Handbuch des Boards gegenlesen, die Tabellen unterscheiden sich je Hersteller",
    ],
    `${C}#code`,
    "Code nachschlagen"
  ),
  "r-piep": result(
    "Die Pieptöne verraten das Bauteil",
    "Viele Boards melden fehlenden RAM oder fehlende Grafik mit einem Tonmuster, bevor ein Bild kommt.",
    [
      "Muster zählen: wie viele Töne, kurz oder lang, wiederholt es sich?",
      "Im Nachschlager das Muster deines BIOS anhören und vergleichen",
      "Meist geht es um RAM oder Grafikkarte: beide neu einsetzen",
    ],
    `${C}#piepen`,
    "Piepcode nachschlagen"
  ),
  "r-training": result(
    "Geduld, dann Minimalsystem",
    "Beim ersten Start kann das Anlernen des RAMs mehrere Minuten dauern.",
    [
      "Bis zu zehn Minuten warten, nicht ausschalten",
      "Alles abziehen, was nicht nötig ist",
      "Mit einem RAM-Riegel und ohne zusätzliche Laufwerke testen",
    ],
    "/fehler/diagnose/minimalsystem/"
  ),
  "r-cmos": result(
    "BIOS zurücksetzen",
    "Eine instabile Einstellung verhindert den Start. Ein Reset macht sie rückgängig.",
    [
      "Strom trennen, dann die Clear-CMOS-Pins kurz überbrücken oder den Taster drücken",
      "Alternativ die Knopfzelle für einige Minuten entfernen",
      "Danach Einstellungen einzeln wieder setzen",
    ],
    `${S}/kein-bild/`
  ),
  "r-sitz": result(
    "Etwas hat sich gelöst",
    "Nach Umbau oder Transport sitzt häufig nur ein Teil nicht mehr fest.",
    [
      "RAM und Grafikkarte neu einsetzen",
      "Alle Stromstecker nachdrücken",
      "Das zuletzt getauschte Teil testweise zurückbauen",
    ],
    `${S}/kein-bild/`
  ),
  "r-kreuztest": result(
    "Schrittweise eingrenzen",
    "Ohne erkennbaren Auslöser hilft nur Ausschließen, Teil für Teil.",
    [
      "Anderen Monitor und anderes Kabel testen",
      "Minimalsystem aufbauen",
      "Teile einzeln in einem anderen PC prüfen",
    ],
    "/fehler/diagnose/minimalsystem/"
  ),
  "r-bluescreen": result(
    "Stoppcode ist der Schlüssel",
    "Der Code sagt, in welche Richtung du suchen musst.",
    [
      "Stoppcode notieren und prüfen, ob es immer derselbe ist",
      "EXPO oder XMP testweise abschalten",
      "Speichertest über Nacht laufen lassen",
    ],
    `${A}/bluescreen/`
  ),
  "r-last": result(
    "Strom oder Temperatur",
    "Schaltet der PC hart ab, schützt sich meist ein Bauteil selbst.",
    [
      "Temperaturen beim Spielen aufzeichnen",
      "Stromstecker der Grafikkarte prüfen, getrennte Kabel statt Doppelstecker",
      "Leistungslimit der Karte testweise senken",
    ],
    `${A}/absturz-unter-last/`
  ),
  "r-freeze": result(
    "Einfrieren eingrenzen",
    "Bleibt der Ton hängen oder läuft er weiter? Das trennt System- von Grafikproblemen.",
    [
      "SMART-Werte der SSD auslesen",
      "Ereignisanzeige zum Zeitpunkt des Absturzes prüfen",
      "RAM-Profil abschalten und beobachten",
    ],
    `${A}/freeze/`
  ),
  "r-grafik": result(
    "Grafikkarte oder Signal",
    "Erst Kabel und Monitor ausschließen, dann die Karte verdächtigen.",
    [
      "Anderes Kabel und anderen Anschluss testen",
      "Treiber sauber neu installieren",
      "Übertaktung zurücknehmen",
    ],
    `${A}/grafikfehler/`
  ),
  "r-spiel": result(
    "Vermutlich nicht die Hardware",
    "Stürzt nur ein Spiel ab, liegt es meist an Dateien, Treiber oder Overlay.",
    [
      "Spieldateien überprüfen lassen",
      "Overlays abschalten",
      "Grafiktreiber aktualisieren oder eine Version zurückgehen",
    ],
    `${A}/spiele-stuerzen-ab/`
  ),
  "r-ruckler": result(
    "Frametimes statt FPS ansehen",
    "Hohe Durchschnittswerte verstecken kurze Hänger.",
    [
      "Frametimes mitschneiden",
      "Texturdetails senken und VRAM-Belegung beobachten",
      "Hintergrundprogramme schließen",
    ],
    `${L}/ruckler/`
  ),
  "r-fps": result(
    "Bremse finden",
    "Oft läuft nur der Arbeitsspeicher unter seinem beworbenen Takt.",
    [
      "EXPO oder XMP im BIOS aktivieren",
      "Prüfen, ob beide Riegel im Dual Channel laufen",
      "Monitor an der Grafikkarte angeschlossen?",
    ],
    `${L}/weniger-leistung-als-erwartet/`
  ),
  "r-heiss": result(
    "Wo entsteht der Hitzestau?",
    "Erst messen, welches Bauteil warm wird, dann handeln.",
    [
      "Schutzfolie am Kühlerboden entfernt?",
      "Lüfterrichtung und Staubfilter prüfen",
      "Seitenteil testweise abnehmen: Sinkt die Temperatur deutlich, fehlt Frischluft",
    ],
    `${L}/pc-zu-heiss/`
  ),
  "r-laut": result(
    "Geräuschquelle finden",
    "Lüfter einzeln kurz anhalten oder im BIOS abschalten, dann hörst du den Schuldigen.",
    [
      "Lüfterkurve flacher einstellen",
      "Vibrationen an Gehäuse und Laufwerken prüfen",
      "Hohes Fiepen nur unter Last: Spulenfiepen, kein Defekt",
    ],
    `${L}/pc-zu-laut/`
  ),
  "r-ton": result(
    "Ausgabegerät prüfen",
    "Windows wählt nach Updates gern ein anderes Gerät, oft den Monitor.",
    [
      "Ausgabegerät in der Taskleiste wechseln",
      "Hintere statt vordere Buchse testen",
      "Stecker HD_AUDIO am Mainboard kontrollieren",
    ],
    `${N}/kein-ton/`
  ),
  "r-usb": result(
    "Port, Kabel, Strom",
    "Fällt nur ein Gerät aus, liegt es selten am Mainboard.",
    [
      "Anderen Port an der Rückseite testen, ohne Hub",
      "Energiesparen für USB in Windows abschalten",
      "Chipsatztreiber aktualisieren",
    ],
    `${N}/usb-probleme/`
  ),
  "r-hertz": result(
    "Meist nur eine Einstellung",
    "Windows startet neue Monitore oft mit 60 Hz.",
    [
      "Erweiterte Anzeigeeinstellungen öffnen und Bildrate wählen",
      "DisplayPort-Kabel statt altem HDMI nutzen",
      "Anschluss an der Grafikkarte prüfen",
    ],
    `${N}/monitor-hertz/`
  ),
  "r-netz": result(
    "Kabel und Antennen zuerst",
    "Bei WLAN fehlen nach dem Zusammenbau oft einfach die Antennen.",
    [
      "WLAN-Antennen an der Rückseite aufschrauben",
      "LAN: Anzeige prüfen, ob 1 oder 2,5 Gbit/s ausgehandelt sind",
      "Netzwerktreiber vom Mainboard-Hersteller laden",
    ],
    `${N}/wlan-und-lan/`
  ),
  "r-ssd": result(
    "SSD taucht nicht auf",
    "Wichtig ist, ob sie im BIOS oder nur in Windows fehlt.",
    [
      "Im BIOS unter Storage nachsehen",
      "Handbuch: Teilt sich der Slot Lanes mit SATA oder PCIe?",
      "Neue SSD in der Datenträgerverwaltung initialisieren",
    ],
    `${S}/laufwerk-nicht-erkannt/`
  ),
  "r-kurz-alt": result(
    "Netzteil oder ein defektes Teil",
    "Lief der PC lange und zuckt jetzt nur noch, ist oft das Netzteil am Ende oder ein Teil zieht es mit in den Kurzschluss.",
    [
      "Alle Laufwerke, USB-Geräte und die Grafikkarte abziehen und erneut starten",
      "Startet er so, die Teile einzeln wieder anschließen, bis er wieder zuckt",
      "Zuckt er auch ohne alles, ein anderes Netzteil testen",
    ],
    `${S}/pc-geht-nicht-an/`
  ),
  "r-schleife-windows": result(
    "Windows startet nicht sauber",
    "Kommt ein Bild und Windows bricht beim Laden ab, ist die Hardware meist in Ordnung. Ein Update, ein Treiber oder das Laufwerk hängen.",
    [
      "Nach zwei fehlgeschlagenen Starts in Folge startet die Windows-Reparatur von selbst: Starthilfe oder Systemwiederherstellung wählen",
      "Im abgesicherten Modus zuletzt installierte Treiber und Updates entfernen",
      "SMART-Werte der SSD prüfen, sobald Windows wieder läuft",
    ],
    `${S}/bootschleife/`
  ),
  "r-bs-leerlauf": result(
    "Instabil bei wenig Last",
    "Abstürze im Leerlauf kommen oft von Einstellungen, die unter Last noch reichen: Undervolting, Curve Optimizer oder ein zu scharfes RAM-Profil.",
    [
      "Undervolting und Curve Optimizer auf Standard zurücksetzen",
      "EXPO oder XMP testweise abschalten",
      "Speichertest laufen lassen, am besten über Nacht",
    ],
    `${A}/bluescreen/`
  ),
  "r-bs-treiber": result(
    "Treiber oder Update zurücknehmen",
    "Hängt der Absturz zeitlich an einer Änderung, ist die Änderung der erste Verdächtige.",
    [
      "Im Geräte-Manager beim betroffenen Gerät den vorherigen Treiber wiederherstellen",
      "Unter Windows Update die letzte Aktualisierung deinstallieren",
      "Neues Gerät testweise abziehen",
    ],
    `${A}/bluescreen/`
  ),
  "r-aus-hitze": result(
    "Überhitzung schaltet ab",
    "Prozessor und Grafikkarte schalten sich selbst ab, bevor sie Schaden nehmen. Das Problem ist die Kühlung, nicht der Absturz.",
    [
      "Kühler auf festen Sitz und abgezogene Schutzfolie prüfen",
      "Lüfter und Staubfilter reinigen, Lüfterrichtung kontrollieren",
      "Wärmeleitpaste erneuern, wenn der PC älter als einige Jahre ist",
    ],
    `${L}/pc-zu-heiss/`
  ),
  "r-aus-leerlauf": result(
    "Strom von außen oder Netzteil",
    "Geht der PC auch ohne Last einfach aus, liegt die Ursache oft vor dem Mainboard.",
    [
      "Direkt an die Wandsteckdose, ohne Steckdosenleiste oder Überspannungsschutz",
      "In der Ereignisanzeige nach Kernel-Power 41 suchen: Er bestätigt nur den harten Abbruch, nicht die Ursache",
      "Ein anderes Netzteil testen, wenn möglich",
    ],
    `${A}/absturz-unter-last/`
  ),
  "r-freeze-grafik": result(
    "Die Grafik hängt, nicht das System",
    "Läuft der Ton weiter, arbeitet der Rest des PCs noch. Das deutet auf Grafiktreiber oder Grafikkarte.",
    [
      "Grafiktreiber mit Neuinstallation sauber ersetzen",
      "Übertaktung oder Undervolting der Grafikkarte zurücknehmen",
      "Stromstecker der Grafikkarte prüfen, getrennte Kabel statt Doppelstecker",
    ],
    `${A}/grafikfehler/`
  ),
  "r-grafik-hardware": result(
    "Wahrscheinlich ein Hardwarefehler",
    "Sind Streifen oder Punkte schon im BIOS zu sehen, kann es kein Treiber sein. Es bleiben Kabel, Monitor und die Grafikkarte selbst.",
    [
      "Anderes Kabel und anderen Monitor testen",
      "Wenn die CPU eine eigene Grafik hat: Monitor ans Mainboard, Karte ausbauen",
      "Bleibt der Fehler nur mit der Karte, ist sie ein Fall für Garantie oder Gewährleistung",
    ],
    "/fehler/reparatur/rma/",
    "Zur Reklamation"
  ),
  "r-spiel-treiber": result(
    "Der Grafiktreiber steigt aus",
    "Meldungen wie „Gerät entfernt“ heißen: Windows hat den Grafiktreiber neu gestartet, weil er nicht mehr reagierte.",
    [
      "Übertaktung und Undervolting der Grafikkarte zurücknehmen",
      "Grafiktreiber sauber neu installieren, notfalls eine ältere Version",
      "Leistungslimit der Karte testweise um zehn Prozent senken",
    ],
    `${A}/spiele-stuerzen-ab/`
  ),
  "r-ruckler-alle": result(
    "Systemweite Bremse",
    "Ruckelt es überall, liegt es selten am Spiel. Meist bremst etwas im Hintergrund oder eine Einstellung.",
    [
      "Energiesparplan auf Ausbalanciert oder Höchstleistung stellen",
      "Programme im Hintergrund schließen, Overlays abschalten",
      "Bildschirmfrequenz und variable Bildrate (G-Sync, FreeSync) prüfen",
    ],
    `${L}/ruckler/`
  ),
  "r-fps-spaeter": result(
    "Etwas bremst inzwischen",
    "Wird ein PC langsamer, drosselt er sich oft wegen Hitze, oder ein Treiber und eine Einstellung haben sich geändert.",
    [
      "Temperaturen unter Last prüfen, Staub entfernen",
      "Grafiktreiber aktualisieren oder zurücksetzen",
      "Energiesparplan und BIOS-Einstellungen nach einem Update kontrollieren",
    ],
    `${L}/weniger-leistung-als-erwartet/`
  ),
  "r-heiss-cpu": result(
    "Wärme kommt nicht vom Prozessor weg",
    "Ein heißer Prozessor bei gutem Luftstrom deutet fast immer auf den Kühler selbst.",
    [
      "Schutzfolie am Kühlerboden entfernt?",
      "Kühler über Kreuz gleichmäßig festgezogen?",
      "Wärmeleitpaste erneuern, im BIOS das Leistungslimit prüfen",
    ],
    "/bauen/zusammenbau/cpu-kuehler-montieren/"
  ),
  "r-heiss-gpu": result(
    "Grafikkarte braucht Luft",
    "Grafikkarten ziehen ihre Luft von unten. Steht sie zu dicht über dem Netzteil oder fehlt Frischluft, steigt die Temperatur.",
    [
      "Lüfter der Karte drehen sie unter Last? Kurve in der Software prüfen",
      "Mehr Frischluft von vorn, Staubfilter reinigen",
      "Undervolting senkt die Temperatur deutlich bei kaum weniger Leistung",
    ],
    `${L}/pc-zu-heiss/`
  ),
  "r-laut-leerlauf": result(
    "Lüfter drehen zu schnell",
    "Laut ohne Last ist fast immer eine Einstellung, kein Defekt.",
    [
      "Lüfterkurven im BIOS flacher einstellen",
      "Bei einer AIO: Pumpe nicht auf volle Drehzahl, wenn das Handbuch es erlaubt",
      "Programme im Hintergrund suchen, die den Prozessor beschäftigen",
    ],
    `${L}/pc-zu-laut/`
  ),
  "r-laut-mechanik": result(
    "Etwas berührt oder schwingt",
    "Klackern und Schleifen haben eine mechanische Ursache und lassen sich meist schnell finden.",
    [
      "Kabel prüfen, die einen Lüfter berühren",
      "Lüfter einzeln kurz mit dem Finger am Rahmen anhalten, nie an den Blättern",
      "Festplatten und Gehäuseteile auf Vibration prüfen, Schrauben nachziehen",
    ],
    `${L}/pc-zu-laut/`
  ),
  "r-ton-front": result(
    "Front-Audio prüfen",
    "Vorn kommt der Ton über ein eigenes Kabel vom Gehäuse zum Mainboard.",
    [
      "Stecker HD_AUDIO unten am Mainboard fest eingesteckt?",
      "Audiotreiber des Mainboard-Herstellers installieren, nicht nur den von Windows",
      "In der Audio-Software die Erkennung der vorderen Buchsen einschalten",
    ],
    `${N}/kein-ton/`
  ),
  "r-usb-front": result(
    "Front-USB oder Stromversorgung",
    "Fallen mehrere Geräte vorne aus, liegt es oft am Verbindungskabel im Gehäuse oder an zu wenig Strom.",
    [
      "Kabel der Front-USB-Anschlüsse am Mainboard nachdrücken",
      "Stromhungrige Geräte hinten anschließen oder an einen Hub mit Netzteil",
      "BIOS und Chipsatztreiber aktualisieren",
    ],
    `${N}/usb-probleme/`
  ),
  "r-hertz-spiel": result(
    "Einstellung im Spiel",
    "Kann Windows mehr als 60 Hz, liegt die Grenze im Spiel oder im Treiber.",
    [
      "Im Spiel die Bildwiederholrate und Vollbild wählen",
      "Bildratenbegrenzung und V-Sync im Spiel prüfen",
      "Im Treiber der Grafikkarte keine Bildratengrenze für das Spiel gesetzt?",
    ],
    `${N}/monitor-hertz/`
  ),
  "r-netz-lan": result(
    "Kabel und Aushandlung",
    "Langsames LAN liegt erstaunlich oft am Kabel. Ein beschädigtes Kabel handelt nur 100 Mbit/s aus.",
    [
      "In den Netzwerkeinstellungen die Geschwindigkeit ablesen: 100 Mbit/s heißt meist Kabel tauschen",
      "Anderes Kabel und anderen Port am Router testen",
      "Netzwerktreiber vom Mainboard-Hersteller installieren",
    ],
    `${N}/wlan-und-lan/`
  ),
  "r-ssd-windows": result(
    "Neue SSD einrichten",
    "Zeigt das BIOS die SSD, fehlt in Windows meist nur die Einrichtung.",
    [
      "Datenträgerverwaltung öffnen: Windows-Taste und X, dann Datenträgerverwaltung",
      "Neue SSD initialisieren, GPT wählen",
      "Neues einfaches Volume anlegen, dann taucht sie im Explorer auf",
    ],
    `${S}/laufwerk-nicht-erkannt/`
  ),
}

/** Kürzester Weg vom Start zu jedem Knoten, ohne "start" selbst */
const wege = (() => {
  const weg: Record<string, string[]> = { start: [] }
  const schlange = ["start"]
  while (schlange.length) {
    const id = schlange.shift()!
    const node = FAULT_TREE[id]
    if (node.type !== "question") continue
    for (const { next } of node.options)
      if (!(next in weg)) {
        weg[next] = [...weg[id], next]
        schlange.push(next)
      }
  }
  return weg
})()

/** Adresse des Fehlerfinders, die den Weg bis zu diesem Knoten vorbelegt */
export const faultFinderHref = (id: string) => {
  const weg = wege[id]
  return weg?.length ? `/fehlerfinder/#weg=${weg.join(".")}` : "/fehlerfinder/"
}

/**
 * Für einen Fehlerartikel: die Frage im Fehlerfinder, die zu ihm führt. Wer
 * mit dem Artikel nicht weiterkommt, setzt dort wieder ein und kann eine
 * andere Antwort wählen.
 */
/** Wo mehrere Fragen gleich weit vom Start zum Artikel führen, gilt diese */
const RUECKWEG: Record<string, string> = {
  [`${A}/grafikfehler/`]: "f-grafik",
  [`${L}/pc-zu-heiss/`]: "f-heiss",
}

export const faultQuestionFor = (articleHref: string) => {
  if (!articleHref.startsWith("/fehler/")) return undefined
  const kandidaten = Object.entries(FAULT_TREE).flatMap(([id, node]) =>
    node.type === "question"
      ? node.options
          .filter(({ next }) => {
            const ziel = FAULT_TREE[next]
            return ziel.type === "result" && ziel.href === articleHref
          })
          .map(() => id)
      : []
  )
  const beste =
    RUECKWEG[articleHref] ??
    kandidaten.sort(
      (a, b) => (wege[a]?.length ?? 99) - (wege[b]?.length ?? 99)
    )[0]
  if (!beste) return undefined
  const frage = FAULT_TREE[beste]
  return {
    href: faultFinderHref(beste),
    frage: frage.type === "question" ? frage.question : "",
  }
}

/** Liest einen Weg aus der Adresse und prüft ihn Schritt für Schritt */
export const parseFaultPath = (hash: string): string[] => {
  const match = /(?:^|[#&])weg=([^&]+)/.exec(hash)
  if (!match) return ["start"]
  const path = ["start"]
  for (const id of decodeURIComponent(match[1]).split(".")) {
    const node = FAULT_TREE[path[path.length - 1]]
    if (
      node.type !== "question" ||
      !node.options.some(({ next }) => next === id)
    )
      break
    path.push(id)
  }
  return path
}
