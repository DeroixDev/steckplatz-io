/**
 * Ein Banner je Kategorie und Artikel. Die Objekte zeigen, worum es im Text
 * geht, Bildschirme tragen echte Inhalte aus `screens.ts`.
 *
 * `put(modell, rechts, vor, hoch)` stellt ein Modell aus Sicht der Kamera auf,
 * den Ausschnitt wählt `banner` selbst.
 */
import { assembled, finished } from "./builds"
import {
  box,
  center,
  cylinder,
  disc,
  fit,
  flip,
  type Model,
  move,
  path,
  rect,
  scale,
  type Scene,
  spin,
  stand,
  text,
  type V2,
  wire,
} from "./engine"
import {
  BOARD_AT,
  C,
  CASE,
  coins,
  cooler,
  coolerBrackets,
  coolerTower,
  cpu,
  gpu,
  ioPorts,
  keyboard,
  m2,
  mainboard,
  mat,
  mouse,
  mug,
  multimeter,
  paste,
  plug,
  psu,
  ram,
  screwdriver,
  screwTray,
  SOCKET,
  socketFrame,
  socketModel,
  syringe,
  T,
  tower,
} from "./parts"
import {
  aio,
  airCan,
  arrow,
  blocks,
  brush,
  cableTies,
  calendar,
  carton,
  clipboard,
  columns,
  debugPanel,
  dustFilter,
  fan,
  formBoard,
  gamepad,
  hdd,
  headphones,
  jack,
  lanCable,
  laptop,
  loom,
  magnifier,
  meter,
  miniCase,
  monitor,
  openCarton,
  panelHeader,
  pcieSlots,
  pen,
  pinSocket,
  plate,
  powerButton,
  powerStrip,
  programmer,
  router,
  ruler,
  sheet,
  speaker,
  ssd25,
  tag,
  tape,
  tweezers,
  usbStick,
  wristStrap,
} from "./props"
import { type Draw, S } from "./screens"

const TONES = {
  news: { floor: "#e2ebf5", grid: "#c6d5e6" },
  grundlagen: { floor: "#dcedf6", grid: "#bdd9e6" },
  kaufen: { floor: "#ffecd6", grid: "#f3d3b0" },
  bauen: { floor: "#d5efec", grid: "#b4ddd9" },
  fehler: { floor: "#fbe1d1", grid: "#efc4ad" },
}
type Tone = keyof typeof TONES
type Put = (model: Model, right: number, front: number, up?: number) => Model
type View = {
  yaw?: number
  pitch?: number
  pad?: number
  size?: [number, number]
}

/** Als Höhe übergeben: Teil bleibt in echter Größe, etwa für Vergleiche */
const REAL = 0.01

export const BANNER: [number, number] = [1600, 640]

const banner =
  (
    tone: Tone,
    build: (put: Put) => Model[],
    { yaw = 28, pitch = 27, pad = 1.12, size: frame = BANNER }: View = {}
  ) =>
  (): Scene => {
    const a = (yaw * Math.PI) / 180
    // Kleinteile etwas größer als in echt, sonst gehen sie neben dem PC unter
    const readable = (model: Model, up: number) => {
      const size = Math.max(...extent(model).map(([lo, hi]) => hi - lo))
      return up || size >= 24
        ? model
        : scale(model, Math.min(1.8, (24 / size) ** 0.8))
    }
    const put: Put = (model, right, front, up = 0) =>
      center(readable(model, up), [
        Math.cos(a) * right + Math.sin(a) * front,
        -Math.sin(a) * right + Math.cos(a) * front,
        up,
      ])
    const model = build(put).flat()
    const { camera, size } = fit(model, { yaw, pitch }, pad)
    const height = (camera.width * size[1]) / size[0]
    return {
      camera: {
        ...camera,
        width: Math.max(camera.width, (height * frame[0]) / frame[1]),
      },
      size: frame,
      model,
      backdrop: TONES[tone],
    }
  }

// ---------- Wiederkehrendes
const card = () => gpu({ loose: true })
const kit = (label?: string): Model => [
  ...ram(0, { loose: true, label }),
  ...ram(3, { loose: true, label }),
]
const stick = (label?: string, color?: string) =>
  ram(0, { loose: true, label, color })
const bare = () => mainboard({ m2Cover: false })
const withCpu = (): Model => [...mainboard(), ...cpu(), ...socketFrame()]
const emptyCase = () => stand(tower(), [0, 0, CASE.y + 1])
const desk = (draw: Draw): Model => monitor(draw)
const big = scale
const INK = "#12383e"
const SOFT = "#456f79"
const tick = (s: Parameters<Draw>[0], x: number, y: number) =>
  s.l(
    [
      [x, y],
      [x + 0.7, y + 0.8],
      [x + 2, y - 1],
    ],
    "#2f9e73",
    5
  )

/** Liste mit Häkchen auf dem Klemmbrett */
const list =
  (title: string, rows: string[], done = rows.length): Draw =>
  (s) => {
    s.t(1.6, 2.4, title, 2, INK)
    rows.forEach((row, i) => {
      const y = 6.4 + i * 3.4
      s.r(1.6, y - 1.1, 2.1, 2.1, "#d7e6e3")
      if (i < done) tick(s, 1.9, y)
      s.t(4.9, y, row, 1.5, INK)
    })
  }

const plugBig = (grid: V2, size: V2, k = 2.6, color?: string): Model =>
  scale(plug([0, 0], size, grid, "+y", 0, color), k)

