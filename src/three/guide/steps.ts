import * as THREE from "three"

import { RAM_X, SOCKET } from "../board"

import { HX, HY, HZ, type World } from "./world"

type P3 = [number, number, number]
type Space = "rig" | "pc" | "welt"

/** Kamerapunkt: Zeit, Drehung, Neigung (Grad), Abstand (cm), Blickziel */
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
const { lerp } = THREE.MathUtils
const deg = (a: number) => (a * Math.PI) / 180

/** Schraube dreht sich aus `rise` cm Höhe ein, das Werkzeug folgt ihr */
const drive = (item: THREE.Object3D, k: number, rise = 1.6) => {
  item.visible = k > 0
  item.position.z += rise * (1 - k)
  item.rotation.z = k * Math.PI * 8
}

const follow = (
  tool: THREE.Object3D,
  item: THREE.Object3D,
  k: number,
  head = 0.16
) => {
  tool.visible = true
  tool.position.copy(item.position)
  tool.position.z += head
  tool.rotation.z = k * Math.PI * 8
}

/** Alles, was vor dem Gehäuse schon auf dem Board sitzt */
const boardState = (w: World, level: number) => {
  w.board.visible = true
  if (level >= 1) w.cpu.visible = true
  if (level >= 2) w.ram.forEach((item) => (item.visible = true))
  if (level >= 3) w.ssd.visible = w.m2Screw.visible = true
  if (level >= 4)
    [...w.brackets, ...w.bracketScrews].forEach((item) => (item.visible = true))
  if (level >= 5) w.cooler.visible = true
  if (level >= 6) w.lead.visible = true
}

const openLatches = (w: World, slot: number, k: number) => {
  w.latches[slot][0].rotation.x = -0.5 * k
  w.latches[slot][1].rotation.x = 0.5 * k
}

const openSocket = (w: World, lever: number, frame: number) => {
  w.socket.lever.rotation.x = -deg(108) * lever
  w.socket.frame.rotation.x = -deg(112) * frame
}

const built = (w: World, level: number) => {
  boardState(w, 6)
  w.caseBody.visible = true
  w.boardScrews.forEach((item) => (item.visible = true))
  if (level >= 1) w.psu.visible = true
  if (level >= 1) w.psuScrews.forEach((item) => (item.visible = true))
  w.loom.visible = true
  w.covers.forEach((item) => (item.visible = level < 4))
  // Die Ablage über dem Netzteil würde den Blick aufs Board verdecken
  w.shelf.visible = level >= 6
  if (level >= 2) w.atx.visible = true
  if (level >= 3) w.eps.visible = true
  if (level >= 4) w.gpu.visible = true
  if (level >= 4) w.cardScrews.forEach((item) => (item.visible = true))
  if (level >= 5) w.gpuCable.visible = true
  if (level >= 6) w.cover.visible = true
}

const SCREW_ORDER = [4, 0, 8, 6, 2, 1, 3, 5, 7]

