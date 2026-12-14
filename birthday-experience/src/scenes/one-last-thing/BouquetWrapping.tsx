import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { mulberry32 } from './bouquetLayout'

/**
 * Hand-wrapped Korean-style bouquet wrapping: overlapping sheets of
 * decorative paper instead of a solid cone.
 *
 * Each sheet is its own folded paper surface — a parametric patch with
 * an irregular, pointed top edge (wide soft peaks and valleys, tips
 * curling outward), crisp triangular pleats, free side edges that lift
 * away from the sheet beneath, and a crumpled hem gathering down to
 * the tied stems. Around the bouquet the sheets shingle over each
 * other in sequence: deep burgundy forms the tall outer/back fan,
 * dusty pink layers half a step inside it and across the front, and
 * warm cream accents peek between the peaks behind the flowers. The
 * front reads as staggered diagonal flaps rather than one panel, and
 * the lower third bunches into soft folds at the ribbon. No rim,
 * disc, or closed container — the flowers sit in the paper.
 *
 * Angle convention: 0° faces the viewer (+Z), 90° is the bouquet's
 * right (+X), 180° is the back.
 */

type PaperPeak = {
  /** Position across the sheet, -1 (left edge) to 1 (right edge). */
  at: number
  /** Extra height above the sheet's base top edge at this peak. */
  height: number
  /** Half-width of the peak across the sheet. */
  width: number
}

type SheetSpec = {
  color: string
  centerDeg: number
  halfWidthDeg: number
  bottomY: number
  bottomRadius: number
  topRadius: number
  topBaseY: number
  /** Tilt of the top edge: positive rises toward the right edge. */
  slant: number
  /** Radial offset so overlapping sheets shingle instead of z-fighting. */
  radialOffset: number
  peaks: readonly PaperPeak[]
  pleatCycles: number
  pleatAmp: number
  curl: number
  seed: number
}

const BURGUNDY_A = '#6E344E'
const BURGUNDY_B = '#63304A'
const BURGUNDY_C = '#743854'
const DUSTY_A = '#C9899E'
const DUSTY_B = '#CE93A7'
const DUSTY_C = '#BE7F97'
const DUSTY_D = '#D29DB0'
const CREAM = '#F3E5D5'
const CREAM_B = '#EEDDC0'