export const BANNERS = {
  // ========== Grundlagen
  "thema-einstieg": banner(
    "grundlagen",
    (p) => [
      p(finished(), -48, -6),
      p(cooler(), 2, -14),
      p(card(), 0, 12),
      p(psu(), 28, -12),
      p(kit(), 38, 8),
      p(big(cpu(), 2.4), 60, -6),
    ],
    { pitch: 30 }
  ),
  "thema-komponenten": banner(
    "grundlagen",
    (p) => [
      p(withCpu(), -46, 0),
      p(cooler(), -10, -8),
      p(card(), 8, 12),
      p(psu(), 32, -10),
      p(kit(), 56, -2),
    ],
    { pitch: 34 }
  ),
  "thema-kompatibilitaet": banner(
    "grundlagen",
    (p) => [
      p(big(socketSlab("AM5"), 1), -30, 0),
      p(big(cpu(), 3.4), -30, 0, 13),
      p(big(stick(), 2), 14, 0),
      p(ruler(30), 12, 22),
      p(plugBig([4, 2], [1.7, 0.9], 5), 38, 2),
    ],
    { pitch: 36 }
  ),
  "thema-leistung": banner("grundlagen", (p) => [
    p(desk(S.fps), -20, -6),
    p(card(), 26, 8),
    p(meter("312", "Watt", "Leistung"), 52, 6),
  ]),

  "grundlagen-was-steckt-im-pc": banner(
    "grundlagen",
    (p) => [
      p(emptyCase(), -58, -6),
      p(bare(), -12, 8),
      p(cooler(), 16, -14),
      p(card(), 26, 14),
      p(psu(), 44, -10),
      p(kit(), 64, 4),
    ],
    { pitch: 32 }
  ),
  "grundlagen-wie-teile-zusammenarbeiten": banner(
    "grundlagen",
    (p) => [
      p(big(m2(), 2.8), -66, 8),
      p(arrow(9, C.copper), -46, 6, 3),
      p(big(stick(), 1.6), -34, 2),
      p(arrow(9, C.copper), -22, 6, 3),
      p(big(cpu(), 3), -6, 2),
      p(arrow(9, C.copper), 10, 6, 3),
      p(card(), 32, 4),
      p(arrow(9, C.copper), 54, 6, 3),
      p(big(desk(S.spiel), 0.7), 80, 0),
    ],
    { yaw: 18 }
  ),
  "grundlagen-selbst-bauen-oder-fertig-kaufen": banner(
    "grundlagen",
    (p) => [
      p(emptyCase(), -56, -4),
      p(bare(), -14, 4),
      p(screwdriver(), -20, 28),
      p(plate("ODER", C.gold, 4), 16, 14),
      p(finished(), 54, -4),
    ],
    { pitch: 28 }
  ),
  "grundlagen-datenblaetter-lesen": banner(
    "grundlagen",
    (p) => [
      p(desk(S.datenblatt), -22, -4),
      p(kit(), 18, 4),
      p(magnifier(), 38, 10),
    ],
    { pitch: 30 }
  ),
  "grundlagen-typische-anfaengerfehler": banner(
    "grundlagen",
    (p) => [
      p(
        clipboard(
          list(
            "Vor dem Start",
            [
              "Blende dabei?",
              "Kühler passt?",
              "Folie ab?",
              "Monitor an",
              "die Karte?",
            ],
            3
          )
        ),
        -36,
        2
      ),
      p(cooler(), -4, -6),
      p(foil(), 2, 14),
      p(ioShield(), 30, -4),
      p(screwTray(), 36, 12),
    ],
    { pitch: 38 }
  ),
  "grundlagen-prozessor": banner(
    "grundlagen",
    (p) => [p(big(cpu(), 5), -18, 0, 4), p(big(flip(cpu()), 3.2), 24, 2)],
    { pitch: 40 }
  ),
  "grundlagen-grafikkarte": banner(
    "grundlagen",
    (p) => [p(card(), -18, 4), p(spin(spin(card())), 24, -4)],
    { pitch: 24 }
  ),
  "grundlagen-mainboard": banner(
    "grundlagen",
    (p) => [p(mainboard(), -10, 0), p(ioBox(), 24, 0)],
    { pitch: 42 }
  ),
  "grundlagen-spannungswandler": banner(
    "grundlagen",
    (p) => [
      p(mainboard(), -16, 0),
      p(meter("70", "A", "je Stufe"), 22, 4),
      p(multimeter(), 44, 6),
    ],
    { pitch: 40 }
  ),
  "grundlagen-ssd-im-detail": banner(
    "grundlagen",
    (p) => [
      p(desk(S.kopieren), -26, -4),
      p(big(m2(), 2.4), 14, 4),
      p(tag("SLC-Cache"), 38, 14),
    ],
    { pitch: 32 }
  ),
  "grundlagen-arbeitsspeicher": banner(
    "grundlagen",
    (p) => [
      p(kit(), -14, 0),
      p(stick("DDR5 32 GB", C.slate), 4, -2),
      p(stick("DDR5 32 GB", C.slate), 9, 0),
    ],
    { yaw: 56, pitch: 26 }
  ),
  "grundlagen-ssd-und-hdd": banner(
    "grundlagen",
    (p) => [p(big(m2(), 1.6), -22, 4), p(ssd25(), 0, 2), p(hdd(), 20, 0)],
    { pitch: 42 }
  ),
  "grundlagen-netzteil": banner("grundlagen", (p) => [
    p(psu(), -38, 0),
    p(plugBig([12, 2], [5.1, 1], 2.4), -8, -4),
    p(plugBig([4, 2], [1.7, 0.9], 2.6), 8, -2),
    p(powerStrip(), 44, 10),
  ]),
  "grundlagen-netzteil-im-detail": banner(
    "grundlagen",
    (p) => [
      p(psu(), -34, 0),
      p(meter("200", "%", "Spitze"), -2, 2),
      p(multimeter(), 22, 6),
      p(plugBig([12, 2], [5.1, 1], 2.4), 44, 4),
    ],
    { pitch: 32 }
  ),
  "grundlagen-gehaeuse": banner(
    "grundlagen",
    (p) => [
      p(arrow(16, C.sky, true), 12, 12, 10),
      p(arrow(16, C.sky, true), 12, 12, 24),
      p(finished(), -22, 0),
      p(miniCase(), 48, 2),
    ],
    { pitch: 22 }
  ),
  "grundlagen-kuehlung": banner(
    "grundlagen",
    (p) => [p(cooler(), -34, 2), p(aio(), 4, 0), p(fan(), 44, 2)],
    { pitch: 28 }
  ),
  "grundlagen-luefter-im-detail": banner(
    "grundlagen",
    (p) => [
      p(big(fan(), 2.2), -30, 2),
      p(big(fan(C.white), 2.2), -4, 2),
      p(meter("+15", "dB", "doppelte Drehzahl"), 26, 4),
      p(ruler(20), 44, 12),
    ],
    { pitch: 30 }
  ),
  "grundlagen-sockel-und-chipsatz": banner(
    "grundlagen",
    (p) => [
      p(socketSlab("AM5"), -28, 0),
      p(big(cpu(), 3.4), -28, 0, 12),
      p(socketSlab("LGA 1851"), 14, 0),
      p(chipset(), 44, 4),
    ],
    { pitch: 40 }
  ),
  "grundlagen-ram-kompatibilitaet": banner(
    "grundlagen",
    (p) => [
      p(desk(S.biosExpo), -28, -4),
      p(stick("DDR5-6000"), 10, 4),
      p(stick("DDR5-6000"), 14, 5),
      p(plate("DDR5", C.white, 2.2), 16, 18),
      p(stick("DDR4-3200", C.slate), 34, 4),
      p(plate("DDR4", C.copper, 2.2), 38, 18),
    ],
    { pitch: 24 }
  ),
  "grundlagen-pcie-lanes": banner(
    "grundlagen",
    (p) => [
      p(pcieSlots(), -16, 0),
      p(card(), 32, 0),
      p(big(m2(), 1.6), 34, 18),
    ],
    { pitch: 42 }
  ),
  "grundlagen-formfaktoren-und-masse": banner(
    "grundlagen",
    (p) => [
      p(formBoard(30.5 * 0.8, 30.5, "ATX"), -34, 0, REAL),
      p(formBoard(24.4, 24.4, "mATX"), 0, 2, REAL),
      p(formBoard(17, 17, "Mini-ITX"), 28, 4, REAL),
      p(ruler(30), 10, 26),
    ],
    { pitch: 46, yaw: 12 }
  ),
  "grundlagen-stecker-und-anschluesse": banner(
    "grundlagen",
    (p) => [
      p(plugBig([12, 2], [5.1, 1]), -36, -2),
      p(plate("24-Pin"), -36, 10),
      p(plugBig([4, 2], [1.7, 0.9], 3.4), -8, -2),
      p(plate("8-Pin"), -8, 10),
      p(plugBig([6, 2], [1.9, 0.7], 3.4, C.slate), 12, -2),
      p(plate("12V-2x6"), 14, 10),
      p(lanCable(), 46, 2),
      p(plate("LAN"), 38, 10),
    ],
    { yaw: 18, pitch: 30 }
  ),
  "grundlagen-flaschenhals": banner("grundlagen", (p) => [
    p(desk(S.limit), -30, -4),
    p(big(cpu(), 3), 10, 8),
    p(card(), 44, 0),
  ]),
  "grundlagen-fps-und-frametimes": banner("grundlagen", (p) => [
    p(desk(S.spielHud), -28, -4),
    p(desk(S.fps), 24, -4),
    p(gamepad(), -2, 20),
  ]),
  "grundlagen-frametimes-messen": banner(
    "grundlagen",
    (p) => [
      p(desk(S.frametimes), -24, -4),
      p(tag("1 % Low"), 18, 8),
      p(magnifier(), 36, 14),
    ],
    { pitch: 30 }
  ),
  "grundlagen-aufloesung-und-upscaling": banner("grundlagen", (p) => [
    p(desk(S.aufloesung), -16, -4),
    p(card(), 30, 6),
  ]),
  "grundlagen-vram": banner("grundlagen", (p) => [
    p(desk(S.vram), -28, -4),
    p(
      columns([
        ["8 GB", 9, C.red],
        ["12 GB", 14, C.gold],
        ["16 GB", 20, C.leaf],
      ]),
      14,
      6
    ),
    p(card(), 46, 0),
  ]),
  "grundlagen-tdp-und-verbrauch": banner(
    "grundlagen",
    (p) => [
      p(meter("412", "Watt", "Leistung"), -34, 6),
      p(powerStrip(), -8, 8),
      p(psu(), 22, -4),
      p(
        sheet(21, 24, (s) => {
          s.t(1.6, 2.6, "Stromkosten", 2, INK)
          s.t(1.6, 6.6, "0,4 kW x 3 h", 1.7, SOFT)
          s.t(1.6, 9.8, "x 365 Tage", 1.7, SOFT)
          s.t(1.6, 13, "= 438 kWh", 1.9, INK)
          s.l(
            [
              [1.6, 15.4],
              [19, 15.4],
            ],
            INK,
            2
          )
          s.t(1.6, 18.6, "153 € im Jahr", 2.2, "#b4541c")
        }),
        46,
        6
      ),
    ],
    { pitch: 36 }
  ),
  "grundlagen-benchmarks-lesen": banner(
    "grundlagen",
    (p) => [
      p(desk(S.benchmark), -20, -4),
      p(card(), 26, 2),
      p(magnifier(), 18, 20),
    ],
    { pitch: 30 }
  ),

  // ========== Kaufen
  "thema-planung": banner(
    "kaufen",
    (p) => [
      p(desk(S.teileliste), -28, -6),
      p(
        clipboard(list("Plan", ["Wofür?", "Budget", "Teile", "Geprüft"], 3)),
        18,
        6
      ),
      p(coins(8), 38, 4),
      p(coins(5), 44, 8),
      p(pen(), 36, 18),
    ],
    { pitch: 32 }
  ),
  "thema-kaufberatung": banner("kaufen", (p) => [
    p(carton("gpu", "GRAFIKKARTE", [34, 14, 22]), -52, -8),
    p(card(), -26, 10),
    p(carton("cpu", "PROZESSOR", [20, 16, 20], C.peach), 2, -6),
    p(carton("psu", "NETZTEIL", [28, 18, 14]), 34, -6),
    p(tag("750 W", C.gold, 2.8), 24, 14),
    p(cooler(), 62, 2),
  ]),
  "thema-preise-und-deals": banner("kaufen", (p) => [
    p(desk(S.preisverlauf), -30, -6),
    p(tag("-20 %", C.red), 10, 6),
    p(tag("149 €"), 36, 14),
    p(coins(9), 38, -8),
    p(coins(5), 46, -4),
  ]),
  "thema-beispiel-builds": banner(
    "kaufen",
    (p) => [
      p(miniCase(), -48, 4),
      p(tag("OFFICE", C.sky, 2.8), -48, 22),
      p(finished(), -2, -4),
      p(tag("GAMING", C.gold, 2.8), 4, 20),
      p(finished(), 50, -4),
      p(tag("WORKSTATION", C.copper, 2.6), 54, 20),
    ],
    { pitch: 22, yaw: 24 }
  ),

  "kaufen-bedarf-klaeren": banner(
    "kaufen",
    (p) => [
      p(gamepad(), -46, 8),
      p(desk(S.spiel), -22, -6),
      p(
        clipboard(
          list("Wofür?", ["Spiele, WQHD", "Schule, Büro", "Videoschnitt"], 2)
        ),
        18,
        6
      ),
      p(laptop(S.tabelle), 48, 0),
    ],
    { pitch: 30 }
  ),
  "kaufen-budget-aufteilen": banner("kaufen", (p) => [
    p(
      columns(
        [
          ["GPU", 26, C.copper],
          ["CPU", 15, C.sky],
          ["RAM", 14, C.leaf],
          ["SSD", 10, C.gold],
          ["REST", 13, C.steel],
        ],
        9
      ),
      -12,
      0
    ),
    p(coins(12), 22, 2),
    p(coins(8), 28, 6),
    p(coins(4), 22, 10),
    p(calc(), 44, 6),
  ]),
  "kaufen-teileliste-erstellen": banner(
    "kaufen",
    (p) => [
      p(desk(S.teileliste), -20, -4),
      p(carton("board", "MAINBOARD", [28, 24, 9]), 28, -2),
      p(carton("cpu", "PROZESSOR", [14, 12, 12], C.peach), 28, -2, 9),
      p(pen(), 18, 18),
    ],
    { pitch: 30 }
  ),
  "kaufen-aufruestbar-planen": banner(
    "kaufen",
    (p) => [
      p(
        [...mainboard(), ...cpu(), ...socketFrame(), ...ram(1), ...ram(3)],
        -34,
        0
      ),
      p(kit(), 4, -4),
      p(big(m2(), 2), 8, 10),
      p(plate("SPÄTER", C.gold, 2.6), 8, 22),
      p(psu(), 38, -2),
    ],
    { pitch: 36 }
  ),
  "kaufen-prozessor-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("cpu", "PROZESSOR", [20, 18, 22]), -36, -2),
      p(big(cpu(), 3.6), -4, 0),
      p(tag("AM5"), 22, 8),
      p(coins(8), 42, 0),
      p(coins(4), 48, 6),
    ],
    { pitch: 36 }
  ),
  "kaufen-grafikkarte-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("gpu", "GRAFIKKARTE", [38, 12, 24]), -32, -8),
      p(card(), 10, 6),
      p(tag("16 GB"), 40, 14),
      p(coins(9), 42, -6),
    ],
    { pitch: 28 }
  ),
  "kaufen-mainboard-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("board", "MAINBOARD", [32, 8, 28]), -38, -6),
      p(mainboard(), 2, 2),
      p(tag("B850"), 36, 12),
      p(ioBox(), 38, -6),
    ],
    { pitch: 36 }
  ),
  "kaufen-ram-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("ram", "2 x 16 GB", [26, 8, 18]), -38, -2),
      p(kit("DDR5 16 GB"), -8, 0),
      p(tag("DDR5"), 10, 12),
      p(
        columns(
          [
            ["Aug", 6, C.pcb],
            ["Okt", 11, C.pcb],
            ["Dez", 20, C.copper],
          ],
          7
        ),
        34,
        -2
      ),
    ],
    { pitch: 26 }
  ),
  "kaufen-ssd-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("ssd", "SSD 2 TB", [26, 10, 18]), -38, -4),
      p(big(m2(), 2.6), -4, 4),
      p(ssd25(), 24, -2),
      p(tag("2 TB"), 2, 18),
    ],
    { pitch: 38 }
  ),
  "kaufen-netzteil-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("psu", "750 WATT", [26, 18, 18]), -40, -4),
      p(psu(), -6, 2),
      p(meter("520", "Watt", "Spitze"), 22, 2),
      p(tag("GOLD"), 46, 4),
    ],
    { pitch: 32 }
  ),
  "kaufen-gehaeuse-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("case", "GEHÄUSE", [30, 50, 50]), -46, -6),
      p(emptyCase(), 4, 0),
      p(ruler(34), 6, 24),
      p(miniCase(), 48, 4),
    ],
    { pitch: 24 }
  ),
  "kaufen-kuehler-kaufen": banner(
    "kaufen",
    (p) => [
      p(cooler(), -34, 2),
      p(plate("LUFT", C.white, 2.4), -32, 16),
      p(aio(), 6, 0),
      p(plate("WASSER", C.sky, 2.4), 2, 20),
      p(ruler(20), 38, 12),
    ],
    { pitch: 28 }
  ),
  "kaufen-monitor-kaufen": banner(
    "kaufen",
    (p) => [
      p(big(desk(S.spiel), 0.82), -34, 0),
      p(desk(S.spiel), 20, -4),
      p(ruler(34), -8, 22),
      p(tag("27 Zoll"), 18, 16),
    ],
    { pitch: 22 }
  ),
  "kaufen-luefter-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("cooler", "LÜFTER", [26, 14, 16]), -40, -4),
      p(big(fan(), 2.2), -8, 2),
      p(big(fan(C.white), 2.2), 18, 2),
      p(tag("140 mm"), 40, 10),
    ],
    { pitch: 30 }
  ),
  "kaufen-tastatur-maus-headset": banner(
    "kaufen",
    (p) => [
      p(keyboard(), -26, 0),
      p(mouse(), 12, 4),
      p(headphones(), 34, 2),
      p(tag("1000 Hz"), 14, 16),
    ],
    { pitch: 34 }
  ),
  "kaufen-wlan-und-netzwerk": banner(
    "kaufen",
    (p) => [
      p(desk(S.tempo), -28, -4),
      p(router(), 14, 2),
      p(lanCable(), 36, 6),
      p(tag("2,5 Gbit"), 40, 16),
    ],
    { pitch: 30 }
  ),
  "kaufen-windows-lizenz": banner(
    "kaufen",
    (p) => [
      p(desk(S.installation), -26, -4),
      p(usbStick(), 14, 6),
      p(
        sheet(15, 20, (s) => {
          s.t(1.2, 2.2, "Lizenz", 1.8, INK)
          s.t(1.2, 5.6, "Windows 11 Home", 1.4, SOFT)
          s.t(1.2, 8, "mit Rechnung", 1.3, SOFT)
          s.r(1.2, 11, 12.6, 4.6, "#d2ebe5")
          s.t(2, 13.3, "Konto verknüpft", 1.5, "#1f7f6d")
        }),
        34,
        8
      ),
    ],
    { pitch: 32 }
  ),
  "kaufen-lokale-ki": banner(
    "kaufen",
    (p) => [
      p(desk(S.vram), -28, -4),
      p(card(), 12, 4),
      p(tag("VRAM"), 40, 14),
      p(meter("16", "GB", "Modell"), 44, -4),
    ],
    { pitch: 30 }
  ),
  "kaufen-streaming": banner(
    "kaufen",
    (p) => [
      p(desk(S.spielHud), -28, -4),
      p(headphones(), 12, 4),
      p(tag("LIVE", C.red), 16, 16),
      p(meter("6", "Mbit/s", "Upload"), 40, 0),
    ],
    { pitch: 30 }
  ),
  "kaufen-richtiger-kaufzeitpunkt": banner("kaufen", (p) => [
    p(desk(S.preiswelle), -26, -4),
    p(calendar("NOVEMBER", "27", "Aktionswoche"), 16, 4),
    p(clock(), 40, 0),
    p(coins(6), 36, 16),
  ]),
  "kaufen-preisvergleich-nutzen": banner("kaufen", (p) => [
    p(desk(S.vergleich), -26, -4),
    p(tag("15,90 €", C.leaf), 13, 8),
    p(tag("19,80 €"), 42, 10),
    p(carton("cooler", "LÜFTER", [26, 14, 16]), 28, -12),
  ]),
  "kaufen-deals-erkennen": banner(
    "kaufen",
    (p) => [
      p(desk(S.deal), -26, -4),
      p(tag("-40 %", C.red), 12, 10),
      p(psu(), 30, -8),
      p(magnifier(), 42, 12),
    ],
    { pitch: 30 }
  ),
  "kaufen-gebraucht-kaufen": banner(
    "kaufen",
    (p) => [
      p(laptop(S.anzeige), -28, 0),
      p(card(), 10, 2),
      p(
        sheet(15, 20, (s) => {
          s.t(1.2, 2.2, "Rechnung", 1.8, INK)
          s.t(1.2, 5.6, "Grafikkarte", 1.4, SOFT)
          s.t(1.2, 8, "gekauft 03/2024", 1.3, SOFT)
          s.r(1.2, 11, 12.6, 4.6, "#d2ebe5")
          s.t(2, 13.3, "Garantie 2027", 1.5, "#1f7f6d")
        }),
        34,
        8
      ),
      p(magnifier(), 46, 14),
    ],
    { pitch: 34 }
  ),
  "kaufen-gebrauchte-grafikkarte-pruefen": banner(
    "kaufen",
    (p) => [
      p(desk(S.stresstest), -28, -4),
      p(card(), 12, 4),
      p(
        sheet(15, 20, (s) => {
          s.t(1.2, 2.2, "Prüfliste", 1.8, INK)
          s.t(1.2, 5.6, "Stecker ohne Spuren", 1.3, SOFT)
          s.t(1.2, 8, "20 min unter Last", 1.3, SOFT)
          s.r(1.2, 11, 12.6, 4.6, "#d2ebe5")
          s.t(2, 13.3, "Käuferschutz", 1.5, "#1f7f6d")
        }),
        36,
        6
      ),
      p(magnifier(), 48, 14),
    ],
    { pitch: 32 }
  ),
  "kaufen-garantie-und-widerruf": banner(
    "kaufen",
    (p) => [
      p(openCarton([24, 20, 14], center(psu(), [12, 10, 0])), -22, 0),
      p(calendar("WIDERRUF", "14", "Tage"), 10, 2),
      p(
        sheet(18, 24, (s) => {
          s.t(1.4, 2.4, "Rechnung", 2, INK)
          s.t(1.4, 6, "Netzteil 750 W", 1.5, SOFT)
          s.t(1.4, 9, "Kauf 12.12.2026", 1.5, SOFT)
          s.r(1.4, 12, 15.2, 7, "#d2ebe5")
          s.t(2.2, 14.2, "Gewährleistung", 1.5, "#1f7f6d")
          s.t(2.2, 16.8, "2 Jahre", 1.9, "#1f7f6d")
        }),
        36,
        8
      ),
    ],
    { pitch: 32 }
  ),
  "kaufen-office-und-alltag": banner("kaufen", (p) => [
    p(miniCase(), -44, 0),
    p(desk(S.tabelle), -2, -6),
    p(keyboard(), -2, 16),
    p(mouse(), 22, 14, REAL),
    p(mug(), 36, 4, REAL),
    p(
      sheet(21, 28, (s) => {
        s.t(1.8, 3, "Einkauf", 2.2, INK)
        ;["Milch", "Brot", "Druckerpapier"].forEach((t, i) =>
          s.t(1.8, 7.4 + i * 3.4, t, 1.7, SOFT)
        )
      }),
      50,
      10
    ),
  ]),
  "kaufen-gaming-full-hd": banner(
    "kaufen",
    (p) => [
      p(finished(), -44, -2),
      p(desk(S.spielHud), 18, -6),
      p(plate("1080p", C.gold, 3), 34, 16),
      p(gamepad(), 6, 18),
    ],
    { pitch: 24 }
  ),
  "kaufen-gaming-wqhd": banner(
    "kaufen",
    (p) => [
      p(desk(S.spiel), -32, -6),
      p(keyboard(), -36, 16),
      p(mouse(), -8, 14, REAL),
      p(finished(), 28, -4),
      p(plate("1440p", C.gold, 3), 8, 22),
    ],
    { pitch: 24 }
  ),
  "kaufen-gaming-4k": banner(
    "kaufen",
    (p) => [
      p(big(desk(S.spiel), 1.3), -30, -8),
      p(finished(), 44, -4),
      p(plate("2160p", C.gold, 3), 4, 24),
      p(gamepad(), -34, 22),
    ],
    { pitch: 22 }
  ),
  "kaufen-kreativ-und-arbeit": banner(
    "kaufen",
    (p) => [
      p(desk(S.schnitt), -46, -4),
      p(desk(S.foto), 8, -6),
      p(keyboard(), -18, 18),
      p(finished(), 64, -4),
    ],
    { pitch: 24 }
  ),
  "kaufen-mini-itx": banner(
    "kaufen",
    (p) => [
      p(miniCase(), -24, 0),
      p(formBoard(17, 17, "Mini-ITX"), 8, 4, REAL),
      p(ruler(20), 4, 20),
      p(finished(), 40, -4),
    ],
    { pitch: 28 }
  ),

  // ========== Bauen
  "thema-vorbereitung": banner(
    "bauen",
    (p) => [
      p(
        [...center(mat(46, 34), [0, 0, 0]), ...center(withCpu(), [-4, 0, 0.4])],
        -14,
        4
      ),
      p(screwdriver(), 20, 12),
      p(screwTray(), 20, 0),
      p(carton("board", "MAINBOARD", [30, 24, 9]), 44, -6),
      p(
        clipboard(list("Alles da?", ["8 Teile", "Schrauben", "USB-Stick"], 3)),
        -52,
        4
      ),
    ],
    { pitch: 36 }
  ),
  "thema-zusammenbau": banner(
    "bauen",
    (p) => [
      p(emptyCase(), -42, -2),
      p(assembled(), 6, 2),
      p(card(), 44, 0),
      p(screwdriver(), 36, 18),
    ],
    { pitch: 30 }
  ),
  "thema-erster-start": banner(
    "bauen",
    (p) => [
      p(finished(), -42, -2),
      p(desk(S.biosHaupt), 20, -6),
      p(keyboard(), 12, 18),
      p(usbStick(), 46, 14),
    ],
    { pitch: 26 }
  ),
  "thema-optimieren": banner(
    "bauen",
    (p) => [
      p(desk(S.biosLuefter), -26, -4),
      p(fan(), 8, 2),
      p(airCan(), 24, 2),
      p(brush(), 28, 14),
      p(meter("62", "°C", "CPU"), 44, 6),
    ],
    { pitch: 28 }
  ),

  "bauen-werkzeug": banner(
    "bauen",
    (p) => [
      p(big(screwdriver(), 1.6), -44, 8),
      p(big(screwdriver(C.leaf), 1.4), -44, -4),
      p(screwTray(), -14, 2),
      p(syringe(), 2, -6),
      p(cableTies(), 10, 14),
      p(multimeter(), 24, -4),
      p(wristStrap(), 46, 8),
    ],
    { pitch: 46 }
  ),
  "bauen-arbeitsplatz-und-esd": banner(
    "bauen",
    (p) => [
      p(
        [
          ...center(mat(50, 34), [0, 0, 0]),
          ...center(withCpu(), [8, 0, 0.4]),
          ...center(scale(wristStrap(), 1.2), [-16, 8, 0.4]),
        ],
        -18,
        0
      ),
      p(psu(), 32, -10),
      p(screwTray(), 26, 8),
      p(screwdriver(), 46, 8),
    ],
    { pitch: 42 }
  ),
  "bauen-teile-pruefen": banner(
    "bauen",
    (p) => [
      p(openCarton([34, 14, 14]), -30, -6),
      p(card(), -18, 12),
      p(
        clipboard(
          list(
            "Lieferung",
            ["Karton heil", "Seriennummer", "Rechnung", "Zubehör"],
            3
          )
        ),
        16,
        6
      ),
      p(magnifier(), 36, 10),
      p(carton("ram", "SPEICHER", [18, 12, 9], C.peach), 42, -10),
    ],
    { pitch: 36 }
  ),
  "bauen-bauplan": banner(
    "bauen",
    (p) => [
      p(
        blocks([
          ["1  CPU", C.copper],
          ["2  RAM", C.sky],
          ["3  SSD", C.leaf],
          ["4  KÜHLER", C.gold],
        ]),
        -34,
        0
      ),
      p(
        blocks([
          ["5  TEST", C.white],
          ["6  GEHÄUSE", C.sky],
          ["7  STROM", C.copper],
          ["8  GRAFIK", C.leaf],
        ]),
        -6,
        0
      ),
      p(clock(), 22, 0),
      p(
        clipboard(
          list("Haltepunkte", ["Test auf dem", "Karton", "Erster Start"], 1)
        ),
        44,
        6
      ),
    ],
    { pitch: 32 }
  ),
  "bauen-cpu-einsetzen": banner(
    "bauen",
    (p) => [
      p(big([...socketOpen(), ...up(cpu(), 6)], 3.4), -18, 0),
      p(withCpu(), 28, 0),
    ],
    { pitch: 40 }
  ),
  "bauen-ram-einbauen": banner(
    "bauen",
    (p) => [
      p(
        [
          ...withCpu(),
          ...up(ram(1, { loose: true }), 7),
          ...up(ram(3, { loose: true }), 7),
        ],
        -8,
        0
      ),
      p(kit(), 26, 4),
    ],
    { pitch: 34, yaw: 40 }
  ),
  "bauen-m2-ssd-einbauen": banner(
    "bauen",
    (p) => [
      p(big([...m2Slab(), ...up(m2(), 3.4)], 3), -18, 0),
      p(big(screwdriver(), 1.2), 24, 12),
      p(screwTray(), 26, -4),
    ],
    { pitch: 40 }
  ),
  "bauen-cpu-kuehler-montieren": banner(
    "bauen",
    (p) => [
      p([...withCpu(), ...coolerBrackets(), ...paste()], -18, 2),
      p(big(syringe(), 1.5), 10, 4),
      p(cooler(), 24, -2),
      p(screwdriver(), 38, 12),
    ],
    { pitch: 34 }
  ),
  "bauen-test-ausserhalb": banner(
    "bauen",
    (p) => [
      p(carton("board", "MAINBOARD", [34, 32, 8]), -40, 0),
      p(assembled(), -40, 0, 8),
      p(psu(), -2, 4),
      p(desk(S.biosHaupt), 38, -8),
    ],
    { pitch: 28 }
  ),
  "bauen-gehaeuse-vorbereiten": banner(
    "bauen",
    (p) => [
      p(emptyCase(), -34, 0),
      p(fan(), 6, 0),
      p(fan(C.slate, C.sky), 28, 2),
      p(screwTray(), 6, 18),
      p(screwdriver(), 30, 18),
    ],
    { pitch: 26 }
  ),
  "bauen-mainboard-einbauen": banner(
    "bauen",
    (p) => [
      p(tower({ clear: ["front", "bottom"] }), -30, 0),
      p(assembled(), 24, 4),
      p(screwTray(), 50, 0),
      p(screwdriver(), 50, 14),
    ],
    { pitch: 44 }
  ),
  "bauen-netzteil-einbauen": banner(
    "bauen",
    (p) => [
      p(emptyCase(), -42, -2),
      p(psu(), -2, 4),
      p(plugBig([12, 2], [5.1, 1], 2.4), 24, -4),
      p(plugBig([4, 2], [1.7, 0.9], 2.6, C.slate), 42, -4),
      p(loom(), 34, 14),
    ],
    { pitch: 26 }
  ),
  "bauen-frontpanel-anschliessen": banner(
    "bauen",
    (p) => [
      p(panelHeader(), -10, 0),
      p(
        sheet(22, 18, (s) => {
          s.t(1.4, 2.4, "F_PANEL", 2, INK)
          ;["+ LED -   + POWER -", "+ HDD -   + RESET -"].forEach((t, i) =>
            s.t(1.4, 6.6 + i * 3.2, t, 1.5, SOFT)
          )
          s.t(1.4, 14.2, "Plus zeigt nach links", 1.5, "#b4541c")
        }),
        30,
        6
      ),
    ],
    { pitch: 34 }
  ),
  "bauen-grafikkarte-einbauen": banner(
    "bauen",
    (p) => [
      p(assembled(), -36, 0),
      p(big(card(), 1.2), 8, 2),
      p(plugBig([4, 2], [1.7, 0.9], 3), 44, -2),
      p(screwdriver(), 38, 14),
    ],
    { pitch: 30 }
  ),
  "bauen-kabelmanagement": banner(
    "bauen",
    (p) => [
      p(finished(false), -40, -4),
      p(big(loom(), 1.3), 14, 0),
      p(cableTies(), 12, 20),
      p(plugBig([12, 2], [5.1, 1], 2.6), 52, 0),
    ],
    { pitch: 32 }
  ),
  "bauen-erstes-einschalten": banner(
    "bauen",
    (p) => [
      p(finished(), -36, -4),
      p(powerButton(), 0, 6),
      p(desk(S.biosHaupt), 36, -4),
    ],
    { pitch: 26 }
  ),
  "bauen-bios-grundeinstellungen": banner(
    "bauen",
    (p) => [
      p(desk(S.biosExpo), -26, -4),
      p(desk(S.biosBoot), 28, -4),
      p(keyboard(), 0, 20),
    ],
    { pitch: 26 }
  ),
  "bauen-bios-update": banner(
    "bauen",
    (p) => [
      p(desk(S.biosFlash), -22, -4),
      p(big(usbStick("BIOS"), 1.4), 16, 8),
      p(bare(), 40, 0),
    ],
    { pitch: 30 }
  ),
  "bauen-windows-installieren": banner(
    "bauen",
    (p) => [
      p(desk(S.installation), -26, -4),
      p(big(usbStick(), 1.8), 16, 10),
      p(big(m2(), 2.6), 42, -2),
    ],
    { pitch: 30 }
  ),
  "bauen-linux-installieren": banner(
    "bauen",
    (p) => [
      p(big(laptop(S.linux), 1.4), -30, 0),
      p(big(usbStick("LINUX"), 1.6), 10, 12),
      p(miniCase(), 36, -6),
    ],
    { pitch: 28 }
  ),
  "bauen-treiber-und-updates": banner(
    "bauen",
    (p) => [p(desk(S.treiber), -28, -4), p(card(), 14, 4), p(router(), 46, -4)],
    { pitch: 28 }
  ),
  "bauen-stabilitaetstest": banner(
    "bauen",
    (p) => [
      p(desk(S.stresstest), -42, -4),
      p(clock(), 0, 2),
      p(meter("78", "°C", "CPU"), 20, 8),
      p(finished(), 56, -6),
    ],
    { pitch: 26 }
  ),
  "bauen-luefterkurven": banner(
    "bauen",
    (p) => [
      p(desk(S.biosLuefter), -30, -4),
      p(fan(), 12, 2),
      p(fan(C.slate, C.sky), 34, 6),
      p(cooler(), 58, 2),
    ],
    { pitch: 26 }
  ),
  "bauen-undervolting": banner(
    "bauen",
    (p) => [
      p(desk(S.spannung), -20, -4),
      p(card(), 22, 0),
      p(meter("-60", "Watt", "Ersparnis", C.leaf), 44, 6),
    ],
    { pitch: 28 }
  ),
  "bauen-curve-optimizer": banner(
    "bauen",
    (p) => [
      p(desk(S.spannung), -22, -4),
      p(big(cpu(), 3), 16, 8),
      p(tag("-10"), 36, 14),
    ],
    { pitch: 28 }
  ),
  "bauen-eigene-wasserkuehlung": banner(
    "bauen",
    (p) => [
      p(aio(), -30, 0),
      p(big(cpu(), 3), 2, 8),
      p(tag("24 h Test"), 22, 16),
      p(meter("12", "Monate", "Wechsel", C.sky), 44, 2),
    ],
    { pitch: 28 }
  ),
  "bauen-uebertakten": banner(
    "bauen",
    (p) => [
      p(desk(S.uebertakten), -28, -4),
      p(big(cpu(), 3), 10, 10),
      p(aio(), 44, 0),
    ],
    { pitch: 28 }
  ),
  "bauen-speicher-timings": banner(
    "bauen",
    (p) => [
      p(desk(S.biosExpo), -28, -4),
      p(kit("DDR5 16 GB"), 10, 2),
      p(tag("CL30"), 30, 12),
      p(usbStick("MEMTEST"), 40, 0),
    ],
    { pitch: 30 }
  ),
  "bauen-reinigen-und-warten": banner(
    "bauen",
    (p) => [
      p(airCan(), -30, -2),
      p(fan(), -12, 0),
      p(dustFilter(), 6, 4),
      p(brush(), 26, 8),
      p(syringe(), 32, -4),
      p(cooler(), 44, 0),
    ],
    { pitch: 34 }
  ),
  "bauen-aufruesten": banner(
    "bauen",
    (p) => [
      p(finished(false), -44, -4),
      p(arrow(14, C.copper, true), -12, 10, 14),
      p(card(), 14, 4),
      p(kit(), 42, 0),
      p(big(m2(), 2), 36, 18),
    ],
    { pitch: 26 }
  ),
  // ========== Fehler
  "thema-diagnose": banner(
    "fehler",
    (p) => [
      p(multimeter(), -38, 4),
      p(debugPanel(), -6, 2),
      p(magnifier(), 24, 12),
      p(
        clipboard(
          list("Protokoll", ["RAM getauscht", "Kabel geprüft", "BIOS-Reset"], 2)
        ),
        44,
        2
      ),
    ],
    { pitch: 42 }
  ),
  "thema-startprobleme": banner(
    "fehler",
    (p) => [
      p(finished(false), -42, -2),
      p(desk(S.keinSignal), 20, -6),
      p(powerButton(false), 46, 14),
    ],
    { pitch: 26 }
  ),
  "thema-abstuerze": banner(
    "fehler",
    (p) => [
      p(desk(S.absturz), -24, -4),
      p(desk(S.spielAbsturz), 30, -6),
      p(keyboard(), 0, 18),
    ],
    { pitch: 26 }
  ),
  "thema-leistung-und-temperatur": banner(
    "fehler",
    (p) => [
      p(desk(S.ueberhitzt), -26, -4),
      p(cooler(), 8, 2),
      p(fan(), 24, 2),
      p(meter("48", "dB", "Lautstärke"), 42, 6),
    ],
    { pitch: 28 }
  ),
  "thema-anschluesse-und-netzwerk": banner(
    "fehler",
    (p) => [
      p(router(), -38, 0),
      p(lanCable(), -12, 12),
      p(desk(S.tempo), 12, -10),
      p(speaker(), 44, -4),
      p(jack(), 40, 14),
    ],
    { pitch: 30 }
  ),
  "thema-reparatur": banner(
    "fehler",
    (p) => [
      p(openCarton([34, 16, 14]), -46, -6),
      p(card(), -30, 16),
      p(pinSocket(), 12, 2),
      p(tweezers(), 36, 12),
      p(tape(), 44, -6),
    ],
    { pitch: 38 }
  ),
  "fehler-systematisch-vorgehen": banner(
    "fehler",
    (p) => [
      p(
        clipboard(
          list(
            "Immer nur eins",
            ["RAM einzeln", "Anderes Kabel", "BIOS-Reset", "Anderer Slot"],
            2
          )
        ),
        -28,
        2
      ),
      p(finished(false), 8, -4),
      p(multimeter(), 36, 4),
      p(pen(), -8, 18),
    ],
    { pitch: 32 }
  ),
  "fehler-minimalsystem": banner(
    "fehler",
    (p) => [
      p(assembled(), -38, 0),
      p(psu(), -4, 0),
      p(kit(), 18, 2),
      p(card(), 48, -2),
      p(plate("SPÄTER", C.gold, 2.6), 46, 12),
    ],
    { pitch: 32 }
  ),
  "fehler-debug-leds-und-pieptoene": banner(
    "fehler",
    (p) => [
      p(debugPanel(1, "55"), -18, 0),
      p(stick(), 14, 0),
      p(speaker(), 36, 0),
    ],
    { pitch: 38 }
  ),
  "fehler-protokolle-auswerten": banner(
    "fehler",
    (p) => [
      p(desk(S.ereignisse), -18, -4),
      p(
        clipboard(
          list("Notiert", ["14:02  ID 18", "14:03  ID 41", "11:27  ID 18"], 3)
        ),
        26,
        4
      ),
      p(magnifier(), 46, 10),
    ],
    { pitch: 32 }
  ),
  "fehler-diagnose-tools": banner(
    "fehler",
    (p) => [
      p(desk(S.speichertest), -28, -4),
      p(desk(S.temperaturen), 26, -4),
      p(usbStick("TEST"), -2, 18),
    ],
    { pitch: 26 }
  ),
  "fehler-pc-geht-nicht-an": banner(
    "fehler",
    (p) => [
      p(powerButton(false), -38, 6),
      p(finished(false), -10, -4),
      p(powerStrip(), 26, 14),
      p(multimeter(), 46, 0),
    ],
    { pitch: 30 }
  ),
  "fehler-kein-bild": banner(
    "fehler",
    (p) => [
      p(desk(S.keinSignal), -28, -4),
      p(back(), 14, 0),
      p(big(videoCable(), 1.2), 18, 18),
      p(kit(), 46, 0),
    ],
    { pitch: 28 }
  ),
  "fehler-bootschleife": banner(
    "fehler",
    (p) => [
      p(desk(S.biosHaupt), -30, -4),
      p(arrow(14, C.copper), 0, 0, 26),
      p(arrow(14, C.red, true), 0, 4, 12),
      p(desk(S.reparatur), 32, -4),
    ],
    { pitch: 24 }
  ),
  "fehler-laufwerk-nicht-erkannt": banner(
    "fehler",
    (p) => [
      p(desk(S.biosLeer), -32, -4),
      p(big(m2(), 2.2), 2, 18),
      p(desk(S.datentraeger), 30, -8),
      p(hdd(false), 64, 4),
    ],
    { pitch: 28 }
  ),
  "fehler-ram-nicht-vollstaendig": banner(
    "fehler",
    (p) => [
      p(desk(S.ramBericht), -32, -4),
      p(stick("DDR5 16 GB"), 4, 2),
      p(stick("DDR5 16 GB", C.slate), 16, 4),
      p([...withCpu(), ...ram(1)], 44, 0),
    ],
    { pitch: 32 }
  ),
  "fehler-bluescreen": banner(
    "fehler",
    (p) => [
      p(desk(S.absturz), -14, -4),
      p(
        clipboard(
          list("Stoppcode", ["Code notiert", "Uhrzeit 14:02", "RAM-Test"], 2)
        ),
        28,
        6
      ),
      p(pen(), 44, 12),
    ],
    { pitch: 28 }
  ),
  "fehler-freeze": banner(
    "fehler",
    (p) => [
      p(desk(S.eingefroren), -26, -4),
      p(keyboard(), -24, 18),
      p(clock(), 14, 2),
      p(hdd(), 38, 4),
    ],
    { pitch: 30 }
  ),
  "fehler-absturz-unter-last": banner(
    "fehler",
    (p) => [
      p(desk(S.schwarz), -36, -4),
      p(psu(), 8, 4),
      p(
        columns(
          [
            ["Leerlauf", 7, C.leaf, "70 W"],
            ["Spiel", 17, C.gold, "380 W"],
            ["Spitze", 28, C.red, "690 W"],
          ],
          10
        ),
        48,
        -4
      ),
    ],
    { pitch: 26 }
  ),
  "fehler-grafikfehler": banner(
    "fehler",
    (p) => [
      p(desk(S.artefakte), -18, -4),
      p(card(), 26, 2),
      p(videoCable(), 26, 16),
    ],
    { pitch: 28 }
  ),
  "fehler-spiele-stuerzen-ab": banner(
    "fehler",
    (p) => [
      p(desk(S.spielAbsturz), -18, -4),
      p(gamepad(), 24, 8),
      p(headphones(), 48, 0),
    ],
    { pitch: 26 }
  ),
  "fehler-pc-zu-heiss": banner(
    "fehler",
    (p) => [
      p(desk(S.ueberhitzt), -32, -4),
      p(coolerTower(), 8, 2),
      p(meter("97", "°C", "CPU", C.red), 28, 6),
      p(dustFilter(), 50, 2),
    ],
    { pitch: 32 }
  ),
  "fehler-pc-zu-laut": banner(
    "fehler",
    (p) => [
      p(finished(), -38, -4),
      p(meter("48", "dB", "Lautstärke"), 0, 8),
      p(fan(), 24, 0),
      p(fan(C.slate, C.sky), 46, 2),
    ],
    { pitch: 28 }
  ),
  "fehler-ruckler": banner(
    "fehler",
    (p) => [
      p(desk(S.frametimes), -24, -4),
      p(desk(S.spielHud), 30, -6),
      p(mouse(), 4, 18, REAL),
    ],
    { pitch: 26 }
  ),
  "fehler-weniger-leistung-als-erwartet": banner(
    "fehler",
    (p) => [
      p(
        columns(
          [
            ["Erwartet", 24, C.leaf, "121 FPS"],
            ["Deiner", 15, C.copper, "78 FPS"],
          ],
          13
        ),
        -34,
        0
      ),
      p(desk(S.ramBericht), 8, -6),
      p(card(), 48, 4),
    ],
    { pitch: 26 }
  ),
  "fehler-kein-ton": banner(
    "fehler",
    (p) => [
      p(speaker(), -48, 0),
      p(desk(S.ton), -8, -6),
      p(headphones(), 30, 4),
      p(big(jack(), 1.6), 54, 12),
    ],
    { pitch: 26 }
  ),
  "fehler-usb-probleme": banner(
    "fehler",
    (p) => [
      p(desk(S.geraete), -34, -4),
      p(ioBox(1.7), 12, -6),
      p(usbStick("DATEN"), 8, 14),
      p(mouse(), 46, 0, REAL),
      p(keyboard(), 42, 20),
    ],
    { pitch: 32 }
  ),
  "fehler-monitor-hertz": banner(
    "fehler",
    (p) => [
      p(desk(S.hertz), -28, -4),
      p(big(videoCable(), 1.2), 18, 12),
      p(
        columns(
          [
            ["60 Hz", 10, C.red],
            ["165 Hz", 27, C.leaf],
          ],
          13
        ),
        32,
        -8
      ),
    ],
    { pitch: 28 }
  ),
  "fehler-wlan-und-lan": banner(
    "fehler",
    (p) => [
      p(router(), -32, 0),
      p(lanCable(C.copper), -10, 14),
      p(desk(S.tempo), 20, -8),
      p(miniCase(), 60, -4),
    ],
    { pitch: 28 }
  ),
  "fehler-rma": banner(
    "fehler",
    (p) => [
      p(
        openCarton([36, 18, 16], center(gpu({ loose: true }), [18, 9, 0])),
        -32,
        0
      ),
      p(tape(), 4, 10),
      p(carton("gpu", "GRAFIKKARTE", [32, 10, 21]), 22, -12),
      p(returnSlip(), 46, 8),
    ],
    { pitch: 34 }
  ),
  "fehler-verbogene-pins": banner(
    "fehler",
    (p) => [
      p(pinSocket(), -10, 0),
      p(tweezers(), 14, 10),
      p(magnifier(), 28, 2),
    ],
    { pitch: 46 }
  ),
  "fehler-misslungenes-bios-update": banner(
    "fehler",
    (p) => [p(programmer(), -6, 0), p(big(usbStick("BIOS"), 1.2), 38, 10)],
    { pitch: 38 }
  ),
  "fehler-daten-retten": banner(
    "fehler",
    (p) => [
      p(big(hdd(), 1.2), -34, 4),
      p(arrow(13, C.copper), -18, 6, 4),
      p(big(ssd25(), 1.3), -2, 6),
      p(desk(S.kopieren), 32, -4),
    ],
    { pitch: 30 }
  ),
  // ========== News
  "news-preise": banner("news", (p) => [
    p(desk(S.preisverlauf), -30, -4),
    p(tag("€ ?"), 12, 6),
    p(stick(), 36, -4),
    p(coins(9), 44, 8),
    p(coins(4), 34, 14),
  ]),
  "news-prognose": banner("news", (p) => [
    p(desk(S.prognose), -28, -4),
    p(calendar("JAHR", "2027"), 16, 2),
    p(
      columns(
        [
          ["Q4", 12, C.pcb],
          ["Q1", 18, C.copper],
          ["Q2", 22, C.copper],
        ],
        7
      ),
      42,
      -4
    ),
  ]),
  "news-grafikkarten": banner("news", (p) => [
    p(carton("gpu", "GRAFIKKARTE", [38, 12, 24]), -36, -8),
    p(card(), 2, 6),
    p(
      columns(
        [
          ["Okt", 10, C.pcb],
          ["Nov", 14, C.pcb],
          ["Dez", 19, C.copper],
        ],
        7
      ),
      38,
      -2
    ),
  ]),
  "news-prozessoren": banner("news", (p) => [
    p(desk(S.news), -34, -4),
    p(big(cpu(), 4), 10, 6),
    p(carton("cpu", "PROZESSOR", [20, 18, 22]), 42, -6),
  ]),
  "news-arbeitsspeicher": banner("news", (p) => [
    p(kit(), -38, 0),
    p(carton("ram", "2 x 16 GB", [26, 8, 18]), -8, -6),
    p(
      columns(
        [
          ["Aug", 7, C.pcb],
          ["Sep", 9, C.pcb],
          ["Okt", 12, C.pcb],
          ["Nov", 17, C.copper],
          ["Dez", 23, C.copper],
        ],
        7
      ),
      34,
      0
    ),
  ]),
  "news-speicher": banner(
    "news",
    (p) => [p(big(m2(), 3), -24, 4), p(ssd25(), 8, 0), p(hdd(), 34, 0)],
    { pitch: 42 }
  ),
  "news-mainboards": banner(
    "news",
    (p) => [
      p(carton("board", "MAINBOARD", [32, 8, 28]), -36, -6),
      p(mainboard(), 4, 2),
      p(ioBox(), 40, 0),
    ],
    { pitch: 36 }
  ),
  "news-software": banner(
    "news",
    (p) => [
      p(desk(S.treiber), -32, -4),
      p(desk(S.biosFlash), 24, -6),
      p(usbStick("BIOS"), 0, 18),
    ],
    { pitch: 26 }
  ),

  // ========== Hochkant für die Startseite
  "start-bauen": banner(
    "bauen",
    (p) => [
      p(
        [
          ...withCpu(),
          ...up(ram(1, { loose: true }), 8),
          ...up(ram(3, { loose: true }), 8),
        ],
        0,
        0
      ),
      p(screwdriver(), -12, 26),
      p(screwTray(), 14, 24),
    ],
    { pitch: 40, pad: 1.22, size: [1200, 1200] }
  ),
  "start-kaufen": banner(
    "kaufen",
    (p) => [
      p(carton("board", "MAINBOARD", [34, 30, 12]), 0, 0),
      p(carton("gpu", "GRAFIKKARTE", [32, 12, 18], C.peach), 0, -2, 12),
      p(tag("16 GB"), 10, 24),
      p(coins(8), -18, 22),
      p(coins(4), -12, 28),
    ],
    { pad: 1.45, size: [1200, 1200] }
  ),
  "start-fehler": banner(
    "fehler",
    (p) => [
      p(desk(S.absturz), 0, -10),
      p(debugPanel(), -4, 18),
      p(multimeter(), 26, 18),
    ],
    { pitch: 32, pad: 1.35, size: [1200, 1200] }
  ),
} satisfies Record<string, () => Scene>

