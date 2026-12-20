/**
 * LED-, Blink-, Ziffern- und Piepcodes beim Start. Alles hier stammt aus den
 * Handbüchern und Hilfeseiten der Hersteller (Quellen unten). Die Codes
 * unterscheiden sich je Hersteller und Plattform, deshalb steht bei jedem
 * Eintrag, wofür er gilt, und am Ende immer der Hinweis aufs Handbuch.
 */

export type Check = string

export type LedCode = {
  id: "cpu" | "dram" | "vga" | "boot"
  label: string
  /** Was das Board damit sagt */
  meaning: string
  checks: Check[]
  /** Passender Artikel */
  href: string
}

/** Die vier Debug-LEDs. Beim gesunden Start leuchten sie der Reihe nach kurz auf. */
export const LEDS: LedCode[] = [
  {
    id: "cpu",
    label: "CPU",
    meaning:
      "Das Board kommt mit dem Prozessor nicht weiter: er fehlt, sitzt schlecht, bekommt keinen Strom oder das BIOS kennt ihn noch nicht.",
    checks: [
      "Steckt der 8-Pin-Stecker für die CPU oben links am Board fest? Bei zwei Buchsen steht im Handbuch, ob beide belegt sein müssen.",
      "Unterstützt die BIOS-Version deinen Prozessor? Neue CPUs brauchen auf älteren Boards oft ein Update, viele Boards können das per USB ohne CPU.",
      "Kühler gleichmäßig angezogen? Zu viel Druck oder ein schiefer Kühler kann den Kontakt im Sockel stören.",
      "CPU noch einmal herausnehmen, Pins im Sockel bei Licht auf Verbiegungen prüfen, wieder einsetzen.",
    ],
    href: "/fehler/startprobleme/kein-bild/",
  },
  {
    id: "dram",
    label: "DRAM",
    meaning:
      "Der Arbeitsspeicher wird nicht erkannt oder besteht den Test nicht. Beim allerersten Start trainiert das Board den Speicher, mit XMP oder EXPO dauert das spürbar länger.",
    checks: [
      "Beim ersten Start mit neuem RAM etwas Geduld haben, bevor du eingreifst.",
      "Riegel fest einsetzen, bis beide Klemmen hörbar einrasten. Halb steckende Riegel sind der häufigste Grund.",
      "Bei zwei Riegeln die Slots aus dem Handbuch nehmen, meist A2 und B2, also der zweite und vierte von der CPU aus.",
      "Mit nur einem Riegel testen, dann mit dem anderen. So findest du einen defekten Riegel.",
      "XMP oder EXPO ausschalten bzw. das BIOS zurücksetzen, falls du das Speicherprofil gerade aktiviert hast.",
      "Auch verbogene Pins im CPU-Sockel können die DRAM-LED auslösen, weil der Speicher am Prozessor hängt.",
    ],
    href: "/fehler/startprobleme/kein-bild/",
  },
  {
    id: "vga",
    label: "VGA",
    meaning:
      "Das Board findet keine Grafikausgabe. Bei manchen Boards meldet diese LED auch Probleme mit anderen PCIe- oder M.2-Geräten.",
    checks: [
      "Steckt das Monitorkabel an der Grafikkarte und nicht am Mainboard? Ist am Monitor der richtige Eingang gewählt?",
      "Stromstecker der Grafikkarte fest drin, alle Buchsen belegt, keine Adapter halb eingesteckt?",
      "Grafikkarte neu einsetzen, bis die Raste am Slot klickt.",
      "Ohne Grafikkarte: Hat dein Prozessor überhaupt eine eigene Grafik? Intel-Modellen mit F am Ende fehlt sie, im Zweifel steht es im Datenblatt.",
    ],
    href: "/fehler/startprobleme/kein-bild/",
  },
  {
    id: "boot",
    label: "BOOT",
    meaning:
      "Hardware ist in Ordnung, aber es gibt nichts, wovon gestartet werden kann. Bei einem frisch gebauten PC ohne Betriebssystem ist das normal.",
    checks: [
      "Ist schon ein Betriebssystem installiert? Wenn nicht: USB-Stick mit Installer einstecken.",
      "Sitzt die M.2-SSD ganz im Slot und ist sie festgeschraubt? Bei SATA beide Kabel prüfen.",
      "Im BIOS nachsehen, ob die SSD erscheint und an erster Stelle der Startreihenfolge steht.",
    ],
    href: "/fehler/startprobleme/",
  },
]

