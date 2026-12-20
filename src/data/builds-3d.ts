import type { Part3d } from "./parts-3d"

import { presetOf } from "@/lib/sandbox"
import type { PartId, PcBuild, Rig } from "@/three/pc"

type Option<T extends string> = {
  id: T
  label: string
  /** Was sich dadurch ändert, ein Satz */
  note: string
  /** Abweichende Beschreibung in der Einzelansicht */
  part?: Partial<Pick<Part3d, "task" | "spot" | "view">>
}
type Group<K extends keyof PcBuild> = {
  key: K
  label: string
  /** Teil, dessen Beschreibung von der Auswahl abhängt */
  about?: PartId
  options: Option<PcBuild[K]>[]
}

export const FIRST_BUILD: PcBuild = {
  case: "atx-mesh",
  cooler: "turm",
  card: "premium-3",
  fans: "premium",
}

const CASE: Group<"case"> = {
  key: "case",
  label: "Gehäuse",
  about: "gehaeuse",
  options: [
    {
      id: "matx-mesh",
      label: "Mikro Mesh",
      note: "mATX, kompakt. Wabenfront mit zwei Lüftern, kurze Wege für die Luft.",
      part: {
        spot: [
          "Vier statt sieben Slotblenden, mehr hat ein mATX-Board nicht",
          "Luftdurchlässige Front mit zwei Lüftern",
          "Abstandshalter nur für das kürzere Board",
        ],
      },
    },
    {
      id: "matx-panorama",
      label: "Mikro Panorama",
      note: "mATX mit Glas vorn und seitlich. Frische Luft kommt von unten und durch die Seite.",
      part: {
        task: "Zeigt alles her und trennt Kabel und Netzteil in eine eigene Kammer dahinter.",
        spot: [
          "Glas über Eck, deshalb keine Lüfter in der Front",
          "Drei Lüfter im Boden, genau unter der Grafikkarte",
          "Netzteil hochkant hinter dem Mainboard",
        ],
      },
    },
    {
      id: "atx-mesh",
      label: "Midi Mesh",
      note: "ATX, der Standard aus der Bauanleitung. Drei Lüfter hinter einer offenen Front.",
    },
    {
      id: "atx-silent",
      label: "Midi Silent",
      note: "ATX mit geschlossener Front. Leiser, aber die Luft muss durch schmale Schlitze.",
      part: {
        task: "Schluckt Geräusche hinter geschlossenen Flächen. Dafür kommt weniger Luft hinein.",
        spot: [
          "Glatte Front, Luft kommt nur durch Schlitze an den Seiten",
          "Geschlossener Deckel",
          "Zwei große Lüfter, die langsamer drehen dürfen",
        ],
      },
    },
    {
      id: "eatx-mesh",
      label: "Maxi Mesh",
      note: "E-ATX mit viel Volumen. Drei große Lüfter vorn, Platz für einen langen Radiator.",
      part: {
        spot: [
          "Breiter Träger für E-ATX-Boards",
          "Drei 140er Lüfter hinter der offenen Front",
          "Viel Abstand zwischen Grafikkarte und Boden",
        ],
      },
    },
    {
      id: "eatx-panorama",
      label: "Maxi Panorama",
      note: "E-ATX als Schaukasten. Sechs Lüfter ziehen von unten und von der Seite an.",
      part: {
        task: "Viel Platz hinter Glas. Kabel und Netzteil verschwinden in der Kammer dahinter.",
        spot: [
          "Glas über Eck ohne Blech dazwischen",
          "Drei Lüfter im Boden und drei in der Seitenwand",
          "Netzteil hochkant hinter dem Mainboard",
        ],
      },
    },
  ],
}

const COOLER: Group<"cooler"> = {
  key: "cooler",
  label: "Kühler",
  about: "kuehler",
  options: [
    {
      id: "flach",
      label: "Flacher Luftkühler",
      note: "Klein und günstig. Bläst aufs Board, die Wärme der CPU bleibt erst mal im Gehäuse.",
      part: {
        task: "Bläst von oben auf Lamellen und Board. Das kühlt die Spannungswandler mit, schafft aber weniger als ein Turm.",
        spot: [
          "Ein einzelner Lüfter, der zum Board zeigt",
          "Niedrige Lamellen mit vier Heatpipes",
          "Passt auch in sehr schmale Gehäuse",
        ],
        view: [-30, 20],
      },
    },
    {
      id: "turm",
      label: "Doppelturm",
      note: "Großer Luftkühler. Schiebt die Wärme gerade nach hinten zum Hecklüfter.",
    },
    {
      id: "aio",
      label: "AIO",
      note: "Wasserkühlung. Ihre Wärme geht am Radiator raus, oben im Deckel oder vorn als angewärmte Zuluft.",
      part: {
        task: "Eine Pumpe schiebt Wasser von der CPU zum Radiator. Dort blasen Lüfter die Wärme weg.",
        spot: [
          "Pumpe mit Anzeige direkt auf der CPU",
          "Zwei Schläuche, hin und zurück",
          "Radiator aus feinen Lamellen, 240 oder 360 mm lang, je nach Gehäuse",
        ],
        view: [28, -12],
      },
    },
  ],
}