/**
 * Köpfe der Bereiche. Auf breiten Bildschirmen liegt links der Text darüber,
 * dort steht deshalb nur Beiwerk.
 */
const HERO: [number, number] = [1600, 700]
export const HEROES = {
  home: banner(
    "bauen",
    (p) => [
      p(carton("gpu", "GRAFIKKARTE", [34, 22, 16]), -92, -10),
      p(carton("psu", "NETZTEIL", [24, 18, 14], C.peach), -92, -10, 16),
      p(screwdriver(), -84, 24),
      p(screwTray(), -62, 20),
      p(desk(S.biosHaupt), -44, -24),
      p(keyboard(), -36, 0),
      p(mouse(), -10, -4, REAL),
      p(mug(), -70, -2, REAL),
      p(
        [
          ...center(mat(50, 42), [0, 0, 0]),
          ...center([...assembled(), ...gpu()], [0, 0, 0.4]),
        ],
        6,
        22
      ),
      p(finished(), 24, -24),
      p(psu(), 48, 20),
      p(cooler(), 62, -4),
      p(carton("ram", "SPEICHER", [24, 18, 12], C.peach), 90, -14),
      p(kit(), 78, 18),
    ],
    { yaw: 34, pitch: 32, pad: 1.06, size: HERO }
  ),
  grundlagen: banner(
    "grundlagen",
    (p) => [
      p(psu(), -92, 0),
      p(screwdriver(C.sky), -68, 18),
      p(
        [...center(mat(48, 40), [0, 0, 0]), ...center(exploded(), [0, 0, 0.4])],
        -28,
        10
      ),
      p(card(), 22, 22),
      p(emptyCase(), 44, -16),
      p(kit(), 56, 18),
    ],
    { yaw: 32, pitch: 34, pad: 1.08, size: HERO }
  ),
  kaufen: banner(
    "kaufen",
    (p) => [
      p(carton("board", "MAINBOARD", [30, 26, 10]), -88, -6),
      p(coins(6), -58, 14),
      p(desk(S.teileliste), -32, -18),
      p(keyboard(), -34, 6),
      p(card(), -2, 16),
      p(tag("16 GB"), 18, 24),
      p(coins(11), 22, -2),
      p(coins(6), 28, 4),
      p(carton("gpu", "GRAFIKKARTE", [34, 24, 18]), 52, -14),
      p(carton("cpu", "PROZESSOR", [20, 18, 14], C.peach), 52, -14, 18),
      p(carton("psu", "NETZTEIL", [26, 20, 18]), 74, 14),
    ],
    { yaw: 34, pitch: 30, pad: 1.08, size: HERO }
  ),
  bauen: banner(
    "bauen",
    (p) => [
      p(carton("board", "MAINBOARD", [30, 24, 10]), -90, -10),
      p(mug(), -80, 18, REAL),
      p(screwTray(), -58, 12),
      p(screwdriver(), -64, 26),
      p(
        [
          ...tower({ clear: ["front", "bottom"] }),
          ...move(assembled(), [BOARD_AT[0], BOARD_AT[1], BOARD_AT[2] + 14]),
        ],
        -12,
        0
      ),
      p(card(), 42, -6),
      p(psu(), 40, 16),
      p(kit(), 62, 12),
    ],
    { yaw: 32, pitch: 42, pad: 1.06, size: HERO }
  ),
  fehler: banner(
    "fehler",
    (p) => [
      p(
        clipboard(
          list("Protokoll", ["RAM getauscht", "Kabel geprüft", "BIOS-Reset"], 2)
        ),
        -90,
        4
      ),
      p(mug(), -64, -8, REAL),
      p(desk(S.absturz), -34, -18),
      p(keyboard(), -38, 6),
      p(mouse(), -12, 4, REAL),
      p(finished(false), 18, -16),
      p(multimeter(), 10, 22),
      p(debugPanel(), 48, 16),
      p(stick(), 66, -6),
    ],
    { yaw: 34, pitch: 32, pad: 1.08, size: HERO }
  ),
  news: banner(
    "news",
    (p) => [
      p(mug(), -84, 0, REAL),
      p(
        sheet(21, 27, (s) => {
          s.brand(10.5, 2.8, 14, INK, "#0f6c64")
          s.t(1.8, 7, "RAM teurer", 2.2, INK)
          s.r(1.8, 9.4, 17.4, 8, "#ffe2bd")
          s.l(
            [
              [3, 15.8],
              [8, 14.6],
              [12, 13],
              [17.6, 10.6],
            ],
            C.copper,
            5
          )
          s.t(1.8, 20, "Preise und Prognose", 1.5, SOFT)
          s.t(1.8, 23, "für Selbstbauer", 1.5, SOFT)
        }),
        -62,
        12
      ),
      p(desk(S.news), -24, -14),
      p(desk(S.preisverlauf), 32, -18),
      p(keyboard(), -20, 10),
      p(card(), 22, 18),
      p(kit(), 52, 12),
    ],
    { yaw: 32, pitch: 30, pad: 1.08, size: HERO }
  ),
} satisfies Record<string, () => Scene>