/** Blinkende Power-LED (ASUS nennt das Q-LED Core). Ein Zyklus ist an plus aus. */
export const BLINKS = [
  {
    id: "schnell",
    label: "Schnell, etwa viermal pro Sekunde",
    meaning:
      "Auf Intel-Boards: kein Arbeitsspeicher erkannt. Auf AMD-Boards: kein Prozessor erkannt.",
    led: "dram" as const,
    period: 0.25,
  },
  {
    id: "langsam",
    label: "Langsam, einmal alle zwei Sekunden",
    meaning: "Keine Grafikausgabe erkannt.",
    led: "vga" as const,
    period: 2,
  },
  {
    id: "sehr-langsam",
    label: "Sehr langsam, vier Sekunden an, vier aus",
    meaning: "Kein Startlaufwerk gefunden.",
    led: "boot" as const,
    period: 8,
  },
  {
    id: "dauer",
    label: "Leuchtet dauerhaft",
    meaning: "Der Start ist durch, aus Sicht des Boards ist alles gut.",
    led: null,
    period: 0,
  },
]

export type Platform = "intel" | "amd"

export type PostCode = {
  code: string
  /** Für welche Plattform die Bedeutung belegt ist */
  on: Platform[]
  area: "CPU" | "RAM" | "Grafik" | "Laufwerk" | "Gerät" | "Normal" | "Gemischt"
  meaning: string
  led: LedCode["id"] | null
}

/**
 * Zweistellige Codes aus der häufigen Tabelle von ASUS (Q-Code) und dem
 * ASRock-Handbuch. Andere Hersteller nutzen dieselbe AMI-Firmware, die
 * Bedeutung kann trotzdem abweichen.
 */