export const MOTIONS: Record<string, Motion> = {
  teile: {
    duration: 15,
    poster: 13,
    camera: [
      [0, -20, 24, 150, "welt", [-26, 20, -10]],
      [4.5, -8, 40, 120, "welt", [2, 4, -12]],
      [9, 16, 40, 118, "welt", [18, 4, 2]],
      [12, 0, 38, 206, "welt", [-4, 12, -4]],
      [15, 4, 37, 202, "welt", [-4, 12, -4]],
    ],
    marks: [
      [1, [-41, 34, -22], 0.6, 15],
      [2, [0, 3, -18], 1.6, 15],
      [3, [24, 1, -27], 3, 15],
      [4, [41, 16, -24], 4.2, 15],
      [5, [26, 1, -4], 5.4, 15],
      [6, [41, 1, 0], 6.6, 15],
      [7, [-2, 5, 18], 7.8, 15],
      [8, [30, 9, 21], 9, 15],
      [9, [-42, 2, 26], 10.2, 15],
    ],
    run: (w, p) => {
      w.layout.visible = true
      w.laid.forEach((item, i) => {
        const k = p(0.2 + i * 0.9, 1.3 + i * 0.9)
        item.position.y = (1 - k) * 9
      })
    },
  },

  "board-auf-karton": {
    duration: 8,
    poster: 6.4,
    camera: [
      [0, -24, 30, 112, "welt", [0, 10, 0]],
      [4, -14, 46, 94, "welt", [0, 6, 0]],
      [8, 8, 50, 88, "welt", [0, 6, 0]],
    ],
    marks: [
      [1, [1, -7, 3.6], 3.8, 8],
      [2, [18.7, -8.9, 1.2], 4.8, 8],
      [3, [14, 3, 13], 5.8, 8, (w) => w.space],
    ],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 0)
      w.socket.cap.visible = true
      const k = p(0.4, 3.6)
      w.rig.position.z += (1 - k) * 22
      w.rig.position.y += (1 - k) * 4
      w.rig.rotation.x = (1 - k) * 0.5
    },
  },

  "sockel-oeffnen": {
    duration: 9.5,
    poster: 7.6,
    camera: [
      [0, 20, 48, 44, "rig", [SX + 0.8, SY, 1]],
      [3.4, 34, 36, 38, "rig", [SX + 1, SY, 2]],
      [6.4, 8, 46, 42, "rig", [SX, SY + 0.6, 2]],
      [9.5, -6, 62, 31, "rig", [SX, SY, 0.6]],
    ],
    marks: [
      [1, [0.5, -5.9, 0.2], 0.4, 4.4, (w) => w.socket.lever],
      [2, [2.4, -3, 0.2], 3.8, 7, (w) => w.socket.frame],
      [3, [SX, SY - 1, 0.6], 6.8, 9.5],
    ],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 0)
      w.socket.cap.visible = true
      const side = p(0.8, 1.5)
      openSocket(w, p(1.4, 3.6), p(4, 6.2))
      w.socket.lever.position.x += 0.22 * side * (1 - p(2, 2.8))
      w.socket.lever.position.z -= 0.12 * side * (1 - p(1.5, 2))
    },
  },

  "cpu-einsetzen": {
    duration: 9.5,
    poster: 4.2,
    camera: [
      [0, -14, 34, 40, "rig", [SX, SY, 3.6]],
      [3.4, -24, 40, 32, "rig", [SX - 0.4, SY - 0.4, 2.8]],
      [7, -8, 52, 30, "rig", [SX, SY, 1.2]],
      [9.5, 2, 62, 28, "rig", [SX, SY, 0.8]],
    ],
    marks: [
      [1, [-1.8, -1.8, 0.14], 1, 7.2, (w) => w.cpu],
      [2, [SX - 2.2, SY - 2.2, 0.7], 2, 9.5],
    ],
    run: (w, p, t) => {
      w.stage("bank")
      boardState(w, 1)
      openSocket(w, 1, 1)
      const k = p(4.4, 7)
      const come = p(0, 1.4)
      w.cpu.position.z += (1 - k) * 4.6 + (1 - come) * 5
      w.cpu.position.y -= (1 - come) * 4
      w.cpu.rotation.x = (1 - p(3.4, 4.6)) * 0.42
      w.cpu.rotation.z = (1 - p(1.6, 3)) * 0.35
      w.cpu.position.x += Math.sin(t * 2) * 0.03 * (1 - k)
    },
  },

  "sockel-schliessen": {
    duration: 8.5,
    poster: 7.4,
    camera: [
      [0, 10, 44, 46, "rig", [SX + 0.6, SY, 2.4]],
      [3.6, 30, 38, 40, "rig", [SX + 0.8, SY, 1.6]],
      [6.2, 46, 34, 34, "rig", [SX + 1.6, SY - 0.6, 1]],
      [8.5, 30, 46, 34, "rig", [SX + 1, SY - 0.4, 0.8]],
    ],
    marks: [
      [2, [-2.4, -3, 0.2], 2.4, 8.5, (w) => w.socket.frame],
      [1, [0.4, -6.2, 0.2], 4.6, 8.5, (w) => w.socket.lever],
    ],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 1)
      openSocket(w, 1 - p(3.4, 5.8), 1 - p(0.6, 2.8))
      // Die Kappe springt ab, sobald der Rahmen Druck bekommt
      const pop = p(4.6, 6.4)
      w.socket.cap.visible = pop < 0.98
      w.socket.cap.position.z += pop * 9
      w.socket.cap.position.x -= pop * 7
      w.socket.cap.rotation.x = pop * 2.4
      w.socket.cap.rotation.y = pop * -1.2
    },
  },

  "ram-slots": {
    duration: 8,
    poster: 5,
    camera: [
      [0, 0, 60, 66, "rig", [14, -9, 0]],
      [3, 0, 82, 46, "rig", [17.8, -9, 0]],
      [5.6, 18, 52, 40, "rig", [18.6, -8, 0.6]],
      [8, 26, 40, 34, "rig", [18.8, -4.6, 0.8]],
    ],
    marks: [
      [1, [RAM_X[1], -11.6, 1.4], 1.4, 5.8],
      [2, [RAM_X[3], -7.4, 1.4], 2.2, 5.8],
      [3, [RAM_X[3], -1.85, 1.4], 5.6, 8],
    ],
    run: (w, p, t) => {
      w.stage("bank")
      boardState(w, 1)
      w.hints.forEach((item, i) => {
        const k = p(1 + i * 0.8, 1.6 + i * 0.8)
        item.visible = k > 0
        item.scale.z = Math.max(k, 0.01) * (1 + Math.sin(t * 4) * 0.06)
        item.position.z += p(5, 5.8) * -1.2
      })
      for (const [i, slot] of [1, 3].entries())
        openLatches(w, slot, p(5.6 + i * 0.5, 6.5 + i * 0.5))
    },
  },

  "ram-einbauen": {
    duration: 12,
    poster: 4.2,
    camera: [
      [0, 48, 26, 52, "rig", [18.2, -8.9, 4]],
      [3, 64, 14, 40, "rig", [18.2, -8.4, 2.4]],
      [5.4, 52, 24, 44, "rig", [18.4, -5, 2.4]],
      [8.6, 30, 34, 50, "rig", [18.8, -8.9, 2.6]],
      [12, 12, 46, 56, "rig", [18.6, -8.9, 2.2]],
    ],
    marks: [
      [1, [0, 0.3, 0.2], 1.4, 5, (w) => w.ram[0]],
      [2, [RAM_X[1], -1.85, 1.6], 5, 12],
    ],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 2)
      for (const [i, start] of [0, 6].entries()) {
        const slot = i ? 3 : 1
        const item = w.ram[i]
        const down = p(start + 0.4, start + 2.6)
        // Erst das eine, dann das andere Ende herunterdrücken
        const one = p(start + 3.8, start + 4.6)
        const two = p(start + 4.6, start + 5.3)
        item.visible = down > 0
        item.position.z += (1 - down) * 8 + 0.46 * (2 - one - two) * 0.5
        item.rotation.x = -0.034 * (one - two)
        w.latches[slot][0].rotation.x = -0.5 * (1 - one)
        w.latches[slot][1].rotation.x = 0.5 * (1 - two)
      }
    },
  },

  "ssd-einbauen": {
    duration: 13,
    poster: 4.6,
    camera: [
      [0, -12, 46, 44, "rig", [9.8, -15.4, 2.4]],
      [3.6, -30, 30, 36, "rig", [8.4, -15.4, 2.2]],
      [6.6, -12, 40, 34, "rig", [10.4, -15.4, 1.6]],
      [9.4, 10, 22, 38, "rig", [10, -15.4, 2.6]],
      [13, 4, 52, 38, "rig", [10, -15.4, 1]],
    ],
    marks: [
      [1, [-3.9, 0, 0.1], 1.4, 5.4, (w) => w.stick],
      [3, [13.8, -15.4, 0.8], 4.8, 8],
      [2, [-3, -1.2, -0.1], 7.8, 11.6, (w) => w.sink],
    ],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 2)
      w.ssd.visible = true
      const come = p(0, 1.4)
      const slide = p(2.2, 4)
      const flat = p(4.2, 5.6)
      w.stick.visible = true
      const a = deg(24) * (1 - flat)
      w.stick.rotation.y = -a
      // Drehpunkt liegt an den Kontakten
      w.stick.position.set(-4 + Math.cos(a) * 4, 0, Math.sin(a) * 4)
      w.stick.position.x += (1 - slide) * 2.4
      w.stick.position.z += (1 - slide) * 1.1 + (1 - come) * 6
      drive(w.m2Screw, p(5.8, 7.2), 1.4)
      if (w.m2Screw.visible && p(7.2, 7.8) < 1) {
        follow(w.tool, w.m2Screw, p(5.8, 7.2), 0.24)
        w.tool.position.z += p(7.2, 7.8) * 14
        w.tool.scale.setScalar(0.6)
      }
      const lid = p(7.4, 8.4)
      const lay = p(10.4, 11.8)
      w.sink.visible = lid > 0
      w.sink.position.z += (1 - lay) * 4.4 + (1 - lid) * 6
      w.sink.rotation.x = -0.5 * (1 - lay)
      const peel = p(8.6, 10.2)
      w.sinkFoil.visible = peel < 0.99
      w.sinkFoil.rotation.y = peel * 1.5
      w.sinkFoil.position.x -= peel * 5
      w.sinkFoil.position.z -= peel * 2.4
    },
  },

  "kuehler-halterung": {
    duration: 11,
    poster: 5.4,
    camera: [
      [0, -10, 48, 58, "rig", [SX, SY, 3]],
      [3, -22, 44, 50, "rig", [SX, SY, 3]],
      [7.6, 16, 50, 48, "rig", [SX, SY, 2.4]],
      [11, 6, 62, 40, "rig", [SX, SY, 1.4]],
    ],
    marks: [
      [1, [SX - 2.9, SY + 4.2, 1.7], 2, 11],
      [2, [SX + 2.9, SY - 4.2, 1.7], 4.2, 11],
      [3, [SX, SY + 4.2, 2.4], 9, 11],
    ],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 3)
      w.brackets.forEach((item, i) => {
        const k = p(0.2 + i * 0.5, 1.6 + i * 0.5)
        item.visible = true
        item.position.z += (1 - k) * 8
      })
      w.bracketScrews.forEach((item, i) => {
        const from = 2.2 + i * 1.6
        const k = p(from, from + 1.2)
        drive(item, k, 1.8)
        const away = p(from + 1.2, from + 1.6)
        if (k > 0 && (away < 1 || i === 3)) {
          follow(w.tool, item, k, 0.28)
          w.tool.position.z += away * (i === 3 ? 20 : 5)
        }
      })
    },
  },

  "kuehler-unterseite": {
    duration: 9,
    poster: 4.4,
    camera: [
      [0, 30, 14, 74, "welt", [0, 14, 0]],
      [3, 20, 34, 56, "welt", [0, 17, 0]],
      [6.4, -10, 46, 46, "welt", [0, 18, 0]],
      [9, -28, 36, 48, "welt", [0, 17, 0]],
    ],
    marks: [
      [1, [1, 1, 0], 5.6, 9, (w) => w.cooler],
      [2, [0.8, 4.4, 3.4], 6.8, 9, (w) => w.cooler],
    ],
    run: (w, p) => {
      w.stage("bank")
      w.packing.visible = false
      w.board.visible = false
      w.cooler.visible = true
      w.coolerFan.visible = false
      w.rig.position.set(0, 0, 0)
      // Erst aufrecht, dann auf den Kopf drehen
      const k = p(0.6, 2.8)
      w.cooler.rotation.x = Math.PI * k
      w.cooler.position.set(0, 0, lerp(1, 18.5, k) + Math.sin(k * Math.PI) * 6)
      const peel = p(3.4, 5.6)
      w.coolerFoil.visible = peel < 0.99
      w.coolerFoil.rotation.x = peel * 1.9
      w.coolerFoil.position.z -= peel * 4
      w.coolerFoil.position.y += peel * 5
    },
  },

  waermeleitpaste: {
    duration: 8,
    poster: 4.6,
    camera: [
      [0, -24, 30, 40, "rig", [SX, SY, 4]],
      [3, -14, 36, 23, "rig", [SX, SY, 1.8]],
      [8, 10, 46, 19, "rig", [SX, SY, 1]],
    ],
    marks: [
      [2, [0, 0, 1.6], 1.6, 5.6, (w) => w.paste],
      [1, [SX, SY, 1.2], 4.4, 8],
    ],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 4)
      const squeeze = p(2.2, 4.4)
      const away = p(5, 6.4)
      w.paste.visible = away < 1
      w.paste.position.z += (1 - p(0.2, 1.8)) * 9 + away * 12 + squeeze * 0.22
      w.plunger.position.z -= squeeze * 1.1
      w.blob.visible = squeeze > 0
      const r = 0.05 + squeeze * 0.42
      w.blob.scale.set(r, r, r * 0.72)
    },
  },

  "kuehler-aufsetzen": {
    duration: 12,
    poster: 6.2,
    camera: [
      [0, 30, 16, 84, "rig", [SX, SY, 12]],
      [3.4, 18, 12, 62, "rig", [SX, SY, 7]],
      [6, 24, 26, 84, "rig", [SX, SY, 14]],
      [12, -18, 34, 88, "rig", [SX, SY, 13]],
    ],
    marks: [[1, [SX, SY - 4.2, 2.6], 1.8, 5]],
    run: (w, p) => {
      w.stage("bank")
      boardState(w, 5)
      w.coolerFan.visible = false
      const k = p(0.4, 3)
      w.cooler.position.z += (1 - k) * 12
      w.blob.visible = k < 0.96
      w.blob.scale.set(0.38, 0.38, 0.27)
      // Abwechselnd anziehen, je zwei Durchgänge
      const turns = [p(4, 5.2) + p(7.6, 8.6), p(5.8, 7) + p(9.2, 10.2)]
      w.coolerScrews.forEach((item, i) => {
        item.position.z += 0.5 - turns[i] * 0.25
        item.rotation.z = turns[i] * Math.PI * 4
      })
      const right = p(5.2, 5.8) - p(7, 7.6) + p(8.6, 9.2)
      const i = right > 0.5 ? 1 : 0
      const out = p(10.4, 11.4)
      const inn = p(3.2, 4)
      if (inn > 0 && out < 1) {
        w.tool.visible = true
        const hop = Math.sin(right * Math.PI) * 14
        w.tool.position.set(
          SX,
          SY + lerp(-4.2, 4.2, right),
          0.93 +
            1.92 +
            1.06 +
            0.5 -
            turns[i] * 0.25 +
            hop +
            (1 - inn) * 18 +
            out * 20
        )
        w.tool.rotation.z = turns[i] * Math.PI * 4
      }
    },
  },

  "kuehler-luefter": {
    duration: 11,
    poster: 4.6,
    camera: [
      [0, 48, 26, 92, "rig", [SX + 3, SY, 8]],
      [3.4, 60, 20, 80, "rig", [SX + 3, SY, 8]],
      [6.4, 30, 42, 40, "rig", [14.6, -2.6, 2]],
      [8.6, -8, 24, 92, "rig", [SX, SY, 9]],
      [11, -20, 22, 94, "rig", [SX, SY, 9]],
    ],
    marks: [
      [1, [14.58, -1, 0.8], 4.8, 8],
      [2, [SX - 7, SY, 10.4], 8.4, 11],
    ],
    run: (w, p, t) => {
      w.stage("bank")
      boardState(w, 5)
      const k = p(0.4, 3.2)
      w.coolerFan.position.x += (1 - k) * 12
      w.coolerFan.rotation.y = (1 - p(2.4, 3.2)) * 0.12
      const plug = p(5, 6.6)
      w.lead.visible = p(4, 4.4) > 0
      w.lead.position.z += (1 - plug) * 3.2
      const flow = p(8, 8.6)
      w.arrows.forEach((item, i) => {
        item.visible = flow > 0
        const run = ((t * 0.3 + (i % 3) * 0.2 + (i > 2 ? 0.5 : 0)) % 1) * 36
        item.position.x = SX + 21 - run
        item.scale.setScalar(
          Math.max(0.01, flow * Math.min(1, run / 3, (36 - run) / 3))
        )
      })
    },
  },

  "gehaeuse-vorbereiten": {
    duration: 13,
    poster: 10.4,
    camera: [
      [0, 30, 12, 176, "welt", [0, 24, 0]],
      [3.4, 18, 16, 182, "welt", [0, 22, 4]],
      [6.6, 6, 46, 168, "welt", [0, 10, 0]],
      [9, 0, 66, 128, "pc", [0, 4, -6]],
      [13, -10, 56, 112, "pc", [-3, 5, -6]],
    ],
    marks: [
      [1, [-HX + 17.2, HY - 20, -HZ + 3.6], 7.4, 13, (w) => w.pc],
      [2, [-HX, HY - 13.4, -HZ + 5.4], 8.6, 13, (w) => w.pc],
      [3, [-HX + 28.4, HY - 11, -HZ + 3.2], 9.8, 13, (w) => w.pc],
    ],
    run: (w, p) => {
      w.stage("stehend")
      w.caseBody.visible = w.glass.visible = w.cover.visible = true
      w.covers.forEach((item) => (item.visible = true))
      w.shield.visible = false
      const open = p(0.6, 2.8)
      w.glass.position.z += open * 16
      w.glass.position.y += open * 3
      w.glass.position.x += p(2, 3.6) * 70
      w.cover.position.z += p(3, 4.2) * 14
      w.cover.position.x += p(3.6, 5) * 70
      w.glass.visible = p(2, 3.6) < 0.98
      w.cover.visible = p(3.6, 5) < 0.98
      w.tilt(p(4.6, 7))
    },
  },

  "io-blende": {
    duration: 7.5,
    poster: 2.8,
    camera: [
      [0, 62, 34, 72, "pc", [-HX + 3, HY - 14, -HZ + 7]],
      [4, 46, 30, 58, "pc", [-HX + 1, HY - 14, -HZ + 6]],
      [7.5, 28, 44, 62, "pc", [-HX + 1, HY - 14, -HZ + 5]],
    ],
    marks: [
      [1, [-HX + 0.4, HY - 20, -HZ + 6.6], 0.8, 7.5, (w) => w.shield],
      [2, [-HX, HY - 18.4, -HZ + 3.6], 1.6, 4.4, (w) => w.pc],
    ],
    run: (w, p) => {
      w.stage("liegend")
      w.caseBody.visible = true
      w.covers.forEach((item) => (item.visible = true))
      w.shelf.visible = false
      const k = p(2.4, 5)
      w.shield.position.x += (1 - k) * 8 + (1 - p(0, 1.2)) * 5
      w.shield.position.z += (1 - p(1.6, 4)) * 3
      w.shield.rotation.y = (1 - p(1.6, 4)) * -0.12
    },
  },

  "mainboard-einsetzen": {
    duration: 9.5,
    poster: 4,
    camera: [
      [0, 34, 36, 150, "pc", [0, 4, 10]],
      [4, 26, 34, 118, "pc", [-5, 4, 2]],
      [7, 10, 54, 104, "pc", [-6, 4, -4]],
      [9.5, 6, 60, 84, "pc", [-5, 2, -6]],
    ],
    marks: [
      [1, [0.2, -8, 2.2], 1.8, 6.6],
      [2, [15.6, -16.4, 0.2], 6.4, 9.5],
    ],
    run: (w, p) => {
      w.stage("liegend")
      w.caseBody.visible = true
      w.covers.forEach((item) => (item.visible = true))
      w.shelf.visible = false
      boardState(w, 6)
      const come = p(0.2, 3)
      const slide = p(3.2, 5)
      const down = p(4.8, 6.4)
      w.rig.position.z += (1 - come) * 18 + (1 - down) * 2.2
      w.rig.position.x += (1 - slide) * 3.4
      w.rig.rotation.y = -0.2 * (1 - down)
    },
  },

  "mainboard-verschrauben": {
    duration: 15,
    poster: 5.4,
    camera: [
      [0, 4, 62, 104, "rig", [13, -14, 2]],
      [3, 14, 52, 72, "rig", [15, -16, 4]],
      [7, -6, 58, 100, "rig", [13, -15, 4]],
      [15, 8, 66, 106, "rig", [12.4, -15, 2]],
    ],
    marks: [
      [1, [15.6, -16.4, 0.5], 0.6, 15],
      [2, [0.95, -0.95, 0.5], 2.4, 15],
      [3, [23.4, -29.5, 0.5], 4, 15],
    ],
    run: (w, p) => {
      w.stage("liegend")
      w.caseBody.visible = true
      w.covers.forEach((item) => (item.visible = true))
      w.shelf.visible = false
      boardState(w, 6)
      SCREW_ORDER.forEach((hole, i) => {
        const item = w.boardScrews[hole]
        const from = 0.8 + i * 1.5
        const k = p(from, from + 1)
        drive(item, k)
        const away = p(from + 1, from + 1.35)
        const last = i === SCREW_ORDER.length - 1
        if (k > 0 && (away < 1 || last)) {
          follow(w.tool, item, k, 0.22)
          w.tool.position.z += away * (last ? 24 : 4)
        }
      })
    },
  },

  "netzteil-einbauen": {
    duration: 9,
    poster: 3.6,
    camera: [
      [0, -24, 34, 138, "pc", [-8, -14, 6]],
      [4, -30, 22, 108, "pc", [-11, -17, 2]],
      [9, 20, 26, 112, "pc", [-10, -17, -2]],
    ],
    marks: [
      [1, [1, -4.6, 2], 1, 9, (w) => w.psu],
      [2, [7.6, 0, 0], 4.6, 9, (w) => w.psu],
    ],
    run: (w, p) => {
      w.stage("liegend")
      built(w, 0)
      w.psu.visible = true
      const down = p(0.4, 3.6)
      const back = p(3.8, 5.4)
      w.psu.position.z += (1 - down) * 26
      w.psu.position.x += (1 - back) * 5
    },
  },

  "netzteil-verschrauben": {
    duration: 10.5,
    poster: 4.6,
    camera: [
      [0, -62, 24, 108, "pc", [-HX, -HY + 6, 0]],
      [3, -78, 18, 82, "pc", [-HX, -HY + 6, 0]],
      [10.5, -98, 22, 86, "pc", [-HX, -HY + 6, 0]],
    ],
    marks: [
      [1, [-HX - 0.4, -HY + 9.15, 6.1], 0.8, 10.5, (w) => w.pc],
      [2, [-HX - 0.4, -HY + 3.1, 3.5], 7, 10.5, (w) => w.pc],
    ],
    run: (w, p) => {
      w.stage("stehend")
      built(w, 0)
      w.psu.visible = true
      w.psuScrews.forEach((item, i) => {
        const from = 1 + i * 1.6
        const k = p(from, from + 1.1)
        item.visible = k > 0
        item.position.x -= (1 - k) * 1.6
        item.rotation.x = k * Math.PI * 8
        const away = p(from + 1.1, from + 1.5)
        const last = i === 3
        if (k > 0 && (away < 1 || last)) {
          w.tool2.visible = true
          w.tool2.position.copy(item.position)
          w.tool2.position.x -= 0.24 + away * (last ? 30 : 4)
          w.tool2.rotation.y = -Math.PI / 2
        }
      })
    },
  },

  "strom-mainboard": {
    duration: 7.5,
    poster: 2.6,
    camera: [
      [0, 46, 34, 62, "rig", [23, -9, 4]],
      [4, 36, 30, 44, "rig", [23, -9, 2.4]],
      [7.5, 14, 48, 50, "rig", [22.6, -9, 1.6]],
    ],
    marks: [
      [1, [-HX + 1.6 + 22.3, HY - 12.2, -HZ + 5], 0.8, 7.5, (w) => w.atx],
      [2, [22.4, -8.4, 1.2], 1.6, 4.6],
    ],
    run: (w, p) => {
      w.stage("liegend")
      built(w, 1)
      w.atx.visible = true
      w.atx.position.z += (1 - p(0.2, 2)) * 5 + (1 - p(3, 4.6)) * 2.6
    },
  },

  "strom-cpu": {
    duration: 7.5,
    poster: 2.6,
    camera: [
      [0, 196, 58, 74, "rig", [5, -1.4, 3]],
      [4, 200, 62, 46, "rig", [5, -1.4, 2]],
      [7.5, 186, 70, 54, "rig", [6, -2, 1.6]],
    ],
    marks: [
      [2, [-HX + 1.6 + 4.9, HY - 4.5, -HZ + 5.2], 0.8, 7.5, (w) => w.eps],
      [1, [5.6, -0.6, 1.2], 1.6, 4.6],
    ],
    run: (w, p) => {
      w.stage("liegend")
      built(w, 2)
      w.lid.visible = false
      w.eps.visible = true
      w.eps.position.z += (1 - p(0.2, 2)) * 5 + (1 - p(3, 4.6)) * 2.4
    },
  },

  frontpanel: {
    duration: 13,
    poster: 10.6,
    camera: [
      [0, -8, 54, 40, "rig", [20.2, -28.6, 0.6]],
      [2, -10, 46, 12.5, "rig", [20.5, -29.3, 1.1]],
      [10, 10, 44, 12.5, "rig", [20.5, -29.3, 1.1]],
      [13, 4, 56, 13.5, "rig", [20.5, -29.3, 0.9]],
    ],
    marks: [
      [1, [0, 0.1, 1.45], 2.2, 13, (w) => w.plugs.power, [30, -46]],
      [2, [0, -0.1, 1.45], 4.6, 13, (w) => w.plugs.reset, [52, 30]],
      [3, [0, -0.1, 1.45], 7, 13, (w) => w.plugs.hdd, [-52, 34]],
      [4, [0, 0.1, 1.45], 9.4, 13, (w) => w.plugs.led, [-46, -34]],
    ],
    run: (w, p) => {
      w.stage("liegend")
      built(w, 3)
      const { power, reset, hdd, led } = w.plugs
      ;[power, reset, hdd, led].forEach((item, i) => {
        const from = 1.4 + i * 2.4
        const k = p(from, from + 1.8)
        item.visible = k > 0
        item.position.z += (1 - k) * 3.4
      })
    },
  },

  "grafikkarte-einbauen": {
    duration: 13,
    poster: 7,
    camera: [
      [0, -38, 34, 92, "pc", [-HX + 4, -2, 0]],
      [3.4, -24, 40, 104, "pc", [-10, -2, 2]],
      [7, 12, 34, 138, "pc", [-3, 0, 6]],
      [10, -8, 44, 104, "pc", [-8, -2, 0]],
      [13, -28, 38, 84, "pc", [-13, -3, 2]],
    ],
    marks: [
      [1, [-HX, HY - 23.8, -HZ + 14], 0.6, 6, (w) => w.pc],
      [2, [14, -18, 1.4], 3.6, 9.6],
    ],
    run: (w, p) => {
      w.stage("liegend")
      built(w, 3)
      w.covers.forEach((item, i) => {
        const k = p(0.8 + i * 0.7, 2.4 + i * 0.7)
        item.visible = k < 0.98
        item.position.z += k * 22
        item.position.x += k * 3
      })
      const come = p(3.6, 6.4)
      const down = p(7.2, 9)
      w.gpu.visible = come > 0
      w.gpu.position.z += (1 - come) * 24 + (1 - down) * 7
      w.cardScrews.forEach((item, i) => {
        const from = 9.4 + i * 1.5
        const k = p(from, from + 1)
        item.visible = k > 0
        item.position.z += (1 - k) * 1.4
        item.rotation.z = k * Math.PI * 8
        const away = p(from + 1, from + 1.4)
        if (k > 0 && (away < 1 || i)) {
          w.tool2.visible = true
          w.tool2.position.copy(item.position)
          w.tool2.position.z += 0.2 + away * (i ? 26 : 4)
          w.tool2.rotation.z = k * Math.PI * 8
        }
      })
    },
  },

  "grafikkarte-strom": {
    duration: 7.5,
    poster: 2.8,
    camera: [
      [0, 18, 36, 84, "pc", [-4, 1, 7]],
      [4, 26, 26, 46, "pc", [-4.4, 1, 6.4]],
      [7.5, 4, 34, 56, "pc", [-4, 0, 6]],
    ],
    marks: [
      [2, [-HX + 1.6 + 16, HY - 21.2, -HZ + 17.4], 0.8, 7.5, (w) => w.gpuCable],
      [1, [-HX + 17.6, HY - 21.8, -HZ + 16.6], 1.6, 4.8, (w) => w.pc],
    ],
    run: (w, p) => {
      w.stage("liegend")
      built(w, 4)
      w.gpuCable.visible = true
      w.gpuCable.position.z += (1 - p(0.2, 2)) * 5 + (1 - p(3, 4.8)) * 2.6
    },
  },

  kabelmanagement: {
    duration: 12,
    poster: 8.6,
    camera: [
      [0, 150, 12, 168, "pc", [0, 0, -HZ]],
      [4, 176, 10, 140, "pc", [0, 0, -HZ]],
      [8, 196, 12, 118, "pc", [0, 0, -HZ]],
      [12, 172, 10, 150, "pc", [0, 0, -HZ]],
    ],
    marks: [
      [1, [-HX + 28.4, 0, -HZ + 1.4], 4, 10.4, (w) => w.pc],
      [2, [-HX + 10, 2, -HZ + 2.6], 5.2, 10.4, (w) => w.pc],
      [3, [-HX + 15, -HY + 5, -HZ + 1.4], 6.4, 10.4, (w) => w.pc],
    ],
    run: (w, p) => {
      w.stage("stehend")
      built(w, 6)
      w.gpuCable.visible = true
      w.rear.visible = true
      const open = p(0.4, 2)
      const shut = p(10.2, 11.8)
      w.backPanel.position.z -= (open - shut) * 16
      w.backPanel.position.x += (p(1.4, 2.8) - p(9.4, 10.8)) * 70
      w.backPanel.visible = p(1.4, 2.8) - p(9.4, 10.8) < 0.98
      w.runs.forEach((run, i) => {
        const { index } = run.geometry
        const k = p(2.4 + i * 0.1, 4.4 + i * 0.1)
        run.geometry.setDrawRange(0, Math.floor((index!.count / 6) * k) * 6)
      })
      w.ties.forEach((item, i) => {
        const k = p(6.4 + i * 0.5, 7.2 + i * 0.5)
        item.visible = k > 0
        item.position.z -= (1 - k) * 8
      })
    },
  },

  anschliessen: {
    duration: 12,
    poster: 8,
    camera: [
      [0, -58, 16, 170, "pc", [-HX, 0, 0]],
      [3.4, -72, 12, 92, "pc", [-HX - 2, 3, -3]],
      [6.6, -82, 12, 88, "pc", [-HX - 2, 4, -2]],
      [9.4, -66, 16, 92, "pc", [-HX - 2, -14, 2]],
      [12, -60, 16, 150, "pc", [-HX - 2, -2, 0]],
    ],
    marks: [
      [1, [-HX - 2.4, HY - 22.65, -HZ + 6.9], 1.6, 12, (w) => w.pc],
      [2, [-HX - 0.4, HY - 11, -HZ + 4.6], 4.6, 9, (w) => w.pc],
      [3, [-HX - 2.6, -HY + 3.1, 3.5], 7.4, 12, (w) => w.pc],
    ],
    run: (w, p) => {
      w.stage("stehend")
      built(w, 6)
      w.gpuCable.visible = w.glass.visible = true
      w.video.visible = true
      w.video.position.x -= (1 - p(0.6, 3.2)) * 14
      const yes = p(3.2, 3.8)
      const no = p(4.6, 5.2)
      w.good.visible = yes > 0
      w.good.scale.setScalar(Math.max(yes, 0.01))
      w.bad.visible = no > 0
      w.bad.scale.setScalar(Math.max(no, 0.01))
      w.cord.visible = p(6.4, 6.5) > 0
      w.cord.position.x -= (1 - p(6.6, 8.8)) * 14
    },
  },

  einschalten: {
    duration: 15,
    poster: 12.4,
    camera: [
      [0, 18, 16, 236, "welt", [12, 24, 0]],
      [3, 34, 34, 96, "pc", [HX - 2, HY - 2, HZ - 4]],
      [5.4, 20, 14, 200, "welt", [4, 24, 0]],
      [9, 2, 10, 170, "welt", [24, 27, -10]],
      [12, -10, 6, 112, "welt", [34, 30, -16]],
      [15, -12, 6, 108, "welt", [34, 30, -16]],
    ],
    marks: [
      [1, [HX - 1.2, HY + 1, HZ - 2.4], 1.6, 5.4, (w) => w.pc],
      [2, [18, 40, -19], 11.4, 15, (w) => w.space],
    ],
    run: (w, p, t) => {
      w.stage("stehend")
      built(w, 6)
      w.gpuCable.visible = w.glass.visible = w.desk.visible = true
      w.pc.position.x = -28
      w.rig.position.x -= 28
      w.m.glow.emissiveIntensity = 1.15 * p(3.6, 4.4)
      w.m.blade.emissiveIntensity = 0.12 * p(3.6, 4.4)
      w.screen.show(t < 7 ? "aus" : t < 10 ? "logo" : "bios")
    },
  },
}

/** Schritte, in denen der PC schon läuft: Lüfter ab dieser Sekunde */
export const FANS_FROM: Record<string, number> = {
  "kuehler-luefter": 7.6,
  einschalten: 3.6,
}