/** Platine, über der die Teile an ihrem Platz schweben */
function exploded(): Model {
  return [
    ...bare(),
    ...up(cpu(), 8),
    ...up(ram(1, { loose: true }), 8),
    ...up(ram(3, { loose: true }), 8),
    ...up(m2(), 5),
    ...up(cooler(), 16),
  ]
}

// ---------- Ausschnitte, die nur hier vorkommen
function extent(model: Model): [number, number][] {
  const pts = model.flatMap(
    ({ faces, wire: w }) => w?.pts ?? faces.flatMap((f) => f.pts)
  )
  return [0, 1, 2].map((i) => {
    const values = pts.map((q) => q[i])
    return [Math.min(...values), Math.max(...values)]
  })
}

function up(model: Model, z: number): Model {
  return move(model, [0, 0, z])
}

/** Sockel groß, mit Rahmen und Kontaktfeld */
function socketSlab(label: string): Model {
  return [
    box([0, 0, 0], [26, 30, 0.8], C.pcb, [
      text("+z", 0.8, [13, 27.6], label, 2.8, C.white),
    ]),
    box([2, 2, 0.8], [22, 2.2, 2], C.slate),
    box([2, 4.2, 0.8], [2.2, 17.6, 2], C.slate),
    box([4.2, 4.2, 0.8], [17.6, 17.6, 0.5], C.gold, [
      ...Array.from({ length: 13 }, (_, i) =>
        path(
          "+z",
          1.3,
          [
            [5.5 + i * 1.25, 4.2],
            [5.5 + i * 1.25, 21.8],
          ],
          { sw: 0.7, o: 0.5 }
        )
      ),
      ...Array.from({ length: 13 }, (_, i) =>
        path(
          "+z",
          1.3,
          [
            [4.2, 5.5 + i * 1.25],
            [21.8, 5.5 + i * 1.25],
          ],
          { sw: 0.7, o: 0.5 }
        )
      ),
      rect("+z", 1.3, [10, 10], [6, 6], C.pcb, { sw: 0.9 }),
    ]),
    box([21.8, 4.2, 0.8], [2.2, 17.6, 2], C.slate),
    box([2, 21.8, 0.8], [22, 2.2, 2], C.slate),
    box([24.6, 3, 1], [0.7, 20, 0.7], C.steel),
  ]
}

