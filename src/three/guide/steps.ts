import * as THREE from "three"

import { COOLER_NUTS, HOLES, RAM_X, SOCKET } from "../board"
import { MOUNT, SLOT_TOP } from "../case"
import { ramp } from "../fade"
import { PSU_HOLES } from "../parts"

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
    show(...w.leads)
  }
}

const openLatches = (w: World, slot: number, k: number) => {
  w.latches[slot][0].rotation.x = -0.5 * k
  w.latches[slot][1].rotation.x = 0.5 * k
}

/**
 * Sockelhebel: `press` drückt ihn unter die Nase des Haltefußes, `out` schiebt
 * ihn seitlich darunter hervor, `open` schwenkt ihn hoch.
 */
const setLever = (w: World, press: number, out: number, open: number) => {
  w.socket.lever.rotation.x = 0.027 * press - deg(108) * open
  w.socket.lever.rotation.z = 0.118 * out
}
const openSocket = (w: World, lever: number, frame: number) => {
  setLever(w, 0, 0, lever)
  w.socket.frame.rotation.x = -deg(112) * frame
}
/** Einschnappen: kurzes Nachfedern um die Endlage, läuft gegen 0 */
const spring = (t: number, from: number) =>
  t < from ? 1 : Math.exp((from - t) * 15) * Math.cos((t - from) * 48)

/** Drahtbügel am Lüfter, 0 eingerastet, 1 nach außen geschwenkt */
const setClip = (w: World, i: number, k: number) => {
  w.clips[i].rotation.z = (i ? -1 : 1) * 1.5 * k
}
/** Bügel schwenkt heran, liegt auf der Kante auf und springt in die Rille */
const CLIP_SNAP = 1.3
const closeClip = (t: number, from: number) => {
  const swing = THREE.MathUtils.smootherstep(t, from, from + 0.95)
  if (t < from + CLIP_SNAP) return lerp(1, 0.14, swing)
  return 0.14 * spring(t, from + CLIP_SNAP)
}

const PLUGGED = { grow: 1, feed: 1, plug: 1 }

