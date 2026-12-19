import * as THREE from "three"

import { COOLER_NUTS, HOLES, RAM_X, SOCKET } from "../board"
import { MOUNT, PSU_HOLES, SLOT_TOP } from "../parts"

import { CASE_AT, HX, HY, HZ, type World } from "./world"

type P3 = [number, number, number]
type Space = "rig" | "pc" | "welt"

/**
 * Blickwinkel: ab `time` steht die Kamera hier. Sie wechselt nur, wenn sonst
 * etwas verdeckt wäre, und ist rechtzeitig vor `time` angekommen.
 */
export type CameraKey = [
  time: number,
  yaw: number,
  pitch: number,
  distance: number,
  space: Space,
  target: P3,
]

/**
 * Nummer aus der Legende, sichtbar von `from` bis `to`. `shift` schiebt die
 * Nummer in Pixeln vom markierten Punkt weg, damit sie nichts verdeckt.
 */
export type MarkKey = [
  label: number,
  at: P3,
  from: number,
  to: number,
  on?: (w: World) => THREE.Object3D,
  shift?: [number, number],
]

export type Motion = {
  duration: number
  /** Zeitpunkt des Standbilds */
  poster: number
  camera: CameraKey[]
  marks: MarkKey[]
  run: (w: World, p: (from: number, to: number) => number, t: number) => void
}

const [SX, SY] = SOCKET
const [BX, BY, BZ] = MOUNT
const { lerp } = THREE.MathUtils
const deg = (a: number) => (a * Math.PI) / 180
const show = (...items: THREE.Object3D[]) =>
  items.forEach((item) => (item.visible = true))
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)

/** Alles, was schon auf dem Board sitzt */
const board = (w: World, level: number) => {
  if (level >= 1) show(w.cpu)
  if (level >= 2) show(...w.ram)
  if (level >= 3) {
    show(w.stick, w.sink, w.m2Screw)
    w.values.sinkFilm = 1
  }
  if (level >= 4) show(...w.brackets, ...w.bracketScrews)
  // Bis der Lüfter dran ist, liegt er einzeln auf der Matte
  if (level < 6) w.coolerFan.visible = level < 4
  if (level >= 5) {
    show(w.cooler)
    w.values.coolerFilm = 1
  }
  if (level >= 6) {
    w.coolerFan.visible = true
    show(w.lead)
  }
}

const openLatches = (w: World, slot: number, k: number) => {
  w.latches[slot][0].rotation.x = -0.5 * k
  w.latches[slot][1].rotation.x = 0.5 * k
}

const openSocket = (w: World, lever: number, frame: number) => {
  w.socket.lever.rotation.x = -deg(108) * lever
  w.socket.frame.rotation.x = -deg(112) * frame
}

/** Baustand im Gehäuse: 0 nur Board, 6 fertig verkabelt */
const built = (w: World, level: number, lying = true) => {
  w.tilt(lying ? 1 : 0)
  board(w, 6)
  w.mount()
  show(w.shield, ...w.boardScrews)
  if (level >= 1) show(w.psu, ...w.psuScrews)
  if (level >= 2) show(w.atx)
  if (level >= 3) show(w.eps)
  if (level >= 4) show(w.gpu, ...w.cardScrews)
  if (level >= 5) show(w.gpuCable)
  if (level >= 6) show(w.cover, w.shelf)
  if (level < 4) show(...w.covers)
  if (level >= 4) Object.values(w.plugs).forEach((item) => show(item))
}

/** Der leere Karton rückt zur Seite und macht Platz für die Tastatur */
const clear = (w: World) => w.packing.position.set(72, 0, 14)

/** Von innen nach außen: Mitte zuerst, dann über Kreuz */
const SCREW_ORDER = [4, 0, 8, 6, 2, 1, 7, 3, 5]

const PARTS = (w: World): THREE.Object3D[] => [
  w.frame,
  w.rig,
  w.cpu,
  w.cooler,
  ...w.ram,
  w.stick,
  w.sink,
  w.gpu,
  w.psu,
  w.tool,
]