function chipset(): Model {
  return [
    box([0, 0, 0], [13, 13, 0.6], C.pcb),
    box([2, 2, 0.6], [9, 9, 1.2], C.night, [
      text("+z", 1.8, [6.5, 5.4], "CHIPSATZ", 1.45, C.white),
      text("+z", 1.8, [6.5, 8], "B850", 1.8, C.gold),
    ]),
  ]
}

/** Rückseitige Anschlüsse, dem Betrachter zugewandt */
function ioBox(k = 1.4): Model {
  const block: Model = [
    box([0, 2, 0], [4, 16, 4.2], C.steel, ioPorts(0, 0.5), {
      sides: { "-x": C.steel },
    }),
  ]
  return scale(spin(spin(spin(block))), k)
}

function ioShield(): Model {
  return scale(
    spin(spin(spin([box([0, 2, 0], [0.4, 16, 4.2], C.ice, ioPorts(0, 0.5))]))),
    1.1
  )
}

function calc(): Model {
  return [
    box([0, 0, 0], [13, 19, 1.6], C.night, [
      rect("+z", 1.6, [1, 1.2], [11, 4], "#cfe9d6"),
      text("+z", 1.6, [8, 3.3], "1 500 €", 2.2, INK),
      ...Array.from({ length: 16 }, (_, i) => [
        rect(
          "+z",
          1.6,
          [1 + (i % 4) * 2.85, 6.6 + Math.floor(i / 4) * 2.9],
          [2.4, 2.3],
          i % 4 === 3 ? C.copper : C.white,
          { sw: 0.7 }
        ),
        text(
          "+z",
          1.6,
          [2.2 + (i % 4) * 2.85, 7.8 + Math.floor(i / 4) * 2.9],
          "789/456x123-0,=+"[i],
          1.5,
          INK
        ),
      ]).flat(),
    ]),
  ]
}