export const POST_CODES: PostCode[] = [
  {
    code: "00",
    on: ["intel"],
    area: "CPU",
    meaning:
      "Der Prozessor startet nicht oder wird nicht erkannt. Auf AMD-Boards kann 00 auch Speicher oder Grafik betreffen.",
    led: "cpu",
  },
  {
    code: "D0",
    on: ["intel"],
    area: "CPU",
    meaning: "Fehler bei der Prozessor-Initialisierung.",
    led: "cpu",
  },
  {
    code: "53",
    on: ["intel", "amd"],
    area: "RAM",
    meaning:
      "Speicher nicht erkannt oder fehlerhaft. Laut ASRock: kein Speicher eingesetzt. Auf AMD-Boards kann auch die CPU beteiligt sein.",
    led: "dram",
  },
  {
    code: "55",
    on: ["intel", "amd"],
    area: "RAM",
    meaning:
      "Speicher nicht eingesetzt oder nicht erkannt. Auf AMD-Boards führt ASUS 55 auch bei CPU- und Grafikproblemen.",
    led: "dram",
  },
  {
    code: "F9",
    on: ["amd"],
    area: "RAM",
    meaning: "Speicherproblem auf AMD-Boards.",
    led: "dram",
  },
  {
    code: "D6",
    on: ["intel", "amd"],
    area: "Grafik",
    meaning:
      "Keine Grafikausgabe gefunden. Auf AMD-Boards nennt ASUS dafür Speicher oder Grafik als Ursache.",
    led: "vga",
  },
  {
    code: "A0",
    on: ["intel", "amd"],
    area: "Laufwerk",
    meaning: "Problem mit dem Startlaufwerk oder seiner Verbindung.",
    led: "boot",
  },
  {
    code: "A2",
    on: ["intel", "amd"],
    area: "Laufwerk",
    meaning:
      "Problem mit dem Startlaufwerk oder seiner Verbindung. Bleibt der Code stehen, hängt der Start beim Laufwerk.",
    led: "boot",
  },
  {
    code: "B2",
    on: ["intel", "amd"],
    area: "Gerät",
    meaning:
      "Ein zusätzliches Gerät macht Probleme, etwa eine PCIe-Karte. Alles Entbehrliche abziehen und einzeln wieder dazu.",
    led: null,
  },
  {
    code: "A9",
    on: ["intel", "amd"],
    area: "Normal",
    meaning:
      "Das BIOS-Setup ist offen. Kein Fehler: entweder hast du Entf gedrückt oder das Board will, dass du etwas bestätigst.",
    led: null,
  },
  {
    code: "AA",
    on: ["intel", "amd"],
    area: "Normal",
    meaning:
      "Der Start ist an das Betriebssystem übergeben. Kein Hardwarefehler. Bleibt das Bild schwarz, liegt es eher an Monitor, Kabel oder Treiber.",
    led: null,
  },
  {
    code: "B0",
    on: ["amd"],
    area: "Gemischt",
    meaning: "Auf AMD-Boards ein Problem bei CPU oder Speicher.",
    led: "cpu",
  },
  {
    code: "99",
    on: ["amd"],
    area: "Gemischt",
    meaning: "Auf AMD-Boards ein Problem bei CPU oder Speicher.",
    led: "cpu",
  },
  {
    code: "15",
    on: ["amd"],
    area: "Gemischt",
    meaning: "Auf AMD-Boards ein Problem bei CPU oder Speicher.",
    led: "cpu",
  },
  {
    code: "19",
    on: ["amd"],
    area: "Gemischt",
    meaning: "Auf AMD-Boards ein Problem bei CPU, Speicher oder Grafik.",
    led: null,
  },
  {
    code: "30",
    on: ["amd"],
    area: "Gemischt",
    meaning: "Auf AMD-Boards ein Problem bei CPU, Speicher oder Grafik.",
    led: null,
  },
  {
    code: "40",
    on: ["amd"],
    area: "Gemischt",
    meaning: "Auf AMD-Boards ein Problem bei CPU, Speicher oder Grafik.",
    led: null,
  },
]

export type Beep = {
  id: string
  pattern: string
  /** Zum Abspielen: Dauer der Töne in Sekunden, 0.15 kurz, 0.6 lang */
  tones: number[]
  meaning: string
  led: LedCode["id"] | null
}

export type BeepFamily = {
  id: string
  label: string
  note: string
  beeps: Beep[]
}

const S = 0.15
const L = 0.6

