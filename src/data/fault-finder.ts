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
      ["Lüfter zucken kurz, dann ist er wieder aus", "tot-kurz"],
      ["Er startet immer wieder neu", "schleife"],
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
    ["Blauer oder schwarzer Bildschirm mit Fehlercode", "r-bluescreen"],
    ["PC geht schlagartig aus oder startet neu", "r-last"],
    ["Bild steht, nichts reagiert", "r-freeze"],
    ["Streifen, Punkte oder Flackern im Bild", "r-grafik"],
    ["Nur ein einzelnes Spiel stürzt ab", "r-spiel"],
  ]),
  leistung: ask("Was stört dich am meisten?", "kuehler", [
    ["Es ruckelt trotz guter FPS", "r-ruckler"],
    ["Weniger FPS als erwartet", "r-fps"],
    ["Hohe Temperaturen", "r-heiss"],
    ["Lärm", "r-laut"],
  ]),
  geraete: ask("Was genau macht Probleme?", "peripherie", [
    ["Kein Ton", "r-ton"],
    ["USB-Geräte trennen sich", "r-usb"],
    ["Monitor läuft nur mit 60 Hz", "r-hertz"],
    ["WLAN oder LAN ist langsam", "r-netz"],
    ["Eine SSD fehlt", "r-ssd"],
  ]),
  schleife: result(
    "Bootschleife eingrenzen",
    "Startet der PC immer neu, bevor ein Bild kommt, steckt meist der Arbeitsspeicher dahinter.",
    [
      "Bei einem neuen PC zuerst bis zu zehn Minuten warten, er könnte den RAM anlernen",
      "Mit nur einem RAM-Riegel im zweiten Slot starten",
      "BIOS zurücksetzen, damit EXPO oder XMP abgeschaltet ist",
    ],
    `${S}/bootschleife/`
  ),
  "tot-kurz": result(
    "Kurzschluss oder Schutzschaltung",
    "Zuckt der PC nur kurz, greift wahrscheinlich eine Schutzschaltung im Netzteil ein.",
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
}