function clock(): Model {
  return [
    cylinder("y", 0, [8, 9], 8, 2.4, C.copper, [
      disc("+y", 2.4, [8, 9], 6.9, C.white),
      ...Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return path(
          "+y",
          2.4,
          [
            [8 + Math.cos(a) * 5.6, 9 + Math.sin(a) * 5.6],
            [8 + Math.cos(a) * 6.4, 9 + Math.sin(a) * 6.4],
          ],
          { sw: 2.4 }
        )
      }),
      path(
        "+y",
        2.4,
        [
          [8, 9],
          [8, 13.6],
        ],
        { sw: 4 }
      ),
      path(
        "+y",
        2.4,
        [
          [8, 9],
          [11.4, 7.4],
        ],
        { sw: 5 }
      ),
    ]),
    box([4, 0.2, 0], [1.6, 2, 2], C.night),
    box([10.4, 0.2, 0], [1.6, 2, 2], C.night),
  ]
}

/** DisplayPort-Kabel */
function videoCable(): Model {
  return [
    box([0, 0.6, 0.6], [2.6, 3.4, 1.2], C.steel),
    box([2.6, 0, 0], [7, 4.6, 2.4], C.night, [
      text("+z", 2.4, [6.1, 2.3], "DP 1.4", 1.5, C.white),
    ]),
    wire(
      [
        [9.6, 2.3, 1.2],
        [14, 2.3, 1.2],
        [20, 6, 0.7],
        [26, 1, 0.7],
        [34, 3, 0.7],
      ],
      C.night,
      1.2,
      0
    ),
  ]
}