const CARD: Group<"card"> = {
  key: "card",
  label: "Grafikkarte",
  about: "grafikkarte",
  options: [
    {
      id: "budget-2",
      label: "Budget, 2 Lüfter",
      note: "Kurz und schlicht, angenommen 160 W. Wenig Wärme, aber auch ein kleiner Kühler.",
      part: {
        spot: [
          "Zwei Lüfter unter einer einfachen Kunststoffhaube",
          "Offene Platine ohne Rückenplatte",
          "Ein einzelner 8-poliger Stromanschluss",
        ],
      },
    },
    {
      id: "premium-2",
      label: "Premium, 2 Lüfter",
      note: "Kompakt mit dickem Kühler, angenommen 220 W. Braucht unten Abstand zum Ansaugen.",
      part: {
        spot: [
          "Zwei große Lüfter in einem Metallrahmen",
          "Rückenplatte mit Durchlass für die Abluft",
          "Drei Slots hoch",
        ],
      },
    },
    {
      id: "budget-3",
      label: "Budget, 3 Lüfter",
      note: "Lang, mit einfachem Kühler, angenommen 285 W. Gibt viel Wärme ins Gehäuse ab.",
      part: {
        spot: [
          "Drei Lüfter, aber ein flaches Lamellenpaket",
          "Offene Platine ohne Rückenplatte",
          "Zwei 8-polige Stromanschlüsse",
        ],
      },
    },
    {
      id: "premium-3",
      label: "Premium, 3 Lüfter",
      note: "Die stärkste Karte hier, angenommen 320 W. Großer Kühler, aber auch die meiste Wärme.",
    },
  ],
}

const FANS: Group<"fans"> = {
  key: "fans",
  label: "Gehäuselüfter",
  options: [
    {
      id: "budget",
      label: "Budget",
      note: "Schlichte Lüfter ohne Licht. Sie bewegen bei gleicher Größe weniger Luft.",
    },
    {
      id: "premium",
      label: "Premium",
      note: "Entkoppelte Ecken, mehr Luft und ein Leuchtring im Rahmen.",
    },
    {
      id: "blatt",
      label: "Leuchtende Blätter",
      note: "LEDs in der Nabe strahlen in milchige Blätter, der ganze Rotor leuchtet. Die etwas dickeren Blätter kosten ein wenig Luft.",
    },
    {
      id: "spiegel",
      label: "Unendlichkeitsspiegel",
      note: "Ein dunkler Spiegel vor dem Rahmen wirft die Leuchtringe mehrfach zurück, sie scheinen in die Tiefe zu laufen.",
    },
  ],
}

export const BUILD_GROUPS = [CASE, COOLER, CARD, FANS] as const

export const optionOf = (key: keyof PcBuild, build: PcBuild) =>
  (
    BUILD_GROUPS.find((group) => group.key === key)!.options as Option<string>[]
  ).find(({ id }) => id === build[key])!

/** Kurzform eines Sandkastens, soweit seine Teile einem fertigen Modell entsprechen */
const simpleOf = (rig: Rig): PcBuild | null => {
  const card = presetOf(rig.card)
  return card
    ? { case: rig.case, cooler: rig.cooler, card, fans: rig.fans }
    : null
}

/** Beschreibung eines Teils, passend zur gewählten Ausführung */
export const describe = (part: Part3d, rig: Rig): Part3d => {
  const group = BUILD_GROUPS.find(
    (item) => "about" in item && item.about === part.id
  )
  if (!group) return part
  const simple = simpleOf(rig)
  if (group.key === "card" && !simple) return part
  const build = simple ?? {
    case: rig.case,
    cooler: rig.cooler,
    card: "premium-3" as const,
    fans: rig.fans,
  }
  return { ...part, ...optionOf(group.key, build).part }
}
