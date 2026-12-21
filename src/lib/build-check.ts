/**
 * Prüft, ob die Teile eines PCs zusammenpassen. Arbeitet nur mit Angaben aus
 * den Datenblättern, es gibt absichtlich keine Produktdatenbank, die veraltet.
 */
export const SOCKETS = {
  AM5: { label: "AMD AM5", ram: ["DDR5"] },
  AM4: { label: "AMD AM4", ram: ["DDR4"] },
  LGA1851: { label: "Intel LGA1851", ram: ["DDR5"] },
  LGA1700: { label: "Intel LGA1700", ram: ["DDR4", "DDR5"] },
} as const

export const FORMATS = {
  itx: "Mini-ITX",
  matx: "Micro-ATX",
  atx: "ATX",
} as const
const FORMAT_SIZE = { itx: 1, matx: 2, atx: 3 }

export type Socket = keyof typeof SOCKETS
export type Ram = "DDR4" | "DDR5"
export type Format = keyof typeof FORMATS
export type GpuPlug = "keiner" | "1x8" | "2x8" | "3x8" | "12v-2x6"

export type Build = {
  cpuSocket: Socket | ""
  cpuWatts: number | null
  igpu: "ja" | "nein" | ""
  boardSocket: Socket | ""
  boardRam: Ram | ""
  boardFormat: Format | ""
  ramType: Ram | ""
  ramSticks: "1" | "2" | "4" | ""
  coolerHeight: number | null
  gpu: "ja" | "nein" | ""
  gpuLength: number | null
  gpuWatts: number | null
  gpuPlug: GpuPlug | ""
  caseFormat: Format | ""
  caseGpu: number | null
  caseCooler: number | null
  psuWatts: number | null
  psu8pin: number | null
  psu12v: "ja" | "nein" | ""
  /** Gewählte Karte aus der Teiledatenbank, leer bei eigenen Werten */
  gpuId?: string
  /** Gewähltes Gehäuse aus der Teiledatenbank */
  caseId?: string
  /** Weitere Teile aus der Datenbank und was nur sie wissen */
  cpuId?: string
  coolerId?: string
  psuId?: string
  /** Tiefe des Netzteils und Platz dafür im Gehäuse, mm */
  psuLength?: number | null
  casePsu?: number | null
  /** Sockel, für die der Kühler laut Hersteller Halterungen hat */
  coolerSockets?: string[]
  /** Länge des Radiators einer Wasserkühlung und größter Platz im Gehäuse */
  coolerRadiator?: number | null
  caseRadiator?: number | null
  boardId?: string
  ramId?: string
  /** Bauhöhe der RAM-Riegel und Freiraum unter dem Kühler laut Hersteller, mm */
  ramHeight?: number | null
  coolerRamFree?: number | null
}

export const EMPTY_BUILD: Build = {
  cpuSocket: "",
  cpuWatts: null,
  igpu: "",
  boardSocket: "",
  boardRam: "",
  boardFormat: "",
  ramType: "",
  ramSticks: "",
  coolerHeight: null,
  gpu: "",
  gpuLength: null,
  gpuWatts: null,
  gpuPlug: "",
  caseFormat: "",
  caseGpu: null,
  caseCooler: null,
  psuWatts: null,
  psu8pin: null,
  psu12v: "",
}

/** Ausgedachte, aber typische Werte, damit man die Prüfung sofort sieht */
export const EXAMPLE_BUILD: Build = {
  cpuSocket: "AM5",
  cpuWatts: 142,
  igpu: "ja",
  boardSocket: "AM5",
  boardRam: "DDR5",
  boardFormat: "atx",
  ramType: "DDR5",
  ramSticks: "2",
  coolerHeight: 168,
  gpu: "ja",
  gpuLength: 330,
  gpuWatts: 300,
  gpuPlug: "12v-2x6",
  caseFormat: "atx",
  caseGpu: 360,
  caseCooler: 165,
  psuWatts: 750,
  psu8pin: 3,
  psu12v: "ja",
}

export type Check = {
  id: string
  state: "fehler" | "achtung" | "passt" | "offen"
  title: string
  text: string
  href?: string
}

/** Board, RAM, Laufwerke und Lüfter */
const REST_WATTS = 75
const PSU_SIZES = [450, 550, 650, 750, 850, 1000, 1200, 1600]

export const powerNeed = (build: Build) => {
  const gpu = build.gpu === "nein" ? 0 : build.gpuWatts
  if (build.cpuWatts === null || gpu === null || !build.gpu) return null
  const load = build.cpuWatts + gpu + REST_WATTS
  const target = load * 1.3
  return {
    load,
    target: Math.round(target / 10) * 10,
    // Wenige Watt unter dem Ziel sind unkritisch, die Reserve ist großzügig
    size: PSU_SIZES.find((size) => size >= target * 0.97) ?? null,
  }
}