function foil(): Model {
  return sheet(9, 9, (s) => {
    s.r(0.5, 0.5, 8, 8, "#ffd0c4")
    s.m(4.5, 3.3, "FOLIE", 2, "#b4341f")
    s.m(4.5, 6, "ABZIEHEN", 1.45, "#b4341f")
  })
}

function returnSlip(): Model {
  return sheet(20, 25, (s) => {
    s.t(1.4, 2.4, "Rücksendung", 2, INK)
    s.t(1.4, 6, "RMA 4471-02", 1.8, "#b4541c")
    s.t(1.4, 9.6, "Fehler: Artefakte", 1.5, SOFT)
    s.t(1.4, 12.4, "nach 10 Minuten", 1.5, SOFT)
    s.t(1.4, 15.2, "Fotos: 3", 1.5, SOFT)
    tick(s, 1.6, 19)
    s.t(4.8, 19, "Rechnung liegt bei", 1.4, INK)
  })
}

/** Grafikkarte von hinten, mit Blick auf die Backplate */
function back(): Model {
  return spin(spin(card()))
}

/** Nur der Sockelbereich der Platine, zum Vergrößern */
function socketOpen(): Model {
  const [x, y] = [SOCKET[0] - 1.6, SOCKET[1] - 1.4]
  return [box([x, y, 0], [10.4, 10, T], C.pcb), ...socketModel("open")]
}

/** Ausschnitt mit M.2-Slot, Gewinde und Beschriftung */
function m2Slab(): Model {
  const [[x0, x1], [y0, y1]] = extent(m2())
  return [
    box([x0 - 2, y0 - 1.4, 0], [x1 - x0 + 3.6, y1 - y0 + 3.2, T], C.pcb, [
      text(
        "+z",
        T,
        [(x0 + x1) / 2, y1 + 0.9],
        "M2_1   PCIe 5.0 x4",
        0.6,
        C.white
      ),
    ]),
    box([x0 - 1.2, y0 - 0.2, T], [1.2, y1 - y0 + 0.4, 0.7], C.night),
    cylinder("z", T, [x1 - 0.2, (y0 + y1) / 2], 0.4, 0.3, C.gold),
  ]
}