/** Baustand im Gehäuse: 0 nur Board, 6 fertig verkabelt */
const built = (w: World, level: number, lying = true) => {
  w.tilt(lying ? 1 : 0)
  board(w, 6)
  w.mount()
  show(w.shield, ...w.boardScrews)
  if (level >= 1) show(w.psu, ...w.psuScrews)
  if (level >= 2) w.cable("atx", PLUGGED)
  if (level >= 3) w.cable("eps", PLUGGED)
  if (level >= 4) show(w.gpu, ...w.cardScrews)
  if (level >= 5) w.cable("gpu", PLUGGED)
  if (level >= 6) {
    show(w.cover, w.shelf, ...w.ties)
    w.values.tidy = 1
  }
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
      // Jedes Teil hebt sich nur, wenn es selbst an der Reihe ist
      const order = [0, 1, 2, 3, 4, 4, 5, 5, 6, 7, 8]
      const lift = (i: number) =>
        Math.sin(p(0.2 + order[i] * 1.2, 1.4 + order[i] * 1.2) * Math.PI)
      // Gehäuse und Board zuerst: `settle` legt danach alles, was rechnerisch
      // an ihnen hängt, an seinen festen Platz auf der Platte
      w.rig.position.set(-12.2, 0.75 + lift(1) * 6, 14)
      w.frame.position.y += lift(0) * 6
      w.settle()
      PARTS(w).forEach((item, i) => {
        w.glow(Math.min(1, lift(i) * 1.6), item)
        if (i < 2) return
        const pose = w.getWorld(item)
        pose.position.y += lift(i) * 6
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
    duration: 9.4,
    poster: 9.4,
    camera: [
      // Nah am Haltefuß, sonst sieht man nicht, wie der Hebel freikommt
      [0, 34, 34, 20, "rig", [SX + 3.2, SY - 1.6, 0.6]],
      [3.6, 22, 44, 42, "rig", [SX + 0.6, SY + 0.6, 2]],
      // Das Kontaktfeld einmal senkrecht von oben
      [8.6, 0, 86, 24, "rig", [SX, SY, 0.6]],
    ],
    marks: [
      [1, [0.35, -5.9, 0.2], 0, 4.4, (w) => w.socket.lever],
      [2, [2.4, -3, 0.2], 4, 7, (w) => w.socket.frame],
      [3, [SX, SY - 1, 0.6], 6, 9.4],
    ],
    run: (w, p) => {
      board(w, 0)
      w.socket.cap.visible = true
      openSocket(w, 0, p(4.2, 6.4))
      // Runterdrücken, seitlich unter der Nase hervor, dann erst hoch
      setLever(
        w,
        p(0.3, 1) * (1 - p(1.9, 2.4)),
        p(1, 1.8) * (1 - p(2.6, 3.4)),
        p(1.9, 4)
      )
      w.glow(p(0, 0.3) * (1 - p(1.8, 2.4)), w.socket.catcher, w.socket.lever)
    },
  },

  "cpu-einsetzen": {
    duration: 7.2,
    poster: 2,
    camera: [
      [0, -16, 42, 33, "rig", [SX - 0.2, SY, 2]],
      // Von oben sieht man, dass die Ecken übereinander liegen
      [6.6, 0, 86, 24, "rig", [SX, SY, 0.6]],
    ],
    marks: [
      [1, [-1.8, -1.8, 0.14], 0, 4.2, (w) => w.cpu],
      [2, [SX - 2.2, SY - 2.2, 0.7], 0.4, 7.2],
    ],
    run: (w, p) => {
      board(w, 1)
      openSocket(w, 1, 1)
      // Erst ausrichten, dann flach absenken. Das letzte Stück fällt sie selbst.
      w.cpu.rotation.z = (1 - p(0.2, 1.5)) * 0.5
      w.cpu.rotation.x = (1 - p(1.3, 2.5)) * 0.42
      w.cpu.position.z += (1 - p(2, 4.4)) * 4.4 + (1 - p(4.4, 4.7)) * 0.14
      w.glow(
        p(0, 0.5) * (1 - p(4.2, 5)),
        w.spots.cpuCorner,
        w.spots.socketCorner
      )
    },
  },

  "sockel-schliessen": {
    duration: 7.4,
    poster: 7.4,
    camera: [
      [0, 24, 44, 42, "rig", [SX + 0.6, SY + 0.6, 2]],
      // Das Einhaken am Haltefuß braucht die Nahaufnahme
      [4.2, 34, 32, 19, "rig", [SX + 3.2, SY - 1.6, 0.6]],
    ],
    marks: [
      [2, [-2.4, -3, 0.2], 1.6, 3, (w) => w.socket.frame],
      [1, [0, 0, 0.86], 6, 7.4, (w) => w.socket.catcher],
    ],
    run: (w, p, t) => {
      board(w, 1)
      openSocket(w, 1, 1 - p(0.1, 2))
      // Über die Nase schwenken, außen darunter drücken, nach innen schnappen
      const snap = 5.9
      const inside = t < snap ? 1 : spring(t, snap)
      setLever(w, p(4.5, 5.3) * inside, p(3, 4.2) * inside, 1 - p(2.1, 4.5))
      w.glow(
        Math.max(p(4.4, 5) * 0.5 * (1 - p(5.9, 6.4)), w.flash(t, snap, 0.6)),
        w.socket.catcher,
        w.socket.lever
      )
      // Die Kappe springt ab, sobald der Rahmen Druck bekommt
      const pop = p(2.6, 4.2)
      w.socket.cap.visible = true
      w.fade(w.socket.cap, 1 - ramp(pop, 0.55, 0.98))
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
        item.visible = true
        w.fade(item, ramp(k, 0, 0.35))
        item.scale.z = Math.max(k, 0.01)
      })
      for (const [i, slot] of [1, 3].entries()) {
        const from = 2.4 + i * 0.5
        openLatches(w, slot, p(from, from + 1))
        w.glow(
          p(from, from + 0.4) * (1 - p(from + 1, from + 1.5)),
          ...w.latches[slot]
        )
      }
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
    run: (w, p, t) => {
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
        w.glow(w.flash(t, start + 2.95), w.latches[slot][0])
        w.glow(w.flash(t, start + 3.65), w.latches[slot][1])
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
        2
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
      w.glow(p(6.9, 7.2) * (1 - p(8.4, 9)) * 0.8, w.sinkFoil)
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
      w.glow(p(1.7, 2.2) * (1 - p(3.8, 4.6)) * 0.8, w.coolerFoil)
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
      w.glow(p(2.2, 2.8) * (1 - p(3.6, 4.3)), w.blob)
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
      w.blob.visible = true
      w.fade(w.blob, 1 - ramp(k, 0.82, 0.96))
      w.blob.scale.set(0.47, 0.47, 0.34)
      // Abwechselnd anziehen, je zwei Durchgänge
      const times = [3.6, 5.6, 7.6, 9.6]
      const turns = times.map((from) => p(from, from + 1.1))
      const done = [turns[0] + turns[2], turns[1] + turns[3]]
      w.coolerScrews.forEach((item, i) => {
        item.position.z += 0.5 - done[i] * 0.25
        item.rotation.z = done[i] * Math.PI * 4
        w.glow(
          Math.max(w.flash(t, times[i] + 1), w.flash(t, times[i + 2] + 1)) *
            0.9,
          item
        )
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
    duration: 9.4,
    poster: 3.6,
    camera: [
      [0, 34, 40, 64, "rig", [SX + 2.6, SY - 1, 9]],
      // Die Anschlüsse sitzen hinter dem Kühler, dafür einmal näher heran
      [5, 30, 46, 46, "rig", [13.6, -2.6, 3]],
      [8.4, 12, 27, 98, "rig", [SX, SY, 9]],
    ],
    marks: [
      [1, [SX + 1.93, SY - 5.75, 11], 2.6, 4.2, undefined, [-34, -10]],
      [2, [14.58, -1, 0.9], 4.8, 7],
      [3, [SX + 12, SY, 13], 8.2, 9.4],
    ],
    run: (w, p, t) => {
      board(w, 6)
      // Lüfter ansetzen, Bügel sind dabei nach außen geschwenkt
      w.coolerFan.position.x += (1 - p(0.1, 1.5)) * 8
      const spread = p(0.1, 0.9)
      for (const [i, from] of [1.7, 2.4].entries()) {
        setClip(w, i, spread * closeClip(t, from))
        w.glow(
          Math.max(
            p(from, from + 0.4) * (t < from + CLIP_SNAP ? 0.45 : 0),
            w.flash(t, from + CLIP_SNAP, 0.5)
          ),
          w.clips[i]
        )
      }
      for (const [i, lead] of w.leads.entries()) {
        const from = 4.9 + i * 1.1
        lead.visible = true
        w.fade(lead, p(4, 4.4))
        lead.position.z += (1 - p(from, from + 0.9)) * 2.4
        w.glow(w.flash(t, from + 0.8), lead)
      }
      const flow = p(8, 9)
      w.arrows.forEach((lane, warm) =>
        lane.forEach((item, i) => {
          const row = (i % 3) - 1
          const run =
            (w.clock * 0.42 + Math.floor(i / 3) / 3 + (i % 3) * 0.11) % 1
          item.visible = true
          w.fade(item, flow)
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
      w.glow(p(5.6, 6.2) * (1 - p(6.9, 7.4)), w.spots.posts)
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
    run: (w, p, t) => {
      w.tilt(1)
      board(w, 6)
      show(...w.covers, w.shield)
      const near = p(0.2, 1.9)
      const snap = p(3.2, 3.7)
      // Steht erst vor dem Ausschnitt, dann springen die Nasen nach außen durch
      w.shield.position.x += (1 - near) * 6 + (1 - snap) * 0.42
      w.shield.position.x -= Math.sin(p(3.5, 4.1) * Math.PI) * 0.1
      w.glow(w.flash(t, 3.6, 0.6), w.shield)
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
      // Die Löcher müssen genau über den Abstandshaltern stehen
      w.glow(p(1.6, 2.2) * (1 - p(4.4, 5.2)), w.spots.posts)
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
      w.glow(p(3.6, 4) * (1 - p(4.1, 4.6)) * 0.8, w.psu)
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
    duration: 4.6,
    poster: 2.5,
    camera: [[0, 24, 42, 54, "rig", [23.6, -9, 2.4]]],
    marks: [
      [1, [0, -0.8, 0.5], 2, 4.6, (w) => w.cablePlugs.atx],
      [2, [22.1, -9.4, 1], 0.3, 2.8],
    ],
    run: (w, p, t) => {
      built(w, 1)
      // Aus der Durchführung neben dem Board heraus und hinüber zur Buchse
      w.cable("atx", { grow: 1, feed: p(0.1, 2.3), plug: p(2.6, 3.7) })
      w.glow(w.flash(t, 3.55, 0.5), w.cablePlugs.atx)
    },
  },

  "strom-cpu": {
    duration: 4.6,
    poster: 2.5,
    camera: [
      // Steil von oben, sonst steht der Kühler davor
      [0, -4, 80, 36, "rig", [5.4, -1.6, 2]],
    ],
    marks: [
      [2, [0, 0.2, 0.6], 2, 4.6, (w) => w.cablePlugs.eps],
      [1, [5.6, -0.6, 1.2], 0.3, 2.8],
    ],
    run: (w, p, t) => {
      built(w, 2)
      w.cable("eps", { grow: 1, feed: p(0.1, 2.3), plug: p(2.6, 3.7) })
      w.glow(w.flash(t, 3.55, 0.5), w.cablePlugs.eps)
    },
  },

  frontpanel: {
    duration: 13.2,
    poster: 1,
    camera: [
      // Erst die Stiftleiste senkrecht von oben, damit die Belegung klar ist
      [0, 0, 86, 6.6, "rig", [20.4, -29.36, 0.6]],
      [3.6, 0, 46, 14, "rig", [20.5, -29.3, 1.3]],
      // Zum Schluss noch einmal von oben: so sitzen die vier Stecker
      [12.1, 0, 86, 8.4, "rig", [20.4, -29.36, 0.6]],
    ],
    marks: [
      [1, [0, 0.1, 1.45], 0, 13.2, (w) => w.plugs.power, [48, -30]],
      [2, [0, -0.1, 1.45], 0, 13.2, (w) => w.plugs.reset, [52, 30]],
      [3, [0, -0.1, 1.45], 0, 13.2, (w) => w.plugs.hdd, [-52, 34]],
      [4, [0, 0.1, 1.45], 0, 13.2, (w) => w.plugs.led, [-48, -30]],
    ],
    run: (w, p, t) => {
      built(w, 3)
      const { power, reset, hdd, led } = w.plugs
      ;[power, reset, hdd, led].forEach((item, i) => {
        const from = 3.6 + i * 1.7
        const k = p(from + 0.1, from + 1.5)
        // Bis der Stecker kommt, zeigt seine Nummer auf die Stifte
        item.visible = true
        w.fade(item, ramp(t, from - 0.7, from - 0.3))
        item.position.z += p(from - 0.9, from - 0.4) * (1 - k) * 2
        w.glow(w.flash(t, from + 1.3), item)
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
      w.glow(
        Math.max(p(3, 3.6) * 0.6 * (1 - p(5.8, 6)), w.flash(t, 6, 0.5)),
        w.spots.slotLatch
      )
    },
  },

  "grafikkarte-strom": {
    duration: 5,
    poster: 5,
    camera: [[0, 26, 44, 70, "pc", [0, 2, 3]]],
    marks: [
      [2, [0, -0.7, 0.5], 2.4, 5, (w) => w.cablePlugs.gpu],
      [1, [-HX + 17.8, BY - 19, BZ + 13.6], 0.3, 3, (w) => w.pc, [-44, 8]],
    ],
    run: (w, p, t) => {
      built(w, 4)
      // Durch die Wand neben dem Board nach vorn und über die Kartenkante
      w.cable("gpu", { grow: 1, feed: p(0.1, 2.7), plug: p(3, 4.1) })
      w.glow(w.flash(t, 3.95, 0.5), w.cablePlugs.gpu)
    },
  },

  kabelmanagement: {
    duration: 10.4,
    poster: 8.6,
    camera: [[0, 0, 14, 152, "welt", [CASE_AT[0], 24, -14]]],
    marks: [
      [1, [BX + 22.1, BY - 13, -HZ + 1.4], 4.2, 8.8, (w) => w.pc],
      [2, [BX + 10, BY - 24, -HZ + 2.6], 4.8, 8.8, (w) => w.pc],
      [3, [-HX + 15, -HY + 5, -HZ + 1.4], 5.4, 8.8, (w) => w.pc],
    ],
    run: (w, p) => {
      // Statt der Kamera dreht sich das Gehäuse auf der Matte
      w.base.rotation.y = Math.PI
      built(w, 6, false)
      const open = p(0.1, 1.4) - p(8.8, 10.2)
      w.backPanel.position.z -= Math.min(1, open * 2) * 10
      w.backPanel.position.x += open * 56
      // Erst hängen die Stränge in Schlaufen, dann liegen sie glatt an
      w.values.tidy = p(1.8, 4.2)
      w.ties.forEach((item, i) => {
        const from = 4.3 + i * 0.5
        const k = p(from, from + 0.9)
        item.visible = true
        w.fade(item, ramp(k, 0, 0.3))
        item.position.z -= (1 - k) * 8
        w.glow(
          p(from + 0.7, from + 0.9) * (1 - p(from + 1.2, from + 1.8)),
          item
        )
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
    run: (w, p, t) => {
      // Rückseite schräg nach vorn drehen
      w.base.rotation.y = deg(104)
      built(w, 6, false)
      show(w.glass, w.desk, w.video)
      clear(w)
      w.video.position.x -= (1 - p(0.1, 2)) * 12
      const yes = p(2, 2.6)
      const no = p(3, 3.6)
      w.good.visible = true
      w.fade(w.good, yes)
      w.good.scale.setScalar(Math.max(yes, 0.01))
      w.bad.visible = true
      w.fade(w.bad, no)
      w.bad.scale.setScalar(Math.max(no, 0.01))
      w.cord.visible = p(3.8, 4.2) > 0
      w.cord.position.x -= (1 - p(4.2, 6.2)) * 12
      w.glow(w.flash(t, 1.9, 0.5), w.video)
      w.glow(w.flash(t, 6, 0.5), w.cord)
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
      w.glow(p(0.1, 0.4) * (1 - p(1, 1.5)), w.spots.button)
      // Das Board prüft der Reihe nach CPU, RAM, Grafik und Startlaufwerk
      w.values.post =
        t < 1.3 ? 0 : t < 2 ? 1 : t < 2.9 ? 2 : t < 3.7 ? 3 : t < 4.6 ? 4 : 5
      w.screen.show(t < 3 ? "aus" : t < 5.4 ? "logo" : "bios")
    },
  },
}

// ---------- Suchbild: ein fertiger PC mit eingebauten Fehlern

/**
 * Ein Fehler im Suchbild. `items` sind die Teile, auf die man tippen muss;
 * auch ausgeblendete Teile haben dort eine Hülle. `set` zeigt den Fehler bei
 * 0 und den behobenen Zustand bei 1.
 */
export type SearchFault = {
  items: (w: World) => THREE.Object3D[]
  set: (w: World, k: number) => void
}

/** Wann ein Fehler gefunden wurde, in Sekunden der Werkstattuhr */
export const FOUND = new Map<string, number>()
const fixed = (w: World, id: string) => {
  const at = FOUND.get(id)
  if (at === undefined) return 0
  return THREE.MathUtils.smootherstep(w.clock - at, 0, 0.9)
}
/**
 * Fehlende Teile bleiben an ihrem Platz, nur ihre Kinder sind unsichtbar.
 * Ausgeblendete Teile würde die Werkstatt sonst auf ihren Parkplatz legen,
 * und das Antippen fände sie dort statt an der leeren Stelle.
 */
const appear = (w: World, k: number, items: THREE.Object3D[]) =>
  items.forEach((item) => {
    item.visible = true
    item.children.forEach((child) =>
      child.traverse((part) => (part.visible = k > 0))
    )
    if (k > 0) w.fade(item, Math.max(k, 0.004))
  })

export const SEARCH_FAULTS: Record<string, SearchFault> = {
  eps: {
    items: (w) => [w.cablePlugs.eps],
    set: (w, k) => w.cable("eps", { grow: 1, feed: lerp(0.55, 1, k), plug: k }),
  },
  "gpu-strom": {
    items: (w) => [w.cablePlugs.gpu],
    set: (w, k) => w.cable("gpu", { grow: 1, feed: lerp(0.55, 1, k), plug: k }),
  },
  ram: {
    items: (w) => w.ram,
    set: (w, k) =>
      w.ram.forEach((item, i) => {
        item.position.x = lerp(
          [RAM_X[0], RAM_X[1]][i],
          [RAM_X[1], RAM_X[3]][i],
          k
        )
        item.position.z += Math.sin(k * Math.PI) * 4
      }),
  },
  atx: {
    items: (w) => [w.cablePlugs.atx],
    set: (w, k) => w.cable("atx", { grow: 1, feed: 1, plug: lerp(0.55, 1, k) }),
  },
  kartenschrauben: {
    items: (w) => w.cardScrews,
    set: (w, k) => {
      appear(w, k, w.cardScrews)
      w.cardScrews.forEach((item) => (item.position.x -= (1 - k) * 3))
    },
  },
  frontpanel: {
    items: (w) => Object.values(w.plugs),
    set: (w, k) => {
      const plugs = Object.values(w.plugs)
      appear(w, k, plugs)
      plugs.forEach((item) => (item.position.z += (1 - k) * 2))
    },
  },
  blende: {
    items: (w) => [w.shield],
    set: (w, k) => {
      appear(w, k, [w.shield])
      w.shield.position.x -= (1 - k) * 4
    },
  },
  monitor: {
    items: (w) => [w.video],
    set: (w, k) => {
      w.video.position.y += (1 - k) * (BY - 4.9 - (BY + -18 - 0.55))
      w.video.position.z += (1 - k) * -2.2
    },
  },
  "netzteil-schrauben": {
    items: (w) => w.psuScrews,
    set: (w, k) => {
      appear(w, k, w.psuScrews)
      w.psuScrews.forEach((item) => (item.position.x -= (1 - k) * 3))
    },
  },
  // ---------- Runde 4: Kühlung
  "kuehler-richtung": {
    items: (w) => [w.cooler],
    // Um die Achse über dem Sockel gedreht: Er bläst zur Front statt nach hinten
    set: (w, k) => void w.cooler.rotateZ((1 - k) * Math.PI),
  },
  "cpu-luefter": {
    items: (w) => [w.leads[0]],
    set: (w, k) => {
      w.leads[0].position.z += (1 - k) * 3.2
      w.leads[0].position.x += (1 - k) * 1.2
      w.leads[0].position.y += (1 - k) * 0.8
    },
  },
  "kabel-im-luefter": {
    items: (w) => [w.strayLoose],
    set: (w, k) => {
      w.strayLoose.visible = w.strayNeat.visible = true
      w.fade(w.strayLoose, Math.max(1 - k, 0.004))
      w.fade(w.strayNeat, Math.max(k, 0.004))
    },
  },
  // ---------- Runde 5: Kabel
  "gpu-halb": {
    items: (w) => [w.cablePlugs.gpu],
    set: (w, k) => w.cable("gpu", { grow: 1, feed: 1, plug: lerp(0.6, 1, k) }),
  },
  "eps-halb": {
    items: (w) => [w.cablePlugs.eps],
    set: (w, k) => w.cable("eps", { grow: 1, feed: 1, plug: lerp(0.6, 1, k) }),
  },
  netzkabel: {
    // Nur der Stecker zählt, das lange Kabel würde die Trefferkugel verziehen
    items: (w) => w.cord.children.slice(0, 2),
    set: (w, k) => {
      w.cord.position.x -= (1 - k) * 3.4
    },
  },
  // ---------- Runde 6: Frontpanel
  taster: {
    items: (w) => [w.plugs.power, w.plugs.reset],
    set: (w, k) => {
      // Vertauscht sitzt der Einschalter eine Reihe tiefer auf Reset
      const lift = Math.sin(k * Math.PI) * 1.6
      w.plugs.power.position.y -= (1 - k) * 0.254
      w.plugs.reset.position.y += (1 - k) * 0.254
      w.plugs.power.position.z += lift
      w.plugs.reset.position.z += lift
    },
  },
  "usb-front": {
    items: (w) => [w.frontUsb],
    set: (w, k) => {
      appear(w, k, [w.frontUsb])
      w.frontUsb.position.z += (1 - k) * 2.5
    },
  },
  "audio-front": {
    items: (w) => [w.frontAudio],
    set: (w, k) => {
      appear(w, k, [w.frontAudio])
      w.frontAudio.position.z += (1 - k) * 2.5
    },
  },
}

/** Welche Fehler in welcher Runde stecken */
export const SEARCH_ROUNDS = [
  ["eps", "gpu-strom", "ram"],
  ["atx", "kartenschrauben", "frontpanel"],
  ["blende", "monitor", "netzteil-schrauben"],
  ["kuehler-richtung", "cpu-luefter", "kabel-im-luefter"],
  ["gpu-halb", "eps-halb", "netzkabel"],
  ["taster", "usb-front", "audio-front"],
]

/**
 * `turn` dreht das Gehäuse auf der Platte. Ab 90 Grad schaut man auf die
 * Rückseite, dann stehen Glas, Schreibtisch und Kabel davor.
 */
const searchRound = (
  round: number,
  camera: CameraKey,
  turn = -0.3,
  extra: (w: World) => THREE.Object3D[] = () => []
): Motion => ({
  duration: 0.01,
  poster: 0.01,
  camera: [camera],
  marks: [],
  run: (w) => {
    const back = turn > deg(90)
    w.base.rotation.y = turn
    built(w, 6, false)
    if (back) show(w.glass, w.desk, w.video, w.cord)
    else w.cover.visible = false
    show(...extra(w))
    clear(w)
    for (const id of SEARCH_ROUNDS[round]) {
      const k = fixed(w, id)
      SEARCH_FAULTS[id].set(w, k)
      if (k > 0)
        w.glow(
          k *
            (1 -
              THREE.MathUtils.smoothstep(w.clock - FOUND.get(id)!, 1.6, 3.2)) +
            0.35 * k,
          ...SEARCH_FAULTS[id].items(w)
        )
    }
  },
})

/** Offene Seite, schräg von vorn: alles im Innenraum ist zu sehen */
const INSIDE: CameraKey = [0, 4, 8, 118, "welt", [CASE_AT[0] + 2, 30, -10]]
const BACK: CameraKey = [0, 0, 16, 118, "welt", [CASE_AT[0], 23, 2]]
/** Schräg von hinten: Innenraum und Netzteilbuchse zugleich */
const SLANT: CameraKey = [0, 0, 8, 120, "welt", [CASE_AT[0] - 2, 28, -8]]
/** Näher an der unteren Boardkante mit den Stiftleisten */
const LOW: CameraKey = [0, 6, 3, 80, "welt", [CASE_AT[0] + 3, 23, -8]]

Object.assign(MOTIONS, {
  "suchbild-1": searchRound(0, INSIDE),
  "suchbild-2": searchRound(1, INSIDE),
  "suchbild-3": searchRound(2, BACK, deg(104)),
  "suchbild-4": searchRound(3, INSIDE),
  "suchbild-5": searchRound(4, SLANT, deg(32), (w) => [w.cord]),
  "suchbild-6": searchRound(5, LOW),
})

/** Schritte, in denen Luft strömt: Lüfter laufen ab dieser Sekunde */
export const FANS_FROM: Record<string, number> = {
  "kuehler-luefter": 7.8,
  einschalten: 1,
}