export const BEEPS: BeepFamily[] = [
  {
    id: "uefi",
    label: "Aktuelle Boards (AMI UEFI)",
    note: "Die meisten heutigen Boards von ASUS, MSI, ASRock und Gigabyte nutzen eine Firmware von AMI. Viele piepen gar nicht mehr, weil kein Lautsprecher dabei ist.",
    beeps: [
      {
        id: "keiner",
        pattern: "Kein Piep oder ein kurzer",
        tones: [S],
        meaning:
          "Der Selbsttest ist durch. Ob ein einzelner Piep kommt, hängt vom Board ab.",
        led: null,
      },
      {
        id: "3-lang",
        pattern: "Drei lange",
        tones: [L, L, L],
        meaning: "Kein Arbeitsspeicher erkannt.",
        led: "dram",
      },
      {
        id: "5-lang",
        pattern: "Fünf lange",
        tones: [L, L, L, L, L],
        meaning: "Keine Grafikkarte bzw. keine Grafikausgabe erkannt.",
        led: "vga",
      },
    ],
  },
  {
    id: "ami",
    label: "Ältere AMI-BIOS",
    note: "Gilt für ältere Boards mit klassischem AMI-BIOS. Hersteller haben die Liste teils angepasst.",
    beeps: [
      {
        id: "1-kurz",
        pattern: "Ein kurzer",
        tones: [S],
        meaning: "Fehler beim Auffrischen des Arbeitsspeichers.",
        led: "dram",
      },
      {
        id: "2-kurz",
        pattern: "Zwei kurze",
        tones: [S, S],
        meaning: "Paritätsfehler im Arbeitsspeicher.",
        led: "dram",
      },
      {
        id: "3-kurz",
        pattern: "Drei kurze",
        tones: [S, S, S],
        meaning: "Fehler in den ersten 64 KB des Arbeitsspeichers.",
        led: "dram",
      },
      {
        id: "4-kurz",
        pattern: "Vier kurze",
        tones: [S, S, S, S],
        meaning: "Systemtimer defekt, also ein Fehler auf dem Mainboard.",
        led: null,
      },
      {
        id: "5-kurz",
        pattern: "Fünf kurze",
        tones: [S, S, S, S, S],
        meaning: "Prozessorfehler.",
        led: "cpu",
      },
      {
        id: "6-kurz",
        pattern: "Sechs kurze",
        tones: [S, S, S, S, S, S],
        meaning: "Tastatur-Controller oder Gate A20, also das Mainboard.",
        led: null,
      },
      {
        id: "1-lang-8-kurz",
        pattern: "Ein langer, acht kurze",
        tones: [L, S, S, S, S, S, S, S, S],
        meaning: "Test der Grafikausgabe fehlgeschlagen.",
        led: "vga",
      },
    ],
  },
  {
    id: "award",
    label: "Award-BIOS",
    note: "Award meldet Fehler lieber als Text auf dem Bildschirm und piept nur, wenn es keine Grafik ansteuern kann.",
    beeps: [
      {
        id: "1-lang",
        pattern: "Ein langer",
        tones: [L],
        meaning: "Problem mit dem Arbeitsspeicher.",
        led: "dram",
      },
      {
        id: "1-lang-2-kurz",
        pattern: "Ein langer, zwei kurze",
        tones: [L, S, S],
        meaning: "Fehler bei der Grafik.",
        led: "vga",
      },
      {
        id: "1-lang-3-kurz",
        pattern: "Ein langer, drei kurze",
        tones: [L, S, S, S],
        meaning: "Fehler bei der Grafik.",
        led: "vga",
      },
      {
        id: "dauer",
        pattern: "Dauerton",
        tones: [2.4],
        meaning: "Problem mit Grafik oder Arbeitsspeicher.",
        led: null,
      },
    ],
  },
]

export const CODE_SOURCES: { label: string; href: string }[] = [
  {
    label: "ASUS: Häufige Q-Codes und Fehlersuche",
    href: "https://www.asus.com/support/faq/1043948/",
  },
  {
    label: "ASUS: Q-LED Core, blinkende Power-LED",
    href: "https://www.asus.com/global/support/faq/1047023/",
  },
  {
    label: "ASUS: Fehlersuche mit den Q-LEDs",
    href: "https://www.asus.com/us/support/faq/1042678/",
  },
  {
    label: "ASRock: Piep- und Debugcodes der AMI-UEFI-Firmware",
    href: "https://www.asrock.com/support/faq.asp?k=beep+code",
  },
  {
    label: "MSI: Was BIOS-Pieptöne und Codes bedeuten",
    href: "https://forum-en.msi.com/faq/article/printer/bios-beeps-and-codes",
  },
  {
    label: "Intel: Wenn eine Debug-LED dauerhaft leuchtet",
    href: "https://intel.com/content/www/us/en/support/articles/000095735.html",
  },
  {
    label: "NZXT: Debug-LEDs und POST-Codes",
    href: "https://nzxt.com/blogs/news/motherboard-debug-leds-post-codes",
  },
]