const open = (id: string, title: string, text: string): Check => ({
  id,
  state: "offen",
  title,
  text,
})

/** Passt `part` in den Platz `space`, beides in Millimetern? */
const clearance = (
  id: string,
  title: string,
  part: number | null,
  space: number | null,
  tight: number,
  words: { part: string; space: string; missing: string; tight: string },
  href: string
): Check => {
  if (part === null || space === null) return open(id, title, words.missing)
  const rest = space - part
  if (rest < 0)
    return {
      id,
      state: "fehler",
      title,
      text: `${words.part} ist ${-rest} mm zu groß: ${part} mm bei höchstens ${space} mm.`,
      href,
    }
  if (rest < tight)
    return {
      id,
      state: "achtung",
      title,
      text: `Passt mit nur ${rest} mm Luft. ${words.tight}`,
      href,
    }
  return {
    id,
    state: "passt",
    title,
    text: `${rest} mm Luft im ${words.space}.`,
  }
}

export const checkBuild = (build: Build): Check[] => {
  const checks: Check[] = []
  const socketHref = "/grundlagen/kompatibilitaet/sockel-und-chipsatz/"

  // CPU und Board
  if (!build.cpuSocket || !build.boardSocket)
    checks.push(
      open("sockel", "CPU und Mainboard", "Wähl bei beiden den Sockel.")
    )
  else if (build.cpuSocket !== build.boardSocket)
    checks.push({
      id: "sockel",
      state: "fehler",
      title: "CPU und Mainboard",
      text: `Die CPU braucht ${SOCKETS[build.cpuSocket].label}, das Board hat ${SOCKETS[build.boardSocket].label}. Das passt mechanisch nicht.`,
      href: socketHref,
    })
  else
    checks.push({
      id: "sockel",
      state: "passt",
      title: "CPU und Mainboard",
      text: "Gleicher Sockel. Schau zusätzlich in die CPU-Supportliste des Boards, ob ein BIOS-Update nötig ist.",
      href: socketHref,
    })

  // RAM
  const possible: readonly string[] = build.boardSocket
    ? SOCKETS[build.boardSocket].ram
    : []
  if (build.boardSocket && build.boardRam && !possible.includes(build.boardRam))
    checks.push({
      id: "ram",
      state: "fehler",
      title: "Arbeitsspeicher",
      text: `Boards mit ${SOCKETS[build.boardSocket].label} gibt es nicht mit ${build.boardRam}. Prüf die Angabe noch einmal.`,
      href: "/grundlagen/kompatibilitaet/ram-kompatibilitaet/",
    })
  else if (!build.boardRam || !build.ramType)
    checks.push(
      open("ram", "Arbeitsspeicher", "Wähl den RAM-Typ bei Board und Riegeln.")
    )
  else if (build.boardRam !== build.ramType)
    checks.push({
      id: "ram",
      state: "fehler",
      title: "Arbeitsspeicher",
      text: `Das Board braucht ${build.boardRam}, gewählt ist ${build.ramType}. Die Kerbe sitzt an anderer Stelle, der Riegel geht nicht hinein.`,
      href: "/grundlagen/kompatibilitaet/ram-kompatibilitaet/",
    })
  else
    checks.push({
      id: "ram",
      state: "passt",
      title: "Arbeitsspeicher",
      text: `Board und Riegel nutzen ${build.ramType}.`,
    })

  if (build.ramSticks === "1")
    checks.push({
      id: "riegel",
      state: "achtung",
      title: "Zahl der Riegel",
      text: "Mit einem Riegel läuft nur ein Speicherkanal. Zwei kleinere sind bei gleicher Menge schneller.",
      href: "/bauen/zusammenbau/ram-einbauen/",
    })
  else if (build.ramSticks === "4" && build.boardFormat === "itx")
    checks.push({
      id: "riegel",
      state: "fehler",
      title: "Zahl der Riegel",
      text: "Mini-ITX-Boards haben nur zwei RAM-Slots.",
      href: "/grundlagen/kompatibilitaet/formfaktoren-und-masse/",
    })
  else if (build.ramSticks === "4" && build.ramType === "DDR5")
    checks.push({
      id: "riegel",
      state: "achtung",
      title: "Zahl der Riegel",
      text: "Vier DDR5-Riegel laufen oft deutlich langsamer als zwei. Nimm lieber zwei größere.",
      href: "/grundlagen/kompatibilitaet/ram-kompatibilitaet/",
    })

  // Gehäuse
  if (!build.caseFormat || !build.boardFormat)
    checks.push(
      open(
        "format",
        "Mainboard im Gehäuse",
        "Wähl das Format von Board und Gehäuse."
      )
    )
  else if (FORMAT_SIZE[build.boardFormat] > FORMAT_SIZE[build.caseFormat])
    checks.push({
      id: "format",
      state: "fehler",
      title: "Mainboard im Gehäuse",
      text: `Ein ${FORMATS[build.boardFormat]}-Board ist zu groß, das Gehäuse fasst höchstens ${FORMATS[build.caseFormat]}.`,
      href: "/grundlagen/kompatibilitaet/formfaktoren-und-masse/",
    })
  else
    checks.push({
      id: "format",
      state: "passt",
      title: "Mainboard im Gehäuse",
      text: `${FORMATS[build.boardFormat]} passt hinein.`,
    })

  checks.push(
    clearance(
      "kuehler",
      "Höhe des CPU-Kühlers",
      build.coolerHeight,
      build.caseCooler,
      4,
      {
        part: "Der Kühler",
        space: "Gehäuse",
        missing:
          "Trag die Höhe des Kühlers und die erlaubte Höhe im Gehäuse ein.",
        tight:
          "Miss nach, bevor du bestellst, die Seitenwand darf nicht aufliegen.",
      },
      "/kaufen/kaufberatung/kuehler-kaufen/"
    )
  )

  // Grafik
  if (!build.gpu)
    checks.push(
      open("bild", "Bildausgabe", "Sag uns, ob du eine Grafikkarte einbaust.")
    )
  else if (build.gpu === "nein") {
    if (build.igpu === "nein")
      checks.push({
        id: "bild",
        state: "fehler",
        title: "Bildausgabe",
        text: "Ohne Grafikkarte und ohne integrierte Grafik bleibt der Monitor schwarz.",
        href: "/grundlagen/komponenten/prozessor/",
      })
    else if (build.igpu === "ja")
      checks.push({
        id: "bild",
        state: "passt",
        title: "Bildausgabe",
        text: "Die CPU liefert das Bild. Das Monitorkabel kommt ans Mainboard.",
      })
    else
      checks.push(
        open("bild", "Bildausgabe", "Hat die CPU eine integrierte Grafik?")
      )
  } else {
    checks.push(
      clearance(
        "gpu-laenge",
        "Länge der Grafikkarte",
        build.gpuLength,
        build.caseGpu,
        15,
        {
          part: "Die Grafikkarte",
          space: "Gehäuse",
          missing: "Trag die Länge der Karte und den Platz im Gehäuse ein.",
          tight:
            "Zieh 25 bis 30 mm ab, falls die Angabe ohne Frontlüfter gilt.",
        },
        "/kaufen/kaufberatung/grafikkarte-kaufen/"
      )
    )

    const plugs = { "1x8": 1, "2x8": 2, "3x8": 3 }
    const plugHref = "/grundlagen/kompatibilitaet/stecker-und-anschluesse/"
    if (!build.gpuPlug)
      checks.push(
        open(
          "stecker",
          "Strom für die Grafikkarte",
          "Wähl den Anschluss der Karte."
        )
      )
    else if (build.gpuPlug === "keiner")
      checks.push({
        id: "stecker",
        state: "passt",
        title: "Strom für die Grafikkarte",
        text: "Die Karte versorgt sich über den Steckplatz.",
      })
    else if (build.gpuPlug === "12v-2x6") {
      if (!build.psu12v)
        checks.push(
          open(
            "stecker",
            "Strom für die Grafikkarte",
            "Hat das Netzteil ein Kabel mit 12V-2x6?"
          )
        )
      else if (build.psu12v === "ja")
        checks.push({
          id: "stecker",
          state: "passt",
          title: "Strom für die Grafikkarte",
          text: "Das Netzteil bringt das passende 12V-2x6-Kabel mit. Beim Einbau auf vollständigen Sitz achten.",
          href: "/bauen/zusammenbau/grafikkarte-einbauen/",
        })
      else
        checks.push({
          id: "stecker",
          state: "achtung",
          title: "Strom für die Grafikkarte",
          text: "Das geht nur mit dem Adapter, der bei vielen Karten beiliegt. Er braucht mehrere getrennte 8-Pin-Kabel.",
          href: plugHref,
        })
    } else if (build.psu8pin === null)
      checks.push(
        open(
          "stecker",
          "Strom für die Grafikkarte",
          "Wie viele 8-Pin-Stecker für PCIe hat das Netzteil?"
        )
      )
    else {
      const needed = plugs[build.gpuPlug]
      checks.push(
        build.psu8pin >= needed
          ? {
              id: "stecker",
              state: "passt",
              title: "Strom für die Grafikkarte",
              text: `${needed} von ${build.psu8pin} PCIe-Steckern gebraucht.`,
            }
          : {
              id: "stecker",
              state: "fehler",
              title: "Strom für die Grafikkarte",
              text: `Die Karte braucht ${needed} PCIe-Stecker, das Netzteil hat ${build.psu8pin}.`,
              href: plugHref,
            }
      )
    }
  }

  // Was nur Teile aus der Datenbank wissen: erscheint nur, wenn beide Seiten bekannt sind
  if (build.psuLength && build.casePsu)
    checks.push(
      clearance(
        "netzteil-platz",
        "Netzteil im Gehäuse",
        build.psuLength,
        build.casePsu,
        10,
        {
          part: "Das Netzteil",
          space: "Netzteilfach",
          missing: "",
          tight: "Für die Kabel hinter dem Netzteil bleibt wenig Platz.",
        },
        "/bauen/zusammenbau/netzteil-einbauen/"
      )
    )
  if (build.coolerSockets?.length && build.cpuSocket)
    checks.push(
      build.coolerSockets.includes(build.cpuSocket)
        ? {
            id: "kuehler-sockel",
            state: "passt",
            title: "Kühler auf dem Sockel",
            text: `Der Hersteller listet eine Halterung für ${build.cpuSocket}.`,
          }
        : {
            id: "kuehler-sockel",
            state: "achtung",
            title: "Kühler auf dem Sockel",
            text: `Der Hersteller listet keine Halterung für ${build.cpuSocket}. Frag nach einem Montagekit, bevor du bestellst.`,
            href: "/kaufen/kaufberatung/kuehler-kaufen/",
          }
    )
  if (build.ramHeight && build.coolerRamFree) {
    // Zu hoher RAM ist selten ein Ausschluss: Der vordere Lüfter lässt sich meist
    // höher setzen, dann wächst die Gesamthöhe des Kühlers
    const ramCheck = clearance(
      "ram-hoehe",
      "RAM unter dem Kühler",
      Math.round(build.ramHeight),
      build.coolerRamFree,
      3,
      {
        part: "Der RAM",
        space: "Freiraum unter dem Kühler",
        missing: "",
        tight:
          "Der Lüfter muss eventuell etwas höher sitzen, dann wächst die Gesamthöhe.",
      },
      "/kaufen/kaufberatung/kuehler-kaufen/"
    )
    checks.push(
      ramCheck.state === "fehler"
        ? {
            ...ramCheck,
            state: "achtung",
            text: `${ramCheck.text} Meist lässt sich der vordere Lüfter höher setzen. Dann wird der Kühler höher, prüf die Kühlerhöhe im Gehäuse noch einmal.`,
          }
        : ramCheck
    )
  }
  if (build.coolerRadiator && build.caseRadiator !== undefined)
    checks.push(
      !build.caseRadiator || build.coolerRadiator > build.caseRadiator
        ? {
            id: "radiator",
            state: "fehler",
            title: "Radiator im Gehäuse",
            text: build.caseRadiator
              ? `Der Radiator ist ${build.coolerRadiator} mm lang, ins Gehäuse passen höchstens ${build.caseRadiator} mm.`
              : "Der Hersteller nennt für dieses Gehäuse keinen Platz für einen Radiator.",
            href: "/kaufen/kaufberatung/kuehler-kaufen/",
          }
        : {
            id: "radiator",
            state: "passt",
            title: "Radiator im Gehäuse",
            text: `${build.coolerRadiator} mm Radiator, Platz für bis zu ${build.caseRadiator} mm.`,
          }
    )

  // Netzteil
  const need = powerNeed(build)
  if (!need || build.psuWatts === null)
    checks.push(
      open(
        "netzteil",
        "Leistung des Netzteils",
        need
          ? `Du brauchst rund ${need.target} W. Trag die Leistung deines Netzteils ein.`
          : "Trag den Verbrauch von CPU und Grafikkarte ein."
      )
    )
  else {
    const href = "/kaufen/kaufberatung/netzteil-kaufen/"
    const title = "Leistung des Netzteils"
    const sum = `Geschätzte Last ${need.load} W, mit Reserve rund ${need.target} W.`
    if (build.psuWatts < need.load * 1.08)
      checks.push({
        id: "netzteil",
        state: "fehler",
        title,
        text: `${sum} ${build.psuWatts} W sind zu wenig.`,
        href,
      })
    else if (build.psuWatts < need.target * 0.95)
      checks.push({
        id: "netzteil",
        state: "achtung",
        title,
        text: `${sum} ${build.psuWatts} W sind knapp, kurze Lastspitzen können zum Absturz führen.`,
        href,
      })
    else
      checks.push({
        id: "netzteil",
        state: "passt",
        title,
        text: `${sum} ${build.psuWatts} W reichen.`,
        href,
      })
  }

  const order = { fehler: 0, achtung: 1, offen: 2, passt: 3 }
  return checks.sort((a, b) => order[a.state] - order[b.state])
}
