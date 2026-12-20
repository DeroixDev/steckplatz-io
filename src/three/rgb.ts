import * as THREE from "three"

import type { Effect, Lighting, ZoneId } from "@/lib/sandbox"
import { EFFECT_IDS, zoneOf } from "@/lib/sandbox"

/**
 * Lichtsteuerung wie bei einem RGB-Controller: jede Zone hat Farbe und
 * Effekt, berechnet im Shader. So läuft ein Regenbogen wirklich um den
 * Lüfterring oder ein Lauflicht entlang des Kabels, statt dass das ganze Teil
 * gleichzeitig die Farbe wechselt.
 *
 * `u` ist die Lage auf dem Teil von 0 bis 1: rundherum beim Ring, längs bei
 * Leisten und Kabeln. Die Welle nutzt dagegen die Lage im Gehäuse, so zieht sie
 * über alle Teile hinweg.
 */
export const RGB_GLSL = /* glsl */ `
uniform vec3 rgbColor;
uniform float rgbMode;
uniform float rgbTime;
uniform float rgbLevel;
vec3 rgbHue(float h) {
  return clamp(abs(fract(h + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
}
vec3 rgbAt(float u, vec3 w) {
  vec3 c = vec3(0.0);
  if (rgbMode < 0.5) c = vec3(0.0);
  else if (rgbMode < 1.5) c = rgbColor;
  else if (rgbMode < 2.5) c = rgbColor * (0.1 + 0.9 * (0.5 - 0.5 * cos(rgbTime * 1.8)));
  else if (rgbMode < 3.5) c = rgbHue(fract(u - rgbTime * 0.22));
  else if (rgbMode < 4.5) c = rgbHue(fract((w.x * 0.8 - w.y) * 0.012 - rgbTime * 0.16));
  else if (rgbMode < 5.5) {
    float d = fract(u - rgbTime * 0.55);
    c = rgbColor * (0.05 + pow(max(0.0, 1.0 - d * 3.0), 2.0) * 1.6);
  } else c = rgbHue(fract(rgbTime * 0.06));
  return c * rgbLevel;
}
`

export type ZoneUniforms = {
  rgbColor: { value: THREE.Color }
  rgbMode: { value: number }
  rgbTime: { value: number }
  rgbLevel: { value: number }
}

/** Gleiche Rechnung wie im Shader, für Lampen und Vorschau */
const hue = (h: number, out: THREE.Color) => {
  const f = (k: number) =>
    Math.min(1, Math.max(0, Math.abs(((((h + k) % 1) + 1) % 1) * 6 - 3) - 1))
  return out.setRGB(f(0), f(2 / 3), f(1 / 3), THREE.SRGBColorSpace)
}
export const colorAt = (
  effect: Effect,
  color: THREE.Color,
  time: number,
  out: THREE.Color
) => {
  switch (effect) {
    case "aus":
      return out.setRGB(0, 0, 0)
    case "statisch":
      return out.copy(color)
    case "atmen":
      return out
        .copy(color)
        .multiplyScalar(0.1 + 0.9 * (0.5 - 0.5 * Math.cos(time * 1.8)))
    case "regenbogen":
    case "welle":
      return hue(time * 0.06, out)
    case "komet":
      return out.copy(color).multiplyScalar(0.55)
    case "wechsel":
      return hue(time * 0.06, out)
  }
}

/** Uniforms je Zone, die Zeit teilen sich alle */
export const createZones = (ids: readonly ZoneId[]) => {
  const time = { value: 0 }
  const zones = Object.fromEntries(
    ids.map((id) => [
      id,
      {
        rgbColor: { value: new THREE.Color("#35e0c8") },
        rgbMode: { value: 1 },
        rgbTime: time,
        rgbLevel: { value: 1 },
      } satisfies ZoneUniforms,
    ])
  ) as Record<ZoneId, ZoneUniforms>
  const set = (lighting: Lighting) => {
    for (const id of ids) {
      const zone = zoneOf(lighting, id)
      const u = zones[id]
      u.rgbColor.value.set(zone.color)
      u.rgbMode.value = lighting.on ? EFFECT_IDS.indexOf(zone.effect) : 0
      u.rgbLevel.value = lighting.level
    }
  }
  return { zones, time, set }
}

type Phase = "uv" | "winkel"

/**
 * Macht aus einem Material eines, das nach der Zone leuchtet. `phase` sagt,
 * woher `u` kommt: aus der Textur oder aus dem Winkel um die z-Achse, etwa bei
 * Lüfterblättern ohne passende Texturkoordinaten.
 */
export const zoneMaterial = <
  T extends THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial,
>(
  base: T,
  zone: ZoneUniforms,
  phase: Phase = "uv",
  /** Mit Emissive Map: die Karte bleibt Helligkeit, die Zone gibt die Farbe */
  keepMap = false
) => {
  const material = base.clone() as T
  material.emissive.set("#ffffff")
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, zone)
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying float vRgbU;\nvarying vec3 vRgbW;\nattribute float rgbFade;"
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vRgbU = ${phase === "winkel" ? "atan(position.y, position.x) / 6.2831853 + 0.5" : "uv.x"};
        vRgbW = (modelMatrix * vec4(position, 1.0)).xyz;`
      )
    // Die Dämpfung steckt im Attribut `rgbFade`, ohne Attribut bleibt sie 0
    shader.vertexShader = shader.vertexShader.replace(
      "vRgbW = (modelMatrix",
      "vRgbFade = rgbFade;\n        vRgbW = (modelMatrix"
    )
    shader.vertexShader = shader.vertexShader.replace(
      "varying vec3 vRgbW;",
      "varying vec3 vRgbW;\nvarying float vRgbFade;"
    )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>\nvarying float vRgbU;\nvarying vec3 vRgbW;\nvarying float vRgbFade;\n${RGB_GLSL}`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `${keepMap ? "#include <emissivemap_fragment>" : ""}
        totalEmissiveRadiance *= rgbAt(vRgbU, vRgbW) * (1.0 - vRgbFade);`
      )
  }
  material.customProgramCacheKey = () => `rgb-${phase}-${keepMap}-${base.type}`
  return material
}

/**
 * Lichtsaum um einen Leuchtring: ein Schlauch, der vorn hell ist und zu den
 * Rändern weich ausläuft. Das sieht aus wie Licht, das aus dem Ring tritt,
 * nicht wie eine Scheibe davor.
 */
export const haloMaterial = (zone: ZoneUniforms | null, color = "#35e0c8") => {
  const own = {
    rgbColor: { value: new THREE.Color(color) },
    rgbMode: { value: 1 },
    rgbTime: { value: 0 },
    rgbLevel: { value: 1 },
  }
  return new THREE.ShaderMaterial({
    uniforms: { ...(zone ?? own), haloPower: { value: 0.5 } },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vU;
      varying vec3 vW;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vW = world.xyz;
        vU = uv.x;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vView = normalize(cameraPosition - world.xyz);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      ${RGB_GLSL}
      uniform float haloPower;
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vU;
      varying vec3 vW;
      void main() {
        float facing = abs(dot(normalize(vNormal), normalize(vView)));
        float k = pow(facing, 3.0) * haloPower;
        gl_FragColor = vec4(rgbAt(vU, vW) * k, 1.0);
      }`,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
}
