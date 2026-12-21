/**
 * Das Suchbild: sechs Runden mit je drei Einbaufehlern. Die Ids gehören zu
 * SEARCH_FAULTS in src/three/guide/steps.ts, dort steht, wie der Fehler im
 * 3D-Modell aussieht und wie er sich behebt.
 */
export type SearchFaultText = {
  id: string
  title: string
  /** Hilfe, wenn man nicht weiterkommt: wo man suchen soll */
  hint: string
  /** Was falsch ist und was es anrichtet */
  text: string
  href: string
}

export type SearchRound = {
  title: string
  intro: string
  faults: SearchFaultText[]
}

const Z = "/bauen/zusammenbau"

export const SEARCH_ROUNDS_TEXT: SearchRound[] = [
  {
    title: "Strom und Speicher",
    intro:
      "Der PC ist fertig gebaut, aber es kommt kein Bild. Drei Dinge stimmen nicht.",
    faults: [
      {
        id: "eps",
        title: "CPU-Stromstecker fehlt",
        hint: "Sieh oben links am Mainboard nach, über dem Kühler.",
        text: "Der achtpolige Stecker für die CPU hängt lose am Kabeldurchlass. Die Lüfter drehen trotzdem, nur der Prozessor startet nicht. Das Bild bleibt schwarz.",
        href: "/fehler/startprobleme/kein-bild/",
      },
      {
        id: "gpu-strom",
        title: "Grafikkarte ohne Strom",
        hint: "Schau auf die Oberkante der Grafikkarte.",
        text: "Die Strombuchse der Karte ist leer, das Kabel endet am Durchlass. Ohne diesen Stecker bleibt die Karte aus, viele melden es mit einer roten LED.",
        href: `${Z}/grafikkarte-einbauen/`,
      },
      {
        id: "ram",
        title: "RAM in den falschen Slots",
        hint: "Zähl die Speicherbänke rechts neben dem Kühler.",
        text: "Zwei Riegel direkt nebeneinander laufen auf den meisten Boards nur in einem Kanal und damit langsamer. Mit zwei Riegeln gehören sie in den zweiten und vierten Slot, gezählt von der CPU aus. Im Handbuch heißen sie meist A2 und B2.",
        href: `${Z}/ram-einbauen/`,
      },
    ],
  },
  {
    title: "Sitz und Halt",
    intro:
      "Diesmal startet der PC, aber er stürzt ab, und der Einschalter tut nichts. Wieder sind es drei Fehler.",
    faults: [
      {
        id: "atx",
        title: "24-Pin-Stecker nur halb drin",
        hint: "Der breiteste Stecker sitzt rechts am Mainboard.",
        text: "Die Rastnase ist nicht eingeschnappt, der Stecker steht ein Stück heraus. Manchmal startet der PC so noch, unter Last kommen dann Abstürze und Neustarts. Drücken, bis es klickt.",
        href: "/fehler/abstuerze/absturz-unter-last/",
      },
      {
        id: "kartenschrauben",
        title: "Grafikkarte nicht verschraubt",
        hint: "Links an der Slotblende der Grafikkarte.",
        text: "Ohne Schrauben hängt das ganze Gewicht der Karte am Steckplatz. Beim Tragen oder Einstecken eines Kabels kann sie sich aus dem Slot hebeln.",
        href: `${Z}/grafikkarte-einbauen/`,
      },
      {
        id: "frontpanel",
        title: "Frontpanel-Kabel fehlen",
        hint: "Unten rechts am Mainboard, die kleine Stiftleiste.",
        text: "Ohne den Stecker für den Einschalter passiert beim Drücken der Taste gar nichts. Die Stecker gehören auf die Stiftleiste unten rechts, die Belegung steht im Handbuch.",
        href: `${Z}/frontpanel-anschliessen/`,
      },
    ],
  },
  {
    title: "Die Rückseite",
    intro:
      "Der PC steht schon am Schreibtisch. Von hinten fallen noch drei Fehler auf.",
    faults: [
      {
        id: "blende",
        title: "IO-Blende fehlt",
        hint: "Rund um die Anschlüsse des Mainboards.",
        text: "Die Blende kommt vor dem Mainboard ins Gehäuse. Ohne sie bleibt ein Spalt für Staub, und die Buchsen haben keinen Halt. Nachträglich heißt das oft: Board wieder ausbauen. Viele neue Boards haben die Blende schon fest dran.",
        href: `${Z}/mainboard-einbauen/`,
      },
      {
        id: "monitor",
        title: "Monitor am Mainboard",
        hint: "Folge dem Bildschirmkabel bis zur Buchse.",
        text: "Mit eigener Grafikkarte kommt das Bild aus ihren Buchsen, den waagerechten weiter unten. Am Mainboard bleibt der Bildschirm meist schwarz oder zeigt nur das BIOS.",
        href: "/fehler/startprobleme/kein-bild/",
      },
      {
        id: "netzteil-schrauben",
        title: "Netzteil nicht verschraubt",
        hint: "Ganz unten an der Rückwand.",
        text: "Das Netzteil hält nur durch die vier Schrauben an der Rückwand. Ohne sie liegt es lose und zerrt beim Tragen an allen Kabeln.",
        href: `${Z}/netzteil-einbauen/`,
      },
    ],
  },
  {
    title: "Kühlung",
    intro:
      "Der PC läuft, wird aber schnell heiß, und es klackert. Drei Dinge an der Kühlung stimmen nicht.",
    faults: [
      {
        id: "kuehler-richtung",
        title: "Kühler bläst zur Front",
        hint: "Vergleich die beiden Lüfter am CPU-Kühler. Sehen sie von hier gleich aus?",
        text: "Ein Turmkühler bläst nach hinten zum Hecklüfter, so kommt die warme Luft auf kurzem Weg hinaus. Andersherum bläst er sie nach vorn, mitten in die frische Luft der Frontlüfter. Die Richtung zeigt der Rahmen: Auf der Seite mit den Streben kommt die Luft heraus.",
        href: `${Z}/cpu-kuehler-montieren/`,
      },
      {
        id: "cpu-luefter",
        title: "CPU-Lüfter nicht angeschlossen",
        hint: "Oben am Mainboard, rechts neben dem Kühler, die Buchse CPU_FAN.",
        text: "Der Stecker des Kühlerlüfters gehört auf CPU_FAN. Ohne Signal dort halten viele Boards schon beim Start an.",
        href: `${Z}/cpu-kuehler-montieren/`,
      },
      {
        id: "kabel-im-luefter",
        title: "Kabel im Lüfter",
        hint: "Schau vor die Lüfter des CPU-Kühlers.",
        text: "Eine Schlaufe hängt vor den Blättern und streift sie im Betrieb. Kein Kabel darf einen Lüfter berühren. Dreh zum Schluss jeden Lüfter kurz mit dem Finger an, solange der PC vom Strom getrennt ist.",
        href: `${Z}/kabelmanagement/`,
      },
    ],
  },
  {
    title: "Kabel",
    intro:
      "Der PC ist von der anderen Seite zu sehen. Mal startet er gar nicht, mal geht er unter Last aus. Drei Kabel sind schuld.",
    faults: [
      {
        id: "gpu-halb",
        title: "Stecker der Grafikkarte nicht eingerastet",
        hint: "Oben auf der Grafikkarte, am breiten Stromstecker.",
        text: "Der 12V-2x6 steht ein Stück heraus. Über ihn laufen bis zu 600 Watt, deshalb muss er vollständig einrasten und darf direkt am Stecker nicht scharf abknicken. Sitzt er nicht ganz, schaltet die Karte ab.",
        href: "/kaufen/kaufberatung/netzteil-kaufen/",
      },
      {
        id: "eps-halb",
        title: "CPU-Stecker nicht eingerastet",
        hint: "Oben links am Mainboard, über dem Kühler.",
        text: "Der achtpolige Stecker für den Prozessor steht ein Stück heraus, die Rastnase hat nicht gegriffen. Er muss hörbar einrasten. Fehlt der Kontakt, startet der Prozessor nicht, und auf dem Board leuchtet die CPU-LED.",
        href: "/fehler/diagnose/debug-leds-und-pieptoene/",
      },
      {
        id: "netzkabel",
        title: "Netzkabel nicht ganz drin",
        hint: "Hinten unten am Netzteil.",
        text: "Das Netzkabel ist ein Stück aus dem Netzteil gerutscht. Dann bleibt der PC tot, keine LED, kein Lüfter. Drück es fest ein, und der Schalter daneben muss auf I stehen.",
        href: "/fehler/startprobleme/pc-geht-nicht-an/",
      },
    ],
  },
  {
    title: "Frontpanel",
    intro:
      "Der Knopf vorn startet den PC nicht, und die Buchsen vorn bleiben stumm. Drei Stecker an der Unterkante des Boards stimmen nicht.",
    faults: [
      {
        id: "taster",
        title: "Einschalter auf den Reset-Pins",
        hint: "Unten rechts an F_PANEL. Lies die Aufschrift auf den Steckern und unter der Leiste.",
        text: "PWR_SW und RESET sind vertauscht. Der Einschalter tut dann nichts, dafür startet der Reset-Knopf den PC. Kaputt geht dabei nichts, die beiden Stecker gehören nur umgesetzt.",
        href: `${Z}/frontpanel-anschliessen/`,
      },
      {
        id: "usb-front",
        title: "USB vorn nicht angeschlossen",
        hint: "Am rechten Rand des Boards, unter dem breiten Stromstecker.",
        text: "Der breite USB-Stecker der Gehäusefront fehlt, die Buchsen vorn bleiben tot. Er passt nur in einer Richtung. Setz ihn gerade auf, seine Pins verbiegen leicht.",
        href: `${Z}/frontpanel-anschliessen/`,
      },
      {
        id: "audio-front",
        title: "Audio vorn nicht angeschlossen",
        hint: "Ganz links an der Unterkante des Boards.",
        text: "Der Stecker für Kopfhörer und Mikrofon vorn fehlt, die Front bleibt stumm. Auf dem Board heißt die Leiste je nach Hersteller AAFP, HD_AUDIO oder JAUD1.",
        href: `${Z}/frontpanel-anschliessen/`,
      },
    ],
  },
]