export const MOTIONS: Record<string, Motion> = {
  teile: {
    duration: 12,
    poster: 12,
    camera: [[0, 3, 44, 280, "welt", [-1, 5, -3]]],
    marks: [
      [1, [-53, 50, -10], 0.5, 12],
      [2, [0, 3, 34], 1.7, 12],
      [3, [30, 1, -25], 2.9, 12],
      [4, [48, 15, -23], 4.1, 12],
      [5, [33, 1, -7], 5.3, 12],
      [6, [50, 1, -4], 6.5, 12],
      [7, [46, 5, 24], 7.7, 12],
      [8, [70, 10, 1], 8.9, 12],
      [9, [-18, 2, 24], 10.1, 12],
    ],
    run: (w, p) => {
      w.rig.position.set(-12.2, 0.75, 14)
      w.settle()
      // Jedes Teil hebt sich kurz, wenn es an der Reihe ist
      const order = [0, 1, 2, 3, 4, 4, 5, 5, 6, 7, 8]
      PARTS(w).forEach((item, i) => {
        const k = p(0.2 + order[i] * 1.2, 1.4 + order[i] * 1.2)
        const pose = w.getWorld(item)
        pose.position.y += Math.sin(k * Math.PI) * 6
        w.setWorld(item, pose.position, pose.quaternion)
      })
    },
  },

  "board-auf-karton": {
    duration: 4.6,
    poster: 4.6,
    camera: [[0, -8, 42, 112, "welt", [0, 5, 0]]],
    marks: [
      [1, [1, -8.6, 3.8], 2.6, 4.6],
      [2, [18.7, -8.9, 1.2], 3.2, 4.6],
      [3, [14.2, 3, 4], 3.8, 4.6, (w) => w.space],
    ],
    run: (w, p) => {
      w.socket.cap.visible = true
      w.bring(w.rig, p(0.2, 3), 16)
    },
  },

  "sockel-oeffnen": {
    duration: 5.6,
    poster: 5.6,
    camera: [[0, 22, 44, 42, "rig", [SX + 0.6, SY + 0.6, 2]]],
    marks: [
      [1, [0.5, -5.9, 0.2], 0, 3.2, (w) => w.socket.lever],
      [2, [2.4, -3, 0.2], 2.6, 5.6, (w) => w.socket.frame],
      [3, [SX, SY - 1, 0.6], 4.6, 5.6],
    ],
    run: (w, p) => {
      board(w, 0)
      w.socket.cap.visible = true
      const side = p(0.1, 0.7)
      openSocket(w, p(0.5, 2.5), p(2.9, 5))
      // Erst zur Seite drücken, damit er unter der Nase hervorkommt
      w.socket.lever.position.x += 0.22 * side * (1 - p(1.2, 2))
      w.socket.lever.position.z -= 0.12 * side * (1 - p(0.6, 1.1))
    },
  },

  "cpu-einsetzen": {
    duration: 5.2,
    poster: 2,
    camera: [[0, -16, 42, 33, "rig", [SX - 0.2, SY, 2]]],
    marks: [
      [1, [-1.8, -1.8, 0.14], 0, 4.2, (w) => w.cpu],
      [2, [SX - 2.2, SY - 2.2, 0.7], 0.4, 5.2],
    ],
    run: (w, p) => {
      board(w, 1)
      openSocket(w, 1, 1)
      // Erst ausrichten, dann flach absenken. Das letzte Stück fällt sie selbst.
      w.cpu.rotation.z = (1 - p(0.2, 1.5)) * 0.5
      w.cpu.rotation.x = (1 - p(1.3, 2.5)) * 0.42
      w.cpu.position.z += (1 - p(2, 4.4)) * 4.4 + (1 - p(4.4, 4.7)) * 0.14
    },
  },

  "sockel-schliessen": {
    duration: 5.4,
    poster: 5.4,
    camera: [[0, 24, 44, 42, "rig", [SX + 0.6, SY + 0.6, 2]]],
    marks: [
      [2, [-2.4, -3, 0.2], 1.6, 5.4, (w) => w.socket.frame],
      [1, [0.4, -6.2, 0.2], 3, 5.4, (w) => w.socket.lever],
    ],
    run: (w, p) => {
      board(w, 1)
      openSocket(w, 1 - p(2.3, 4.4), 1 - p(0.1, 2))
      // Die Kappe springt ab, sobald der Rahmen Druck bekommt
      const pop = p(3.4, 5.2)
      w.socket.cap.visible = pop < 0.98
      w.socket.cap.position.z += pop * 9
      w.socket.cap.position.x -= pop * 7
      w.socket.cap.rotation.x = pop * 2.4
      w.socket.cap.rotation.y = pop * -1.2
    },
  },

  "ram-slots": {
    duration: 4.4,
    poster: 4.4,
    camera: [[0, 16, 52, 45, "rig", [18.3, -8.9, 0.4]]],
    marks: [
      [1, [RAM_X[1], -11.6, 1.4], 0.4, 4.4],
      [2, [RAM_X[3], -7.4, 1.4], 1.2, 4.4],
      [3, [RAM_X[3], -1.85, 1.4], 2.8, 4.4],
    ],
    run: (w, p) => {
      board(w, 1)
      w.hints.forEach((item, i) => {
        const k = p(0.2 + i * 0.8, 0.9 + i * 0.8)
        item.visible = k > 0
        item.scale.z = Math.max(k, 0.01)
      })
      for (const [i, slot] of [1, 3].entries())
        openLatches(w, slot, p(2.4 + i * 0.5, 3.4 + i * 0.5))
    },
  },

  "ram-einbauen": {
    duration: 8.4,
    poster: 1.6,
    camera: [[0, 44, 27, 54, "rig", [18.6, -8.6, 3.4]]],
    marks: [
      [1, [0, 0.42, 0.2], 0, 2.6, (w) => w.ram[0]],
      [2, [RAM_X[1], -1.85, 1.6], 2.6, 8.4],
    ],
    run: (w, p) => {
      board(w, 2)
      for (const [i, start] of [0, 4.2].entries()) {
        const slot = i ? 3 : 1
        const item = w.ram[i]
        const down = p(start + 0.1, start + 2)
        // Erst das eine, dann das andere Ende herunterdrücken
        const one = p(start + 2.4, start + 3.1)
        const two = p(start + 3.1, start + 3.8)
        item.position.z +=
          (1 - down) * (i ? 10 : 7) + 0.46 * (2 - one - two) * 0.5
        item.rotation.x = -0.034 * (one - two)
        w.latches[slot][0].rotation.x = -0.5 * (1 - one)
        w.latches[slot][1].rotation.x = 0.5 * (1 - two)
      }
    },
  },

  "ssd-einbauen": {
    duration: 12.4,
    poster: 8.2,
    camera: [[0, -14, 42, 43, "rig", [9.8, -15.2, 2.2]]],
    marks: [
      [1, [-3.9, 0, 0.1], 0, 4.4, (w) => w.stick],
      [3, [13.8, -15.4, 0.8], 3.4, 6.4],
      [2, [0.6, 0, -0.14], 6.8, 9.6, (w) => w.sink],
    ],
    run: (w, p, t) => {
      board(w, 3)
      const slide = p(0.3, 2)
      const flat = p(2.3, 3.6)
      const a = deg(24) * (1 - flat)
      w.stick.rotation.y = -a
      // Drehpunkt liegt an den Kontakten
      w.stick.position.set(-4 + Math.cos(a) * 4, 0, Math.sin(a) * 4)
      w.stick.position.x += (1 - slide) * 2.6
      w.stick.position.z += (1 - slide) * 1.16
      w.m2Screw.visible = false
      w.operate(
        t,
        [
          {
            from: 4.4,
            to: 5.6,
            item: w.m2Screw,
            at: (k) => w.above(w.m2Screw, 1.4 * (1 - k) + 0.12),
          },
        ],
        6
      )
      // Kühlkörper umdrehen, Folie abziehen, zurückdrehen, auflegen
      const lift = p(5.8, 7.2)
      const lay = p(9.6, 11.6)
      const turned = lift * (1 - p(9.3, 10.6))
      w.sink.position.z += lerp(9, 0, lay)
      w.sink.position.y += (1 - lay) * 1.4
      w.sink.rotation.x = -2.36 * turned
      w.bring(w.sink, lift, 10)
      w.values.sinkFilm = p(7.4, 9.2)
    },
  },

  "kuehler-halterung": {
    duration: 10.6,
    poster: 10.2,
    camera: [[0, 14, 50, 56, "rig", [SX, SY, 2.4]]],
    marks: [
      [1, [...COOLER_NUTS[1], 1.9], 1.4, 10.6],
      [2, [...COOLER_NUTS[2], 1.9], 3.6, 10.6],
      [3, [SX, SY + 4.2, 2.4], 9.4, 10.6],
    ],
    run: (w, p, t) => {
      board(w, 4)
      w.bracketScrews.forEach((item) => (item.visible = false))
      w.brackets.forEach((item, i) => {
        item.position.z += (1 - p(0.1 + i * 0.4, 1.4 + i * 0.4)) * 5
      })
      w.drive(t, w.bracketScrews, 2.8, 1.9, 1.8)
    },
  },

  "kuehler-unterseite": {
    duration: 5.6,
    poster: 2.9,
    camera: [[0, 0, 30, 62, "welt", [46, 13, 6]]],
    marks: [
      [1, [1.2, 1, 0], 3.6, 5.6, (w) => w.cooler],
      [2, [0.8, 4.4, 3.4], 4.4, 5.6, (w) => w.cooler],
    ],
    run: (w, p) => {
      board(w, 4)
      show(w.cooler)
      // In der Hand umdrehen, bis die Kontaktfläche nach vorn zeigt
      const k = p(0.1, 2)
      w.setWorld(
        w.cooler,
        v3(46, lerp(4, 17, k) + Math.sin(k * Math.PI) * 5, lerp(-10, 14, k)),
        new THREE.Quaternion().setFromEuler(
          new THREE.Euler(lerp(-Math.PI / 2, -3.66, k), 0, 0)
        )
      )
      w.values.coolerFilm = p(2.4, 4.8)
    },
  },

  waermeleitpaste: {
    duration: 4.4,
    poster: 2.6,
    camera: [[0, -14, 38, 27, "rig", [SX, SY, 2]]],
    marks: [
      [2, [0, 0, 1.6], 0, 3, (w) => w.paste],
      [1, [SX, SY, 1.2], 2.4, 4.4],
    ],
    run: (w, p) => {
      board(w, 4)
      w.values.coolerFilm = 1
      const squeeze = p(1.1, 2.6)
      const away = p(3, 4.2)
      w.paste.visible = true
      w.paste.position.z += (1 - p(0.1, 1)) * 2.6 + away * 5 + squeeze * 0.22
      w.plunger.position.z -= squeeze * 1.1
      w.bring(w.paste, 1 - away, 4)
      w.blob.visible = squeeze > 0
      const r = 0.05 + squeeze * 0.42
      w.blob.scale.set(r, r, r * 0.72)
    },
  },

  "kuehler-aufsetzen": {
    duration: 12.4,
    poster: 1,
    camera: [[0, 20, 27, 90, "rig", [SX, SY, 12]]],
    marks: [[1, [SX, SY - 4.2, 2.6], 0, 2]],
    run: (w, p, t) => {
      board(w, 5)
      const k = p(0.2, 2.4)
      w.cooler.position.z += (1 - k) * 9
      w.blob.visible = k < 0.96
      w.blob.scale.set(0.47, 0.47, 0.34)
      // Abwechselnd anziehen, je zwei Durchgänge
      const times = [3.6, 5.6, 7.6, 9.6]
      const turns = times.map((from) => p(from, from + 1.1))
      const done = [turns[0] + turns[2], turns[1] + turns[3]]
      w.coolerScrews.forEach((item, i) => {
        item.position.z += 0.5 - done[i] * 0.25
        item.rotation.z = done[i] * Math.PI * 4
      })
      w.operate(
        t,
        times.map((from, i) => ({
          from,
          to: from + 1.1,
          turns: 2,
          at: (q) =>
            w.above(
              w.coolerScrews[i % 2],
              1.06 + 0.5 - (Math.floor(i / 2) + q) * 0.25
            ),
        })),
        15
      )
    },
  },

  "kuehler-luefter": {
    duration: 6.6,
    poster: 6.6,
    camera: [
      [0, 36, 30, 92, "rig", [SX + 2, SY, 8]],
      // Der Anschluss sitzt hinter dem Kühler, dafür einmal näher heran
      [2.6, 30, 46, 46, "rig", [13.6, -2.6, 3]],
      [5.8, 12, 27, 98, "rig", [SX, SY, 9]],
    ],
    marks: [
      [1, [14.58, -1, 0.9], 2.4, 4.4],
      [2, [SX + 12, SY, 13], 5.4, 6.6],
    ],
    run: (w, p) => {
      board(w, 6)
      const k = p(0.1, 1.5)
      w.coolerFan.position.x += (1 - k) * 8
      const plug = p(2.8, 3.9)
      w.lead.visible = p(1.4, 1.8) > 0
      w.lead.position.z += (1 - plug) * 3.2
      const flow = p(5.4, 6.4)
      w.arrows.forEach((lane, warm) =>
        lane.forEach((item, i) => {
          const row = (i % 3) - 1
          const run =
            (w.clock * 0.42 + Math.floor(i / 3) / 3 + (i % 3) * 0.11) % 1
          item.visible = flow > 0
          item.position.set(
            SX + (warm ? -6 - run * 15 : 22 - run * 15),
            SY + row * 3.7,
            6 + ((i * 2) % 3) * 3
          )
          item.scale.setScalar(
            Math.max(0.01, 1.7 * flow * Math.min(1, run * 5, (1 - run) * 5))
          )
        })
      )
    },
  },

  "gehaeuse-vorbereiten": {
    duration: 7.4,
    poster: 7.4,
    camera: [
      [0, 14, 22, 178, "welt", [CASE_AT[0], 22, -8]],
      // Liegend sieht man nur von oben hinein
      [5.6, 4, 54, 132, "pc", [0, 2, -4]],
    ],
    marks: [
      [1, [BX + HOLES[4][0], BY + HOLES[4][1], BZ], 5.6, 7.4, (w) => w.pc],
      [2, [-HX, BY - 9.8, BZ + 2.2], 6.2, 7.4, (w) => w.pc],
      [3, [BX + 26.9, BY - 7.6, -HZ + 3.2], 6.8, 7.4, (w) => w.pc],
    ],
    run: (w, p) => {
      board(w, 6)
      show(...w.covers, w.glass, w.cover, w.shelf)
      // Scheibe, Blende und Ablage nacheinander abnehmen und weglegen
      const off = [p(0.2, 1.8), p(1.4, 2.8), p(2.2, 3.6)]
      ;[w.glass, w.cover, w.shelf].forEach((item, i) => {
        item.position.z += Math.min(1, off[i] * 2.5) * 14
        w.bring(item, 1 - off[i], 26)
      })
      w.tilt(p(3.6, 5.4))
    },
  },

  "io-blende": {
    duration: 5.2,
    poster: 5.2,
    camera: [
      [0, 42, 36, 66, "pc", [-HX + 2, BY - 10, BZ + 4]],
      // Einrasten sieht man nur von außen
      [3.2, -52, 26, 62, "pc", [-HX, BY - 9.8, BZ + 2]],
    ],
    marks: [
      [1, [-HX - 0.2, BY - 15.6, BZ + 1.9], 3.4, 5.2, (w) => w.pc, [-34, 0]],
      [2, [-HX - 0.3, BY - 1.9, BZ + 3.2], 4, 5.2, (w) => w.pc, [30, -24]],
    ],
    run: (w, p) => {
      w.tilt(1)
      board(w, 6)
      show(...w.covers, w.shield)
      const near = p(0.2, 1.9)
      const snap = p(3.2, 3.7)
      // Steht erst vor dem Ausschnitt, dann springen die Nasen nach außen durch
      w.shield.position.x += (1 - near) * 6 + (1 - snap) * 0.42
      w.shield.position.x -= Math.sin(p(3.5, 4.1) * Math.PI) * 0.1
    },
  },

  "mainboard-einsetzen": {
    duration: 5.8,
    poster: 1.6,
    camera: [[0, 18, 46, 122, "pc", [-5, 5, 2]]],
    marks: [
      [1, [-0.3, -8.6, 2.2], 0, 3.8],
      [2, [...HOLES[4], 0.2], 4.4, 5.8],
    ],
    run: (w, p) => {
      w.tilt(1)
      board(w, 6)
      show(...w.covers, w.shield)
      // Schräg ansetzen: zuerst die Buchsen durch die Blende, dann absenken
      const down = p(0.1, 2)
      const slide = p(1.8, 3.4)
      const flat = p(3.2, 4.8)
      w.mount(
        [
          (1 - slide) * 3.2,
          0,
          (1 - down) * 13 + (1 - flat) * 1.9 + (1 - slide) * 0.5,
        ],
        -0.15 * (1 - flat)
      )
    },
  },

  "mainboard-verschrauben": {
    duration: 18.6,
    poster: 18.6,
    camera: [[0, 6, 58, 98, "rig", [12.2, -15.4, 2]]],
    marks: [
      [1, [...HOLES[4], 0.5], 0, 18.6],
      [2, [...HOLES[0], 0.5], 2, 18.6],
      [3, [...HOLES[8], 0.5], 4, 18.6],
    ],
    run: (w, _, t) => {
      built(w, 0)
      const items = SCREW_ORDER.map((i) => w.boardScrews[i])
      items.forEach((item) => (item.visible = false))
      w.drive(t, items, 1, 1.9)
    },
  },

  "netzteil-einbauen": {
    duration: 4.6,
    poster: 1.3,
    camera: [[0, -10, 60, 122, "pc", [-5, -9, 2]]],
    marks: [
      [1, [1, -4.6, 2], 0, 4.6, (w) => w.psu],
      [2, [7.6, 0, 0], 1.6, 4.6, (w) => w.psu],
    ],
    run: (w, p) => {
      built(w, 0)
      show(w.psu)
      w.psu.position.z += (1 - p(0.1, 2.4)) * 19
      w.psu.position.x += (1 - p(2.5, 4)) * 4
    },
  },

  "netzteil-verschrauben": {
    duration: 9.4,
    poster: 9.4,
    camera: [
      // Die Schrauben sitzen außen an der Rückwand
      [0, -64, 24, 84, "pc", [-HX, -HY + 6, -1]],
    ],
    marks: [
      [
        1,
        [-HX - 0.4, -HY + 5.3 + PSU_HOLES[1][1], -0.9 + PSU_HOLES[1][0]],
        1.4,
        9.4,
        (w) => w.pc,
      ],
      [2, [-HX - 0.6, -HY + 2.5, 3.2], 8.2, 9.4, (w) => w.pc],
    ],
    run: (w, _, t) => {
      built(w, 0)
      show(w.psu)
      w.drive(t, w.psuScrews, 1, 1.9)
    },
  },

  "strom-mainboard": {
    duration: 3.2,
    poster: 1,
    camera: [[0, 22, 40, 50, "rig", [23.2, -9, 2.4]]],
    marks: [
      [1, [BX + 22.2, BY - 8.6, BZ + 2], 0, 3.2, (w) => w.atx],
      [2, [22.1, -9.4, 1], 0.3, 2],
    ],
    run: (w, p) => {
      built(w, 1)
      show(w.atx)
      w.atx.position.z += (1 - p(0.1, 1.5)) * 3.4 + (1 - p(1.7, 2.8)) * 1
    },
  },

  "strom-cpu": {
    duration: 3.2,
    poster: 1,
    camera: [
      // Steil von oben, sonst steht der Kühler davor
      [0, -4, 82, 34, "rig", [5.4, -2, 2]],
    ],
    marks: [
      [2, [BX + 4.9, BY - 1.7, BZ + 2.2], 0, 3.2, (w) => w.eps],
      [1, [5.6, -0.6, 1.2], 0.3, 2],
    ],
    run: (w, p) => {
      built(w, 2)
      show(w.eps)
      w.eps.position.z += (1 - p(0.1, 1.5)) * 3.4 + (1 - p(1.7, 2.8)) * 1
    },
  },

  frontpanel: {
    duration: 8.6,
    poster: 8.6,
    camera: [[0, 0, 46, 14, "rig", [20.5, -29.3, 1.3]]],
    marks: [
      [1, [0, 0.1, 1.45], 0, 8.6, (w) => w.plugs.power, [30, -46]],
      [2, [0, -0.1, 1.45], 2, 8.6, (w) => w.plugs.reset, [52, 30]],
      [3, [0, -0.1, 1.45], 4, 8.6, (w) => w.plugs.hdd, [-52, 34]],
      [4, [0, 0.1, 1.45], 6, 8.6, (w) => w.plugs.led, [-46, -34]],
    ],
    run: (w, p) => {
      built(w, 3)
      const { power, reset, hdd, led } = w.plugs
      ;[power, reset, hdd, led].forEach((item, i) => {
        const from = i * 2.1
        const k = p(from + 0.1, from + 1.7)
        item.visible = i === 0 || p(from - 0.4, from) > 0
        item.position.z += (1 - k) * 2
      })
    },
  },

  "grafikkarte-einbauen": {
    duration: 10.6,
    poster: 4.4,
    camera: [[0, -22, 44, 116, "pc", [-9, -2, 4]]],
    marks: [
      [1, [-HX + 0.4, SLOT_TOP - 1, -HZ + 15.4], 0, 2.8, (w) => w.pc],
      [2, [15.2, -18, 1.2], 3, 6.4],
    ],
    run: (w, p, t) => {
      built(w, 3)
      w.covers.forEach((item, i) => {
        const k = 1 - p(0.2 + i * 0.6, 2 + i * 0.6)
        item.visible = true
        item.position.z += Math.min(1, (1 - k) * 2) * 16
        w.bring(item, k, 20)
      })
      const come = p(2.4, 4.4)
      show(w.gpu)
      w.gpu.position.z += 7 * (1 - p(4.6, 6.2))
      w.bring(w.gpu, come, 34)
      w.drive(t, w.cardScrews, 7.4, 1.9, 1.4)
    },
  },

  "grafikkarte-strom": {
    duration: 3.2,
    poster: 1,
    camera: [[0, 16, 38, 64, "pc", [-3.4, 0, 6]]],
    marks: [
      [2, [BX + 17.3, BY - 18.3, BZ + 14.6], 0, 3.2, (w) => w.gpuCable],
      [1, [-HX + 17.8, BY - 19, BZ + 13.6], 0.3, 2, (w) => w.pc, [-44, 8]],
    ],
    run: (w, p) => {
      built(w, 4)
      show(w.gpuCable)
      w.gpuCable.position.z += (1 - p(0.1, 1.5)) * 3.4 + (1 - p(1.7, 2.8)) * 1
    },
  },

  kabelmanagement: {
    duration: 9.4,
    poster: 7.4,
    camera: [[0, 0, 14, 152, "welt", [CASE_AT[0], 24, -14]]],
    marks: [
      [1, [-HX + 27.4, 0, -HZ + 1.4], 2.6, 7.8, (w) => w.pc],
      [2, [BX + 10, BY - 4, -HZ + 2.6], 3.4, 7.8, (w) => w.pc],
      [3, [-HX + 15, -HY + 5, -HZ + 1.4], 4.2, 7.8, (w) => w.pc],
    ],
    run: (w, p) => {
      // Statt der Kamera dreht sich das Gehäuse auf der Matte
      w.base.rotation.y = Math.PI
      built(w, 6, false)
      w.rear.visible = true
      const open = p(0.1, 1.4) - p(7.8, 9.2)
      w.backPanel.position.z -= Math.min(1, open * 2) * 10
      w.backPanel.position.x += open * 56
      w.runs.forEach((run, i) => {
        const { index } = run.geometry
        const k = p(1.4 + i * 0.06, 3.4 + i * 0.06)
        run.geometry.setDrawRange(0, Math.floor((index!.count / 6) * k) * 6)
      })
      w.ties.forEach((item, i) => {
        const k = p(5 + i * 0.4, 5.8 + i * 0.4)
        item.visible = k > 0
        item.position.z -= (1 - k) * 8
      })
    },
  },

  anschliessen: {
    duration: 7.6,
    poster: 7.6,
    camera: [[0, 0, 16, 118, "welt", [CASE_AT[0], 23, 2]]],
    marks: [
      [1, [-HX - 2.4, SLOT_TOP, BZ + 3.6], 1.8, 7.6, (w) => w.pc],
      [2, [-HX - 0.4, BY - 4.9, BZ + 1.4], 3, 7.6, (w) => w.pc],
      [3, [-HX - 2.6, -HY + 2.5, 3.2], 4.8, 7.6, (w) => w.pc],
    ],
    run: (w, p) => {
      // Rückseite schräg nach vorn drehen
      w.base.rotation.y = deg(104)
      built(w, 6, false)
      show(w.glass, w.desk, w.video)
      clear(w)
      w.video.position.x -= (1 - p(0.1, 2)) * 12
      const yes = p(2, 2.6)
      const no = p(3, 3.6)
      w.good.visible = yes > 0
      w.good.scale.setScalar(Math.max(yes, 0.01))
      w.bad.visible = no > 0
      w.bad.scale.setScalar(Math.max(no, 0.01))
      w.cord.visible = p(3.8, 4.2) > 0
      w.cord.position.x -= (1 - p(4.2, 6.2)) * 12
    },
  },

  einschalten: {
    duration: 9.4,
    poster: 9.4,
    camera: [
      [0, 2, 20, 208, "welt", [-31, 21, -26]],
      // Zum Schluss an den Bildschirm, sonst ist das BIOS nicht lesbar
      [7.6, -8, 9, 106, "welt", [8, 29, -60]],
    ],
    marks: [
      [1, [HX - 1.2, HY + 1, HZ - 2.4], 0, 5.4, (w) => w.pc],
      [2, [3, 38, -57], 7.8, 9.4, (w) => w.space, [34, -18]],
    ],
    run: (w, p, t) => {
      w.base.rotation.y = -0.3
      built(w, 6, false)
      show(w.glass, w.desk)
      clear(w)
      w.values.glow = p(1, 1.8)
      w.screen.show(t < 3 ? "aus" : t < 5.4 ? "logo" : "bios")
    },
  },
}

/** Schritte, in denen Luft strömt: Lüfter laufen ab dieser Sekunde */
export const FANS_FROM: Record<string, number> = {
  "kuehler-luefter": 5.2,
  einschalten: 1,
}