const SHEETS: readonly SheetSpec[] = [
  // --- Outer layer: deep burgundy tall back fan ---
  {
    color: BURGUNDY_A,
    centerDeg: 150,
    halfWidthDeg: 48,
    bottomY: -1.34,
    bottomRadius: 0.32,
    topRadius: 2.22,
    topBaseY: 2.12,
    slant: 0.06,
    radialOffset: 0.02,
    peaks: [
      { at: -0.45, height: 0.62, width: 0.55 },
      { at: 0.35, height: 0.78, width: 0.52 },
    ],
    pleatCycles: 3,
    pleatAmp: 0.09,
    curl: 0.18,
    seed: 11,
  },
  {
    color: BURGUNDY_B,
    centerDeg: 205,
    halfWidthDeg: 48,
    bottomY: -1.38,
    bottomRadius: 0.32,
    topRadius: 2.22,
    topBaseY: 2.08,
    slant: -0.05,
    radialOffset: 0.07,
    peaks: [
      { at: -0.35, height: 0.72, width: 0.52 },
      { at: 0.5, height: 0.58, width: 0.55 },
    ],
    pleatCycles: 3,
    pleatAmp: 0.09,
    curl: 0.18,
    seed: 23,
  },
  // --- Middle layer: dusty pink back + sides, half a step inside ---
  {
    color: DUSTY_A,
    centerDeg: 178,
    halfWidthDeg: 44,
    bottomY: -1.3,
    bottomRadius: 0.31,
    topRadius: 2.14,
    topBaseY: 2.2,
    slant: 0.05,
    radialOffset: -0.05,
    peaks: [
      { at: -0.4, height: 0.55, width: 0.5 },
      { at: 0.25, height: 0.68, width: 0.5 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.085,
    curl: 0.17,
    seed: 83,
  },
  // --- Inner accent: warm cream halo behind the back peaks ---
  {
    color: CREAM,
    centerDeg: 168,
    halfWidthDeg: 40,
    bottomY: -1.26,
    bottomRadius: 0.3,
    topRadius: 2.08,
    topBaseY: 2.26,
    slant: -0.04,
    radialOffset: -0.11,
    peaks: [
      { at: -0.3, height: 0.5, width: 0.48 },
      { at: 0.4, height: 0.6, width: 0.48 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.08,
    curl: 0.16,
    seed: 97,
  },
  // --- Right side ---
  {
    color: BURGUNDY_C,
    centerDeg: 98,
    halfWidthDeg: 46,
    bottomY: -1.32,
    bottomRadius: 0.32,
    topRadius: 2.2,
    topBaseY: 1.95,
    slant: 0.1,
    radialOffset: 0.04,
    peaks: [
      { at: -0.5, height: 0.48, width: 0.62 },
      { at: 0.45, height: 0.4, width: 0.62 },
    ],
    pleatCycles: 3,
    pleatAmp: 0.09,
    curl: 0.17,
    seed: 31,
  },
  {
    color: DUSTY_B,
    centerDeg: 72,
    halfWidthDeg: 40,
    bottomY: -1.28,
    bottomRadius: 0.31,
    topRadius: 2.12,
    topBaseY: 1.85,
    slant: 0.04,
    radialOffset: -0.03,
    peaks: [
      { at: -0.4, height: 0.55, width: 0.5 },
      { at: 0.45, height: 0.42, width: 0.5 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.085,
    curl: 0.16,
    seed: 43,
  },
  // --- Left side ---
  {
    color: BURGUNDY_A,
    centerDeg: 262,
    halfWidthDeg: 46,
    bottomY: -1.36,
    bottomRadius: 0.32,
    topRadius: 2.2,
    topBaseY: 1.98,
    slant: -0.1,
    radialOffset: 0.04,
    peaks: [
      { at: -0.45, height: 0.42, width: 0.62 },
      { at: 0.5, height: 0.5, width: 0.62 },
    ],
    pleatCycles: 3,
    pleatAmp: 0.09,
    curl: 0.17,
    seed: 53,
  },
  {
    color: DUSTY_C,
    centerDeg: 288,
    halfWidthDeg: 40,
    bottomY: -1.3,
    bottomRadius: 0.31,
    topRadius: 2.12,
    topBaseY: 1.88,
    slant: -0.04,
    radialOffset: -0.03,
    peaks: [
      { at: -0.45, height: 0.44, width: 0.5 },
      { at: 0.4, height: 0.56, width: 0.5 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.085,
    curl: 0.16,
    seed: 67,
  },
  // --- Front sector: staggered diagonal flaps (the layered shingle) ---
  {
    color: BURGUNDY_B,
    centerDeg: 48,
    halfWidthDeg: 42,
    bottomY: -1.32,
    bottomRadius: 0.32,
    topRadius: 2.1,
    topBaseY: 1.5,
    slant: -0.18,
    radialOffset: 0.06,
    peaks: [
      { at: -0.45, height: 0.42, width: 0.5 },
      { at: 0.4, height: 0.34, width: 0.5 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.09,
    curl: 0.16,
    seed: 37,
  },
  {
    color: BURGUNDY_C,
    centerDeg: 312,
    halfWidthDeg: 42,
    bottomY: -1.3,
    bottomRadius: 0.32,
    topRadius: 2.1,
    topBaseY: 1.52,
    slant: 0.18,
    radialOffset: 0.01,
    peaks: [
      { at: -0.4, height: 0.36, width: 0.5 },
      { at: 0.45, height: 0.44, width: 0.5 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.09,
    curl: 0.16,
    seed: 41,
  },
  {
    color: DUSTY_A,
    centerDeg: 22,
    halfWidthDeg: 34,
    bottomY: -1.36,
    bottomRadius: 0.31,
    topRadius: 2.08,
    topBaseY: 1.44,
    slant: -0.28,
    radialOffset: 0.11,
    peaks: [
      { at: -0.5, height: 0.38, width: 0.48 },
      { at: 0.3, height: 0.5, width: 0.48 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.085,
    curl: 0.17,
    seed: 59,
  },
  {
    color: DUSTY_D,
    centerDeg: 336,
    halfWidthDeg: 34,
    bottomY: -1.34,
    bottomRadius: 0.31,
    topRadius: 2.08,
    topBaseY: 1.48,
    slant: 0.24,
    radialOffset: 0.07,
    peaks: [
      { at: -0.3, height: 0.5, width: 0.48 },
      { at: 0.5, height: 0.36, width: 0.48 },
    ],
    pleatCycles: 2.5,
    pleatAmp: 0.085,
    curl: 0.17,
    seed: 71,
  },
  {
    color: BURGUNDY_A,
    centerDeg: 2,
    halfWidthDeg: 30,
    bottomY: -1.38,
    bottomRadius: 0.32,
    topRadius: 2.04,
    topBaseY: 1.34,
    slant: 0.08,
    radialOffset: -0.03,
    peaks: [
      { at: -0.4, height: 0.3, width: 0.48 },
      { at: 0.35, height: 0.26, width: 0.48 },
    ],
    pleatCycles: 2,
    pleatAmp: 0.08,
    curl: 0.15,
    seed: 79,
  },
  // --- Inner cream accents behind the front flowers ---
  {
    color: CREAM_B,
    centerDeg: 30,
    halfWidthDeg: 30,
    bottomY: -1.24,
    bottomRadius: 0.3,
    topRadius: 1.98,
    topBaseY: 1.66,
    slant: -0.1,
    radialOffset: -0.09,
    peaks: [
      { at: -0.35, height: 0.34, width: 0.45 },
      { at: 0.4, height: 0.28, width: 0.45 },
    ],
    pleatCycles: 2,
    pleatAmp: 0.075,
    curl: 0.15,
    seed: 89,
  },
  {
    color: CREAM,
    centerDeg: 328,
    halfWidthDeg: 30,
    bottomY: -1.24,
    bottomRadius: 0.3,
    topRadius: 1.98,
    topBaseY: 1.7,
    slant: 0.1,
    radialOffset: -0.09,
    peaks: [
      { at: -0.4, height: 0.28, width: 0.45 },
      { at: 0.35, height: 0.36, width: 0.45 },
    ],
    pleatCycles: 2,
    pleatAmp: 0.075,
    curl: 0.15,
    seed: 101,
  },
]

const SEG_U = 30
const SEG_V = 20

/** Extra top-edge height at u ∈ [-1, 1] from the sheet's soft triangular peaks. */
function peakLift(u: number, peaks: readonly PaperPeak[]): number {
  let lift = 0
  for (const peak of peaks) {
    const falloff = Math.max(0, 1 - Math.abs(u - peak.at) / peak.width)
    lift = Math.max(lift, peak.height * Math.pow(falloff, 0.9))
  }
  return lift
}

/** Crisp fold: triangle wave in [-1, 1] for sharp paper pleat ridges. */
function pleatWave(phase: number): number {
  const t = phase / (Math.PI * 2)
  const frac = t - Math.floor(t)
  return 1 - Math.abs(1 - 2 * frac) * 2
}

function createSheetGeometry(spec: SheetSpec): THREE.BufferGeometry {
  const rand = mulberry32(spec.seed * 2654435761)
  const pleatPhase = rand() * Math.PI * 2
  const hemPhase = rand() * Math.PI * 2
  const centerRad = THREE.MathUtils.degToRad(spec.centerDeg)
  const halfWidthRad = THREE.MathUtils.degToRad(spec.halfWidthDeg)

  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  for (let iv = 0; iv <= SEG_V; iv++) {
    const v = iv / SEG_V // 0 at the gathered bottom, 1 at the top edge
    for (let iu = 0; iu <= SEG_U; iu++) {
      const u = (iu / SEG_U) * 2 - 1 // -1..1 across the sheet
      const lift = peakLift(u, spec.peaks)
      const topY = spec.topBaseY + lift + spec.slant * u
      // Irregular hem: the sheet's lower edge ends in uneven points below the ribbon.
      const hemY =
        spec.bottomY + 0.09 * Math.sin(u * 5.1 + hemPhase) + 0.05 * Math.sin(u * 9.3 + hemPhase * 1.7)
      const y = hemY + (topY - hemY) * v

      // Radius: bunched tight at the gather, flaring open toward the top edge.
      let radius =
        spec.bottomRadius + (spec.topRadius - spec.bottomRadius) * Math.pow(v, 1.45)
      // Crisp vertical pleats, stronger toward the top; extra crumple near the gather.
      const pleat =
        pleatWave((u * 0.5 + 0.5) * spec.pleatCycles * Math.PI * 2 + pleatPhase) *
        spec.pleatAmp *
        (0.4 + 0.6 * v)
      const crumple =
        Math.sin((u * 0.5 + 0.5) * spec.pleatCycles * 5.3 + pleatPhase * 2.1) *
        0.06 *
        Math.pow(1 - v, 2.5)
      // Peaks and free side edges curl outward, away from the flowers.
      const tipCurl = spec.curl * Math.pow(v, 5) * (0.25 + lift)
      const edgeCurl = 0.16 * Math.pow(Math.abs(u), 8) * v
      radius += pleat + crumple + tipCurl + edgeCurl + spec.radialOffset

      const theta = centerRad + u * halfWidthRad
      positions.push(radius * Math.sin(theta), y, radius * Math.cos(theta))
      uvs.push(iu / SEG_U, v)
    }
  }

  for (let iv = 0; iv < SEG_V; iv++) {
    for (let iu = 0; iu < SEG_U; iu++) {
      const a = iv * (SEG_U + 1) + iu
      const b = a + 1
      const c = a + SEG_U + 1
      const d = c + 1
      indices.push(a, c, b, b, c, d)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function BouquetWrapping() {
  const geometries = useMemo(() => SHEETS.map((spec) => createSheetGeometry(spec)), [])

  useEffect(
    () => () => {
      geometries.forEach((geometry) => geometry.dispose())
    },
    [geometries],
  )

  return (
    <group>
      {SHEETS.map((spec, i) => (
        <mesh key={i} geometry={geometries[i]} castShadow>
          <meshStandardMaterial
            color={spec.color}
            roughness={0.92}
            metalness={0}
            flatShading
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}
