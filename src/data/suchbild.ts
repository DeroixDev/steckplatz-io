/**
 * Das Suchbild: drei Runden mit je drei Einbaufehlern. Die Ids gehören zu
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
]
