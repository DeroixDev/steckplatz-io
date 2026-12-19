import type { PartId } from "@/three/pc"

export type Part3d = {
  id: PartId
  label: string
  task: string
  /** Woran man das Teil erkennt, sichtbar am Modell */
  spot: string[]
  href: string
  /** Ansicht, aus der das Teil am meisten zeigt: Drehung und Neigung in Grad */
  view: [yaw: number, pitch: number]
}

const K = "/grundlagen/komponenten"

export const PARTS_3D: Part3d[] = [
  {
    id: "cpu",
    label: "Prozessor",
    task: "Rechnet alles, was nicht Grafik ist: Spiellogik, Programme, Betriebssystem.",
    spot: [
      "Metalldeckel, der die Wärme an den Kühler abgibt",
      "Goldenes Dreieck in einer Ecke, es zeigt die Einbaurichtung",
      "Kontaktflächen auf der Unterseite, dreh ihn ruhig um",
    ],
    href: `${K}/prozessor/`,
    view: [-24, 26],
  },
  {
    id: "grafikkarte",
    label: "Grafikkarte",
    task: "Berechnet das Bild. In Spielen bestimmt sie am stärksten, wie flüssig es läuft.",
    spot: [
      "Drei Lüfter vor einem großen Paket aus Kühllamellen",
      "Goldene Kontaktleiste für den Steckplatz auf dem Board",
      "Stromanschluss an der Oberkante",
    ],
    href: `${K}/grafikkarte/`,
    view: [28, -34],
  },
  {
    id: "mainboard",
    label: "Mainboard",
    task: "Verbindet alle Teile, verteilt Strom und Daten.",
    spot: [
      "Sockel für die CPU mit Rahmen und Hebel",
      "Vier lange RAM-Slots mit hellen Klammern",
      "Metallverstärkter Slot für die Grafikkarte",
    ],
    href: `${K}/mainboard/`,
    view: [-20, 12],
  },
  {
    id: "ram",
    label: "Arbeitsspeicher",
    task: "Hält bereit, womit die CPU gerade arbeitet. Nach dem Ausschalten ist er leer.",
    spot: [
      "Schmale Riegel, fast immer zu zweit",
      "Kerbe in der Kontaktleiste, damit er nur richtig herum passt",
      "Kühlblech, hier mit Leuchtleiste",
    ],
    href: `${K}/arbeitsspeicher/`,
    view: [-38, 18],
  },
  {
    id: "ssd",
    label: "SSD",
    task: "Speichert Betriebssystem, Programme und Dateien dauerhaft.",
    spot: [
      "Kaum größer als ein Kaugummistreifen",
      "Kontakte an einer schmalen Seite",
      "Kühlkörper, der oben aufliegt",
    ],
    href: `${K}/ssd-und-hdd/`,
    view: [-20, 30],
  },
  {
    id: "kuehler",
    label: "CPU-Kühler",
    task: "Leitet die Wärme der CPU über Heatpipes in die Lamellen, die Lüfter blasen sie weg.",
    spot: [
      "Bodenplatte aus Kupfer, sie liegt auf der CPU",
      "Heatpipes, deren Enden oben herausschauen",
      "Zwei Lüfter, die in dieselbe Richtung blasen",
    ],
    href: `${K}/kuehlung/`,
    view: [42, 16],
  },
  {
    id: "netzteil",
    label: "Netzteil",
    task: "Macht aus dem Strom der Steckdose die Spannungen, die der PC braucht.",
    spot: [
      "Steckfeld für abnehmbare Kabel",
      "Lüftergitter auf der Unterseite",
      "Wattzahl auf dem Aufkleber",
    ],
    href: `${K}/netzteil/`,
    view: [40, 18],
  },
  {
    id: "gehaeuse",
    label: "Gehäuse",
    task: "Hält alles zusammen und lenkt den Luftstrom: vorn hinein, hinten und oben hinaus.",
    spot: [
      "Luftdurchlässige Front mit drei Lüftern",
      "Goldene Abstandshalter für das Mainboard",
      "Gummierte Öffnungen für Kabel",
    ],
    href: `${K}/gehaeuse/`,
    view: [32, 14],
  },
]
